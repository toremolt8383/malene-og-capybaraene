'use strict';

// Coordinates are in game units. Height is measured up from the ground.
const worlds = {
  valley: {
    name: 'Capybaradalen',
    speed: 300,
    length: 11300,
    checkpoints: [2850, 5610, 8350],
    spikes: [
      [700, 38], [1160, 38], [1710, 38], [2660, 38], [3340, 38],
      [3775, 62], [4950, 38], [5370, 38], [6060, 38], [6460, 62],
      [7380, 38], [8120, 58], [8820, 38], [9240, 62], [10330, 62],
      [10775, 38],
    ],
    blocks: [
      [2150, 116, 45], [4300, 135, 50], [6890, 150, 55],
      [7710, 108, 45], [9740, 160, 58],
    ],
  },
  beach: {
    name: 'Badeøya',
    theme: 'beach',
    speed: 300,
    length: 11100,
    checkpoints: [2910, 5660, 8200],
    spikes: [
      [660, 38], [1070, 34], [1114, 34],
      [2210, 38], [2500, 34], [2544, 34],
      [3210, 38], [3510, 34], [3554, 34],
      [4660, 38], [4855, 38], [5230, 34], [5274, 34],
      [5990, 34], [6034, 34], [6980, 38], [7190, 38],
      [7660, 34], [7704, 34], [8580, 38], [8780, 34], [8824, 34],
      [9820, 34], [9864, 34], [10160, 38], [10515, 34], [10559, 34],
    ],
    blocks: [
      [1590, 99, 40], [1708, 110, 54],
      [4050, 102, 40], [4174, 112, 54],
      [6510, 107, 51],
      [9240, 104, 42], [9370, 120, 57],
    ],
  },
  jungle: {
    name: 'Jungelen',
    speed: 315,
    length: 11600,
    checkpoints: [2950, 5800, 8800],
    spikes: [
      [650, 38], [1030, 34], [1074, 34],
      [2100, 38], [2330, 34], [2374, 34], [2650, 38],
      [3260, 34], [3304, 34], [3540, 38],
      [4520, 38], [4740, 38], [5150, 34], [5194, 34], [5450, 38],
      [6110, 34], [6154, 34], [6400, 38],
      [7340, 34], [7384, 34], [7620, 38], [7850, 38],
      [8300, 34], [8344, 34], [8550, 38],
      [9130, 38], [9360, 34], [9404, 34],
      [10400, 34], [10444, 34], [10700, 38], [10920, 38], [11180, 38],
    ],
    blocks: [
      [1510, 104, 44], [1645, 113, 57],
      [3900, 102, 43], [4029, 110, 57],
      [6750, 108, 48], [6890, 110, 60],
      [9790, 100, 43], [9918, 110, 57],
    ],
  },
  snow: {
    name: 'Snøfjellet',
    speed: 335,
    length: 11850,
    checkpoints: [2980, 5950, 8980],
    spikes: [
      [640, 34], [683, 34], [900, 38], [1130, 38],
      [1890, 31], [1927, 31], [1964, 31], [2200, 38], [2410, 34], [2454, 34], [2700, 38],
      [3290, 31], [3327, 31], [3364, 31], [3570, 38],
      [4520, 34], [4564, 34], [4760, 38], [4970, 38],
      [5340, 31], [5377, 31], [5414, 31], [5630, 38],
      [6280, 34], [6324, 34], [6540, 38],
      [7350, 31], [7387, 31], [7424, 31], [7640, 38], [7840, 38],
      [8330, 34], [8374, 34], [8600, 38],
      [9280, 31], [9317, 31], [9354, 31], [9580, 38],
      [10500, 31], [10537, 31], [10574, 31], [10810, 38],
      [11010, 34], [11054, 34], [11300, 38],
    ],
    blocks: [
      [1440, 100, 46], [1570, 109, 62],
      [3890, 100, 43], [4024, 94, 56], [4150, 106, 68],
      [6830, 99, 44], [6960, 107, 62],
      [9870, 95, 43], [10000, 94, 55], [10125, 112, 68],
    ],
  },
  volcano: {
    name: 'Vulkanøya',
    speed: 355,
    length: 12150,
    checkpoints: [3050, 6110, 9160],
    spikes: [
      [610, 32], [650, 32], [690, 32], [895, 38], [1100, 34], [1144, 34],
      [2050, 32], [2090, 32], [2130, 32], [2330, 38], [2530, 32], [2570, 32], [2610, 32], [2810, 38],
      [3340, 32], [3380, 32], [3420, 32], [3630, 34], [3674, 34], [3900, 38],
      [4810, 32], [4850, 32], [4890, 32], [5090, 38], [5280, 38],
      [5500, 32], [5540, 32], [5580, 32], [5810, 38],
      [6400, 32], [6440, 32], [6480, 32], [6700, 34], [6744, 34],
      [7640, 32], [7680, 32], [7720, 32], [7920, 38], [8130, 34], [8174, 34],
      [8440, 32], [8480, 32], [8520, 32], [8730, 38], [8920, 38],
      [9450, 32], [9490, 32], [9530, 32], [9735, 38],
      [10650, 32], [10690, 32], [10730, 32], [10930, 38], [11140, 32], [11180, 32], [11220, 32],
      [11420, 38], [11620, 32], [11660, 32], [11700, 32],
    ],
    blocks: [
      [1450, 96, 48], [1584, 90, 63], [1715, 106, 76],
      [4180, 96, 45], [4310, 90, 61], [4440, 107, 74],
      [7040, 96, 47], [7170, 90, 61], [7300, 108, 76],
      [10020, 96, 44], [10150, 90, 61], [10280, 106, 76],
    ],
  },
  training: {
    name: 'Øvingsbanen',
    speed: 235,
    length: 2950,
    checkpoints: [1040, 1980],
    spikes: [[650, 30], [1630, 32], [2440, 31]],
    blocks: [[1270, 110, 30], [2160, 108, 35]],
    rings: [[2666, 68]],
    cues: [[0, 'Trykk på banen eller bruk mellomrom for å hoppe.'], [1040, 'Kontrollpunkt! Hopp opp på den grønne blokken.'],
      [1980, 'Hold inne for flere hopp. Prøv å hoppe gjennom gullringen!']],
  },
  pearl: {
    name: 'Perlestranda',
    speed: 320,
    length: 7100,
    spikes: [[700, 32], [1050, 32], [1092, 32], [1900, 34], [2200, 32], [2840, 32], [2882, 32],
      [3660, 34], [4000, 32], [4042, 32], [4770, 34], [5100, 32], [5142, 32], [5860, 34],
      [6320, 32], [6362, 32], [6710, 35]],
    blocks: [[1460, 112, 35], [1600, 117, 54], [3240, 121, 40], [4380, 115, 42], [4520, 121, 63],
      [5490, 112, 48], [6040, 108, 32]],
  },
  cloud: {
    name: 'Skytrappa',
    speed: 324,
    length: 7700,
    spikes: [[680, 34], [1010, 33], [1052, 33], [2170, 33], [2450, 33], [2492, 33], [3160, 36],
      [3490, 34], [3780, 33], [3822, 33], [4830, 35], [5080, 34], [5370, 32], [5412, 32],
      [6200, 34], [6480, 33], [6522, 33], [6940, 33], [7210, 34], [7252, 34]],
    blocks: [[1430, 105, 35], [1569, 105, 57], [1710, 125, 79], [2790, 120, 45],
      [4160, 110, 37], [4300, 109, 59], [4440, 121, 83], [5760, 108, 43], [5902, 125, 68]],
  },
  crystal: {
    name: 'Krystallgrotta',
    speed: 329,
    length: 8250,
    spikes: [[650, 33], [692, 33], [960, 34], [1250, 34], [2130, 33], [2172, 33], [2430, 35],
      [3240, 34], [3500, 33], [3542, 33], [3810, 33], [4050, 34], [5030, 34], [5275, 33], [5317, 33],
      [5580, 35], [6480, 33], [6522, 33], [6800, 35], [7040, 35], [7550, 33], [7592, 33], [7880, 34]],
    blocks: [[1580, 108, 42], [1720, 116, 69], [2760, 104, 40], [2900, 113, 64],
      [4380, 107, 41], [4516, 107, 67], [4655, 123, 94],
      [5910, 105, 43], [6044, 103, 66], [6180, 107, 92], [7260, 108, 44]],
  },
  sunset: {
    name: 'Solnedgangsbroa',
    speed: 335,
    length: 8775,
    spikes: [[650, 34], [690, 34], [950, 35], [1200, 35], [2180, 34], [2220, 34],
      [2510, 34], [2780, 34], [2820, 34], [3130, 35], [4060, 30], [4095, 30], [4130, 30], [4400, 35],
      [4660, 33], [4700, 33], [5020, 35], [6000, 33], [6040, 33], [6290, 35], [6500, 35],
      [7550, 30], [7585, 30], [7620, 30], [7880, 35], [8170, 33], [8210, 33], [8500, 35]],
    blocks: [[1540, 103, 41], [1680, 105, 65], [1815, 108, 90],
      [3450, 104, 45], [3590, 104, 70], [3730, 110, 96],
      [5320, 110, 46], [5464, 109, 70], [5608, 114, 96],
      [6720, 100, 40], [6855, 99, 63], [6992, 99, 88], [7130, 125, 113]],
  },
  rainbow: {
    name: 'Regnbuepalasset',
    speed: 342,
    length: 9450,
    spikes: [[635, 30], [670, 30], [705, 30], [958, 35], [1190, 33], [1230, 33], [1505, 35],
      [2600, 30], [2635, 30], [2670, 30], [2850, 35], [3090, 33], [3130, 33], [3390, 35],
      [4300, 30], [4335, 30], [4370, 30], [4620, 35], [4840, 30], [4875, 30], [4910, 30], [5170, 35],
      [6230, 33], [6270, 33], [6520, 35], [6790, 30], [6825, 30], [6860, 30], [7120, 35],
      [8235, 30], [8270, 30], [8305, 30], [8550, 35], [8800, 30], [8835, 30], [8870, 30], [9180, 35]],
    blocks: [[1810, 102, 42], [1948, 100, 67], [2085, 104, 92], [2224, 121, 118],
      [3705, 105, 44], [3846, 106, 72], [3989, 116, 102],
      [5470, 100, 42], [5606, 100, 67], [5744, 101, 92], [5880, 115, 116],
      [7405, 100, 40], [7540, 103, 66], [7678, 103, 91], [7817, 115, 117]],
  },
};

