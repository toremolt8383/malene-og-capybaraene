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
