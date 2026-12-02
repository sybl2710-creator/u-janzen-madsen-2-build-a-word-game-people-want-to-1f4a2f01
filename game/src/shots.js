import { createGameModelState } from './rings.js';
import { createRNG } from './random.js';

export function stageShot(name, state) {
  if (name === 'start') {
    state.started = false;
    state.paused = false;
    state.gameOver = false;
    state.score = 0;
    state.timer = 90;
    state.combo = 1;
    state.wordsFound = [];
  } else if (name === 'play') {
    state.started = true;
    state.paused = false;
    state.gameOver = false;
    state.score = 42;
    state.timer = 47; // 0:47
    state.combo = 3;
    state.level = 1;
    state.target = 100;
    state.wordsFound = [
      { word: 'SUN', time: 55, flare: false },
      { word: 'SKY', time: 70, flare: false },
      { word: 'CAT', time: 82, flare: false }
    ];
    // Force set spoke 0 to spell 'SUN' for visual demo
    // Ring 0 at spoke 0 -> 'S', Ring 1 -> 'U', Ring 2 -> 'N'
    state.rings[0][0] = 'S';
    state.rings[1][0] = 'U';
    state.rings[2][0] = 'N';
    state.offsets[0] = 0;
    state.offsets[1] = 0;
    state.offsets[2] = 0;
  } else if (name === 'end') {
    state.started = true;
    state.paused = false;
    state.gameOver = true;
    state.score = 128;
    state.timer = 0;
    state.combo = 1;
    state.bestCombo = 4;
    state.wordsFound = [
      { word: 'ARC', time: 5, flare: true },
      { word: 'DOG', time: 22, flare: false },
      { word: 'RUN', time: 40, flare: false },
      { word: 'SUN', time: 65, flare: false }
    ];
  }
}
