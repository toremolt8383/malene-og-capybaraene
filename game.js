'use strict';

const canvas = document.querySelector('#valley');
const ctx = canvas.getContext('2d');
const width = canvas.width;
const height = canvas.height;
const ground = 380;
const viewPlayerX = 205;
const gravity = 1850;
const jumpSpeed = 495;
const step = 1 / 120;
const ui = Object.fromEntries(
  ['stage', 'jump', 'hud', 'menu', 'progress', 'percent', 'panel', 'message', 'next-prompt', 'next-world', 'again', 'return-map', 'notice']
    .map(id => [id, document.getElementById(id)])
);

let world = worlds.valley;
let state = 'menu';
let nextWorld = null;
let mode = 'normal';
let runner;
let checkpoint;
let attempts;
let heldKey = false;
let heldPointer = null;
let heldTouch = null;
let jumpBuffer = 0;
let elapsed = 0;
let noticeUntil = 0;
let previousFrame;
let accumulator = 0;
let lastPercent = -1;

function resetRunner(x = 0) {
  runner = { x, y: ground, vy: 0, grounded: true, angle: 0, rotation: 0 };
  jumpBuffer = 0;
}
resetRunner();

function clearInput() {
  heldKey = false;
  heldPointer = null;
  heldTouch = null;
  jumpBuffer = 0;
}

function notice(message, seconds) {
  ui.notice.textContent = message;
  noticeUntil = elapsed + seconds;
}

function updateProgress() {
  const percent = state === 'won' ? 100 : Math.floor(100 * runner.x / world.length);
  if (state === 'running' || state === 'won') recordProgress(percent);
  if (percent === lastPercent) return;
  lastPercent = percent;
  ui.percent.textContent = percent + ' %';
  ui.progress.value = percent;
}

function start(selectedMode, selectedId = activeWorldId) {
  const node = mapNodes.find(entry => entry.id === selectedId);
  if (!node || !canPlayWorld(node)) return;
  activeWorldId = selectedId;
  world = worlds[selectedId];
  document.documentElement.classList.add('playing');
  openGame();
  ui.stage.setAttribute('aria-label', world.name);
  enableAudio();
  mode = selectedMode;
  state = 'running';
  clearGameSelection();
  checkpoint = 0;
  attempts = 1;
  clearInput();
  resetRunner();
  ui.panel.hidden = true;
  ui.jump.hidden = false;
  ui.hud.hidden = false;
  ui.jump.focus({ preventScroll: true });
  notice(mode === 'practice' ? 'Øvingsmodus' : 'Klar, ferdig, hopp!', 1.35);
  updateProgress();
}

function showMenu(won = false) {
  state = won ? 'won' : 'menu';
  clearInput();
  ui.jump.hidden = true;
  ui.panel.hidden = false;
  ui.hud.hidden = !won;
  ui.notice.textContent = '';
  updateProgress();
  if (won) {
    ui.message.textContent = attempts === 1 ? 'I mål på første forsøk!' : 'I mål etter ' + attempts + ' forsøk!';
    if (newUnlocks.length) ui.message.textContent += ' Ny figur: ' + newUnlocks.join(', ') + '!';
    nextWorld = mapNodes.find(node => node.from === activeWorldId && canPlayWorld(node));
    ui['next-prompt'].hidden = ui['next-world'].hidden = !nextWorld;
    ui['next-prompt'].textContent = nextWorld ? 'Vil du videre til ' + nextWorld.name + '?' : '';
    ui.again.classList.toggle('primary', !nextWorld);
    (nextWorld ? ui['next-world'] : ui.again).focus({ preventScroll: true });
    soundEffect('win');
  } else {
    saveGame();
    resetRunner();
    document.documentElement.classList.remove('playing');
    openLobby();
  }
}

function crash() {
  state = 'retry';
  soundEffect('crash');
  clearInput();
  notice('Nytt forsøk', 0.62);
}