// Each quarter has its own rhythm: a jump sequence, a staircase, a slide
// and another sequence. Nothing shares the landing space around a checkpoint.
const actionSections = {
  rapids: {start: 1055, gaps: [420, 690], slideLength: 332, peaks: [39, 64, 89, 114, 139]},
  clockwork: {start: 1110, gaps: [335, 595, 855], slideLength: 298, peaks: [43, 68, 93, 118, 145]},
  starlight: {start: 1160, gaps: [330, 580, 855], slideLength: 366, peaks: [44, 71, 98, 124, 149]},
};

const actionWorlds = [
  {id: 'rapids', name: 'Fossefallriket', from: 'rainbow', icon: '💦', speed: 365, courses: [
    ['drift', 'Elvebruset', [3,4,3,4], [2,1,2,2]],
    ['cascade', 'Fossetrappa', [4,3,4,4], [1,3,2,2]],
    ['whirlpool', 'Virvelsvingen', [3,4,5,4], [2,2,1,3]],
    ['rapids-race', 'Strykrittet', [4,5,4,5], [3,1,3,2]],
    ['falls', 'Storfossen', [5,4,5,5], [2,3,2,3]],
  ]},
  {id: 'clockwork', name: 'Tannhjulriket', from: 'falls', icon: '⚙️', speed: 375, courses: [
    ['cogs', 'Tannhjulstorget', [3,4,4,4], [1,2,3,2]],
    ['pendulum', 'Pendeltårnet', [4,5,3,4], [2,3,1,3]],
    ['spring', 'Fjærhallen', [4,3,5,4], [3,1,2,3]],
    ['chute', 'Maskinrenna', [5,4,4,5], [2,3,3,2]],
    ['clock', 'Klokketårnet', [5,5,4,5], [3,2,3,3]],
  ]},
  {id: 'starlight', name: 'Stjernehimmelen', from: 'clock', icon: '🌠', speed: 385, courses: [
    ['orbit', 'Månebanen', [4,3,4,4], [1,3,2,3]],
    ['comet', 'Kometrennen', [4,4,5,4], [2,3,1,3]],
    ['meteor', 'Meteortrappa', [4,5,4,5], [3,2,3,1]],
    ['nebula', 'Stjernetåka', [5,4,5,4], [2,3,3,2]],
    ['supernova', 'Supernovaspurten', [5,5,5,5], [3,3,2,3]],
  ]},
];

