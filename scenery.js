'use strict';

const landscapes = {
  valley: {
    sky: ['#78bddb', '#fff2cc'], light: '#fff3bb', haze: '#b5dbc4',
    hills: ['#71af9b', '#3c8971'], soil: '#6b5443', turf: '#87bd59', stripe: '#a1cf6a', fleck: '#927762',
    landmark: valleyLandmark,
  },
  beach: {
    sky: ['#69c9ee', '#e5fcff'], light: '#fff0bd', haze: '#79ced9',
    hills: ['#4cbdca', '#70d1d2'], soil: '#d3a46d', turf: '#f4d287', stripe: '#fff1bd', fleck: '#ecc68f',
    landmark: beachLandmark,
  },
  jungle: {
    sky: ['#4f9991', '#e9e4a2'], light: '#f4e5a1', haze: '#8cbd83',
    hills: ['#529c74', '#25765e'], soil: '#524238', turf: '#539b55', stripe: '#a1c66c', fleck: '#77664d',
    landmark: jungleLandmark,
  },
  snow: {
    sky: ['#829cce', '#e1ecff'], light: '#fff4dc', haze: '#c4d8ef',
    hills: ['#a1b8df', '#829fc9'], soil: '#5d7b94', turf: '#c8e3f3', stripe: '#f0fbff', fleck: '#8aabc4',
    landmark: snowLandmark,
  },
  volcano: {
    sky: ['#423651', '#ed9279'], light: '#ffd0a5', haze: '#c28181',
    hills: ['#a36574', '#734d65'], soil: '#433743', turf: '#927168', stripe: '#dcab8c', fleck: '#765763',
    landmark: volcanoLandmark,
  },
  pearl: {
    sky: ['#80c9e7', '#f8efd2'], light: '#fff4d1', haze: '#97d9d1',
    hills: ['#8ccebf', '#6db9b1'], soil: '#a67b68', turf: '#f5d69b', stripe: '#fff1c8', fleck: '#d2a888',
    landmark: pearlLandmark,
  },
  cloud: {
    sky: ['#8eaee2', '#f6e9fc'], light: '#fff3e1', haze: '#d8e1f2',
    hills: ['#c6cce6', '#b2bdda'], soil: '#726784', turf: '#dcdef5', stripe: '#f6f2ff', fleck: '#a4a0c2',
    landmark: cloudLandmark,
  },
  crystal: {
    sky: ['#454669', '#9a7ca9'], light: '#dcccf7', haze: '#83729d',
    hills: ['#8a78a0', '#6f6083'], soil: '#534662', turf: '#8a80b1', stripe: '#c8a6e4', fleck: '#7e6e9f',
    landmark: crystalLandmark,
  },
  sunset: {
    sky: ['#9a6890', '#f7b67f'], light: '#ffe4a8', haze: '#d58c8a',
    hills: ['#c3848b', '#a26b81'], soil: '#725350', turf: '#c78966', stripe: '#efbb85', fleck: '#a3766a',
    landmark: bridgeLandmark,
  },
  rainbow: {
    sky: ['#848ac6', '#f7d5dc'], light: '#fff0bd', haze: '#b9b0de',
    hills: ['#aea0ce', '#9189bd'], soil: '#625179', turf: '#9e90bb', stripe: '#f6cce6', fleck: '#8577a2',
    landmark: palaceLandmark,
  },
  rapids: {
    sky: ['#559ec3', '#d3f5db'], light: '#eaffc2', haze: '#83c8c0',
    hills: ['#389683', '#26726f'], soil: '#334f55', turf: '#59aa85', stripe: '#b1e3a8', fleck: '#64857e',
    landmark: rapidsLandmark,
  },
  clockwork: {
    sky: ['#a5a1b4', '#ffe0a8'], light: '#fff3d9', haze: '#d5b08d',
    hills: ['#bb8e76', '#886c80'], soil: '#51454b', turf: '#b27864', stripe: '#ffd6a3', fleck: '#907775',
    landmark: clockworkLandmark,
  },
  storm: {
    sky: ['#263554', '#e49a85'], light: '#ffe1a1', haze: '#8192ac',
    hills: ['#6c7996', '#475879'], soil: '#28304c', turf: '#427788', stripe: '#91f2e2', fleck: '#536082',
    landmark: stormLandmark,
  },
  christmas: {
    sky: ['#252643', '#797aab'], light: '#fff0bc', haze: '#a8aec7',
    hills: ['#a7bdcf', '#7d96ae'], soil: '#52708b', turf: '#ecf7fd', stripe: '#fff9f2', fleck: '#9cc4d6',
    landmark: christmasLandmark,
  },
  starlight: {
    sky: ['#252f57', '#716fa1'], light: '#f5e8c1', haze: '#766b9f',
    hills: ['#635f8f', '#4b4d78'], soil: '#373659', turf: '#8980bd', stripe: '#e8badf', fleck: '#6a669c',
    landmark: starlightLandmark,
  },
};

