'use strict';

const playerNameKey = 'malene-local-player-name';
const welcomeDialog = document.getElementById('welcome-dialog');
const playerNameInput = document.getElementById('player-name');
const welcomeTitle = document.getElementById('welcome-title');
const changeNameButton = document.getElementById('change-name');
let playerName = null;

try { playerName = localStorage.getItem(playerNameKey); }
catch { /* Play can continue without saved preferences. */ }

function updateGreeting() {
  welcomeTitle.textContent = playerName ? 'Hei, ' + playerName + '!' : 'Velkommen!';
  changeNameButton.textContent = playerName ? 'Endre navn' : 'Skriv inn navn';
}

function confirmPlayerName(name) {
  playerName = name.trim();
  try { localStorage.setItem(playerNameKey, playerName); }
  catch { /* Keep the name for the current visit. */ }
  updateGreeting();
  welcomeDialog.close();
}

function askPlayerName() {
  playerNameInput.value = playerName || '';
  welcomeDialog.showModal();
}

document.getElementById('welcome-form').addEventListener('submit', event => {
  event.preventDefault();
  confirmPlayerName(playerNameInput.value);
});
document.getElementById('skip-name').addEventListener('click', () => confirmPlayerName(''));
welcomeDialog.addEventListener('cancel', event => {
  if (playerName === null) {
    event.preventDefault();
    confirmPlayerName('');
  }
});
changeNameButton.addEventListener('click', askPlayerName);

updateGreeting();
if (playerName === null) askPlayerName();