const actionMapPositions = [[118, 226], [286, 207], [446, 167], [414, 63], [183, 70]];
const quarterLength = 2800;

function createActionCourse(name, theme, speed, heights, rhythms, courseIndex) {
  const style = actionSections[theme];
  const blocks = [];
  const spikes = [];
  const slides = [];
  function addSpikes(x, count) {
    for (let i = 0; i < count; i++) spikes.push([x + i * 35, 30]);
  }
  for (const [quarter, stairCount] of heights.entries()) {
    const origin = quarter * quarterLength;
    const rhythm = rhythms[quarter];
    for (const [i, position] of style.gaps.entries()) {
      const count = i === quarter % style.gaps.length ? rhythm : 1 + (i + courseIndex + quarter) % 2;
      addSpikes(origin + position, count);
    }
    const stairStart = origin + style.start + (quarter % 2) * 17;
    const stairSpacing = 164 + (courseIndex % 3) * 3;
    for (let stair = 0; stair < stairCount; stair++) {
      blocks.push([stairStart + stair * stairSpacing, stair === stairCount - 1 ? 119 : 108, style.peaks[stair]]);
    }
    const [lastX, lastWidth, rise] = blocks.at(-1);
    const slideStart = lastX + lastWidth;
    const slideLength = style.slideLength + (quarter % 2) * 24;
    slides.push([slideStart, slideLength, rise]);
    addSpikes(slideStart + slideLength + 215, quarter % 2 === 0 ? rhythm : 2);
    if (slideStart + slideLength + 560 <= origin + quarterLength - 120) {
      addSpikes(slideStart + slideLength + 472, courseIndex > 1 ? 2 : 1);
    }
  }
  return { name, theme, speed, length: quarterLength * 4, blocks, spikes, slides, balloons: true };
}

