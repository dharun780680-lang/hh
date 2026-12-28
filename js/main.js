import { CONFIG } from './config.js';
import { InputManager } from './input.js';
import { Game } from './game.js';

const canvas = document.getElementById('game-canvas');
const ui = {
  overlay: document.getElementById('overlay'),
  title: document.getElementById('overlay-title'),
  subtitle: document.getElementById('overlay-subtitle'),
  startBtn: document.getElementById('start-btn'),
  fpsBadge: document.getElementById('hud-fps'),
  stateBadge: document.getElementById('hud-state'),
};

const input = new InputManager(canvas, {
  width: CONFIG.worldWidth,
  height: CONFIG.worldHeight,
});
const game = new Game({ canvas, input, ui });

ui.startBtn.addEventListener('click', () => {
  if (game.state === 'menu') {
    game.start();
  } else if (game.state === 'paused') {
    game.resume();
  }
});

game.init();
