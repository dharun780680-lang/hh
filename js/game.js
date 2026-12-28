import { CONFIG } from './config.js';
import { Garden } from './environment/garden.js';
import { LEVEL_1, LevelRenderer } from './levels/level1.js';
import { Player } from './entities/player.js';

export class Game {
  constructor({ canvas, input, ui }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.input = input;
    this.ui = ui;

    this.state = 'menu'; // 'menu' | 'playing' | 'paused'
    this.rafId = null;
    this.lastTimestamp = 0;

    // FPS tracking
    this.frameCount = 0;
    this.fpsTimer = 0;

    this.bounds = {
      width: CONFIG.worldWidth,
      height: CONFIG.worldHeight,
    };

    this.level = LEVEL_1;
    this.garden = new Garden(this.bounds.width, this.bounds.height);
    this.levelRenderer = new LevelRenderer(this.level);
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);

    this.loop = this.loop.bind(this);
    this.resize = this.resize.bind(this);

    this.input.onTogglePause = () => {
      if (this.state === 'playing') {
        this.pause();
      } else if (this.state === 'paused') {
        this.resume();
      }
    };

    this.input.onStart = () => {
      if (this.state === 'menu') {
        this.start();
      } else if (this.state === 'paused') {
        this.resume();
      }
    };
  }

  init() {
    this.input.attach();
    this.resize();
    window.addEventListener('resize', this.resize);

    this.syncUI();
    this.render();
    this.lastTimestamp = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    window.removeEventListener('resize', this.resize);
    this.input.detach();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.max(1, Math.round(rect.width * dpr));
    this.canvas.height = Math.max(1, Math.round(rect.height * dpr));

    const scaleX = this.canvas.width / this.bounds.width;
    const scaleY = this.canvas.height / this.bounds.height;
    this.ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
  }

  start() {
    this.player.reset(this.level.spawn.x, this.level.spawn.y);
    this.state = 'playing';
    this.syncUI();
  }

  pause() {
    this.state = 'paused';
    this.syncUI();
  }

  resume() {
    this.state = 'playing';
    this.syncUI();
  }

  syncUI() {
    const { overlay, title, subtitle, startBtn, stateBadge } = this.ui;

    if (this.state === 'menu') {
      overlay.classList.remove('is-hidden');
      title.textContent = 'HTML5 Game Starter';
      subtitle.innerHTML = 'Move with <kbd>WASD</kbd> or Arrow keys. Press <kbd>P</kbd> to pause.';
      startBtn.textContent = 'Start Game';
      stateBadge.textContent = 'READY';
    } else if (this.state === 'paused') {
      overlay.classList.remove('is-hidden');
      title.textContent = 'Paused';
      subtitle.innerHTML = 'Press <kbd>P</kbd> or click Resume to keep playing.';
      startBtn.textContent = 'Resume';
      stateBadge.textContent = 'PAUSED';
    } else {
      overlay.classList.add('is-hidden');
      stateBadge.textContent = 'PLAYING';
    }
  }

  loop(timestamp) {
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;
    const dt = Math.min(Math.max(rawDt, 0), CONFIG.maxDeltaSeconds);

    this.updateFps(rawDt);

    // Keep the bonsai garden and level guides animated even on menu/pause
    this.garden.update(dt);
    this.levelRenderer.update(dt);

    if (this.state === 'playing') {
      this.update(dt);
    }

    this.render();
    this.rafId = requestAnimationFrame(this.loop);
  }

  updateFps(rawDt) {
    this.frameCount += 1;
    this.fpsTimer += rawDt;

    if (this.fpsTimer >= 0.5) {
      const fps = Math.round(this.frameCount / this.fpsTimer);
      this.ui.fpsBadge.textContent = `${fps} FPS`;
      this.frameCount = 0;
      this.fpsTimer = 0;
    }
  }

  update(dt) {
    this.player.update(dt, this.input, this.level.bounds, this.level.branchObstacles);
  }

  render() {
    const { ctx } = this;

    // Peaceful miniature bonsai garden environment
    this.garden.render(ctx);

    // Level 1 map elements (lanes, mirror mounts, collector paths, obstacles, boundary)
    this.levelRenderer.render(ctx);

    // Draw player entity
    this.player.render(ctx);
  }

  renderGrid(ctx, bounds) {
    const step = 48;
    ctx.save();
    ctx.strokeStyle = CONFIG.colors.grid;
    ctx.lineWidth = 1;

    ctx.beginPath();
    for (let x = step; x < bounds.width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, bounds.height);
    }
    for (let y = step; y < bounds.height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(bounds.width, y);
    }
    ctx.stroke();

    ctx.strokeStyle = CONFIG.colors.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, bounds.width - 2, bounds.height - 2);
    ctx.restore();
  }
}