for (const region of actionWorlds) {
  for (const [index, [id, name, heights, rhythms]] of region.courses.entries()) {
    worlds[id] = createActionCourse(name, region.id, region.speed + index * 3, heights, rhythms, index);
  }
}

// Reserve space for the jump and a safe ground landing. Keep stairs and grouped
// spikes together so removing one obstacle cannot leave an unreachable step.
function obstaclesOutsideCheckpoints(obstacles, rings, groupGap) {
  const groups = [];
  for (const obstacle of obstacles) {
    const last = groups.at(-1)?.at(-1);
    if (last && obstacle[0] - (last[0] + last[1]) <= groupGap) groups.at(-1).push(obstacle);
    else groups.push([obstacle]);
  }
  return groups.filter(group => {
    const first = group[0][0];
    const [last, width] = group.at(-1);
    return rings.every(([x]) => last + width <= x - 115 || first >= x + 110);
  }).flat();
}

for (const [id, level] of Object.entries(worlds)) {
  if (id === 'training') continue;
  level.rings = [25, 50, 75, 100].map(percent => [level.length * percent / 100, 70, percent]);
  level.spikes = obstaclesOutsideCheckpoints(level.spikes, level.rings, 18);
  level.blocks = obstaclesOutsideCheckpoints(level.blocks, level.rings, 66);
}

