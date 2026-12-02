import { CONFIG } from './config.js';
import { getRandomLetter, isWord } from './words.js';

export function createGameModelState(rng) {
    const rings = [];
    for (let r = 0; r < 3; r++) {
        const ringTiles = [];
        for (let i = 0; i < CONFIG.spokes; i++) {
            ringTiles.push(getRandomLetter(rng));
        }
        rings.push(ringTiles);
    }

    return {
        rings,
        offsets: [0, 0, 0], // integer step offsets [0..7]
        spokeScores: new Array(CONFIG.spokes).fill(0), // counts how many times each spoke scored
        spokeWords: new Array(CONFIG.spokes).fill(null), // last valid word per spoke for display
        score: 0,
        target: CONFIG.baseTarget,
        level: 1,
        timer: CONFIG.roundTime,
        combo: 1,
        comboTimer: 0,
        bestCombo: 1,
        wordsFound: [], // array of { word, timeStr, flare: boolean }
        activeRing: 0, // 0: Ember, 1: Tide, 2: Moss
        solarFlaresTriggered: 0,
        gameOver: false,
        paused: false,
        started: false
    };
}

export function rotateRing(state, ringIndex, delta, rng) {
    if (ringIndex < 0 || ringIndex > 2) return;
    state.offsets[ringIndex] = (state.offsets[ringIndex] + delta + CONFIG.spokes) % CONFIG.spokes;
    checkAndScoreSpokes(state, rng);
}

export function setRingOffset(state, ringIndex, offset, rng) {
    if (ringIndex < 0 || ringIndex > 2) return;
    state.offsets[ringIndex] = (offset % CONFIG.spokes + CONFIG.spokes) % CONFIG.spokes;
    checkAndScoreSpokes(state, rng);
}

export function shuffleRing(state, ringIndex, rng) {
    if (ringIndex < 0 || ringIndex > 2) return;
    const ring = state.rings[ringIndex];
    // Fisher-Yates shuffle
    for (let i = ring.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [ring[i], ring[j]] = [ring[j], ring[i]];
    }
    checkAndScoreSpokes(state, rng);
}

export function getSpokeLetters(state, spokeIndex) {
    // Inner -> Outer: ring 0 (inner), ring 1 (middle), ring 2 (outer)
    // index in ring = (spokeIndex - offset + spokes) % spokes
    const letters = [];
    for (let r = 0; r < 3; r++) {
        const offset = state.offsets[r];
        const tileIdx = (spokeIndex - offset + CONFIG.spokes) % CONFIG.spokes;
        letters.push(state.rings[r][tileIdx]);
    }
    return letters.join('');
}

export function checkAndScoreSpokes(state, rng, onWordScore) {
    if (!state.started || state.gameOver) return;

    for (let i = 0; i < CONFIG.spokes; i++) {
        const word = getSpokeLetters(state, i);
        if (isWord(word)) {
            // Check if this spoke currently has a fresh valid word or if it just became valid
            if (state.spokeWords[i] !== word) {
                state.spokeWords[i] = word;
                state.spokeScores[i]++;

                // Score calculation: 10 + 3*2 = 16 points * combo
                const baseWordScore = CONFIG.wordScore + 3 * CONFIG.letterScore;
                state.combo = Math.max(1, state.combo + 1);
                if (state.combo > state.bestCombo) {
                    state.bestCombo = state.combo;
                }
                state.comboTimer = CONFIG.comboWindow;

                const points = baseWordScore * state.combo;
                state.score += points;

                // Check Solar Flare
                let isFlare = false;
                if (state.spokeScores[i] >= CONFIG.solarFlareSpokeThreshold) {
                    isFlare = true;
                    state.solarFlaresTriggered++;
                    state.score += 50; // Solar flare bonus
                    state.spokeScores[i] = 0; // reset counter

                    // Refill entire ring for that spoke or refresh ring tiles
                    // Spec: "clear a spoke 3 times in a round for a SOLAR FLARE bonus: +50 bonus on top, the whole ring flashes, all its tiles refresh; the spoke's counter then resets to 0."
                    // Which ring? Let's refresh all three rings or refresh the rings. The prompt says "the whole ring flashes, all its tiles refresh". Let's refresh all rings or ring corresponding to spoke? "the whole ring" usually means the rings involved or all rings. Let's refresh all 3 rings with fresh random letters!
                    for (let r = 0; r < 3; r++) {
                        for (let t = 0; t < CONFIG.spokes; t++) {
                            state.rings[r][t] = getRandomLetter(rng);
                        }
                    }
                } else {
                    // Refill the tiles for this word so it doesn't stay indefinitely without re-spinning
                    for (let r = 0; r < 3; r++) {
                        const offset = state.offsets[r];
                        const tileIdx = (i - offset + CONFIG.spokes) % CONFIG.spokes;
                        state.rings[r][tileIdx] = getRandomLetter(rng);
                    }
                }

                // Format time string for wordsFound: e.g. "t: 45s"
                const elapsedSec = Math.floor(CONFIG.roundTime - state.timer);
                const timeStr = `t: ${Math.max(0, elapsedSec)}s`;

                state.wordsFound.unshift({
                    word,
                    timeStr,
                    flare: isFlare
                });

                // Check level up / target beating
                if (state.score >= state.target) {
                    state.level++;
                    const targetInc = Math.floor(100 * 1.5 * state.level);
                    state.target += targetInc;
                }

                if (onWordScore) {
                    onWordScore(word, isFlare);
                }
            }
        } else {
            // Reset spokeWord cache if no longer a word
            state.spokeWords[i] = null;
        }
    }
}

export function updateGameState(state, dt, rng, onWordScore) {
    if (!state.started || state.gameOver || state.paused) return;

    state.timer -= dt;
    if (state.timer <= 0) {
        state.timer = 0;
        state.gameOver = true;
        state.started = false;
        return;
    }

    if (state.comboTimer > 0) {
        state.comboTimer -= dt;
        if (state.comboTimer <= 0) {
            state.combo = 1;
        }
    }

    checkAndScoreSpokes(state, rng, onWordScore);
}
