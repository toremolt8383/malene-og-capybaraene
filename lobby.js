'use strict';

const $ = id => document.getElementById(id);
const storageKey = 'malene-capybaraene-v1';
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // The game also works when browser storage is unavailable.
}
const progressRecords = new Map(Object.entries(saved.records || {}).map(([id, record]) => [
  id, { best: Math.max(0, Math.min(100, Number(record?.best) || 0)), normal: record?.normal === true },
]));
const emptyRecord = { best: 0, normal: false };
let characterId = saved.characterId;
let soundOn = saved.soundOn !== false;
let activeWorldId = 'valley';
let mapSelection = activeWorldId;
let newUnlocks = [];
let audio;
let melodyTime = 0;
let noteIndex = 0;

function saveGame() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      characterId, soundOn, records: Object.fromEntries(progressRecords),
    }));
  } catch {
    // Keep the current session playable without persistent storage.
  }
}

function available(character) {
  return !character.unlock || character.unlock(progressRecords.get('valley') || emptyRecord);
}

function selectedCharacter() {
  return characters.find(character => character.id === characterId && available(character)) || characters[0];
}

function recordProgress(percent) {
  const current = progressRecords.get(activeWorldId) || emptyRecord;
  const best = Math.max(current.best, percent);
  const normal = current.normal || (percent === 100 && mode === 'normal');
  if (best === current.best && normal === current.normal) return;

  const previouslyLocked = characters.filter(character => !available(character));
  progressRecords.set(activeWorldId, { best, normal });
  const unlocked = previouslyLocked.filter(available).map(character => character.name);
  if (unlocked.length) {
    newUnlocks.push(...unlocked);
    $('unlock-status').textContent = 'Ny figur: ' + unlocked.join(', ');
    if (percent < 100) notice('Ny figur: ' + unlocked.join(', '), 1.35);
  }
  if (unlocked.length || best % 5 === 0 || normal !== current.normal) saveGame();
}

function renderCharacters() {
  const fragment = document.createDocumentFragment();
  for (const character of characters) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'character';
    button.dataset.character = character.id;
    const unlocked = available(character);
    button.disabled = !unlocked;
    if (unlocked) button.setAttribute('aria-pressed', String(character.id === selectedCharacter().id));

    const thumbnail = document.createElement('canvas');
    thumbnail.width = 104;
    thumbnail.height = 77;
    thumbnail.setAttribute('aria-hidden', 'true');
    capybara(49, 68, 0, 0, 1.16, character, thumbnail.getContext('2d'));
    const label = document.createElement('strong');
    label.textContent = character.name;
    button.append(thumbnail, label);
    if (!unlocked) {
      const requirement = document.createElement('small');
      requirement.textContent = '🔒 ' + character.requirement;
      button.append(requirement);
    }
    button.addEventListener('click', () => {
      characterId = character.id;
      saveGame();
      for (const option of $('characters').querySelectorAll('button:not(:disabled)')) {
        option.setAttribute('aria-pressed', String(option === button));
      }
    });
    fragment.append(button);
  }
  $('characters').replaceChildren(fragment);
}

function drawPortrait() {
  const portrait = $('portrait').getContext('2d');
  ellipse('#f9d987', 90, 79, 77, 73, portrait);
  ellipse('#503937', 89, 72, 39, 50, portrait);
  rounded('#277c71', 46, 110, 87, 40, 18, portrait);
  rounded('#d49370', 78, 92, 22, 31, 7, portrait);
  ellipse('#e8ab84', 89, 70, 30, 38, portrait);
  ellipse('#503937', 85, 44, 31, 14, portrait);
  ellipse('#503937', 60, 58, 7, 25, portrait);
  ellipse('#3d302f', 79, 70, 2.5, 3.1, portrait);
  ellipse('#3d302f', 101, 70, 2.5, 3.1, portrait);
  ellipse('#bd615e', 91, 84, 9, 4, portrait);
  ellipse('#e08877', 72, 82, 5, 3, portrait);
  ellipse('#e08877', 108, 82, 5, 3, portrait);
  capybara(132, 150, 0, 0, .77, characters[0], portrait);
}

