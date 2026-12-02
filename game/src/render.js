import { CONFIG } from './config.js';
import { getSpokeLetters } from './rings.js';
import { isWord } from './words.js';

export function renderGame(ctx, state) {
  // Clear & background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, CONFIG.height);
  bgGrad.addColorStop(0, CONFIG.colors.bgSkyStart);
  bgGrad.addColorStop(1, CONFIG.colors.bgSkyEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  // Draw spokes
  for (let i = 0; i < CONFIG.spokes; i++) {
    const angle = (i * Math.PI * 2) / CONFIG.spokes - Math.PI / 2;
    const x2 = CONFIG.centerX + Math.cos(angle) * (CONFIG.ringRadii[2] + CONFIG.tileRadius);
    const y2 = CONFIG.centerY + Math.sin(angle) * (CONFIG.ringRadii[2] + CONFIG.tileRadius);

    const word = getSpokeLetters(state, i);
    const valid = isWord(word);

    ctx.beginPath();
    ctx.moveTo(CONFIG.centerX, CONFIG.centerY);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = (valid && state.started) ? CONFIG.colors.spokeActive : CONFIG.colors.spokeLine;
    ctx.lineWidth = (valid && state.started) ? 3 : 1;
    ctx.stroke();

    // Spoke word preview or highlight tag at outer edge (only when started!)
    if (valid && state.started) {
      ctx.save();
      ctx.fillStyle = CONFIG.colors.wordHighlight;
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const labelX = CONFIG.centerX + Math.cos(angle) * (CONFIG.ringRadii[2] + CONFIG.tileRadius + 28);
      const labelY = CONFIG.centerY + Math.sin(angle) * (CONFIG.ringRadii[2] + CONFIG.tileRadius + 28);
      ctx.fillText(word, labelX, labelY);
      ctx.restore();
    }
  }

  // Draw Sun in center
  ctx.save();
  const sunGrad = ctx.createRadialGradient(CONFIG.centerX, CONFIG.centerY, 10, CONFIG.centerX, CONFIG.centerY, CONFIG.sunRadius);
  sunGrad.addColorStop(0, '#fff5cc');
  sunGrad.addColorStop(0.6, CONFIG.colors.sunCore);
  sunGrad.addColorStop(1, 'rgba(255, 170, 51, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(CONFIG.centerX, CONFIG.centerY, CONFIG.sunRadius * 1.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = CONFIG.colors.sunCore;
  ctx.beginPath();
  ctx.arc(CONFIG.centerX, CONFIG.centerY, CONFIG.sunRadius, 0, Math.PI * 2);
  ctx.fill();

  // Sun face (cute eyes and smile)
  ctx.fillStyle = CONFIG.colors.sunFace;
  ctx.beginPath();
  ctx.arc(CONFIG.centerX - 20, CONFIG.centerY - 10, 6, 0, Math.PI * 2);
  ctx.arc(CONFIG.centerX + 20, CONFIG.centerY - 10, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(CONFIG.centerX, CONFIG.centerY + 8, 22, 0, Math.PI);
  ctx.lineWidth = 4;
  ctx.strokeStyle = CONFIG.colors.sunFace;
  ctx.stroke();
  ctx.restore();

  // Draw Rings & Tiles
  for (let r = 0; r < 3; r++) {
    const radius = CONFIG.ringRadii[r];
    const isSelected = (state.activeRing === r);

    // Ring track
    ctx.beginPath();
    ctx.arc(CONFIG.centerX, CONFIG.centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = isSelected ? CONFIG.colors.ringSelected : CONFIG.colors.ringBorder;
    ctx.lineWidth = isSelected ? 3 : 2;
    ctx.stroke();

    // Tiles on ring
    for (let i = 0; i < CONFIG.spokes; i++) {
      const angle = (i * Math.PI * 2) / CONFIG.spokes - Math.PI / 2;
      const tileX = CONFIG.centerX + Math.cos(angle) * radius;
      const tileY = CONFIG.centerY + Math.sin(angle) * radius;

      // Get letter from state
      const tileIdx = (i - state.offsets[r] + CONFIG.spokes * 100) % CONFIG.spokes;
      const letter = state.rings[r][tileIdx];

      ctx.save();
      ctx.beginPath();
      ctx.arc(tileX, tileY, CONFIG.tileRadius, 0, Math.PI * 2);
      ctx.fillStyle = CONFIG.colors.tileBg;
      ctx.fill();
      ctx.strokeStyle = isSelected ? CONFIG.colors.ringSelected : CONFIG.colors.ringBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isSelected ? CONFIG.colors.textMain : CONFIG.colors.tileText;
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letter, tileX, tileY);
      ctx.restore();
    }
  }

  // Draw HUD (Left sidebar / top banner)
  drawHUD(ctx, state);

  // Draw Screens if not started or paused or game over
  if (!state.started) {
    drawTitleScreen(ctx);
  } else if (state.paused) {
    drawPauseScreen(ctx);
  } else if (state.gameOver) {
    drawEndScreen(ctx, state);
  }
}

function drawHUD(ctx, state) {
  ctx.save();
  // Top bar background panel
  ctx.fillStyle = 'rgba(13, 15, 24, 0.85)';
  ctx.fillRect(20, 20, 320, 220);
  ctx.strokeStyle = CONFIG.colors.ringBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 320, 220);

  ctx.fillStyle = CONFIG.colors.textMain;
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('WORD ORBIT', 40, 55);

  ctx.font = '16px sans-serif';
  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.fillText(`SCORE:`, 40, 95);
  ctx.fillStyle = CONFIG.colors.wordHighlight;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`${state.score}`, 120, 95);

  ctx.font = '16px sans-serif';
  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.fillText(`TARGET:`, 40, 130);
  ctx.fillStyle = CONFIG.colors.textMain;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`${state.target} (Lv ${state.level})`, 120, 130);

  ctx.font = '16px sans-serif';
  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.fillText(`TIME:`, 40, 165);
  ctx.fillStyle = state.timer <= 10 ? CONFIG.colors.accent : CONFIG.colors.textMain;
  ctx.font = 'bold 20px sans-serif';
  const mins = Math.floor(state.timer / 60);
  const secs = Math.floor(state.timer % 60);
  ctx.fillText(`${mins}:${secs < 10 ? '0' : ''}${secs}`, 120, 165);

  ctx.font = '16px sans-serif';
  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.fillText(`COMBO:`, 40, 200);
  ctx.fillStyle = CONFIG.colors.success;
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`x${state.combo}`, 120, 200);

  // Right sidebar: Words Found List
  ctx.fillStyle = 'rgba(13, 15, 24, 0.85)';
  ctx.fillRect(CONFIG.width - 340, 20, 320, 360);
  ctx.strokeStyle = CONFIG.colors.ringBorder;
  ctx.strokeRect(CONFIG.width - 340, 20, 320, 360);

  ctx.fillStyle = CONFIG.colors.textMain;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('WORDS FOUND', CONFIG.width - 320, 55);

  ctx.font = '15px sans-serif';
  let yPos = 90;
  const list = state.wordsFound.slice(0, 10);
  if (list.length === 0) {
    ctx.fillStyle = CONFIG.colors.textSub;
    ctx.fillText('Align rings to spell 3-letter words!', CONFIG.width - 320, yPos);
  } else {
    list.forEach((item, idx) => {
      ctx.fillStyle = item.flare ? CONFIG.colors.flare : CONFIG.colors.success;
      ctx.fillText(`${item.word}`, CONFIG.width - 320, yPos);
      ctx.fillStyle = CONFIG.colors.textSub;
      ctx.fillText(`t: ${Math.floor(item.time)}s ${item.flare ? '★ FLARE' : ''}`, CONFIG.width - 240, yPos);
      yPos += 26;
    });
  }

  // Active ring indicator at bottom center
  ctx.fillStyle = 'rgba(13, 15, 24, 0.9)';
  ctx.fillRect(CONFIG.centerX - 180, CONFIG.height - 60, 360, 45);
  ctx.strokeStyle = CONFIG.colors.ringBorder;
  ctx.strokeRect(CONFIG.centerX - 180, CONFIG.height - 60, 360, 45);

  ctx.fillStyle = CONFIG.colors.textMain;
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Active Ring: [${state.activeRing + 1}]  |  Arrows/Drag: Spin  |  Space: Shuffle`, CONFIG.centerX, CONFIG.height - 35);
  ctx.textAlign = 'left';

  ctx.restore();
}

function drawTitleScreen(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 12, 20, 0.62)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.colors.wordHighlight;
  ctx.font = 'bold 52px sans-serif';
  ctx.fillText('WORD ORBIT', CONFIG.centerX, 150);

  ctx.fillStyle = CONFIG.colors.textMain;
  ctx.font = '22px sans-serif';
  ctx.fillText('Spin the concentric star rings, align spokes, and spell 3-letter words!', CONFIG.centerX, 210);

  // How to play box
  ctx.fillStyle = 'rgba(25, 30, 45, 0.9)';
  ctx.fillRect(CONFIG.centerX - 350, 260, 700, 260);
  ctx.strokeStyle = CONFIG.colors.ringBorder;
  ctx.strokeRect(CONFIG.centerX - 350, 260, 700, 260);

  ctx.fillStyle = CONFIG.colors.wordHighlight;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HOW TO PLAY', CONFIG.centerX, 295);

  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.font = '16px sans-serif';
  ctx.textAlign = 'left';
  const instructions = [
    '• Up / Down / Click: Select inner, middle, or outer star ring.',
    '• Left / Right / Drag: Rotate selected ring to align letters along spokes.',
    '• Q / E / Drag: Spin ring smoothly to match English 3-letter words.',
    '• Spacebar: Shuffle current ring tiles if stuck.',
    '• Build combo multipliers and trigger Solar Flares for massive scores!'
  ];
  let y = 330;
  instructions.forEach(line => {
    ctx.fillText(line, CONFIG.centerX - 320, y);
    y += 30;
  });

  // Start button prompt
  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.colors.success;
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('PRESS ENTER OR CLICK ANYWHERE TO START', CONFIG.centerX, 580);
  ctx.restore();
}

function drawPauseScreen(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.colors.textMain;
  ctx.font = 'bold 48px sans-serif';
  ctx.fillText('GAME PAUSED', CONFIG.centerX, CONFIG.centerY - 20);

  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.font = '20px sans-serif';
  ctx.fillText('Press P to Resume', CONFIG.centerX, CONFIG.centerY + 30);
  ctx.restore();
}

function drawEndScreen(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 12, 20, 0.88)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.colors.wordHighlight;
  ctx.font = 'bold 48px sans-serif';
  ctx.fillText('ROUND COMPLETE', CONFIG.centerX, 160);

  ctx.font = '28px sans-serif';
  ctx.fillStyle = CONFIG.colors.wordHighlight;
  ctx.fillText(`Score: ${state.score}`, CONFIG.centerX, 220);

  ctx.fillStyle = CONFIG.colors.textSub;
  ctx.font = '18px sans-serif';
  ctx.fillText(`Best Combo: x${state.bestCombo}  |  Words Found: ${state.wordsFound.length}`, CONFIG.centerX, 270);

  let y = 350;
  if (state.score >= state.target) {
    ctx.fillStyle = CONFIG.colors.success;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`Target Beaten! (Lv ${state.level})`, CONFIG.centerX, 310);
    y = 370;
  }

  ctx.fillStyle = CONFIG.colors.success;
  ctx.font = '18px sans-serif';
  ctx.fillText('WORDS FOUND:', CONFIG.centerX, y);
  const wordsStr = state.wordsFound.slice(0, 12).map(w => typeof w === 'string' ? w : w.word).join(' ');
  ctx.fillText(wordsStr, CONFIG.centerX, y + 25);

  ctx.fillStyle = CONFIG.colors.success;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('PRESS ENTER TO PLAY AGAIN', CONFIG.centerX, 520);
  ctx.restore();
}
