'use strict';

const localPlayersKey = 'malene-local-players';
const legacyPlayerNameKey = 'malene-local-player-name';
const welcomeDialog = document.getElementById('welcome-dialog');
const playerNameInput = document.getElementById('player-name');
const welcomeTitle = document.getElementById('welcome-title');
const localPlayerSelect = document.getElementById('local-player');
const copyProgressLabel = document.getElementById('copy-player-progress-label');
const deletePlayerDialog = document.getElementById('delete-player-dialog');
const deletePlayerButton = document.getElementById('delete-player');
let targetPlayerId;
const copyProgressControl = document.getElementById('copy-player-progress');
let localPlayers = [];
let currentPlayerId = null;

try {
  const stored = JSON.parse(localStorage.getItem(localPlayersKey));
  if (Array.isArray(stored?.players)) {
    localPlayers = stored.players;
    currentPlayerId = stored.active === '' || localPlayers.some(player => player.id === stored.active)
      ? stored.active : null;
  }
} catch { /* Play can continue without saved preferences. */ }

function newLocalPlayer(name, progress = {}) {
  const id = String(1 + Math.max(0, ...localPlayers.map(player => Number(player.id) || 0)));
  const player = {id, name, records: progress.records || {}, characterId: progress.characterId};
  localPlayers.push(player);
  return player;
}

function getLocalPlayer(guestData) {
  if (currentPlayerId === null) {
    try {
      const previousName = localStorage.getItem(legacyPlayerNameKey);
      if (previousName !== null) {
        currentPlayerId = previousName ? newLocalPlayer(previousName, guestData).id : '';
        storeLocalPlayers();
      }
    } catch { /* The name dialog is still available. */ }
  }
  return localPlayers.find(player => player.id === currentPlayerId) || guestData;
}

function storeLocalPlayers() {
  try { localStorage.setItem(localPlayersKey, JSON.stringify({players:localPlayers, active:currentPlayerId})); }
  catch { /* Keep profiles for this visit if storage is unavailable. */ }
}

function saveNamedPlayerProgress(records, characterId) {
  const player = localPlayers.find(entry => entry.id === currentPlayerId);
  if (!player) return false;
  player.records = records;
  player.characterId = characterId;
  storeLocalPlayers();
  return true;
}

function updatePlayerPicker() {
  const player = localPlayers.find(entry => entry.id === currentPlayerId);
  welcomeTitle.textContent = player ? 'Hei, ' + player.name + '!' : 'Velkommen!';
  localPlayerSelect.replaceChildren(new Option('Gjest', ''), ...localPlayers.map(entry => new Option(entry.name, entry.id)));
  localPlayerSelect.value = currentPlayerId || '';
  deletePlayerButton.hidden = !player;
}

function chooseLocalPlayer(id) {
  saveGame();
  currentPlayerId = id;
  storeLocalPlayers();
  applyLocalPlayer(getLocalPlayer(saved));
  updatePlayerPicker();
}

function confirmPlayerName() {
  const name = playerNameInput.value.trim();
  if (!name) {
    playerNameInput.value = '';
    playerNameInput.reportValidity();
    return;
  }
  const existing = localPlayers.find(entry => entry.name.toLocaleLowerCase('nb-NO') === name.toLocaleLowerCase('nb-NO'));
  const player = existing || newLocalPlayer(name, (!copyProgressLabel.hidden && copyProgressControl.checked) ? saved : {});
  chooseLocalPlayer(player.id);
  welcomeDialog.close();
}

function askPlayerName() {
  playerNameInput.value = '';
  copyProgressLabel.hidden = !Object.values(saved.records || {}).some(record => record.best > 0);
  copyProgressControl.checked = false;
  welcomeDialog.showModal();
}

function playWithoutName() {
  chooseLocalPlayer('');
  welcomeDialog.close();
}

playerNameInput.required = true;
document.getElementById('welcome-form').addEventListener('submit', event => {
  event.preventDefault();
  confirmPlayerName();
});
document.getElementById('skip-name').addEventListener('click', playWithoutName);
welcomeDialog.addEventListener('cancel', event => {
  if (currentPlayerId === null) {
    event.preventDefault();
    playWithoutName();
  }
});
document.getElementById('change-name').addEventListener('click', askPlayerName);
deletePlayerButton.addEventListener('click', () => {
  const player = localPlayers.find(entry => entry.id === currentPlayerId);
  if (!player) return;
  targetPlayerId = player.id;
  deletePlayerDialog.returnValue = 'cancel';
  document.getElementById('delete-player-message').textContent =
    'Slette ' + player.name + ' og fremgangen til denne spilleren fra enheten? Dette kan ikke angres.';
  deletePlayerDialog.showModal();
});
deletePlayerDialog.addEventListener('close', () => {
  if (deletePlayerDialog.returnValue !== 'delete' || currentPlayerId !== targetPlayerId) return;
  localPlayers = localPlayers.filter(player => player.id !== targetPlayerId);
  // Switch without saving the deleted progress over the guest record.
  currentPlayerId = '';
  storeLocalPlayers();
  applyLocalPlayer(saved);
  updatePlayerPicker();
  localPlayerSelect.focus();
});
localPlayerSelect.addEventListener('change', () => chooseLocalPlayer(localPlayerSelect.value));
document.addEventListener('DOMContentLoaded', () => {
  updatePlayerPicker();
  if (currentPlayerId === null) askPlayerName();
});
