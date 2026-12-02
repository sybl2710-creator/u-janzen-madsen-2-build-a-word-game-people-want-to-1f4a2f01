import { CONFIG } from './config.js';
import { rotateRing, shuffleRing, checkAndScoreSpokes } from './rings.js';
import { playClickSound, setMuted, getMuted } from './audio.js';

export function setupInput(state, rng, callbacks) {
  let isDragging = false;
  let dragRing = 0;
  let startAngle = 0;
  let initialOffset = 0;

  const canvas = document.getElementById('gameCanvas');

  function getAngle(x, y) {
    const dx = x - CONFIG.centerX;
    const dy = y - CONFIG.centerY;
    return Math.atan2(dy, dx);
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM') {
      setMuted(!getMuted());
      playClickSound();
      return;
    }

    if (!state.started) {
      if (e.code === 'Enter' || e.code === 'Space') {
        state.started = true;
        playClickSound();
        if (callbacks.onStart) callbacks.onStart();
      }
      return;
    }

    if (state.gameOver) {
      if (e.code === 'Enter' || e.code === 'Space') {
        if (callbacks.onRestart) callbacks.onRestart();
        playClickSound();
      }
      return;
    }

    if (e.code === 'KeyP') {
      state.paused = !state.paused;
      playClickSound();
      return;
    }

    if (state.paused) return;

    if (e.code === 'ArrowUp' || e.code === 'BracketLeft') {
      state.activeRing = (state.activeRing - 1 + 3) % 3;
      playClickSound();
    } else if (e.code === 'ArrowDown' || e.code === 'BracketRight') {
      state.activeRing = (state.activeRing + 1) % 3;
      playClickSound();
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyQ') {
      rotateRing(state, state.activeRing, -1, rng);
      playClickSound();
    } else if (e.code === 'ArrowRight' || e.code === 'KeyE') {
      rotateRing(state, state.activeRing, 1, rng);
      playClickSound();
    } else if (e.code === 'Space') {
      shuffleRing(state, state.activeRing, rng);
      playClickSound();
    } else if (['Digit1', 'Digit2', 'Digit3'].includes(e.code)) {
      const ringIdx = parseInt(e.code[5]) - 1;
      state.activeRing = ringIdx;
      playClickSound();
    }
  });

  if (canvas) {
    canvas.addEventListener('mousedown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (CONFIG.width / rect.width);
      const y = (e.clientY - rect.top) * (CONFIG.height / rect.height);

      const dx = x - CONFIG.centerX;
      const dy = y - CONFIG.centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let clickedRing = -1;
      for (let i = 0; i < CONFIG.ringRadii.length; i++) {
        if (Math.abs(dist - CONFIG.ringRadii[i]) < CONFIG.tileRadius * 1.5) {
          clickedRing = i;
          break;
        }
      }

      if (!state.started) {
        state.started = true;
        playClickSound();
        if (callbacks.onStart) callbacks.onStart();
        return;
      }

      if (state.gameOver) {
        if (callbacks.onRestart) callbacks.onRestart();
        playClickSound();
        return;
      }

      if (clickedRing !== -1) {
        state.activeRing = clickedRing;
        isDragging = true;
        dragRing = clickedRing;
        startAngle = getAngle(x, y);
        initialOffset = state.offsets[dragRing];
        playClickSound();
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging || state.paused || !state.started || state.gameOver) return;

      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (CONFIG.width / rect.width);
      const y = (e.clientY - rect.top) * (CONFIG.height / rect.height);

      const currentAngle = getAngle(x, y);
      const diffAngle = currentAngle - startAngle;
      const sectorAngle = (Math.PI * 2) / CONFIG.spokes;
      const steps = Math.round(diffAngle / sectorAngle);

      const newOffset = (initialOffset - steps + CONFIG.spokes * 100) % CONFIG.spokes;
      if (newOffset !== state.offsets[dragRing]) {
        state.offsets[dragRing] = newOffset;
        checkAndScoreSpokes(state, rng);
      }
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        checkAndScoreSpokes(state, rng);
      }
    });
  }
}
