import { CONFIG } from './config.js';
import { createRNG } from './random.js';
import { createGameModelState, updateGameState, checkAndScoreSpokes } from './rings.js';
import { setupInput } from './input.js';
import { renderGame } from './render.js';
import { stageShot } from './shots.js';
import { playWordChime } from './audio.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const statusDiv = document.getElementById('status');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const urlParams = new URLSearchParams(window.location.search);
    const shot = urlParams.get('shot');
    const seedParam = parseInt(urlParams.get('seed'), 10) || 42;

    const rng = createRNG(seedParam);
    const state = createGameModelState(rng);

    // Callbacks for input restart
    const callbacks = {
        onRestart: () => {
            if (!state.started || state.gameOver) {
                const newRng = createRNG(Date.now());
                const fresh = createGameModelState(newRng);
                Object.assign(state, fresh);
                state.started = true;
                if (statusDiv) statusDiv.textContent = "Game started. Spin rings to align words.";
            }
        }
    };

    setupInput(state, rng, callbacks);

    // If shot parameter is provided (for screenshot generation)
    if (shot) {
        stageShot(shot, state);
    }

    let lastTime = performance.now();
    const dt = 1 / 60; // fixed 60fps step

    function gameLoop(now) {
        // Update game state if running
        if (state.started && !state.gameOver && !state.paused) {
            updateGameState(state, dt, rng, (word, isFlare) => {
                playWordChime(isFlare);
                if (statusDiv) {
                    statusDiv.textContent = `Scored word: ${word}. Score: ${state.score}`;
                }
            });
        }

        // Render
        renderGame(ctx, state);

        // Shot ready signal for screenshot capture tools
        if (shot && !window.__shotReady) {
            // Paint twice to ensure complete rendering
            window.__shotReady = true;
        }

        requestAnimationFrame(gameLoop);
    }

    requestAnimationFrame((time) => {
        // Paint twice for safety in headless screenshoters
        renderGame(ctx, state);
        requestAnimationFrame((time2) => {
            renderGame(ctx, state);
            window.__shotReady = true;
            requestAnimationFrame(gameLoop);
        });
    });
});