landscapes.training = landscapes.valley;

function pearlLandmark(target, x, y) {
  beachLandmark(target, x - 15, y);
  ellipse('#b27794', x + 91, y + 17, 24, 12, target);
  ellipse('#e5a6b0', x + 87, y + 8, 16, 17, target);
  ellipse('#fff3d4', x + 93, y + 10, 8, 8, target);
}

function cloudLandmark(target, x, y) {
  for (let i = 0; i < 3; i++) {
    const stepY = y + i * 26 - 72;
    ellipse('#f8ecff', x + i * 43 - 54, stepY, 49, 13, target);
    ellipse('#fff7ee', x + i * 43 - 66, stepY - 7, 19, 12, target);
  }
}

function crystalLandmark(target, x, y) {
  for (const [offset, rise, color] of [[-58, 88, '#aa9bea'], [-17, 129, '#88c8e0'], [29, 79, '#cc8eca'], [63, 104, '#7ca6dc']]) {
    const left = x + offset;
    fillPath(target, color, [[left - 14, y + 35], [left - 13, y - rise + 24], [left, y - rise], [left + 17, y - rise + 20], [left + 13, y + 35]]);
    fillPath(target, '#e6d4f6', [[left - 13, y - rise + 24], [left, y - rise], [left + 4, y - rise + 40], [left + 4, y + 33]]);
  }
}

function bridgeLandmark(target, x, y) {
  for (const dx of [-99, -34, 33, 98]) {
    rounded('#8c5568', x + dx, y - 60, 10, 103, 3, target);
    ellipse('#ffe1a3', x + dx + 5, y - 61, 7, 7, target);
  }
  rounded('#9f6173', x - 109, y - 14, 225, 13, 3, target);
  rounded('#e1a389', x - 109, y - 14, 225, 4, 2, target);
}

function palaceLandmark(target, x, y) {
  for (const [dx, rise, color] of [[-84, 77, '#bf98d3'], [-49, 108, '#d4abd8'], [-9, 142, '#e0b5dc'], [32, 105, '#d4abd8'], [70, 75, '#bf98d3']]) {
    const top = y - rise;
    rounded(color, x + dx, top, 33, rise + 42, 3, target);
    fillPath(target, '#826aa4', [[x + dx - 3, top], [x + dx + 17, top - 28], [x + dx + 37, top]]);
    rounded('#fff1c9', x + dx + 12, top + 15, 10, 19, 5, target);
  }
}

function rapidsLandmark(target, x, y) {
  rounded('#2d726d', x - 111, y - 94, 196, 133, 25, target);
  rounded('#72cfda', x - 27, y - 84, 48, 123, 11, target);
  rounded('#c0eef1', x - 20, y - 78, 9, 109, 4, target);
  rounded('#9be7db', x + 3, y - 69, 5, 90, 2, target);
  ellipse('#9be7db', x, y + 36, 63, 12, target);
  tree(target, x - 78, y - 78, .55, '#4c9274', '#72b780');
  tree(target, x + 49, y - 81, .7, '#407a64', '#7cb87a');
}

