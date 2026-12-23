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
};

// A map node becomes playable when a matching entry is added to worlds.
const mapNodes = [
  { id: 'valley', name: 'Capybaradalen', icon: '🌿', difficulty: 'Lett', x: 280, y: 237 },
  { id: 'beach', name: 'Badeøya', icon: '🏝️', difficulty: 'Middels', x: 132, y: 144, from: 'valley' },
  { id: 'jungle', name: 'Jungelen', icon: '🌴', difficulty: 'Middels', x: 428, y: 144, from: 'valley' },
  { id: 'snow', name: 'Snøfjellet', icon: '❄️', difficulty: 'Vanskelig', x: 99, y: 55, from: 'beach' },
  { id: 'volcano', name: 'Vulkanøya', icon: '🌋', difficulty: 'Vanskelig', x: 460, y: 55, from: 'jungle' },
];

const characters = [
  { id: 'orange', name: 'Appelsin', icon: '🍊', fur: '#bf8857', face: '#d99e69' },
  { id: 'flower', name: 'Blomma', icon: '🌸', fur: '#bd8468', face: '#d7a080' },
  { id: 'cool', name: 'Kulingen', icon: '🕶️', fur: '#a37959', face: '#bb9572' },
  { id: 'duck', name: 'Andungen', icon: '🐤', fur: '#c79c68', face: '#dfb983', requirement: 'Nå 50 %', unlock: record => record.best >= 50 },
  { id: 'crown', name: 'Prinsessa', icon: '👑', fur: '#ac7758', face: '#d49d71', requirement: 'Kom i mål', unlock: record => record.best === 100 },
  { id: 'rainbow', name: 'Regnbuen', icon: '🌈', fur: '#a27bc0', face: '#cba4df', requirement: 'Fullfør normalmodus', unlock: record => record.normal },
];