function simulate(dt) {
  elapsed += dt;
  if (noticeUntil <= elapsed) {
    if (ui.notice.textContent) ui.notice.textContent = '';
    if (state === 'retry') {
      attempts++;
      resetRunner(checkpoint);
      state = 'running';
      updateProgress();
      return;
    }
  }
  if (state !== 'running') return;

  if (runner.grounded && (heldKey || heldPointer !== null || heldTouch !== null || jumpBuffer > 0)) {
    runner.vy = -jumpSpeed;
    soundEffect('jump');
    runner.grounded = false;
    runner.rotation = 0;
    jumpBuffer = 0;
  }
  jumpBuffer = Math.max(0, jumpBuffer - dt);

  const previousY = runner.y;
  runner.x += world.speed * dt;
  runner.vy += gravity * dt;
  runner.y += runner.vy * dt;
  runner.grounded = false;

  // The same compact hitbox is used throughout the visual rotation.
  const left = runner.x - 15;
  const right = runner.x + 15;
  for (const [x, size, rise] of world.blocks) {
    if (right <= x || left >= x + size) continue;
    const top = ground - rise;
    if (runner.y < top) continue;
    if (previousY <= top && runner.vy >= 0) {
      runner.y = top;
      runner.vy = 0;
      runner.grounded = true;
    } else if (runner.y > top) {
      crash();
      return;
    }
  }
  if (runner.y >= ground) {
    runner.y = ground;
    runner.vy = 0;
    runner.grounded = true;
  }

  for (const [x, size] of world.spikes) {
    if (right <= x || left >= x + size) continue;
    const center = x + size / 2;
    const closestX = Math.min(right, Math.max(center, left));
    const rise = 36 * (1 - Math.abs(closestX - center) / (size / 2));
    if (runner.y > ground - rise + 4) {
      crash();
      return;
    }
  }

  if (runner.grounded) {
    runner.angle = 0;
  } else {
    runner.rotation += dt * 2 * Math.PI / (2 * jumpSpeed / gravity);
    runner.angle = runner.rotation;
  }

  if (mode === 'practice') {
    for (const mark of world.checkpoints) {
      if (mark > checkpoint && runner.x >= mark) {
        checkpoint = mark;
        notice('Kontrollpunkt!', 1);
        soundEffect('checkpoint');
      }
    }
  }
  if (runner.x >= world.length) {
    showMenu(true);
    return;
  }
  updateProgress();
}

function shape(color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.closePath();
  ctx.fill();
}

function ellipse(color, x, y, rx, ry, target = ctx) {
  target.fillStyle = color;
  target.beginPath();
  target.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  target.fill();
}

function rounded(color, x, y, w, h, radius, target = ctx) {
  target.fillStyle = color;
  target.beginPath();
  target.roundRect(x, y, w, h, radius);
  target.fill();
}

function palm(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  shape('#866544', [[-8, 0], [5, 0], [12, -104], [3, -111]]);
  for (const angle of [-1.2, -.68, -.15, .4, .95]) {
    ctx.save();
    ctx.translate(9, -103);
    ctx.rotate(angle);
    ellipse('#287e63', 0, -27, 10, 34);
    ctx.restore();
  }
  ellipse('#ffbd50', 2, -96, 7, 7);
  ellipse('#f39a42', 13, -92, 6, 6);
  ctx.restore();
}

function beachScenery(camera) {
  ctx.fillStyle = '#55b8ca';
  ctx.fillRect(0, 225, width, ground - 225);
  ctx.fillStyle = '#76cbd0';
  ctx.fillRect(0, 292, width, ground - 292);

  for (let i = -1; i < 9; i++) {
    const x = i * 143 - (camera * .21 % 143);
    rounded('#c8f1e6', x, 271 + (i % 3) * 24, 40, 3, 1);
    rounded('#9fe3dc', x + 79, 321, 22, 3, 1);
  }
  ellipse('#f7d493', 548, ground + 29, 675, 70);
  ellipse('#fff0cc', 570, ground + 33, 685, 53);
}

