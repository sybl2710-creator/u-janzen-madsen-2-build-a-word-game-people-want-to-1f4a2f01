import { CONFIG } from './config.js';
import { rotateRing, shuffleRing } from './rings.js';
import { playClickSound, setMuted, getMuted } from './audio.js';

export function setupInput(state, rng, callbacks) {
    let isDragging = false;
    let dragRingIndex = -1;
    let lastAngle = 0;

    function getAngleFromCenter(x, y) {
        return Math.atan2(y - CONFIG.centerY, x - CONFIG.centerX);
    }

    function getRingFromRadius(r) {
        // ringRadii: [120, 175, 230]
        // tileRadius: 22
        for (let i = 0; i < CONFIG.ringRadii.length; i++) {
            const radius = CONFIG.ringRadii[i];
            if (Math.abs(r - radius) <= CONFIG.tileRadius + 15) {
                return i;
            }
        }
        return -1;
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (!state.started || state.gameOver) {
                if (callbacks && callbacks.onRestart) callbacks.onRestart();
            }
            playClickSound();
            return;
        }

        if (e.key.toLowerCase() === 'p') {
            e.preventDefault();
            if (state.started && !state.gameOver) {
                state.paused = !state.paused;
                playClickSound();
            }
            return;
        }

        if (e.key.toLowerCase() === 'm') {
            e.preventDefault();
            setMuted(!getMuted());
            return;
        }

        if (!state.started || state.gameOver || state.paused) return;

        // Ring selection: Up/Down or W/S
        if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
            e.preventDefault();
            state.activeRing = (state.activeRing - 1 + 3) % 3;
            playClickSound();
        } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
            e.preventDefault();
            state.activeRing = (state.activeRing + 1) % 3;
            playClickSound();
        }

        // Ring rotation: Left/Right, A/D, Q/E
        else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a' || e.key.toLowerCase() === 'q') {
            e.preventDefault();
            rotateRing(state, state.activeRing, -1, rng);
            playClickSound();
        } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd' || e.key.toLowerCase() === 'e') {
            e.preventDefault();
            rotateRing(state, state.activeRing, 1, rng);
            playClickSound();
        }

        // Shuffle: Space
        else if (e.code === 'Space') {
            e.preventDefault();
            shuffleRing(state, state.activeRing, rng);
            playClickSound();
        }
    });

    const canvas = document.getElementById('gameCanvas');
    if (canvas) {
        canvas.addEventListener('mousedown', (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (!state.started || state.gameOver) {
                if (callbacks && callbacks.onRestart) callbacks.onRestart();
                playClickSound();
                return;
            }

            const dx = x - CONFIG.centerX;
            const dy = y - CONFIG.centerY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            const clickedRing = getRingFromRadius(dist);
            if (clickedRing !== -1) {
                state.activeRing = clickedRing;
                isDragging = true;
                dragRingIndex = clickedRing;
                lastAngle = getAngleFromCenter(x, y);
                playClickSound();
            }
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging || dragRingIndex === -1 || !state.started || state.gameOver || state.paused) return;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const currentAngle = getAngleFromCenter(x, y);
            const deltaAngle = currentAngle - lastAngle;
            const threshold = (Math.PI * 2) / CONFIG.spokes;

            if (Math.abs(deltaAngle) >= threshold * 0.6) {
                const steps = Math.round(deltaAngle / threshold);
                if (steps !== 0) {
                    rotateRing(state, dragRingIndex, steps, rng);
                    lastAngle = currentAngle;
                    playClickSound();
                }
            }
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
            dragRingIndex = -1;
        });
    }
}