function clockworkLandmark(target, x, y) {
  for (const [dx, rise] of [[-86, 94], [-38, 134], [31, 111], [78, 74]]) {
    rounded('#92717e', x + dx, y - rise, 40, rise + 36, 4, target);
    rounded('#ffd88c', x + dx + 26, y - rise + 17, 5, 13, 2, target);
  }
  const cx = x - 14;
  const cy = y - 60;
  for (let i = 0; i < 10; i++) {
    target.save();
    target.translate(cx, cy);
    target.rotate(i * Math.PI / 5);
    rounded('#c4937b', -7, -48, 14, 17, 3, target);
    target.restore();
  }
  ellipse('#c4937b', cx, cy, 41, 41, target);
  ellipse('#f0c291', cx, cy, 29, 29, target);
  ellipse('#8d6e81', cx, cy, 11, 11, target);
}

function starlightLandmark(target, x, y) {
  ellipse('#646392', x - 60, y + 15, 67, 24, target);
  ellipse('#b697d2', x + 7, y - 83, 56, 36, target);
  target.save();
  target.translate(x + 7, y - 83);
  target.rotate(-.32);
  target.beginPath();
  target.ellipse(0, 0, 84, 15, 0, 0, Math.PI * 2);
  target.lineWidth = 6;
  target.strokeStyle = '#e0c1df';
  target.stroke();
  target.restore();
  for (const [dx, dy] of [[-95,-132],[-45,-46],[64,-145],[101,-58]]) {
    const px=x+dx, py=y+dy;
    fillPath(target, '#f7e3ba', [[px-7,py],[px-2,py-2],[px,py-8],[px+2,py-2],[px+7,py],[px+2,py+2],[px,py+8],[px-2,py+2]]);
  }
}

function fillPath(target, color, points) {
  target.fillStyle = color;
  target.beginPath();
  for (const [index, point] of points.entries()) {
    if (index === 0) target.moveTo(...point);
    else target.lineTo(...point);
  }
  target.closePath();
  target.fill();
}

function tree(target, x, y, scale, leaf, tip) {
  rounded('#6a5443', x - 5 * scale, y - 98 * scale, 10 * scale, 98 * scale, 4 * scale, target);
  ellipse(leaf, x - 14 * scale, y - 81 * scale, 26 * scale, 27 * scale, target);
  ellipse(leaf, x + 13 * scale, y - 95 * scale, 25 * scale, 32 * scale, target);
  ellipse(tip, x + 8 * scale, y - 114 * scale, 22 * scale, 17 * scale, target);
}

function valleyLandmark(target, x, y) {
  tree(target, x - 67, y + 14, .73, '#579863', '#86b968');
  tree(target, x + 74, y + 19, .88, '#40855d', '#73a95f');
  ellipse('#7dc7c5', x + 4, y + 29, 107, 18, target);
  ellipse('#bae8d5', x - 20, y + 26, 35, 3, target);
  ellipse('#528660', x - 62, y + 31, 28, 9, target);
  for (let petal = 0; petal < 5; petal++) {
    const angle = petal * Math.PI * .4;
    ellipse('#fff4ca', x - 60 + Math.cos(angle) * 5, y + 23 + Math.sin(angle) * 5, 4, 4, target);
  }
  ellipse('#e8aa48', x - 60, y + 23, 3, 3, target);
}

function beachLandmark(target, x, y) {
  ellipse('#ffe1a3', x, y + 24, 121, 25, target);
  fillPath(target, '#9b704a', [[x - 46, y + 20], [x - 34, y + 20], [x - 15, y - 82], [x - 26, y - 87]]);
  for (let i = 0; i < 5; i++) {
    target.save();
    target.translate(x - 22, y - 83);
    target.rotate((i - 2) * .67);
    ellipse(i % 2 ? '#429574' : '#286e61', 0, -23, 8, 30, target);
    target.restore();
  }
  rounded('#9b704a', x + 46, y - 29, 3, 48, 1, target);
  fillPath(target, '#ed826c', [[x + 23, y - 20], [x + 47, y - 42], [x + 73, y - 20]]);
  fillPath(target, '#ffebc6', [[x + 39, y - 20], [x + 47, y - 42], [x + 58, y - 20]]);
}

