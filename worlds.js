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

const actionWorlds = [
  {id: 'rapids', name: 'Fossefallriket', from: 'rainbow', icon: '💦', speed: 373, courses: [
    ['drift', 'Elvebruset', 'logs ford / flume tunnel / ford falls / current logs', [[3270, 119], [6625, 79], [10365, 79]]],
    ['cascade', 'Fossetrappa', 'falls ledges / logs flume / spray stairs / falls ford', [[3235, 79], [6710, 79], [10375, 79]]],
    ['whirlpool', 'Virvelsvingen', 'tunnel spray / ford whirl / whirl logs / tunnel flume', [[3185, 79], [6700, 94], [10195, 91]]],
    ['rapids-race', 'Strykrittet', 'current ford / flume current / spray tunnel / current wave', [[3270, 119], [6710, 80], [10440, 79]]],
    ['falls', 'Storfossen', 'stairs falls / flume spray / whirl ford / falls wave', [[3270, 121], [6700, 94], [10440, 79]]],
  ]},
  {id: 'clockwork', name: 'Tannhjulriket', from: 'falls', icon: '⚙️', speed: 385, courses: [
    ['cogs', 'Tannhjulstorget', 'gears belt / press gears / lifts press / belt gears', [[3390, 79], [6800, 79], [10490, 79]]],
    ['pendulum', 'Pendeltårnet', 'press lifts / gears press / lifts pendulum / pendulum belt', [[3160, 79], [6800, 80], [10225, 79]]],
    ['spring', 'Fjærhallen', 'spring gears / lifts spring / spring belt / press spring', [[3325, 85], [6535, 79], [10460, 112]]],
    ['chute', 'Maskinrenna', 'belt chute / press belt / chute gears / belt pendulum', [[3390, 79], [6845, 79], [10315, 79]]],
    ['clock', 'Klokketårnet', 'pendulum lifts / spring press / gears chute / lifts pendulum', [[3395, 197], [6480, 79], [10315, 79]]],
  ]},
  {id: 'starlight', name: 'Stjernehimmelen', from: 'clock', icon: '🌠', speed: 397, courses: [
    ['orbit', 'Månebanen', 'moon meteor / portal moon / islands moon / meteor islands', [[3290, 204], [6845, 79], [10500, 101]]],
    ['comet', 'Kometrennen', 'rocket islands / moon rocket / meteor portal / rocket comet', [[3275, 115], [6470, 81], [10535, 87]]],
    ['meteor', 'Meteortrappa', 'islands meteor / meteor moon / portal meteor / islands comet', [[3145, 79], [6515, 78], [10535, 87]]],
    ['nebula', 'Stjernetåka', 'portal islands / moon portal / meteor rocket / portal comet', [[3275, 115], [6475, 79], [10535, 87]]],
    ['supernova', 'Supernovaspurten', 'comet rocket / portal meteor / rocket islands / moon supernova', [[3290, 205], [6700, 80], [10355, 78]]],
  ]},
];

const actionMapPositions = [[118, 226], [286, 207], [446, 167], [414, 63], [183, 70]];
const quarterLength = 2800;

