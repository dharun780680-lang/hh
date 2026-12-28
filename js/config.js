export const CONFIG = {
  // Logical coordinate system (scales smoothly to any screen size)
  worldWidth: 960,
  worldHeight: 540,

  // Prevent large simulation jumps when tab is backgrounded
  maxDeltaSeconds: 0.05,

  // Theme colors
  colors: {
    background: '#0f172a',
    grid: 'rgba(148, 163, 184, 0.1)',
    border: 'rgba(56, 189, 248, 0.35)',
    player: '#38bdf8',
    playerGlow: 'rgba(56, 189, 248, 0.35)',
  },

  player: {
    radius: 20,
    speed: 320,
  },
};