function jungleLandmark(target, x, y) {
  tree(target, x - 65, y + 20, 1.42, '#286f55', '#3f9066');
  tree(target, x + 61, y + 17, 1.22, '#286a52', '#46936b');
  rounded('#74c9b5', x - 19, y - 68, 38, 113, 12, target);
  rounded('#b8e4cc', x - 10, y - 64, 7, 95, 3, target);
  rounded('#98d8c5', x + 8, y - 55, 4, 83, 2, target);
  ellipse('#a5dfc7', x, y + 40, 52, 10, target);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      target.save();
      target.translate(x + side * 86, y + 31);
      target.rotate(side * (.32 + .46 * i));
      ellipse('#429869', 0, -18, 7, 23, target);
      target.restore();
    }
  }
}

function snowLandmark(target, x, y) {
  fillPath(target, '#728db9', [[x - 132, y + 41], [x - 35, y - 117], [x + 69, y + 41]]);
  fillPath(target, '#f1f7fd', [[x - 78, y - 47], [x - 35, y - 117], [x + 12, y - 43], [x - 19, y - 58], [x - 39, y - 49], [x - 53, y - 66]]);
  for (let i = 0; i < 3; i++) {
    const tx = x + 35 + i * 29;
    const ty = y + 31 + (i % 2) * 9;
    fillPath(target, '#477d91', [[tx - 19, ty], [tx, ty - 62], [tx + 19, ty]]);
    fillPath(target, '#d6ecf4', [[tx - 11, ty - 26], [tx, ty - 62], [tx + 12, ty - 23], [tx, ty - 30]]);
  }
}

function volcanoLandmark(target, x, y) {
  ellipse('#827283', x - 19, y - 136, 38, 13, target);
  ellipse('#9b8790', x + 10, y - 151, 33, 11, target);
  fillPath(target, '#5d475d', [[x - 131, y + 43], [x - 29, y - 117], [x + 28, y - 117], [x + 129, y + 43]]);
  fillPath(target, '#b97779', [[x + 26, y - 114], [x + 67, y + 43], [x + 129, y + 43]]);
  fillPath(target, '#ee8f5f', [[x - 29, y - 117], [x + 26, y - 117], [x + 7, y - 104], [x + 19, y - 68], [x - 2, y - 40], [x + 10, y + 43], [x - 17, y + 43], [x - 16, y - 46], [x + 1, y - 78], [x - 12, y - 104]]);
  ellipse('#ffc484', x - 2, y - 116, 24, 5, target);
}

const sceneryTiles = new Map();
const tileWidth = 768;
function sceneryTile(id, foreground) {
  const key = id + (foreground ? '-near' : '-far');
  if (sceneryTiles.has(key)) return sceneryTiles.get(key);
  const tile = document.createElement('canvas');
  tile.width = tileWidth;
  tile.height = ground;
  const target = tile.getContext('2d');
  const landscape = landscapes[id];

  if (foreground) {
    for (const [x, y] of [[131, 324], [391, 333], [644, 323]]) landscape.landmark(target, x, y);
  } else {
    for (let x = -192; x <= tileWidth + 192; x += 192) {
      ellipse(landscape.hills[0], x, 349, 132, 100, target);
      ellipse(landscape.hills[1], x + 84, 376, 105, 79, target);
    }
  }
  sceneryTiles.set(key, tile);
  return tile;
}

function stormLandmark(target, x, y) {
  fillPath(target, '#394460', [[x - 83, y + 9], [x + 74, y + 9], [x + 32, y + 50], [x - 28, y + 72]]);
  rounded('#648595', x - 86, y, 162, 12, 6, target);
  for (const [dx, rise] of [[-48, 54], [-14, 118], [21, 79]]) {
    rounded('#37405e', x + dx, y - rise, 27, rise, 4, target);
    fillPath(target, '#416985', [[x + dx - 4, y - rise], [x + dx + 14, y - rise - 29], [x + dx + 31, y - rise]]);
    for (let row = 14; row < rise; row += 25) {
      rounded('#ffce85', x + dx + 10, y - row, 6, 9, 2, target);
    }
  }
}

