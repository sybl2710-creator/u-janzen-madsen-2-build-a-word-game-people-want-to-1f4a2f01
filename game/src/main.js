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

  // Load best score from localStorage
  let bestScore = 0;
  try {
    const saved = localStorage.getItem('wordOrbitBestScore');
    if (saved) bestScore = parseInt(saved, 10) || 0;
  } catch (e) {}
  state.bestScore = bestScore;

  const callbacks = {
    onStart: () => {
      state.started = true;
      if (statusEl) statusEl.textContent = 'Game started. Rotate rings to spell words along spokes.';
    },
    onRestart: () => {
      const newRng = createRNG(Date.now());
      Object.assign(state, createGameModelState(newRng));
      state.started = true;
      state.bestScore = bestScore;
      if (statusEl) statusEl.textContent = 'New round started.';
    }
  };

  setupInput(state, rng, callbacks);

  if (shot) {
    stageShot(shot, state);
  }

  let lastTime = performance.now();
  let frameCount = 0;
  let lastSecondCheck = 0;

  function gameLoop(time) {
    const dt = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    // Check timer tick sound
    const prevTimer = state.timer;
    
    // Update game state
    updateGameState(state, dt, rng, (word, isFlare, points) => {
      playWordChime(isFlare);
      if (state.score > state.bestScore) {
        state.bestScore = state.score;
        try {
          localStorage.setItem('wordOrbitBestScore', state.bestScore.toString());
        } catch (e) {}
      }
      if (statusEl) {
        statusEl.textContent = `Scored word ${word}! ${isFlare ? 'Solar Flare! ' : ''}+${points} points. Score: ${state.score}`;
      }
    });

    if (state.started && !state.paused && !state.gameOver) {
      if (Math.floor(prevTimer) > Math.floor(state.timer) && state.timer <= 10 && state.timer > 0) {
        playTickSound();
      }
      if (state.gameOver && statusEl) {
        statusEl.textContent = `Round over! Final score: ${state.score}. Press Enter to play again.`;
      }
    }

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
