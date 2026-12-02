import { CONFIG } from './config.js';
import { createRNG } from './random.js';
import { createGameModelState, updateGameState } from './rings.js';
import { setupInput } from './input.js';
import { renderGame } from './render.js';
import { stageShot } from './shots.js';
import { playWordChime, playTickSound } from './audio.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const statusEl = document.getElementById('status');

  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seedParam = params.get('seed');
  const seed = seedParam ? parseInt(seedParam, 10) : 1;

  const rng = createRNG(seed);
  const state = createGameModelState(rng);

  // Callbacks for sound and announcements
  const callbacks = {
    onStart: () => {
      if (statusEl) statusEl.textContent = 'Game started. Rotate rings to spell words.';
    },
    onRestart: () => {
      const newRng = createRNG(Date.now());
      Object.assign(state, createGameModelState(newRng));
      state.started = true;
      if (statusEl) statusEl.textContent = 'New game started.';
    }
  };

  setupInput(state, rng, callbacks);

  if (shot) {
    stageShot(shot, state);
  }

  let lastTime = performance.now();
  let frameCount = 0;

  function gameLoop(time) {
    const dt = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    // Update game state
    updateGameState(state, dt, rng, (word, isFlare, points) => {
      playWordChime(isFlare);
      if (statusEl) {
        statusEl.textContent = `Scored word: ${word}! +${points} points`;
      }
    });

    // Render game
    renderGame(ctx, state);

    // Shot staging check for screenshot capture
    if (shot) {
      frameCount++;
      if (frameCount >= 2) {
        window.__shotReady = true;
      }
    }

    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
});
