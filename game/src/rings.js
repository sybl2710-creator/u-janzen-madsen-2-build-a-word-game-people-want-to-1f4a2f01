import { CONFIG } from './config.js';
import { isWord, getRandomLetter } from './words.js';

export function createGameModelState(rng) {
  // 3 rings, each with 8 letters
  const rings = [
    [getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng)],
    [getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng)],
    [getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng), getRandomLetter(rng)]
  ];
  
  const offsets = [0, 0, 0];
  const spokeScores = new Array(CONFIG.spokes).fill(0); // count how many times each spoke scored

  return {
    rings,
    offsets,
    spokeScores,
    score: 0,
    target: CONFIG.baseTarget,
    level: 1,
    timer: CONFIG.roundTime,
    combo: 1,
    comboTimer: 0,
    bestCombo: 1,
    wordsFound: [], // array of { word, spoke, flare }
    activeRing: 0, // 0, 1, 2
    solarFlaresTriggered: 0,
    gameOver: false,
    paused: false,
    started: false
  };
}

export function rotateRing(state, ringIndex, delta, rng) {
  state.offsets[ringIndex] = (state.offsets[ringIndex] + delta + CONFIG.spokes) % CONFIG.spokes;
  checkAndScoreSpokes(state, rng);
}

export function setRingOffset(state, ringIndex, offset, rng) {
  state.offsets[ringIndex] = (offset + CONFIG.spokes) % CONFIG.spokes;
  checkAndScoreSpokes(state, rng);
}

export function shuffleRing(state, ringIndex, rng) {
  for (let i = 0; i < CONFIG.spokes; i++) {
    state.rings[ringIndex][i] = getRandomLetter(rng);
  }
  checkAndScoreSpokes(state, rng);
}

export function getSpokeLetters(state, spokeIndex) {
  const letters = [];
  for (let r = 0; r < 3; r++) {
    const tileIdx = (spokeIndex - state.offsets[r] + CONFIG.spokes * 100) % CONFIG.spokes;
    letters.push(state.rings[r][tileIdx]);
  }
  return letters.join('');
}

export function checkAndScoreSpokes(state, rng, onWordScore) {
  let scoredAny = false;
  const newlyScored = [];

  for (let i = 0; i < CONFIG.spokes; i++) {
    const word = getSpokeLetters(state, i);
    if (isWord(word)) {
      // Check if this is a fresh score or if letters changed
      scoredAny = true;
      state.spokeScores[i]++;
      const isFlare = state.spokeScores[i] >= CONFIG.solarFlareSpokeThreshold;
      if (isFlare) {
        state.solarFlaresTriggered++;
        state.spokeScores[i] = 0;
      }

      // Calculate score with combo multiplier
      const basePoints = CONFIG.wordScore + (3 * CONFIG.letterScore);
      const points = basePoints * state.combo;
      state.score += points;

      newlyScored.push({ word, spoke: i, flare: isFlare, points });
      state.wordsFound.unshift({ word, time: state.timer, flare: isFlare });
      if (state.wordsFound.length > 20) state.wordsFound.pop();

      // Refill tiles on this spoke with new random letters if rng provided
      if (rng) {
        for (let r = 0; r < 3; r++) {
          const tileIdx = (i - state.offsets[r] + CONFIG.spokes * 100) % CONFIG.spokes;
          state.rings[r][tileIdx] = getRandomLetter(rng);
        }
      }

      if (onWordScore) {
        onWordScore(word, isFlare, points);
      }
    }
  }

  if (scoredAny) {
    state.combo++;
    if (state.combo > state.bestCombo) {
      state.bestCombo = state.combo;
    }
    state.comboTimer = CONFIG.comboWindow;

    // Check level up
    if (state.score >= state.target) {
      state.level++;
      state.target += Math.floor(CONFIG.baseTarget * 1.5 * state.level);
    }
  }

  return newlyScored;
}

export function updateGameState(state, dt, rng, onWordScore) {
  if (!state.started || state.paused || state.gameOver) return;

  state.timer -= dt;
  if (state.timer <= 0) {
    state.timer = 0;
    state.gameOver = true;
  }

  if (state.comboTimer > 0) {
    state.comboTimer -= dt;
    if (state.comboTimer <= 0) {
      state.combo = 1;
    }
  }
}