const stormSkies = {
  'storm-ridge': ['#295175', '#fcaf7c'],
  'storm-towers': ['#664571', '#ffbd9a'],
  'storm-bridge': ['#25688d', '#b7e7ef'],
  'storm-mine': ['#271f46', '#ab5459'],
  'storm-eye': ['#20284b', '#6ebcae'],
};

function drawScenery(id, camera) {
  const landscape = landscapes[id];
  const sky = ctx.createLinearGradient(0, 0, 0, ground);
  const colors = stormSkies[activeWorldId] || landscape.sky;
  sky.addColorStop(0, colors[0]);
  sky.addColorStop(1, colors[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, ground);
  ellipse(landscape.light, 758, 123, 69, 69);
  for (let i = -1; i < 5; i++) {
    const x = 34 + i * 267 - (camera * .07 % 267);
    const y = 137 + i % 3 * 29;
    ellipse('#fff7e4', x, y, 51, 9);
    ellipse('#fff7e4', x - 13, y - 8, 23, 13);
  }
  if (id === 'storm' && !reducedMotion.matches) {
    for (let i = 0; i < 30; i++) {
      const x = width - (i * 173 + camera * .7 + elapsed * 92) % (width + 58);
      const y = 50 + (i * 83) % 210;
      shape('#ffffff55', [[x, y], [x + 42, y - 7], [x + 17, y - 1]]);
    }
  }
  ctx.fillStyle = landscape.haze;
  ctx.fillRect(0, 278, width, ground - 278);
  for (const [near, speed] of [[false, .22], [true, .46]]) {
    const tile = sceneryTile(id, near);
    const offset = ((camera * speed % tileWidth) + tileWidth) % tileWidth;
    for (let x = -offset; x < width; x += tileWidth) ctx.drawImage(tile, x, 0);
  }
  ctx.fillStyle = landscape.soil;
  ctx.fillRect(0, ground, width, height - ground);
  ctx.fillStyle = landscape.turf;
  ctx.fillRect(0, ground, width, 19);
  ctx.fillStyle = landscape.stripe;
  ctx.fillRect(0, ground, width, 4);
  for (let i = -1; i < 24; i++) {
    const x = i * 49 - (camera % 49);
    ellipse(landscape.fleck, x + 12, ground + 32 + (i % 3) * 18, 8, 3);
    ellipse(landscape.fleck, x + 29, ground + 51 + (i % 2) * 19, 3, 2);
  }
}

const giftColors = [
  ['#be2b59', '#ffe291'], ['#367d65', '#fff1ca'], ['#4a64a8', '#e7b8ef'], ['#c36338', '#ffecc0'],
];

function present(target, x, y, w, h, palette) {
  const [paper, ribbon] = giftColors[palette];
  rounded(paper, x, y, w, h, Math.min(5, h / 4), target);
  rounded(ribbon, x + w * .44, y, w * .12, h, 1, target);
  rounded(ribbon, x, y + h * .27, w, h * .12, 1, target);
  ellipse(ribbon, x + w * .43, y - h * .045, w * .075, h * .075, target);
  ellipse(ribbon, x + w * .57, y - h * .045, w * .075, h * .075, target);
}

function drawSantaHat(target, x, y) {
  fillPath(target, '#bb2754', [[x - 15, y], [x - 5, y - 20], [x + 6, y - 27], [x + 22, y - 15], [x + 15, y]]);
  rounded('#fff5e5', x - 17, y - 4, 34, 7, 3.5, target);
  ellipse('#fff5e5', x + 22, y - 14, 5, 5, target);
}

function christmasTree(target, x, y, scale) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);
  rounded('#72515b', -7, -25, 14, 31, 2, target);
  for (const [tip, spread] of [[-79, 35], [-102, 27], [-127, 20]]) {
    fillPath(target, '#1d665d', [[0, tip], [-spread, tip + 64], [spread, tip + 64]]);
    fillPath(target, '#71ae9b', [[0, tip], [5, tip + 24], [-spread * .62, tip + 43]]);
    fillPath(target, '#f0f8fc', [[0, tip + 4], [-spread * .72, tip + 45],
      [-spread * .28, tip + 39], [-spread * .06, tip + 24],
      [spread * .22, tip + 39], [spread * .62, tip + 47]]);
  }
  for (const [dx, dy, palette] of [[9, -86, 2], [-11, -65, 0], [9, -43, 1], [-20, -29, 3], [22, -26, 0]]) {
    ellipse(giftColors[palette][1], dx, dy, 4, 4, target);
  }
  fillPath(target, '#ffd778', [[0, -142], [4, -133], [13, -131], [6, -125], [8, -116],
    [0, -121], [-8, -116], [-6, -125], [-13, -131], [-4, -133]]);
  target.restore();
}

