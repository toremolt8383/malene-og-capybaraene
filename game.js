'use strict';

const canvas = document.querySelector('#valley');
const ctx = canvas.getContext('2d');
const width = canvas.width;
const height = canvas.height;
const ground = 380;
const viewPlayerX = 205;
const gravity = 1850;
const jumpSpeed = 495;
const padHalfWidth = 33;
const runnerHalfWidth = 15;
const jumpBufferDuration = .12;
const step = 1 / 120;
const easyPace = .85;
const ui = Object.fromEntries(
  ['stage', 'jump', 'hud', 'menu', 'progress', 'percent', 'ring-stars', 'coin-count', 'mode-badge', 'panel', 'message', 'next-prompt', 'next-modes', 'next-world', 'next-easy', 'again', 'return-map', 'notice', 'christmas-finale', 'christmas-greeting', 'christmas-map', 'christmas-again']
    .map(id => [id, document.getElementById(id)])
);

let world = worlds.valley;
let state = 'menu';
let nextWorld = null;
const reachedRings = new Set();
let ringFlash;
let confetti = [];
let presentRain = [];
let christmasFinishedAt = 0;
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
  if (mode !== 'practice' && (state === 'running' || state === 'won')) {
    recordProgress(percent);
    recordUsageProgress(activeWorldId, percent);
  }
  if (percent === lastPercent) return;
  lastPercent = percent;
  ui.percent.textContent = percent + ' %';
  ui.progress.value = percent;
}

function start(selectedMode, selectedId = activeWorldId) {
  const practice = selectedMode === 'practice';
  const node = mapNodes.find(entry => entry.id === selectedId);
  if (!practice && (!node || !canPlayWorld(node))) return;
  activeWorldId = practice ? 'training' : selectedId;
  world = worlds[activeWorldId];
  reachedRings.clear();
  ringFlash = undefined;
  confetti = [];
  document.documentElement.classList.add('playing');
  openGame();
  ui.stage.setAttribute('aria-label', world.name);
  enableAudio();
  if (!practice) startUsageSession();
  mode = world.challenge ? 'normal' : selectedMode;
  state = 'running';
  clearGameSelection();
  checkpoint = 0;
  attempts = 1;
  clearInput();
  resetRunner();
  ui.panel.hidden = true;
  ui['christmas-finale'].hidden = true;
  ui.jump.hidden = false;
  ui.hud.hidden = false;
  updateRingStars();
  updateCoinCount();
  ui['mode-badge'].hidden = mode !== 'easy';
  ui.jump.focus({ preventScroll: true });
  if (practice) notice(world.cues[0][1], 3);
  else if (world.challenge) notice(world.hint, 2.6);
  else if (world.theme === 'christmas') {
    notice(world.sleighs.length ? 'Nissen plukker deg opp på sledeholdeplassen!' :
      'Hopp over pakker og sukkertøystenger.', 3);
  }
  else if (world.coins) notice('Rosa ballonger gir kontrollpunkter. Trykk på hopp når du står på en gul trampoline.', 3.5);
  else if (world.balloons) notice('Hopp på ballongene for stjerner og kontrollpunkter.', 2.7);
  else notice('Hopp gjennom en gullring for å aktivere et kontrollpunkt.', 2.7);
  updateProgress();
}