// Each scene occupies at most 1,210 units. The course scripts above specify
// the order by hand, with clear ground at each quarter for a checkpoint jump.
function createActionCourse(name, theme, speed, script, challenge, coins) {
  const level = {
    name, theme, speed, length: quarterLength * 4, balloons: true,
    blocks: [], spikes: [], slides: [], gaps: [], platforms: [],
    launches: [], zones: [], overhead: [], signs: [], coins,
  };
  let origin = 0;
  const block = (x, length, rise) => level.blocks.push([origin + x, length, rise]);
  const spike = (x, count = 1) => {
    for (let i = 0; i < count; i++) level.spikes.push([origin + x + i * 35, 30]);
  };
  const slide = (x, length, rise) => level.slides.push([origin + x, length, rise]);
  const gap = (x, size) => level.gaps.push([origin + x, size]);
  const gapWidth = 130 + challenge * 5;
  const deck = (x, size, rise, motion = 0, wood = false) =>
    level.platforms.push([origin + x, size, rise, motion, wood]);
  const pad = (x, strength = 720) => level.launches.push([origin + x, 0, strength, 'pad']);
  const air = (x, rise, strength, type) => level.launches.push([origin + x, rise, strength, type]);
  const zone = (x, size, pace, pull, label) => level.zones.push([origin + x, size, pace, pull, label]);
  const roof = (x, size, rise, motion = 0, type = 'press') =>
    level.overhead.push([origin + x, size, rise, motion, type]);

  const scenes = {
    logs() {
      gap(170, 490);
      deck(307, 99, 25, 13, true);
      deck(488, 92, 34, 13, true);
      spike(851, 2);
      gap(1015, gapWidth);
    },
    ford() {
      gap(120, gapWidth);
      spike(463, 2 + (challenge > 1));
      gap(760, gapWidth + 10);
      spike(1055);
    },
    flume() {
      block(97, 122, 40);
      block(249, 128, 67);
      slide(377, 455, 67);
      zone(378, 445, 1.19, 1, 'Vannsklie');
      gap(875, gapWidth + 12);
    },
    tunnel() {
      spike(111, 2);
      roof(365, 345, 64, 0, 'rock');
      gap(806, gapWidth);
      spike(1091, 2);
    },
    falls() {
      gap(224, 390);
      pad(183, 865);
      deck(440, 112, 95);
      deck(611, 160, 65);
      spike(655, 3);
      deck(833, 104, 35);
      gap(1060, gapWidth);
    },
    ledges() {
      block(117, 108, 38);
      block(269, 102, 65);
      block(415, 102, 92);
      block(560, 118, 117);
      slide(678, 262, 117);
      spike(1053, 2);
    },
    stairs() {
      block(95, 100, 42);
      block(242, 106, 71);
      block(390, 106, 98);
      block(540, 106, 126);
      block(690, 94, 154);
      slide(784, 400, 154);
    },
    spray() {
      gap(236, 455);
      pad(165, 760);
      air(374, 141, 600, 'balloon');
      deck(464, 117, 76);
      deck(635, 132, 43);
      gap(908, gapWidth + 8);
    },
    whirl() {
      zone(90, 1020, 1.15, .85, 'Virvelstrøm');
      gap(235, 235);
      deck(348, 50, 22, 10, true);
      roof(594, 166, 61, 0, 'rock');
      spike(900, 3);
    },
    current() {
      zone(113, 959, 1.26, 1, 'Sterk strøm');
      spike(304, 3);
      gap(608, gapWidth + 29);
      spike(942, 3);
    },
    wave() {
      zone(95, 1090, 1.32, .94, 'Flodbølge');
      gap(259, gapWidth + 32);
      spike(590, 3);
      gap(860, gapWidth + 42);
    },
    gears() {
      spike(127, 2);
      roof(379, 150, 72, 10, 'gear');
      spike(644, 3);
      roof(908, 154, 68, 12, 'gear');
    },
    belt() {
      zone(92, 1000, 1.28, 1, 'Transportbånd');
      spike(285, 3);
      roof(535, 160, 65, 8);
      gap(839, gapWidth + 36);
    },
    press() {
      roof(113, 190, 62, 14);
      spike(424, 3);
      roof(684, 175, 67, 16);
      spike(1001, 2);
    },
    lifts() {
      gap(135, 670);
      deck(245, 110, 28, 16);
      deck(410, 111, 49, 19);
      deck(572, 110, 37, 16);
      deck(733, 106, 22, 13);
      spike(1034, 2);
    },
    pendulum() {
      roof(102, 154, 68, 16, 'gear');
      gap(363, gapWidth + 8);
      roof(656, 160, 69, 15, 'gear');
      spike(919, 3);
    },
    spring() {
      pad(122, 1000);
      gap(188, 579);
      deck(437, 112, 132);
      deck(611, 104, 87);
      deck(775, 106, 50);
      spike(1075, 3);
    },
    chute() {
      pad(98, 980);
      gap(178, 393);
      deck(423, 146, 138);
      slide(560, 450, 138);
      zone(565, 450, 1.28, 1, 'Maskinrenne');
      gap(1043, gapWidth);
    },
    moon() {
      zone(92, 954, 1, .68, 'Lav tyngdekraft');
      gap(208, 174 + challenge * 8);
      roof(522, 157, 87, 0, 'meteor');
      gap(815, 208 + challenge * 6);
    },
    islands() {
      gap(142, 755);
      deck(250, 100, 27);
      deck(407, 102, 53);
      deck(575, 104, 77);
      deck(752, 114, 45);
      spike(1080, 3);
    },
    portal() {
      gap(202, 485);
      air(194, 69, 570, 'portal');
      deck(423, 122, 106);
      deck(592, 112, 76);
      deck(760, 91, 49);
      roof(986, 135, 77, 0, 'meteor');
    },
    meteor() {
      spike(107, 3);
      roof(376, 126, 81, 26, 'meteor');
      gap(601, gapWidth + 10);
      roof(909, 157, 83, 25, 'meteor');
    },
    rocket() {
      zone(91, 1080, 1.31, .83, 'Rakettfart');
      gap(211, 207);
      spike(576, 3);
      gap(885, 235);
    },
    comet() {
      pad(109, 840);
      gap(181, 625);
      air(333, 140, 640, 'balloon');
      deck(421, 111, 100);
      deck(590, 108, 65);
      deck(751, 120, 33);
      roof(1027, 116, 77, 19, 'meteor');
    },
    supernova() {
      zone(83, 1085, 1.36, .72, 'Supernova');
      gap(222, 233);
      roof(593, 121, 81, 18, 'meteor');
      gap(843, 271);
    },
  };
  const sceneNames = {
    logs: 'Flytende stokker', ford: 'Elvehopp', flume: 'Vannsklie', tunnel: 'Lav klippe',
    falls: 'Fossehopp', ledges: 'Fossetrinn', stairs: 'Fossetrappa', spray: 'Sprettballong',
    whirl: 'Virvelstrøm', current: 'Sterk strøm', wave: 'Flodbølge',
    gears: 'Tannhjul', belt: 'Transportbånd', press: 'Mekanisk presse', lifts: 'Heiser',
    pendulum: 'Pendler', spring: 'Fjærhopp', chute: 'Maskinrenne',
    moon: 'Lav tyngdekraft', islands: 'Svevende øyer', portal: 'Hopp inn i portalen',
    meteor: 'Meteorregn', rocket: 'Rakettfart', comet: 'Komethopp', supernova: 'Supernova',
  };
  for (const [quarter, pair] of script.split(' / ').entries()) {
    const start = quarter * quarterLength;
    for (const [index, scene] of pair.split(' ').entries()) {
      origin = start + (index === 0 ? 140 : 1420);
      level.signs.push([origin, sceneNames[scene]]);
      scenes[scene]();
    }
  }
  return level;
}

