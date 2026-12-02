import { CONFIG } from './config.js';
import { isWord } from './words.js';

export function renderGame(ctx, state) {
    const width = CONFIG.width;
    const height = CONFIG.height;

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#0d0f18");
    bgGrad.addColorStop(1, "#1a1829");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Draw background stars / nebula subtle dots
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    for (let i = 0; i < 40; i++) {
        const sx = (i * 317) % width;
        const sy = (i * 191) % height;
        ctx.fillRect(sx, sy, 2, 2);
    }

    const cx = CONFIG.centerX;
    const cy = CONFIG.centerY;

    // 2. Spokes and Spoke Words (only when started and word valid)
    for (let i = 0; i < CONFIG.spokes; i++) {
        const angle = (i * 2 * Math.PI) / CONFIG.spokes - Math.PI / 2;
        const innerRadius = CONFIG.ringRadii[0] - CONFIG.tileRadius - 5;
        const outerRadius = CONFIG.ringRadii[2] + CONFIG.tileRadius + 15;

        const x1 = cx + Math.cos(angle) * innerRadius;
        const y1 = cy + Math.sin(angle) * innerRadius;
        const x2 = cx + Math.cos(angle) * outerRadius;
        const y2 = cy + Math.sin(angle) * outerRadius;

        // Check if spoke forms a valid word
        const offset0 = state.offsets[0];
        const offset1 = state.offsets[1];
        const offset2 = state.offsets[2];
        const w0 = state.rings[0][(i - offset0 + CONFIG.spokes) % CONFIG.spokes];
        const w1 = state.rings[1][(i - offset1 + CONFIG.spokes) % CONFIG.spokes];
        const w2 = state.rings[2][(i - offset2 + CONFIG.spokes) % CONFIG.spokes];
        const spokeWord = w0 + w1 + w2;
        const isValid = state.started && isWord(spokeWord);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = isValid ? CONFIG.wordHighlight : "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = isValid ? 3 : 1;
        ctx.stroke();

        // Draw word label at outer edge if valid and started
        if (isValid) {
            const labelX = cx + Math.cos(angle) * (outerRadius + 22);
            const labelY = cy + Math.sin(angle) * (outerRadius + 22);
            ctx.fillStyle = CONFIG.wordHighlight;
            ctx.font = "bold 16px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(spokeWord, labelX, labelY);
        }
    }

    // 3. Sun (Sol) with face
    const sunGrad = ctx.createRadialGradient(cx - 10, cy - 10, 5, cx, cy, CONFIG.sunRadius);
    sunGrad.addColorStop(0, "#fff085");
    sunGrad.addColorStop(0.5, CONFIG.sunCore);
    sunGrad.addColorStop(1, "#f59e0b");

    ctx.beginPath();
    ctx.arc(cx, cy, CONFIG.sunRadius, 0, 2 * Math.PI);
    ctx.fillStyle = sunGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fbbf24";
    ctx.stroke();

    // Sun face (eyes and smile)
    ctx.fillStyle = "#1e293b";
    // Left eye
    ctx.beginPath();
    ctx.arc(cx - 22, cy - 10, 7, 0, 2 * Math.PI);
    ctx.fill();
    // Right eye
    ctx.beginPath();
    ctx.arc(cx + 22, cy - 10, 7, 0, 2 * Math.PI);
    ctx.fill();
    // Smile
    ctx.beginPath();
    ctx.arc(cx, cy + 5, 22, 0, Math.PI, false);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#1e293b";
    ctx.stroke();

    // 4. Rings and Tiles
    const ringNames = ["Ember", "Tide", "Moss"];
    for (let r = 0; r < 3; r++) {
        const radius = CONFIG.ringRadii[r];
        const isSelected = (state.activeRing === r && state.started && !state.gameOver);

        // Ring Orbit circle
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
        ctx.strokeStyle = isSelected ? CONFIG.ringSelected : "rgba(255, 255, 255, 0.15)";
        ctx.lineWidth = isSelected ? 3 : 1.5;
        if (isSelected) {
            ctx.setLineDash([6, 4]);
        } else {
            ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Tiles
        const offset = state.offsets[r];
        for (let i = 0; i < CONFIG.spokes; i++) {
            const angle = (i * 2 * Math.PI) / CONFIG.spokes - Math.PI / 2;
            const tx = cx + Math.cos(angle) * radius;
            const ty = cy + Math.sin(angle) * radius;

            const letter = state.rings[r][(i - offset + CONFIG.spokes) % CONFIG.spokes];

            ctx.beginPath();
            ctx.arc(tx, ty, CONFIG.tileRadius, 0, 2 * Math.PI);
            ctx.fillStyle = CONFIG.tileBg;
            ctx.fill();
            ctx.lineWidth = isSelected ? 2.5 : 1.5;
            ctx.strokeStyle = isSelected ? CONFIG.ringSelected : CONFIG.textSub;
            ctx.stroke();

            ctx.fillStyle = isSelected ? CONFIG.ringSelected : CONFIG.tileText;
            ctx.font = "bold 20px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(letter, tx, ty);
        }
    }

    // 5. HUD Top-Left Panel (20, 20, 320x220)
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 2;
    ctx.fillRect(20, 20, 320, 220);
    ctx.strokeRect(20, 20, 320, 220);

    ctx.fillStyle = CONFIG.wordHighlight;
    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("WORD ORBIT", 40, 35);

    ctx.font = "16px sans-serif";
    ctx.fillStyle = CONFIG.textMain;
    ctx.fillText(`SCORE: ${state.score}`, 40, 75);
    ctx.fillText(`TARGET: ${state.target} (Lv ${state.level})`, 40, 105);

    const mins = Math.floor(state.timer / 60);
    const secs = Math.floor(state.timer % 60);
    const timeStr = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    ctx.fillText(`TIME: ${timeStr}`, 40, 135);

    ctx.fillText(`COMBO: x${state.combo} (Best: x${state.bestCombo})`, 40, 165);

    // Combo timer bar
    if (state.combo > 1) {
        const barWidth = 280;
        const barHeight = 6;
        const fill = (state.comboTimer / CONFIG.comboWindow) * barWidth;
        ctx.fillStyle = "rgba(255,255,255,0.2)";
        ctx.fillRect(40, 200, barWidth, barHeight);
        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.fillRect(40, 200, Math.max(0, fill), barHeight);
    }

    // 6. HUD Top-Right Panel (940, 20, 320x360) - Words Found list
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.fillRect(940, 20, 320, 360);
    ctx.strokeRect(940, 20, 320, 360);

    ctx.fillStyle = CONFIG.wordHighlight;
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("WORDS FOUND", 960, 35);

    ctx.font = "14px sans-serif";
    ctx.fillStyle = CONFIG.textMain;
    let listY = 70;
    const maxShow = 12;
    for (let i = 0; i < Math.min(state.wordsFound.length, maxShow); i++) {
        const wf = state.wordsFound[i];
        const flareTag = wf.flare ? " ★" : "";
        ctx.fillText(`${wf.word}  (${wf.timeStr})${flareTag}`, 960, listY);
        listY += 24;
    }

    // 7. Bottom-Centre Bar
    const activeName = ringNames[state.activeRing] || "Ember";
    const barText = `Active Ring: [${state.activeRing + 1}] ${activeName} | Arrows/Drag: Spin | Space: Shuffle | M: Mute | P: Pause`;
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(width / 2 - 380, height - 50, 760, 38);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.strokeRect(width / 2 - 380, height - 50, 760, 38);

    ctx.fillStyle = CONFIG.textMain;
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(barText, width / 2, height - 31);

    // 8. Title Screen Overlay
    if (!state.started && !state.gameOver) {
        ctx.fillStyle = "rgba(13, 15, 24, 0.78)";
        ctx.fillRect(0, 0, width, height);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 48px sans-serif";
        ctx.fillText("WORD ORBIT", width / 2, 130);

        ctx.fillStyle = CONFIG.textMain;
        ctx.font = "20px sans-serif";
        ctx.fillText("Spin the concentric star rings, align spokes, and spell 3-letter words!", width / 2, 185);

        // How to play box
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
        ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
        ctx.lineWidth = 2;
        ctx.fillRect(width / 2 - 420, 220, 840, 340);
        ctx.strokeRect(width / 2 - 420, 220, 840, 340);

        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 20px sans-serif";
        ctx.fillText("HOW TO PLAY", width / 2, 250);

        const instructions = [
            "Up / Down / Click: Select inner (Ember), middle (Tide), or outer (Moss) star ring.",
            "Left / Right / Drag: Rotate selected ring to align letters along spokes.",
            "Q / E / Drag: Spin ring smoothly to match English 3-letter words.",
            "Spacebar: Shuffle current ring tiles if stuck.",
            "Build combo multipliers and trigger Solar Flares for massive scores!"
        ];

        ctx.fillStyle = CONFIG.textMain;
        ctx.font = "16px sans-serif";
        let instY = 295;
        instructions.forEach((line) => {
            ctx.fillText(line, width / 2, instY);
            instY += 40;
        });

        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("PRESS ENTER OR CLICK ANYWHERE TO START", width / 2, 625);
    }

    // 9. Pause Screen Overlay
    if (state.paused && state.started && !state.gameOver) {
        ctx.fillStyle = "rgba(13, 15, 24, 0.85)";
        ctx.fillRect(0, 0, width, height);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 44px sans-serif";
        ctx.fillText("GAME PAUSED", width / 2, height / 2 - 30);

        ctx.fillStyle = CONFIG.textMain;
        ctx.font = "20px sans-serif";
        ctx.fillText("Press P to Resume", width / 2, height / 2 + 30);
    }

    // 10. End Screen Overlay
    if (state.gameOver) {
        ctx.fillStyle = "rgba(13, 15, 24, 0.90)";
        ctx.fillRect(0, 0, width, height);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 44px sans-serif";
        ctx.fillText("ROUND COMPLETE", width / 2, 90);

        ctx.fillStyle = CONFIG.textMain;
        ctx.font = "24px sans-serif";
        ctx.fillText(`Score: ${state.score}`, width / 2, 145);
        ctx.fillText(`Best Combo: x${state.bestCombo}  |  Words Found: ${state.wordsFound.length}`, width / 2, 185);

        if (state.score >= state.target) {
            ctx.fillStyle = CONFIG.success;
            ctx.font = "bold 22px sans-serif";
            ctx.fillText(`Target Beaten! (Lv ${state.level})`, width / 2, 225);
        }

        // Words found list box
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.lineWidth = 2;
        ctx.fillRect(width / 2 - 350, 255, 700, 310);
        ctx.strokeRect(width / 2 - 350, 255, 700, 310);

        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 18px sans-serif";
        ctx.fillText("WORDS FOUND:", width / 2, 285);

        ctx.fillStyle = CONFIG.textMain;
        ctx.font = "16px sans-serif";
        const wordListStr = state.wordsFound.map(wf => wf.word).join(", ") || "None";
        // Wrap words nicely or show them
        const maxCharsPerLine = 60;
        let line = "";
        let lineY = 325;
        const wordsArr = state.wordsFound.map(wf => wf.word);
        let currentLineWords = [];
        for (let i = 0; i < wordsArr.length; i++) {
            currentLineWords.push(wordsArr[i]);
            if (currentLineWords.join(", ").length > 55 || i === wordsArr.length - 1) {
                ctx.fillText(currentLineWords.join(", "), width / 2, lineY);
                lineY += 30;
                currentLineWords = [];
            }
        }
        if (wordsArr.length === 0) {
            ctx.fillText("No words found", width / 2, 325);
        }

        ctx.fillStyle = CONFIG.wordHighlight;
        ctx.font = "bold 24px sans-serif";
        ctx.fillText("PRESS ENTER TO PLAY AGAIN", width / 2, 630);
    }
}