function christmasLandmark(target, x, y) {
  rounded('#75455f', x - 49, y - 55, 104, 54, 4, target);
  fillPath(target, '#f8f3e9', [[x - 64, y - 54], [x - 5, y - 104], [x + 66, y - 54]]);
  rounded('#ffd286', x - 27, y - 38, 18, 20, 3, target);
  rounded('#ffe6a4', x + 9, y - 38, 18, 20, 3, target);
  christmasTree(target, x + 72, y + 11, .92);
  present(target, x - 68, y - 17, 24, 20, 0);
}

function drawSanta(target, x, y, scale = 1) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);
  rounded('#ac2450', -19, -46, 39, 43, 13, target);
  rounded('#50354a', -17, -17, 34, 7, 3, target);
  rounded('#ffce76', -4, -18, 9, 8, 2, target);
  ellipse('#f9c396', 1, -53, 15, 14, target);
  ellipse('#fff8ec', 3, -47, 14, 9, target);
  ellipse('#48313b', 7, -56, 2, 2, target);
  ellipse('#efac87', 13, -51, 4, 3, target);
  drawSantaHat(target, 0, -64);
  target.restore();
}

function drawReindeer(x, y, scale, phase = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (const [index, dx] of [-17, 8, -7, 17].entries()) {
    const step = Math.sin(phase + index % 2 * Math.PI) * 8;
    shape('#6c4948', [[dx - 4, -19], [dx + 4, -19], [dx + step, 3], [dx + step - 5, 3]]);
  }
  ellipse('#936050', 0, -23, 26, 13);
  ellipse('#ad7459', 18, -36, 11, 17);
  ellipse('#ad7459', 28, -48, 15, 10);
  ellipse('#e34861', 40, -46, 5, 5);
  ellipse('#342735', 29, -50, 2, 2);
  ctx.strokeStyle = '#675067';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(24, -54);
  ctx.lineTo(20, -70);
  ctx.lineTo(13, -76);
  ctx.moveTo(21, -68);
  ctx.lineTo(28, -77);
  ctx.stroke();
  rounded('#c22c56', 10, -34, 20, 5, 2);
  ellipse('#ffdd82', 20, -29, 4, 4);
  ctx.restore();
}

function drawSleighFront(x, y) {
  shape('#a6214d', [[x - 43, y - 24], [x - 26, y - 15], [x + 58, y - 15],
    [x + 84, y - 32], [x + 73, y - 9], [x + 62, y - 4], [x - 33, y - 4]]);
  rounded('#ffd274', x - 37, y - 6, 107, 4, 2);
  rounded('#fbe7a3', x - 45, y + 1, 124, 4, 2);
}