for (const region of actionWorlds) {
  for (const [index, [id, name, script, coins]] of region.courses.entries()) {
    worlds[id] = createActionCourse(name, region.id, region.speed + index * 3, script, index, coins);
  }
}

// The sleigh carries the player over the long gaps. Everything before and
// after each ride uses the same jumps and checkpoints as the regular courses.
const christmasCourses = [
  {id: 'christmas-village', name: 'Nisselandsbyen', icon: '🎅', speed: 320, length: 4400,
    blocks: [[370, 78, 35], [780, 84, 59], [1590, 134, 43], [1880, 82, 47], [2890, 105, 38], [3960, 80, 51]],
    spikes: [[570, 34], [1370, 34], [2510, 30], [2550, 30], [3690, 34], [4180, 32]],
    gaps: [[2700, 86], [3090, 116], [3490, 108]], sleighs: []},
  {id: 'christmas-workshop', name: 'Pakkeverkstedet', icon: '🎁', speed: 328, length: 4800,
    blocks: [[340, 123, 39], [502, 102, 64], [645, 130, 86], [1535, 88, 34], [1690, 107, 63],
      [3050, 118, 40], [3210, 117, 66], [3950, 108, 55], [4470, 92, 31]],
    spikes: [[996, 32], [1370, 32], [1940, 28], [1980, 28], [2800, 32], [4200, 32], [4240, 32]],
    gaps: [[2140, 101], [2560, 106], [3760, 104]], slides: [[775, 122, 86]], sleighs: []},
  {id: 'christmas-reindeer', name: 'Reinsdyrskogen', icon: '🦌', speed: 335, length: 5000,
    blocks: [[540, 90, 38], [1500, 92, 46], [3175, 115, 57], [4070, 91, 43], [4570, 84, 45]],
    spikes: [[296, 32], [875, 31], [910, 31], [2315, 32], [2940, 32], [3500, 34], [4330, 31]],
    gaps: [[650, 92], [1780, 385], [2680, 112], [3940, 98], [4750, 105]],
    sleighs: [[1670, 2260, 128]]},
  {id: 'christmas-sleigh', name: 'Sledetur i nordlyset', icon: '🛷', speed: 341, length: 5400,
    blocks: [[305, 96, 37], [844, 96, 51], [1590, 83, 45], [2630, 91, 42], [3580, 93, 51], [4730, 104, 40]],
    spikes: [[505, 32], [1120, 32], [1830, 32], [1867, 32], [2460, 32], [3355, 32], [3865, 31], [3903, 31], [4975, 34]],
    gaps: [[590, 96], [2140, 230], [2900, 320], [4360, 199]],
    sleighs: [[2010, 2410, 117], [2770, 3310, 148], [4210, 4670, 133]]},
  {id: 'christmas-eve', name: 'Den store julekvelden', icon: '🎄', speed: 347, length: 5600, christmasFinale: true,
    blocks: [[290, 95, 43], [441, 104, 62], [594, 84, 88], [1550, 109, 52], [2680, 92, 55],
      [3120, 88, 38], [3360, 125, 54], [4420, 90, 49], [4700, 85, 49]],
    spikes: [[980, 29], [1016, 29], [1790, 32], [2550, 34], [2990, 30], [3650, 32], [4885, 29], [4921, 29]],
    gaps: [[1170, 106], [1990, 420], [3845, 100], [5180, 260]],
    slides: [[678, 202, 88]], sleighs: [[1880, 2490, 149], [5060, 5520, 113]]},
];

