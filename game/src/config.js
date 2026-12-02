export const CONFIG = {
  width: 1280,
  height: 720,
  centerX: 640,
  centerY: 360,
  sunRadius: 75,
  ringRadii: [120, 175, 230],
  tileRadius: 22,
  spokes: 8,
  roundTime: 90,
  baseTarget: 100,
  comboWindow: 3.5, // seconds
  wordScore: 10,
  letterScore: 2,
  solarFlareSpokeThreshold: 3, // times scored per spoke in round
  colors: {
    bgSkyStart: '#0d0f18',
    bgSkyEnd: '#1a1829',
    sunCore: '#ffaa33',
    sunGlow: 'rgba(255, 170, 51, 0.4)',
    sunFace: '#3b220c',
    ringBorder: 'rgba(255, 255, 255, 0.15)',
    ringActive: '#70d6ff',
    ringSelected: '#ff70a6',
    tileBg: '#1f2430',
    tileText: '#70d6ff',
    tileHover: '#2a3142',
    spokeLine: 'rgba(255, 255, 255, 0.08)',
    spokeActive: 'rgba(255, 215, 0, 0.4)',
    wordHighlight: '#ffd700',
    textMain: '#ffffff',
    textSub: '#a0aec0',
    accent: '#ff70a6',
    success: '#70c1b3',
    flare: '#ff9770'
  }
};
