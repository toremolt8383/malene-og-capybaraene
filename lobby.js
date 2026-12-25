'use strict';

const $ = id => document.getElementById(id);
const storageKey = 'malene-capybaraene-v1';
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // The game also works when browser storage is unavailable.
}
const progressRecords = new Map();
function restoreLocalProgress(records) {
  progressRecords.clear();
  for (const [id, record] of Object.entries(records || {})) {
    const normalized = {best: Math.max(0, Math.min(100, Number(record?.best) || 0)), normal: record?.normal === true};
    if (record?.easy === true) normalized.easy = true;
    if (Array.isArray(record?.stars)) {
      normalized.stars = [...new Set(record.stars.filter(index => Number.isInteger(index) && index >= 0 &&
        index < (worlds[id]?.rings?.length || 0)))];
    }
    if (Array.isArray(record?.coins)) {
      normalized.coins = [...new Set(record.coins.filter(index => Number.isInteger(index) &&
        index >= 0 && index < (worlds[id]?.coins?.length || 0)))];
    }
    for (const mode of ['normal', 'easy']) {
      const attempts = record?.attempts?.[mode];
      if (Number.isSafeInteger(attempts) && attempts > 0) {
        (normalized.attempts ||= {})[mode] = attempts;
      }
    }
    progressRecords.set(id, normalized);
  }
}
const initialPlayer = getLocalPlayer(saved);
restoreLocalProgress(initialPlayer.records);
const emptyRecord = { best: 0, normal: false };
let characterId = initialPlayer.characterId;
const soundPreferences = {
  music: saved.musicOn ?? (saved.soundOn !== false),
  effects: saved.effectsOn ?? (saved.soundOn !== false),
};
let activeWorldId = 'valley';
let mapSelection = activeWorldId;
let shownRegion;
let newUnlocks = [];
let audio;
const audioChannels = {};
let melodyTime = 0;
let noteIndex = 0;

function saveGame() {
  const records = Object.fromEntries(progressRecords);
  if (!saveNamedPlayerProgress(records, characterId)) {
    saved.records = records;
    saved.characterId = characterId;
  }
  saved.musicOn = soundPreferences.music;
  saved.effectsOn = soundPreferences.effects;
  try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
  catch { /* A browser can deny local storage. */ }
}

function applyLocalPlayer(player) {
  restoreLocalProgress(player.records);
  characterId = player.characterId;
  activeWorldId = 'valley';
  renderCharacters();
  selectWorld(activeWorldId);
}

function available(character) {
  if (character.world) return hasFinishedWorld(character.world);
  return !character.unlock || character.unlock(progressRecords.get('valley') || emptyRecord);
}

function selectedCharacter() {
  return characters.find(character => character.id === characterId && available(character)) || characters[0];
}

function recordProgress(percent) {
  const current = progressRecords.get(activeWorldId) || emptyRecord;
  const best = Math.max(current.best, percent);
  const normal = current.normal || (percent === 100 && mode === 'normal');
  const easy = current.easy === true || (percent === 100 && mode === 'easy');
  const easyChanged = easy !== (current.easy === true);
  if (best === current.best && normal === current.normal && !easyChanged) return;

  const previouslyLocked = characters.filter(character => !available(character));
  progressRecords.set(activeWorldId, {...current, best, normal, ...(easy ? {easy: true} : {})});
  const unlocked = previouslyLocked.filter(available).map(character => character.name);
  if (unlocked.length) {
    newUnlocks.push(...unlocked);
    $('unlock-status').textContent = 'Ny figur: ' + unlocked.join(', ');
    if (percent < 100) notice('Ny figur: ' + unlocked.join(', '), 1.35);
  }
  if (unlocked.length || best % 5 === 0 || normal !== current.normal || easyChanged) saveGame();
}

function ringStarsFor(id) {
  return progressRecords.get(id)?.stars || [];
}