for (const course of christmasCourses) {
  worlds[course.id] = {...course, theme: 'christmas'};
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

// Stormøyene is a separate, single-run route. Add it after checkpoint generation.
const stormCourses = [
  {
    id: 'storm-ridge', name: 'Vindeggen', icon: '🌬️', speed: 388, length: 5420,
    hint: 'Følg pilene! Medvinden gir lengre hopp.',
    spikes: [[395, 33], [433, 33], [1050, 34], [1090, 34], [1130, 34], [1880, 34],
      [2195, 34], [2235, 34], [3090, 34], [3130, 34], [3660, 34], [4490, 34], [4530, 34], [5120, 34]],
    gaps: [[690, 145], [1410, 208], [2500, 155], [2800, 128], [3370, 192], [3950, 203], [4790, 165]],
    zones: [[900, 845, 1.32, 1], [2980, 1310, 1.28, .96]],
    overhead: [[1635, 115, 74, 8], [4250, 111, 65, 9]],
    signs: [[900, 'Medvind'], [1750, 'Vindstille'], [2980, 'Kastevind']],
  },
  {
    id: 'storm-towers', name: 'Skyspirene', icon: '🏯', speed: 389, length: 5250,
    hint: 'Klatre til topps og skli ned på andre siden!',
    blocks: [[392, 95, 39], [546, 104, 71], [705, 101, 101], [865, 126, 131],
      [1860, 91, 49], [2020, 92, 80], [2175, 102, 111], [2340, 88, 141], [2505, 132, 170],
      [3610, 109, 49], [3780, 100, 76], [3940, 95, 106], [4100, 99, 132]],
    slides: [[991, 308, 131], [2637, 452, 170], [4199, 236, 132]],
    gaps: [[1480, 153], [3280, 146], [4590, 158]],
    spikes: [[4890, 32], [4928, 32], [4966, 32]],
  },
  {
    id: 'storm-bridge', name: 'Luftbroen', icon: '🌉', speed: 394, length: 5310,
    hint: 'Hopp fra heis til heis over skyhavet.',
    gaps: [[380, 1010], [1930, 750], [2980, 1200], [4660, 445]],
    platforms: [[490, 96, 29, 9], [658, 85, 53, 9], [845, 99, 39, 9], [1055, 92, 26, 9], [1228, 97, 39, 9],
      [2050, 102, 36, 9], [2225, 115, 63, 9], [2420, 106, 66, 9], [2600, 90, 35, 9],
      [3120, 106, 28, 9], [3285, 88, 52, 9], [3455, 89, 77, 9], [3630, 99, 90, 9],
      [3850, 89, 65, 9], [4050, 87, 32, 9], [4700, 76, 24, 9], [4885, 85, 47, 9], [5040, 70, 30, 9]],
    spikes: [[1610, 31], [1646, 31], [2800, 31], [4450, 32]],
  },
  {
    id: 'storm-mine', name: 'Tordengruva', icon: '⛏️', speed: 401, length: 6230,
    hint: 'Slipp hoppknappen under pressene. Løp rett på fjærene!',
    overhead: [[350, 200, 63, 15], [889, 143, 70, 19], [1860, 166, 64, 14],
      [2420, 152, 60, 10], [3480, 168, 69, 20], [4010, 123, 67, 17], [4700, 132, 65, 14]],
    spikes: [[680, 32], [718, 32], [2195, 33], [2233, 33], [3770, 31], [3807, 31], [4970, 32], [5008, 32], [5550, 33], [5588, 33], [5980, 33]],
    launches: [[1200, 0, 940, 'pad'], [2740, 0, 865, 'pad']],
    gaps: [[1250, 305], [2790, 274], [4280, 157], [5260, 166]],
    platforms: [[1510, 104, 86], [3010, 102, 115]],
    signs: [[1090, 'Løp på fjæra'], [2640, 'Fjærhopp']],
  },
  {
    id: 'storm-eye', name: 'Orkanens øye', icon: '🌀', speed: 408, length: 6470,
    hint: 'Lilla piler gir svevehopp. Gule piler gir ekstra fart.',
    zones: [[240, 1110, 1, .7], [2480, 1150, 1.31, 1], [4910, 1260, 1.18, .76]],
    signs: [[240, 'Svevehopp'], [2480, 'Full fart'], [4910, 'Orkan!']],
    gaps: [[508, 238], [1030, 217], [2650, 212], [3360, 201], [3870, 770], [5110, 262], [5800, 288]],
    blocks: [[1550, 106, 43], [1715, 106, 75], [1880, 108, 105]],
    slides: [[1988, 331, 105]],
    spikes: [[2990, 34], [3030, 34], [3070, 34], [5510, 34], [5550, 34], [6270, 34], [6310, 34]],
    platforms: [[4010, 91, 34, 12], [4180, 95, 53, 14], [4350, 94, 77, 12], [4560, 90, 41, 14]],
    overhead: [[4700, 143, 72, 12]],
  },
];

for (const course of stormCourses) {
  worlds[course.id] = {
    theme: 'storm', challenge: true, rings: [], blocks: [], zones: [], overhead: [],
    platforms: [], launches: [], signs: [], ...course,
  };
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
  { id: 'christmas', name: '🎄 Juleverden', first: christmasCourses[0].id },
  { id: 'islands', name: 'Glimmerøyene', first: 'pearl', from: 'volcano' },
  ...actionWorlds.map(region => ({id: region.id, name: region.name, first: region.courses[0][0], from: region.from})),
  { id: 'storm', name: '⚡ Stormøyene', first: stormCourses[0].id },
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

for (const [index, course] of christmasCourses.entries()) {
  const [x, y] = actionMapPositions[index];
  mapNodes.push({
    id: course.id, name: course.name, x, y, region: 'christmas', icon: course.icon,
    difficulty: 'Middels', from: christmasCourses[index - 1]?.id,
  });
}

const stormRequirements = mapNodes.map(node => node.id);
for (const [index, course] of stormCourses.entries()) {
  const [x, y] = actionMapPositions[index];
  mapNodes.push({
    id: course.id, name: course.name, x, y, region: 'storm', icon: course.icon,
    difficulty: 'Vanskelig', from: stormCourses[index - 1]?.id,
  });
}

const characters = [
  { id: 'orange', name: 'Appelsin', icon: '🍊', fur: '#bf8857', face: '#d99e69' },
  { id: 'flower', name: 'Blomma', icon: '🌸', fur: '#bd8468', face: '#d7a080' },
  { id: 'cool', name: 'Kulingen', icon: '🕶️', fur: '#a37959', face: '#bb9572' },
  { id: 'duck', name: 'Andungen', icon: '🐤', fur: '#c79c68', face: '#dfb983', requirement: 'Nå 50 %', unlock: record => record.best >= 50 },
  { id: 'crown', name: 'Prinsessa', icon: '👑', fur: '#ac7758', face: '#d49d71', requirement: 'Kom i mål', unlock: record => record.best === 100 },
  { id: 'rainbow', name: 'Regnbuen', icon: '🌈', fur: '#a27bc0', face: '#cba4df', requirement: 'Fullfør normalmodus', unlock: record => record.normal },
  { id: 'river', name: 'Foss', icon: '💦', fur: '#759db1', face: '#a3d0df', world: 'falls', requirement: 'Fullfør Storfossen' },
  { id: 'mechanic', name: 'Tannhjul', icon: '⚙️', fur: '#b4845e', face: '#ecc995', world: 'clock', requirement: 'Fullfør Klokketårnet' },
  { id: 'astro', name: 'Stjerne', icon: '🌟', fur: '#9b86c9', face: '#d3c1f5', world: 'supernova', requirement: 'Fullfør Supernovaspurten' },
];