function backdrop(camera) {
  const onBeach = world.theme === 'beach';
  const sky = ctx.createLinearGradient(0, 0, 0, ground);
  sky.addColorStop(0, onBeach ? '#86d8ef' : '#8ddbd9');
  sky.addColorStop(1, onBeach ? '#edfcf4' : '#e5f4c3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  ellipse('#fff0a6', 775, 90, 53, 53);
  for (let i = -1; i < 5; i++) {
    const x = i * 280 + 50 - (camera * .12 % 280);
    const y = 90 + (i % 3) * 32;
    ellipse('#fffaf0', x, y, 48, 12);
    ellipse('#fffaf0', x - 7, y - 9, 25, 15);
  }
  if (onBeach) {
    beachScenery(camera);
  } else {
    for (let i = -1; i < 5; i++) {
      const x = i * 290 - (camera * .23 % 290);
      ellipse('#85c79e', x + 140, 365, 190, 116);
      ellipse('#65ae83', x + 35, 387, 140, 81);
    }
    ellipse('#79cfc8', 600 - (camera * .17 % 160), 368, 260, 31);
  }
  for (let i = -1; i < 5; i++) {
    const x = i * 270 + 90 - (camera * .47 % 270);
    palm(x, ground, .76 + (i % 2) * .23);
  }
  ctx.fillStyle = onBeach ? '#ca9866' : '#285f4d';
  ctx.fillRect(0, ground, width, height - ground);
  ctx.fillStyle = onBeach ? '#ffe7ad' : '#9ac65f';
  ctx.fillRect(0, ground, width, 9);
  ctx.fillStyle = onBeach ? '#e8bc86' : '#397e5d';
  ctx.fillRect(0, ground + 9, width, 18);
  for (let i = 0; i < 26; i++) {
    const x = i * 41 - (camera % 41);
    rounded(onBeach ? '#f3cc96' : '#5d9471', x, 428 + i % 3 * 9, 15, 4, 2);
  }
}

function capybara(x, foot, angle, stride, scale = 1, figure = selectedCharacter(), target = ctx) {
  const oval = (...args) => ellipse(...args, target);
  const rect = (...args) => rounded(...args, target);
  target.save();
  target.translate(x, foot - 23 * scale);
  target.rotate(angle);
  target.scale(scale, scale);
  for (let i = 0; i < 4; i++) {
    const legX = [-20, 11, -12, 20][i];
    const swing = Math.sin(stride + (i % 2) * Math.PI) * 5;
    const color = i < 2 ? '#754730' : '#95613e';
    rect(color, legX + swing, 8, 9, 15, 4);
  }
  rect('#754730', -29, -18, 59, 35, 15);
  rect(figure.fur, -28, -18, 56, 32, 14);
  rect('#a97147', 6, -26, 29, 39, 12);
  rect(figure.face, 7, -25, 27, 35, 11);
  rect('#805239', 9, -31, 8, 13, 4);
  rect('#865538', 23, -29, 7, 10, 4);
  oval('#352921', 25, -13, 2.5, 3.5);
  oval('#f1bb85', 26, 1, 8, 6);
  oval('#51362a', 32, -2, 3.4, 3);
  if (figure.id === 'cool') {
    rect('#213240', 16, -17, 18, 8, 2);
  } else {
    target.font = '19px system-ui';
    target.textAlign = 'center';
    target.fillText(figure.icon, -4, -21);
  }
  target.restore();
}

function drawLevel(camera) {
  if (mode === 'practice') {
    for (const mark of world.checkpoints) {
      const x = mark - camera;
      if (x < -40 || x > width + 40) continue;
      rounded('#fff8df', x, ground - 63, 4, 63, 2);
      shape(mark <= checkpoint ? '#ffcb62' : '#f5f1c9', [[x + 3, ground - 62], [x + 40, ground - 49], [x + 3, ground - 36]]);
    }
  }
  for (const [x, size, rise] of world.blocks) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    rounded('#214f48', left, ground - rise, size, rise, 3);
    rounded('#3c8d76', left + 3, ground - rise + 3, size - 6, rise - 6, 3);
    rounded('#d8ec9d', left + 3, ground - rise + 3, size - 6, 7, 2);
  }
  for (const [x, size] of world.spikes) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    shape('#733c49', [[left, ground], [left + size / 2, ground - 36], [left + size, ground]]);
    shape('#fa9b79', [[left + 7, ground - 4], [left + size / 2, ground - 28], [left + size * .67, ground - 4]]);
  }
  const finish = world.length - camera;
  if (finish <= width + 60 && finish >= -60) {
    for (const post of [finish - 40, finish + 40]) {
      rounded('#35594a', post - 4, ground - 120, 8, 120, 4);
    }
    rounded('#ffcf64', finish - 46, ground - 122, 92, 33, 8);
    ctx.fillStyle = '#223e34';
    ctx.font = '900 19px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('MÅL', finish, ground - 99);
  }
}