function earnRingStar(id, index) {
  const record = progressRecords.get(id) || emptyRecord;
  const stars = ringStarsFor(id);
  if (stars.includes(index)) return false;
  progressRecords.set(id, {...record, stars: [...stars, index]});
  saveGame();
  return true;
}

function coinsFor(id) {
  return progressRecords.get(id)?.coins || [];
}

function earnCoin(id, index) {
  const record = progressRecords.get(id) || emptyRecord;
  const coins = coinsFor(id);
  if (coins.includes(index)) return false;
  progressRecords.set(id, {...record, coins: [...coins, index]});
  saveGame();
  return true;
}

function recordActionFinish(id, mode, attempts) {
  const record = progressRecords.get(id) || emptyRecord;
  if (attempts >= (record.attempts?.[mode] || Infinity)) return;
  progressRecords.set(id, {...record, attempts: {...record.attempts, [mode]: attempts}});
  saveGame();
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

function renderMap(region) {
  shownRegion = region;
  const nodes = mapNodes.filter(node => (node.region || 'original') === region);
  const map = $('map');
  for (const oldNode of map.querySelectorAll('button')) oldNode.remove();
  const art = $('map-art').getContext('2d');
  const water = art.createLinearGradient(0, 0, 0, 290);
  water.addColorStop(0, '#a0d7d0');
  water.addColorStop(1, '#6bb5b8');
  art.fillStyle = water;
  art.fillRect(0, 0, 560, 290);
  for (let i = 0; i < 24; i++) {
    ellipse('#b8e3d5', (i * 71) % 560, 16 + (i * 41) % 264, 9, 1.3, art);
  }

  art.strokeStyle = '#ffedd1';
  art.lineWidth = 8;
  art.lineCap = 'round';
  art.setLineDash([6, 9]);
  for (const node of nodes) {
    const parent = nodes.find(entry => entry.id === node.from);
    if (!parent) continue;
    art.beginPath();
    art.moveTo(parent.x, parent.y);
    art.bezierCurveTo(parent.x, node.y, node.x, parent.y, node.x, node.y);
    art.stroke();
  }
  art.setLineDash([]);

  for (const node of nodes) {
    const landscape = landscapes[worlds[node.id]?.theme || node.id];
    if (landscape) {
      ellipse('#f7e4bc', node.x, node.y + 4, 52, 22, art);
      ellipse(landscape.turf, node.x, node.y + 1, 47, 16, art);
      art.save();
      art.translate(node.x, node.y - 2);
      art.scale(.31, .31);
      landscape.landmark(art, 0, -16);
      art.restore();
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-node';
    button.dataset.world = node.id;
    button.style.left = 100 * node.x / 560 + '%';
    button.style.top = 100 * node.y / 290 + '%';
    button.addEventListener('click', () => selectWorld(node.id));
    map.append(button);
  }
}

function hasFinishedWorld(id) {
  const node = mapNodes.find(entry => entry.id === id);
  const record = progressRecords.get(id);
  // Before the tutorial existed, a recorded completion opened the original route.
  return record?.normal === true || record?.easy === true || (!node.region && record?.best === 100);
}

function canEnterRegion(region) {
  if (region === 'storm') return stormRequirements.every(hasFinishedWorld);
  const {from} = mapRegions.find(entry => entry.id === region);
  return !from || hasFinishedWorld(from);
}

function updateRegionControls(region) {
  for (const entry of mapRegions) {
    const button = $('region-' + entry.id);
    button.disabled = !canEnterRegion(entry.id);
    button.textContent = (button.disabled ? '🔒 ' : '') + entry.name;
    button.setAttribute('aria-pressed', String(region === entry.id));
  }
  const description = $('region-description');
  if (region === 'storm') {
    description.textContent = 'Ett forsøk om gangen. Krasjer du, starter du banen på nytt.';
    return;
  }
  const nextLocked = mapRegions.find(entry => !canEnterRegion(entry.id));
  if (nextLocked?.id === 'storm') {
    const missing = stormRequirements.filter(id => !hasFinishedWorld(id));
    description.textContent = missing.length === 1
      ? 'Fullfør ' + worlds[missing[0]].name + ' for å åpne Stormøyene.'
      : 'Fullfør alle banene for å åpne Stormøyene. Du mangler ' + missing.length + ' baner.';
    return;
  }
  description.textContent = nextLocked
    ? 'Fullfør ' + worlds[nextLocked.from].name + ' for å åpne ' + nextLocked.name + '.' : '';
}

function canPlayWorld(node) {
  return Boolean(worlds[node.id]) && canEnterRegion(node.region || 'original') &&
    (!node.from || hasFinishedWorld(node.from));
}

function completionLabel(record, id) {
  if (worlds[id].challenge && record?.normal) return 'Fullført på vanskelig';
  if (record?.normal && record.easy) return 'Fullført på lett og normal';
  if (record?.normal) return 'Fullført på normal';
  if (record?.easy) return 'Fullført på lett';
  if (record?.best === 100) return 'Fullført';
  return '';
}

function selectWorld(id) {
  let node = mapNodes.find(entry => entry.id === id);
  if (!node || !canEnterRegion(node.region || 'original')) {
    node = mapNodes.find(entry => entry.id === 'valley');
  }
  id = mapSelection = node.id;
  const region = node.region || 'original';
  updateRegionControls(region);
  if (shownRegion !== region) renderMap(region);
  const playable = canPlayWorld(node);
  const record = progressRecords.get(id) || emptyRecord;
  for (const button of $('map').querySelectorAll('button')) {
    const option = mapNodes.find(entry => entry.id === button.dataset.world);
    button.textContent = (canPlayWorld(option) ? option.icon : '🔒') + ' ' + option.name;
    const completion = completionLabel(progressRecords.get(option.id), option.id);
    button.title = completion;
    button.classList.toggle('completed', Boolean(completion));
    button.setAttribute('aria-label', completion ? option.name + ', ' + completion.toLowerCase() : button.textContent);
    button.setAttribute('aria-pressed', String(option.id === id));
  }
  $('world-name').textContent = node.name;
  let detail = 'Kommer senere';
  if (playable) {
    detail = completionLabel(record, id) || 'Best ' + record.best + ' %';
    const rings = worlds[id].rings;
    if (rings?.length) detail += ' · ⭐ ' + ringStarsFor(id).length + '/' + rings.length;
    if (worlds[id].coins) detail += ' · 🪙 ' + coinsFor(id).length + '/' + worlds[id].coins.length;
    for (const [mode, label] of [['normal', 'Normal'], ['easy', 'Lett']]) {
      if (record.attempts?.[mode]) detail += ' · ' + label + ' ' + record.attempts[mode] + ' forsøk';
    }
  } else if (worlds[id]) {
    const prerequisite = mapNodes.find(entry => entry.id === node.from);
    detail = 'Fullfør ' + prerequisite.name + ' for å åpne banen';
  }
  $('world-detail').textContent = node.difficulty + ' · ' + detail;
  $('play-easy').hidden = Boolean(worlds[id].challenge);
  $('play').textContent = worlds[id].challenge ? 'Spill · Vanskelig' : 'Spill · Normal';
  $('play').parentElement.hidden = !playable;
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
  selectWorld(activeWorldId === 'training' ? mapSelection : activeWorldId);
  $('map').querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
}

function enableAudio() {
  if (!soundPreferences.music && !soundPreferences.effects) return;
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) return;
  if (!audio) {
    audio = new AudioEngine();
    for (const channel of Object.keys(soundPreferences)) {
      audioChannels[channel] = audio.createGain();
      audioChannels[channel].gain.value = Number(soundPreferences[channel]);
      audioChannels[channel].connect(audio.destination);
    }
    melodyTime = audio.currentTime;
  }
  if (audio.state !== 'running') audio.resume().catch(() => {});
}

function updateAudioButton(channel) {
  const button = $(channel + '-toggle');
  const enabled = soundPreferences[channel];
  button.querySelector('span').textContent = enabled ? 'på' : 'av';
  button.setAttribute('aria-pressed', String(enabled));
}

function tone(channel, pitch, time, duration, volume, type = 'sine') {
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
  gain.gain.setValueAtTime(.001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + .016);
  gain.gain.exponentialRampToValueAtTime(.001, time + duration);
  oscillator.connect(gain);
  gain.connect(audioChannels[channel]);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

const melody = [72, 76, 79, 76, 74, 77, 81, 77, 76, 79, 84, 79, 74, 77, 79, 67];
const bass = [48, 50, 52, 55];
// Jingle Bells, played with a soft bell tone and a simple bass.
const christmasMelody = [
  76, 76, 76, 0, 76, 76, 76, 0, 76, 79, 72, 74, 76, 0, 0, 0,
  77, 77, 77, 77, 77, 76, 76, 76, 76, 74, 74, 76, 74, 0, 79, 0,
  76, 76, 76, 0, 76, 76, 76, 0, 76, 79, 72, 74, 76, 0, 0, 0,
  77, 77, 77, 77, 77, 76, 76, 76, 79, 79, 77, 74, 72, 0, 0, 0,
];
const christmasBass = [48, 48, 48, 48, 53, 48, 50, 55, 48, 48, 48, 48, 53, 48, 55, 48];
let lastMusicWasChristmas = false;

function updateMusic() {
  if (!soundPreferences.music || audio?.state !== 'running' || document.hidden || state !== 'running') return;
  const christmas = world.theme === 'christmas';
  if (christmas !== lastMusicWasChristmas) {
    noteIndex = 0;
    lastMusicWasChristmas = christmas;
  }
  if (audio.currentTime < melodyTime) return;
  const notes = christmas ? christmasMelody : melody;
  const lowNotes = christmas ? christmasBass : bass;
  melodyTime = audio.currentTime + .015;
  if (notes[noteIndex]) tone('music', notes[noteIndex], melodyTime, christmas ? .29 : .19, .033, 'triangle');
  if (noteIndex % 4 === 0) tone('music', lowNotes[noteIndex / 4], melodyTime, .49, .055);
  noteIndex = (noteIndex + 1) % notes.length;
  melodyTime += christmas ? .245 : .22;
}

function soundEffect(effect) {
  if (!soundPreferences.effects || audio?.state !== 'running') return;
  const notes = {
    balloon: [96, 72], ring: [79, 88], jump: [81], crash: [46], checkpoint: [76, 81],
    win: [72, 76, 79, 84], christmas: [84, 84, 84, 88, 91, 96], sleigh: [88, 91],
  };
  notes[effect].forEach((pitch, index) => tone('effects', pitch, audio.currentTime + index * .105, .14, .06));
}

$('play-easy').addEventListener('click', () => start('easy', mapSelection));
$('play').addEventListener('click', () => start('normal', mapSelection));
$('practice').addEventListener('click', () => start('practice'));
for (const region of mapRegions) {
  const button = document.createElement('button');
  button.id = 'region-' + region.id;
  button.type = 'button';
  button.setAttribute('aria-describedby', 'region-description');
  button.addEventListener('click', () => selectWorld(region.first));
  $('map-regions').append(button);
}
for (const channel of Object.keys(soundPreferences)) {
  updateAudioButton(channel);
  $(channel + '-toggle').addEventListener('click', () => {
    soundPreferences[channel] = !soundPreferences[channel];
    if (soundPreferences[channel]) enableAudio();
    if (audioChannels[channel]) {
      audioChannels[channel].gain.value = Number(soundPreferences[channel]);
    }
    updateAudioButton(channel);
    saveGame();
  });
}
window.addEventListener('pagehide', saveGame);
drawPortrait();
renderCharacters();
selectWorld(activeWorldId);
