import { CONFIG } from './config.js';

export function stageShot(name, state) {
  if (name === 'start') {
    state.started = false;
    state.gameOver = false;
    state.paused = false;
    state.score = 0;
    state.timer = CONFIG.roundTime;
    state.combo = 1;
    state.bestCombo = 1;
    state.wordsFound = [];
    state.offsets = [0, 0, 0];
  } else if (name === 'play') {
    state.started = true;
    state.gameOver = false;
    state.paused = false;
    state.score = 42;
    state.timer = 47;
    state.combo = 3;
    state.bestCombo = 3;
    state.level = 1;
    state.target = CONFIG.baseTarget;
    state.offsets = [0, 0, 0];

    // Force spoke 0 to spell S-U-N
    if (state.rings && state.rings.length >= 3) {
      state.rings[0][0] = 'S';
      state.rings[1][0] = 'U';
      state.rings[2][0] = 'N';
    }

    state.wordsFound = [
      { word: 'SUN', timeStr: 't: 22s', flare: false },
      { word: 'SKY', timeStr: 't: 14s', flare: false },
      { word: 'CAT', timeStr: 't: 5s', flare: false }
    ];

    state.spokeWords = [ 'SUN', null, null, null, null, null, null, null ];
  } else if (name === 'end') {
    state.started = false;
    state.gameOver = true;
    state.paused = false;
    state.score = 128;
    state.timer = 0;
    state.bestCombo = 4;
    state.level = 1;
    state.target = CONFIG.baseTarget;
    state.wordsFound = [
      { word: 'ARC', timeStr: 't: 82s', flare: true },
      { word: 'DOG', timeStr: 't: 60s', flare: false },
      { word: 'RUN', timeStr: 't: 35s', flare: false },
      { word: 'SUN', timeStr: 't: 10s', flare: false }
    ];
  }
}