function draw() {
  const camera = runner.x - viewPlayerX;
  backdrop(camera);
  drawLevel(camera);
  if (state !== 'retry') {
    capybara(viewPlayerX, runner.y, runner.angle, runner.grounded ? runner.x / 12 : 0);
  } else {
    for (let i = 0; i < 7; i++) {
      const offset = (0.65 - (noticeUntil - elapsed)) * 86;
      const angle = Math.PI * (1 + i / 6);
      ellipse(i % 2 ? '#ffb267' : '#fff2ae', viewPlayerX + Math.cos(angle) * offset,
        runner.y - 17 + Math.sin(angle) * offset, 4, 4);
    }
  }
}

function frame(timestamp) {
  if (previousFrame === undefined) previousFrame = timestamp;
  accumulator += Math.min((timestamp - previousFrame) / 1000, .08);
  previousFrame = timestamp;
  while (accumulator >= step) {
    simulate(step);
    accumulator -= step;
  }
  if (state !== 'menu') {
    // WebKit can retain a range without firing selectionchange during a hold.
    clearGameSelection();
    draw();
  }
  updateMusic();
  requestAnimationFrame(frame);
}

ui['next-world'].addEventListener('click', () => {
  if (state === 'won' && nextWorld) start(mode, nextWorld.id);
});
ui.again.addEventListener('click', () => start(mode));
ui['return-map'].addEventListener('click', () => showMenu());
ui.menu.addEventListener('click', () => showMenu());
// Safari can extend a selection from the sound button across the canvas.
function clearGameSelection() {
  const selection = window.getSelection();
  if (selection && !selection.isCollapsed) selection.removeAllRanges();
}

for (const name of ['contextmenu', 'selectstart']) {
  document.addEventListener(name, event => {
    if (state !== 'menu') event.preventDefault();
  }, true);
}

// Cancel native touch gestures at their source. Canceling pointerdown alone
// does not suppress all long-press gestures in Safari.
ui.jump.addEventListener('touchstart', event => {
  event.preventDefault();
  if (state !== 'running' || heldTouch !== null) return;
  heldTouch = event.changedTouches[0].identifier;
  jumpBuffer = .12;
}, { passive: false });

ui.jump.addEventListener('touchmove', event => event.preventDefault(), { passive: false });
for (const name of ['touchend', 'touchcancel']) {
  ui.jump.addEventListener(name, event => {
    if (Array.from(event.changedTouches).some(touch => touch.identifier === heldTouch)) {
      heldTouch = null;
    }
  });
}

ui.jump.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch' || event.button !== 0 || heldPointer !== null || state !== 'running') return;
  event.preventDefault();
  ui.jump.setPointerCapture(event.pointerId);
  heldPointer = event.pointerId;
  jumpBuffer = .12;
});
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  ui.jump.addEventListener(name, event => {
    if (event.pointerId === heldPointer) heldPointer = null;
  });
}
ui.jump.addEventListener('click', event => {
  if (event.detail === 0 && state === 'running') jumpBuffer = .12;
});
window.addEventListener('keydown', event => {
  if (event.code === 'Escape' && state !== 'menu') showMenu();
  if (!['Space', 'ArrowUp'].includes(event.code) || (state !== 'running' && state !== 'retry')) return;
  if (event.code === 'Space' && event.target === ui.menu) return;
  event.preventDefault();
  if (state === 'running' && !event.repeat) {
    heldKey = true;
    jumpBuffer = .12;
  }
});
window.addEventListener('keyup', event => {
  if (['Space', 'ArrowUp'].includes(event.code)) heldKey = false;
});
window.addEventListener('blur', clearInput);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearInput();
    saveGame();
  }
  previousFrame = undefined;
  accumulator = 0;
});
requestAnimationFrame(frame);