// A node with level data opens when its prerequisite world has been completed.
const mapNodes = [
  { id: 'valley', name: 'Capybaradalen', icon: '🌿', difficulty: 'Lett', x: 120, y: 235 },
  { id: 'beach', name: 'Badeøya', icon: '🏝️', difficulty: 'Middels', x: 285, y: 208, from: 'valley' },
  { id: 'jungle', name: 'Jungelen', icon: '🌴', difficulty: 'Utfordrende', x: 446, y: 175, from: 'beach' },
  { id: 'snow', name: 'Snøfjellet', icon: '❄️', difficulty: 'Vanskelig', x: 410, y: 64, from: 'jungle' },
  { id: 'volcano', name: 'Vulkanøya', icon: '🌋', difficulty: 'Svært vanskelig', x: 181, y: 72, from: 'snow' },
  { id: 'pearl', name: 'Perlestranda', icon: '🐚', difficulty: 'Lett', region: 'islands', x: 118, y: 226, from: 'volcano' },
  { id: 'cloud', name: 'Skytrappa', icon: '☁️', difficulty: 'Middels', region: 'islands', x: 286, y: 207, from: 'pearl' },
  { id: 'crystal', name: 'Krystallgrotta', icon: '💎', difficulty: 'Utfordrende', region: 'islands', x: 446, y: 167, from: 'cloud' },
  { id: 'sunset', name: 'Solnedgangsbroa', icon: '🌅', difficulty: 'Krevende', region: 'islands', x: 414, y: 63, from: 'crystal' },
  { id: 'rainbow', name: 'Regnbuepalasset', icon: '🌈', difficulty: 'Mest krevende', region: 'islands', x: 183, y: 70, from: 'sunset' },
];

const mapRegions = [
  { id: 'original', name: 'Første verden', first: 'valley' },
  { id: 'islands', name: 'Glimmerøyene', first: 'pearl', from: 'volcano' },
  ...actionWorlds.map(region => ({id: region.id, name: region.name, first: region.courses[0][0], from: region.from})),
];

for (const region of actionWorlds) {
  for (const [index, [id, name]] of region.courses.entries()) {
    const [x, y] = actionMapPositions[index];
    mapNodes.push({
      id, name, x, y, region: region.id, icon: region.icon,
      difficulty: index < (region.id === 'starlight' ? 1 : 2) ? 'Krevende' : 'Mest krevende',
      from: index === 0 ? region.from : region.courses[index - 1][0],
    });
  }
}

const characters = [
  { id: 'orange', name: 'Appelsin', icon: '🍊', fur: '#bf8857', face: '#d99e69' },
  { id: 'flower', name: 'Blomma', icon: '🌸', fur: '#bd8468', face: '#d7a080' },
  { id: 'cool', name: 'Kulingen', icon: '🕶️', fur: '#a37959', face: '#bb9572' },
  { id: 'duck', name: 'Andungen', icon: '🐤', fur: '#c79c68', face: '#dfb983', requirement: 'Nå 50 %', unlock: record => record.best >= 50 },
  { id: 'crown', name: 'Prinsessa', icon: '👑', fur: '#ac7758', face: '#d49d71', requirement: 'Kom i mål', unlock: record => record.best === 100 },
  { id: 'rainbow', name: 'Regnbuen', icon: '🌈', fur: '#a27bc0', face: '#cba4df', requirement: 'Fullfør normalmodus', unlock: record => record.normal },
];