function renderMap() {
  const art = $('map-art').getContext('2d');
  art.fillStyle = '#b7e1bf';
  art.fillRect(0, 0, 560, 290);
  ellipse('#9bcb91', 276, 214, 257, 75, art);
  ellipse('#80c6c4', 281, 116, 90, 53, art);
  ellipse('#d4e4a5', 55, 220, 61, 33, art);
  ellipse('#a2cc91', 521, 213, 61, 40, art);
  art.strokeStyle = '#fff0c5';
  art.lineWidth = 15;
  art.lineCap = 'round';

  for (const node of mapNodes) {
    const parent = mapNodes.find(entry => entry.id === node.from);
    if (parent) {
      art.beginPath();
      art.moveTo(parent.x, parent.y);
      art.bezierCurveTo(parent.x, node.y, node.x, parent.y, node.x, node.y);
      art.stroke();
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-node';
    button.dataset.world = node.id;
    button.style.left = 100 * node.x / 560 + '%';
    button.style.top = 100 * node.y / 290 + '%';
    button.addEventListener('click', () => selectWorld(node.id));
    $('map').append(button);
  }
}

function canPlayWorld(node) {
  return Boolean(worlds[node.id]) &&
    (!node.from || progressRecords.get(node.from)?.best === 100);
}

function selectWorld(id) {
  mapSelection = id;
  const node = mapNodes.find(entry => entry.id === id);
  const playable = canPlayWorld(node);
  const record = progressRecords.get(id) || emptyRecord;
  for (const button of $('map').querySelectorAll('button')) {
    const option = mapNodes.find(entry => entry.id === button.dataset.world);
    button.textContent = (canPlayWorld(option) ? option.icon : '🔒') + ' ' + option.name;
    button.setAttribute('aria-pressed', String(option.id === id));
  }
  $('world-name').textContent = node.name;
  let detail = 'Kommer senere';
  if (playable) {
    detail = record.normal ? 'Normalmodus fullført' : 'Best ' + record.best + ' %';
  } else if (worlds[id]) {
    const prerequisite = mapNodes.find(entry => entry.id === node.from);
    detail = 'Fullfør ' + prerequisite.name + ' i valgfri modus';
  }
  $('world-detail').textContent = node.difficulty + ' · ' + detail;
  $('play').hidden = $('practice').hidden = !playable;
}

function openGame() {
  newUnlocks = [];
  $('lobby').hidden = true;
  $('stage').hidden = false;
  $('controls').hidden = false;
}

function openLobby() {
  $('lobby').hidden = false;
  $('stage').hidden = true;
  $('controls').hidden = true;
  renderCharacters();
  selectWorld(activeWorldId);
  $('map').querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
}

function updateSoundButton() {
  $('sound').textContent = soundOn ? 'Lyd på' : 'Lyd av';
  $('sound').setAttribute('aria-pressed', String(soundOn));
}

function enableAudio() {
  if (!soundOn) return;
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) return;
  audio ||= new AudioEngine();
  if (audio.state === 'suspended') audio.resume().catch(() => {});
  melodyTime = audio.currentTime;
}

function tone(pitch, time, duration, volume, type = 'sine') {
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
  gain.gain.setValueAtTime(.001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + .016);
  gain.gain.exponentialRampToValueAtTime(.001, time + duration);
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

const melody = [72, 76, 79, 76, 74, 77, 81, 77, 76, 79, 84, 79, 74, 77, 79, 67];
const bass = [48, 50, 52, 55];
function updateMusic() {
  if (!soundOn || audio?.state !== 'running' || document.hidden || state !== 'running') return;
  if (audio.currentTime < melodyTime) return;
  melodyTime = audio.currentTime + .015;
  tone(melody[noteIndex], melodyTime, .19, .033, 'triangle');
  if (noteIndex % 4 === 0) tone(bass[noteIndex / 4], melodyTime, .49, .055);
  noteIndex = (noteIndex + 1) % melody.length;
  melodyTime += .22;
}

function soundEffect(effect) {
  if (!soundOn || audio?.state !== 'running') return;
  const notes = { jump: [81], crash: [46], checkpoint: [76, 81], win: [72, 76, 79, 84] };
  notes[effect].forEach((pitch, index) => tone(pitch, audio.currentTime + index * .105, .14, .06));
}

$('play').addEventListener('click', () => start('normal', mapSelection));
$('practice').addEventListener('click', () => start('practice', mapSelection));
$('sound').addEventListener('click', () => {
  soundOn = !soundOn;
  if (soundOn) enableAudio();
  else if (audio?.state === 'running') audio.suspend().catch(() => {});
  updateSoundButton();
  saveGame();
});
window.addEventListener('pagehide', saveGame);
drawPortrait();
renderCharacters();
renderMap();
selectWorld(activeWorldId);
updateSoundButton();