function drawSantaSleigh(x, y, moving = true) {
  present(ctx, x - 42, y - 29, 24, 22, 1);
  drawSanta(ctx, x + 50, y - 5, .9);
  const stride = moving ? runner.x / 12 : 0;
  ctx.strokeStyle = '#f5d183';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 59, y - 31);
  ctx.quadraticCurveTo(x + 101, y - 10, x + 155, y - 32);
  ctx.stroke();
  drawReindeer(x + 116, y, .76, stride);
  drawReindeer(x + 164, y + 4, .83, stride + 1.3);
}

function drawChristmasCourse(camera) {
  const motion = reducedMotion.matches ? 0 : elapsed;
  if (activeWorldId === 'christmas-sleigh' || world.christmasFinale) {
    ctx.strokeStyle = '#77e4c67d';
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(-28, 189);
    ctx.bezierCurveTo(331, 55, 503, 223, width + 25, 102);
    ctx.stroke();
  }
  // Snowbanks scroll with the landscape. The open gaps are painted over them below.
  const drift = ((camera * .72 % 215) + 215) % 215;
  for (let i = -1; i < 6; i++) {
    const x = i * 215 - drift;
    ellipse('#cedfea', x + 93, ground + 69, 127, 30);
    ellipse('#f1f8fc', x + 21, ground + 92, 122, 26);
    ellipse('#e0eef6', x + 174, ground + 17, 64, 12);
  }
  for (const [x, size] of world.gaps) {
    const left = x - camera;
    if (left + size < 0 || left > width) continue;
    ctx.fillStyle = '#293951';
    ctx.fillRect(left, ground, size, height - ground);
    ctx.fillStyle = '#8abfd6';
    ctx.fillRect(left + 4, ground + 50, size - 8, 5);
    ctx.fillRect(left + 8, ground + 74, size - 16, 2);
  }
  for (const [start] of world.sleighs) {
    const x = start - camera;
    if (x < -210 || x > width + 100) continue;
    rounded('#f1c677', x - 58, ground - 53, 5, 53, 2);
    rounded('#73304e', x - 70, ground - 70, 95, 27, 7);
    ctx.font = '800 13px system-ui';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fff3d1';
    ctx.fillText('Sledeplass', x - 61, ground - 52);
    if (runner.x < start) {
      drawSantaSleigh(x, ground - 93, false);
      drawSleighFront(x, ground - 93);
    }
  }
  const section = Math.floor(camera / 685);
  for (let i = section; i <= section + 2; i++) {
    const x = i * 685 + 150 - camera;
    const y = 319;
    christmasTree(ctx, x - 64, y + 8, .66);
    if (i % 2 === 0) drawSanta(ctx, x, y, .67);
    else drawReindeer(x, y, .72);
    present(ctx, x + 33, y - 19, 25, 23, Math.abs(i) % giftColors.length);
  }
  for (let i = 0; i < 106; i++) {
    const x = (i * 181.7 + motion * (8 + i % 5) % width) % width;
    const y = (i * 47.1 + motion * (17 + i % 13)) % ground;
    const close = i % 4 === 0;
    const size = close ? 3.2 : 1.15 + (i % 3) * .55;
    ellipse(close ? '#fffdf0' : '#f5faffae', x, y, size, size);
  }
}

function makePresentRain() {
  return Array.from({length: 54}, (_, index) => ({
    x: 23 + (index * 131) % (width - 46),
    delay: index * .092,
    speed: 135 + (index * 43) % 198,
    size: 18 + index % 7 * 3,
    palette: index % giftColors.length,
  }));
}

function drawPresentRain(seconds) {
  for (const [index, gift] of presentRain.entries()) {
    const fallTime = seconds - gift.delay;
    if (fallTime < 0 && !reducedMotion.matches) continue;
    const y = reducedMotion.matches ? 55 + (index * 87) % 381 : -50 + fallTime * gift.speed;
    if (y > height + 70) continue;
    ctx.save();
    ctx.translate(gift.x, y);
    ctx.rotate(reducedMotion.matches ? index * .3 : index * .7 + fallTime * (index % 2 ? .9 : -.9));
    present(ctx, -gift.size / 2, -gift.size / 2, gift.size, gift.size, gift.palette);
    ctx.restore();
  }
}