function showMenu(won = false) {
  state = won ? 'won' : 'menu';
  clearInput();
  ui.jump.hidden = true;
  const christmasFinale = won && world.christmasFinale;
  ui.panel.hidden = !won || christmasFinale;
  ui['christmas-finale'].hidden = !christmasFinale;
  ui.hud.hidden = !won || christmasFinale;
  ui.notice.textContent = '';
  updateProgress();
  flushUsage(true);
  if (christmasFinale) {
    christmasFinishedAt = elapsed;
    const playerName = getLocalPlayer(saved).name;
    ui['christmas-greeting'].textContent = playerName ? 'God jul, ' + playerName + '!' : 'God jul!';
    presentRain = makePresentRain();
    ui['christmas-map'].focus({ preventScroll: true });
    soundEffect('christmas');
  } else if (won) {
    if (world.coins) recordActionFinish(activeWorldId, mode, attempts);
    const region = mapRegions.find(({from}) => from === activeWorldId);
    const finalWorld = activeWorldId === 'supernova';
    confetti = makeConfetti(region || finalWorld ? 135 : 78);
    ui.message.textContent = attempts === 1 ? 'I mål på første forsøk!' : 'I mål etter ' + attempts + ' forsøk!';
    if (region) ui.message.textContent += ' ' + region.name + ' er åpent!';
    if (activeWorldId === 'storm-eye') ui.message.textContent += ' Du klarte hele Stormøyene!';
    if (finalWorld) ui.message.textContent += ' Stjernehimmelen er fullført!';
    if (newUnlocks.length) ui.message.textContent += ' Ny figur: ' + newUnlocks.join(', ') + '!';
    nextWorld = mode !== 'practice' && mapNodes.find(node => node.from === activeWorldId && canPlayWorld(node));
    if (mode === 'easy') ui.message.textContent += ' Fullført på lett.';
    if (mode === 'practice') ui.message.textContent = 'Fullført! Velg en vanlig bane på kartet når du er klar.';
    ui['next-prompt'].hidden = ui['next-modes'].hidden = !nextWorld;
    ui['next-easy'].hidden = Boolean(world.challenge);
    ui['next-world'].textContent = world.challenge ? 'Neste · Vanskelig' : 'Neste · Normal';
    ui['next-world'].classList.toggle('primary', mode !== 'easy');
    ui['next-easy'].classList.toggle('primary', mode === 'easy');
    ui['next-prompt'].textContent = nextWorld ? 'Vil du videre til ' + nextWorld.name + '?' : '';
    ui.again.classList.toggle('primary', !nextWorld);
    (nextWorld ? ui[mode === 'easy' ? 'next-easy' : 'next-world'] : ui.again).focus({ preventScroll: true });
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

  const previousX = runner.x;
  const zone = world.zones?.find(([x, size]) => previousX >= x && previousX < x + size);
  const pull = zone ? zone[3] : 1;
  const pace = zone ? zone[2] : 1;
  const motionStep = mode === 'easy' ? dt * easyPace : dt;
  const nextX = previousX + world.speed * pace * motionStep;
  const ride = world.sleighs?.find(([start, end]) => previousX < end && nextX >= start);
  if (ride) {
    const [start, end, rise] = ride;
    if (previousX < start) {
      notice('Nissen tar styringen!', 1.1);
      soundEffect('sleigh');
    }
    const progress = Math.min(1, (nextX - start) / (end - start));
    runner.x = nextX;
    runner.y = ground - rise * Math.sin(progress * Math.PI) ** 2;
    runner.vy = 0;
    runner.grounded = true;
    runner.angle = 0;
    jumpBuffer = 0;
    updateProgress();
    return;
  }
  // Only a new press while touching the pad can trigger its boost.
  const pad = runner.grounded && runner.y === ground && world.launches?.find(
    ([x, , , type]) => type === 'pad' && Math.abs(previousX - x) <= padHalfWidth + runnerHalfWidth
  );
  const launch = !runner.grounded && world.launches?.find(([x, rise, , type]) =>
    type !== 'pad' && previousX < x && nextX >= x &&
    Math.abs(runner.y - 22 - (ground - rise)) <= 32);
  if (launch) {
    const [x, rise, strength, type] = launch;
    if (type === 'portal') runner.y = Math.min(runner.y, ground - 105);
    if (type === 'balloon') ringFlash = {x, y: ground - rise, time: elapsed};
    runner.vy = -strength;
    runner.grounded = false;
    runner.rotation = 0;
    jumpBuffer = 0;
    soundEffect(type === 'balloon' ? 'balloon' : 'jump');
  }

  const wantsJump = pad ? jumpBuffer === jumpBufferDuration :
    heldKey || heldPointer !== null || heldTouch !== null || jumpBuffer > 0;
  if (runner.grounded && wantsJump) {
    runner.vy = pad ? -pad[2] : -jumpSpeed;
    soundEffect('jump');
    runner.grounded = false;
    runner.rotation = 0;
    jumpBuffer = 0;
  }
  jumpBuffer = Math.max(0, jumpBuffer - dt);

  // Pace and gravity are shared by the physics and the course markers.
  const previouslyGrounded = runner.grounded;
  const previousY = runner.y;
  runner.x = nextX;
  runner.vy += gravity * pull * motionStep;
  runner.y += runner.vy * motionStep;
  runner.grounded = false;

  // The same compact hitbox is used throughout the visual rotation.
  const left = runner.x - runnerHalfWidth;
  const right = runner.x + runnerHalfWidth;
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
  let slope = 0;
  if (!runner.grounded) {
    for (const [x, size, rise] of world.slides || []) {
      if (runner.x < x || runner.x >= x + size) continue;
      const top = ground - rise + rise * (runner.x - x) / size;
      const previousTop = ground - rise + rise * Math.max(0, previousX - x) / size;
      const followingSlide = previouslyGrounded && Math.abs(previousY - previousTop) <= 9;
      if (followingSlide || (previousY <= previousTop && runner.y >= top && runner.vy >= 0)) {
        runner.y = top;
        runner.vy = 0;
        runner.grounded = true;
        slope = rise / size;
      }
      break;
    }
  }
  for (const [x, size, rise, motion] of world.platforms || []) {
    if (right <= x || left >= x + size) continue;
    const top = movingHeight(x, rise, motion, runner.x);
    const previousTop = movingHeight(x, rise, motion, previousX);
    const carried = previouslyGrounded && previousY === previousTop;
    if (carried || (previousY <= previousTop && runner.y >= top && runner.vy >= 0)) {
      runner.y = top;
      runner.vy = 0;
      runner.grounded = true;
      break;
    }
  }

  const overGap = world.gaps?.some(([x, size]) => runner.x > x + 6 && runner.x < x + size - 6);
  if (runner.y > ground + 75 || (runner.y > ground + 8 && !overGap)) {
    crash();
    return;
  }
  if (runner.y >= ground && !overGap) {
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

  for (const [x, size, rise, motion] of world.overhead || []) {
    if (right <= x || left >= x + size) continue;
    const bottom = movingHeight(x, rise, motion, runner.x);
    if (runner.y - 39 < bottom && runner.y > bottom - 44) {
      crash();
      return;
    }
  }

  if (runner.grounded) {
    runner.angle = Math.atan(slope);
  } else {
    runner.rotation += motionStep * 2 * Math.PI / (2 * jumpSpeed / gravity);
    runner.angle = runner.rotation;
  }

  if (mode === 'practice') {
    for (const mark of world.checkpoints) {
      if (mark > checkpoint && runner.x >= mark) {
        checkpoint = mark;
        notice(world.cues.find(([x]) => x === mark)?.[1] || 'Kontrollpunkt!', 3);
        soundEffect('checkpoint');
      }
    }
  }
  checkRings(previousX);
  checkCoins(previousX);
  if (runner.x >= world.length) {
    showMenu(true);
    return;
  }
  updateProgress();
}

// The motion follows course position so every attempt begins with the same timing.
function movingHeight(x, rise, motion, position) {
  return ground - rise + (motion ? motion * Math.sin((position - x) / 65) : 0);
}

function updateCoinCount() {
  const counter = ui['coin-count'];
  counter.hidden = !world.coins;
  if (!world.coins) return;
  const count = coinsFor(activeWorldId).length;
  counter.textContent = '🪙 ' + count + '/' + world.coins.length;
  counter.setAttribute('aria-label', count + ' av ' + world.coins.length + ' gullmynter');
}

function checkCoins(previousX) {
  if (!world.coins) return;
  for (const [index, [x, rise]] of world.coins.entries()) {
    if (x <= previousX || x > runner.x || Math.abs(runner.y - 22 - (ground - rise)) > 26) continue;
    if (!earnCoin(activeWorldId, index)) continue;
    ringFlash = {x, y: ground - rise, time: elapsed};
    updateCoinCount();
    soundEffect('ring');
    notice('Gullmynt!', .85);
  }
}

function updateRingStars() {
  const rings = world.rings || [];
  ui['ring-stars'].hidden = !rings.length || mode === 'practice';
  const count = ringStarsFor(activeWorldId).length;
  ui['ring-stars'].textContent = '⭐ ' + count + '/' + rings.length;
  ui['ring-stars'].setAttribute('aria-label', count + ' av ' + rings.length + ' gullstjerner');
}

function checkRings(previousX) {
  if (runner.grounded || runner.y > ground - 28) return;
  for (const [index, [x, rise]] of (world.rings || []).entries()) {
    if (x <= previousX || x > runner.x || reachedRings.has(x)) continue;
    if (Math.abs(runner.y - 22 - (ground - rise)) > 31) continue;
    reachedRings.add(x);
    ringFlash = {x, y: ground - rise, time: elapsed};
    soundEffect(world.balloons ? 'balloon' : 'ring');
    if (mode === 'practice') {
      notice('Flott! Du traff øvingsringen.', 1.3);
    } else {
      checkpoint = Math.max(checkpoint, x);
      const firstStar = earnRingStar(activeWorldId, index);
      updateRingStars();
      notice(firstStar ? '⭐ Gullstjerne og kontrollpunkt!' : 'Kontrollpunkt aktivert!', 1.4);
    }
  }
}

const celebrationColors = ['#ffe06b', '#ff8c98', '#68dcbb', '#f9f8e8', '#987df0', '#f7ac63'];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function makeConfetti(count) {
  return Array.from({length: count}, (_, index) => ({
    x: width * (.26 + Math.random() * .64),
    speedX: (Math.random() - .5) * 400,
    speedY: -130 - Math.random() * 335,
    angle: Math.random() * Math.PI,
    color: celebrationColors[index % celebrationColors.length],
    time: elapsed,
  }));
}

function drawConfetti() {
  for (const piece of confetti) {
    const age = elapsed - piece.time;
    if (age > (reducedMotion.matches ? 1 : 2.5)) break;
    const y = reducedMotion.matches ? 70 + 110 * Math.sin(piece.angle) : height * .64 + piece.speedY * age + 178 * age * age;
    ctx.save();
    ctx.translate(piece.x + (reducedMotion.matches ? 0 : piece.speedX * age), y);
    ctx.rotate(piece.angle + (reducedMotion.matches ? 0 : age * 4));
    ctx.fillStyle = piece.color;
    ctx.fillRect(-4, -2, 8, 4);
    ctx.restore();
  }
}

function drawBalloon(x, y, popped) {
  if (popped) {
    rounded('#fff5db', x - 2, y + 3, 4, 50, 2);
    shape('#a8f5b0', [[x + 2, y + 3], [x + 23, y + 11], [x + 2, y + 19]]);
    return;
  }
  ctx.strokeStyle = '#775456';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 21);
  ctx.bezierCurveTo(x + 9, y + 31, x - 8, y + 38, x + 1, y + 49);
  ctx.stroke();
  shape('#ad4966', [[x, y + 16], [x - 6, y + 28], [x + 6, y + 28]]);
  ellipse('#804252', x, y, 23, 29);
  ellipse('#ff8da8', x, y - 1, 19, 25);
  ellipse('#ffe1ce', x - 7, y - 12, 5, 8);
}

function drawSlides(camera) {
  for (const [x, size, rise] of world.slides || []) {
    const left = x - camera;
    const right = left + size;
    if (right < 0 || left > width) continue;
    const top = ground - rise;
    shape('#46556b', [[left, top], [right, ground], [left, ground]]);
    shape('#80ceda', [[left, top], [right, ground], [right - 24, ground], [left, top + 11]]);
    shape('#fff0b7', [[left, top], [right, ground], [right - 10, ground], [left, top + 4]]);
    for (let offset = 50; offset < size - 24; offset += 48) {
      const y = top + rise * offset / size;
      if (ground - y > 18) rounded('#414e62', left + offset, y + 13, 5, ground - y - 13, 2);
    }
    // A few speed lines make the direction of the slide clear.
    for (let offset = 40; offset < size - 40; offset += 69) {
      const x = left + offset;
      const y = top + rise * offset / size - 10;
      shape('#f8f2cd', [[x - 16, y - 7], [x + 8, y + 1], [x + 2, y + 3]]);
    }
  }
}

function drawRings(camera) {
  for (const [x, rise, percent] of world.rings || []) {
    const center = x - camera;
    if (center < -35 || center > width + 35) continue;
    const reached = reachedRings.has(x);
    if (world.balloons) {
      drawBalloon(center, ground - rise, reached);
    } else {
      ctx.beginPath();
      ctx.ellipse(center, ground - rise, 22, 35, 0, 0, Math.PI * 2);
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#884c60';
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.strokeStyle = reached ? '#a8f5b0' : '#ffe480';
      ctx.stroke();
    }
    if (percent && percent < 100) {
      rounded('#274b43', center - 23, ground - rise - 57, 46, 18, 5);
      ctx.fillStyle = '#fff4d8';
      ctx.font = '800 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(percent + ' %', center, ground - rise - 44);
    }
  }
  if (!ringFlash) return;
  const age = elapsed - ringFlash.time;
  if (age > .45) return;
  for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI / 5;
    const distance = reducedMotion.matches ? 21 : 12 + age * 95;
    ellipse(celebrationColors[i % celebrationColors.length],
      ringFlash.x - camera + Math.cos(angle) * distance,
      ringFlash.y + Math.sin(angle) * distance, 3.5, 2.5);
  }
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

function capybara(x, foot, angle, stride, scale = 1, figure = selectedCharacter(), target = ctx, festive = false) {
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
  if (festive) {
    for (const [x, y] of [[26, 7], [20, 10], [27, 15], [34, 9]]) oval('#fff8e9', x, y, 6, 7);
    drawSantaHat(target, 12, -28);
  } else if (figure.id === 'cool') {
    rect('#213240', 16, -17, 18, 8, 2);
  } else {
    target.font = '19px system-ui';
    target.textAlign = 'center';
    target.fillText(figure.icon, -4, -21);
  }
  target.restore();
}

function drawActionTerrain(camera) {
  if (!world.zones) return;
  const water = world.theme === 'rapids';
  for (const [x, size] of world.gaps) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    ctx.fillStyle = water ? '#235376' : '#201c3d';
    ctx.fillRect(left, ground, size, height - ground);
    ctx.fillStyle = water ? '#74dcdd' : '#66608d';
    for (let offset = 15; offset < size - 15; offset += 39) {
      ctx.fillRect(left + offset, ground + 28 + (offset % 5) * 9, 17, 3);
    }
    ctx.fillRect(left, ground, 5, height - ground);
    ctx.fillRect(left + size - 5, ground, 5, height - ground);
  }
  for (const [x, size, pace, pull] of world.zones) {
    if (x + size < camera || x > camera + width) continue;
    const color = pull < .8 ? '#cbb8ff' : (water ? '#72eeec' : '#ffd566');
    const left = x - camera;
    const end = left + size;
    // Use floating arrows, so the stream stays legible over pits and slides.
    for (let screenX = left + 28; screenX < end - 8; screenX += 61) {
      if (screenX < -30 || screenX > width + 30) continue;
      const y = 215 + (screenX + camera - x) % 3 * 9;
      shape(color, [[screenX - 13, y - 4], [screenX + 4, y - 4], [screenX + 4, y - 11],
        [screenX + 18, y], [screenX + 4, y + 11], [screenX + 4, y + 4], [screenX - 13, y + 4]]);
    }
    if (pace > 1.29 && water) {
      const wave = Math.max(left, Math.min(end, viewPlayerX - 114));
      shape('#3986af', [[wave - 64, ground], [wave - 42, 293], [wave - 22, 272],
        [wave + 3, 267], [wave + 18, 283], [wave + 2, 281], [wave - 12, 295], [wave + 20, ground]]);
      ellipse('#baf4ed', wave - 7, 273, 16, 5);
    }
  }
  for (const [x, size, rise, motion, wood] of world.platforms) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    const top = movingHeight(x, rise, motion, runner.x);
    if (motion && !wood) {
      rounded('#655672', left + size * .46, ground - rise - motion - 24, 8, 2 * motion + 59, 4);
    }
    rounded(wood ? '#643d42' : '#353254', left, top, size, wood ? 21 : 16, 6);
    rounded(wood ? '#eeb67b' : '#8bdacf', left + 3, top + 2, size - 6, 6, 3);
    for (const offset of [13, size - 13]) ellipse('#ffe5a1', left + offset, top + 10, 3, 3);
  }
  for (const [x, size, rise, motion, type] of world.overhead) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    const bottom = movingHeight(x, rise, motion, runner.x);
    const warning = '#ffe6a5';
    if (type !== 'rock') {
      ctx.fillStyle = '#f6bc8155';
      ctx.fillRect(left, bottom, 3, ground - bottom);
      ctx.fillRect(left + size - 3, bottom, 3, ground - bottom);
    }
    rounded(type === 'meteor' ? '#793a66' : '#393046', left, bottom - 44, size, 40, 8);
    for (let offset = 6; offset < size - 12; offset += 18) {
      shape(warning, [[left + offset, bottom - 16], [left + offset + 10, bottom - 16],
        [left + offset + 4, bottom - 4], [left + offset - 4, bottom - 4]]);
      if (type === 'gear') {
        const angle = runner.x / 35 + offset;
        ellipse('#4f3652', left + offset, bottom - 28, 8, 8);
        ellipse(warning, left + offset + Math.cos(angle) * 4, bottom - 28 + Math.sin(angle) * 4, 2, 2);
      }
    }
  }
  for (const [x, rise, , type] of world.launches) {
    const screenX = x - camera;
    if (screenX < -50 || screenX > width + 50) continue;
    const y = ground - rise;
    if (type === 'pad') {
      rounded('#563b62', screenX - padHalfWidth, y - 7, padHalfWidth * 2, 15, 6);
      rounded('#27324c', screenX - 31, y - 63, 62, 24, 7);
      ctx.fillStyle = '#ffdf84';
      ctx.font = '900 15px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('TRYKK', screenX, y - 45);
      rounded('#fec864', screenX - 27, y - 12, 54, 9, 4);
      shape('#fff0ad', [[screenX - 12, y - 18], [screenX, y - 32], [screenX + 12, y - 18]]);
    } else if (type === 'balloon') {
      ellipse('#365786', screenX, y, 22, 28);
      ellipse('#69def6', screenX, y - 1, 18, 24);
      shape('#fff4bd', [[screenX - 10, y + 3], [screenX, y - 11], [screenX + 10, y + 3]]);
    } else {
      ellipse('#4b337d', screenX, y, 24, 44);
      ellipse('#f0bdff', screenX, y, 18, 37);
      ellipse('#6f53ae', screenX, y, 12, 31);
    }
  }
  for (const [x, label] of world.signs) {
    const left = x - camera;
    if (left < -155 || left > width) continue;
    ctx.font = '800 15px system-ui';
    const labelWidth = ctx.measureText(label).width;
    rounded('#20344a', left, 142, labelWidth + 18, 26, 6);
    ctx.fillStyle = '#fff4d8';
    ctx.textAlign = 'left';
    ctx.fillText(label, left + 9, 160);
  }
  if (!world.coins) return;
  const collected = coinsFor(activeWorldId);
  for (const [index, [x, rise]] of world.coins.entries()) {
    const left = x - camera;
    if (left < -20 || left > width + 20 || collected.includes(index)) continue;
    ellipse('#7f501e', left, ground - rise, 13, 15);
    ellipse('#ffd155', left, ground - rise, 10, 12);
    ellipse('#fff2b7', left - 3, ground - rise - 3, 3, 6);
  }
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
    if (world.theme === 'christmas') {
      present(ctx, left, ground - rise, size, rise, Math.floor(x / 70) % giftColors.length);
      continue;
    }
    rounded('#214f48', left, ground - rise, size, rise, 3);
    rounded('#3c8d76', left + 3, ground - rise + 3, size - 6, rise - 6, 3);
    rounded('#edf5ba', left + 3, ground - rise + 3, size - 6, 6, 2);
    for (let seam = 23; seam < size - 8; seam += 25) {
      rounded('#307662', left + seam, ground - rise + 17, 3, rise - 21, 1);
    }
  }
  for (const [x, size] of world.spikes) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    if (world.theme === 'christmas') {
      const tip = left + size / 2;
      shape('#a91e46', [[left, ground], [tip, ground - 36], [left + size, ground]]);
      for (const y of [ground - 22, ground - 9]) {
        const half = size * (y - ground + 36) / 72;
        shape('#fff2e6', [[tip - half, y], [tip + half, y - 3], [tip + half + 2, y + 2], [tip - half - 2, y + 5]]);
      }
      continue;
    }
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
  drawScenery(world.theme || activeWorldId, camera);
  drawActionTerrain(camera);
  if (world.theme === 'christmas') drawChristmasCourse(camera);
  drawSlides(camera);
  drawLevel(camera);
  drawRings(camera);
  if (state !== 'retry') {
    const riding = world.sleighs?.some(([start, end]) => runner.x >= start && runner.x < end);
    if (riding) drawSantaSleigh(viewPlayerX, runner.y);
    capybara(viewPlayerX, runner.y - (riding ? 21 : 0), runner.angle,
      runner.grounded && !riding ? runner.x / 12 : 0, riding ? .88 : 1, selectedCharacter(), ctx,
      world.theme === 'christmas');
    if (riding) drawSleighFront(viewPlayerX, runner.y);

  } else {
    for (let i = 0; i < 7; i++) {
      const offset = (0.65 - (noticeUntil - elapsed)) * 86;
      const angle = Math.PI * (1 + i / 6);
      ellipse(i % 2 ? '#ffb267' : '#fff2ae', viewPlayerX + Math.cos(angle) * offset,
        runner.y - 17 + Math.sin(angle) * offset, 4, 4);
    }
  }
  if (state === 'won') {
    if (world.christmasFinale) drawPresentRain(elapsed - christmasFinishedAt);
    else drawConfetti();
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

for (const [id, nextMode] of [['next-easy', 'easy'], ['next-world', 'normal']]) {
  ui[id].addEventListener('click', () => {
    if (state === 'won' && nextWorld) start(nextMode, nextWorld.id);
  });
}
ui.again.addEventListener('click', () => start(mode));
ui['christmas-again'].addEventListener('click', () => start(mode));
ui['christmas-map'].addEventListener('click', () => showMenu());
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
  jumpBuffer = jumpBufferDuration;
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
  jumpBuffer = jumpBufferDuration;
});
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  ui.jump.addEventListener(name, event => {
    if (event.pointerId === heldPointer) heldPointer = null;
  });
}
ui.jump.addEventListener('click', event => {
  if (event.detail === 0 && state === 'running') jumpBuffer = jumpBufferDuration;
});
window.addEventListener('keydown', event => {
  if (document.querySelector('dialog[open]')) return;
  if (event.code === 'Escape' && state !== 'menu' && !document.fullscreenElement && !document.webkitFullscreenElement) showMenu();
  if (!['Space', 'ArrowUp'].includes(event.code) || (state !== 'running' && state !== 'retry')) return;
  if (event.code === 'Space' && event.target instanceof HTMLButtonElement && event.target !== ui.jump) return;
  event.preventDefault();
  if (state === 'running' && !event.repeat) {
    heldKey = true;
    jumpBuffer = jumpBufferDuration;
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
