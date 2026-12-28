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

    this.selectedMountId = null;
    this.hoveredMountId = null;
    this.moveTarget = null;
    this.ripples = [];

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

    this.input.onCycleMount = () => {
      if (this.state !== 'playing') return;
      const mounts = this.level.mirrorMounts;
      if (!mounts.length) return;
      const idx = mounts.findIndex((m) => m.id === this.selectedMountId);
      const next = mounts[(idx + 1) % mounts.length];
      this.selectedMountId = next.id;
      this.spawnRipple(next.x, next.y);
    };

    this.input.onInteract = () => {
      if (this.state === 'menu') {
        this.start();
        return;
      }
      if (this.state !== 'playing') return;
      const mount = this.getSelectedOrNearestMount();
      if (!mount) return;
      this.selectedMountId = mount.id;
      if (!mount.mounted) {
        mount.mounted = true;
      } else {
        mount.angle = (mount.angle + 45) % 360;
      }
      this.spawnRipple(mount.x, mount.y);
    };

    this.input.onRotateCCW = () => {
      if (this.state !== 'playing') return;
      const mount = this.getSelectedOrNearestMount();
      if (!mount || !mount.mounted) return;
      this.selectedMountId = mount.id;
      mount.angle = (mount.angle + 315) % 360;
      this.spawnRipple(mount.x, mount.y);
    };

    this.input.onPointerClick = (x, y) => {
      if (this.state !== 'playing') return;
      const mount = this.findMountAt(x, y, 24);
      if (mount) {
        if (this.selectedMountId === mount.id) {
          if (!mount.mounted) {
            mount.mounted = true;
          } else {
            mount.angle = (mount.angle + 45) % 360;
          }
        } else {
          this.selectedMountId = mount.id;
        }
        this.spawnRipple(mount.x, mount.y);
        return;
      }

      // Click inside playable bounds to move player smoothly toward target
      const b = this.level.bounds;
      if (x >= b.x && x <= b.x + b.width && y >= b.y && y <= b.y + b.height) {
        this.moveTarget = { x, y };
        this.spawnRipple(x, y);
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

  findMountAt(x, y, radius = 24) {
    for (const m of this.level.mirrorMounts) {
      const dx = m.x - x;
      const dy = m.y - y;
      if (dx * dx + dy * dy <= radius * radius) {
        return m;
      }
    }
    return null;
  }

  getSelectedOrNearestMount() {
    if (this.selectedMountId) {
      const found = this.level.mirrorMounts.find((m) => m.id === this.selectedMountId);
      if (found) return found;
    }
    return this.findMountAt(this.player.x, this.player.y, 90) || this.level.mirrorMounts[0];
  }

  spawnRipple(x, y) {
    this.ripples.push({ x, y, radius: 8, alpha: 0.9 });
  }

  update(dt) {
    // Update hover state from mouse pointer
    if (this.input.pointer.inside) {
      const hovered = this.findMountAt(this.input.pointer.x, this.input.pointer.y, 24);
      this.hoveredMountId = hovered ? hovered.id : null;
      this.canvas.style.cursor = hovered ? 'pointer' : 'default';
    } else {
      this.hoveredMountId = null;
      this.canvas.style.cursor = 'default';
    }

    // Cancel click-to-move if keyboard directional input is used
    const keyMove = this.input.getMovementVector();
    if (keyMove.x !== 0 || keyMove.y !== 0) {
      this.moveTarget = null;
    }

    this.player.update(dt, this.input, this.level.bounds, this.level.branchObstacles);

    // Smooth click-to-move toward target
    if (this.moveTarget) {
      const dx = this.moveTarget.x - this.player.x;
      const dy = this.moveTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 6) {
        this.moveTarget = null;
      } else {
        const step = Math.min(dist, this.player.speed * dt);
        this.player.x += (dx / dist) * step;
        this.player.y += (dy / dist) * step;
      }
    }

    // Animate interaction ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.radius += 75 * dt;
      r.alpha -= 1.8 * dt;
      if (r.alpha <= 0) {
        this.ripples.splice(i, 1);
      }
    }
  }

  render() {
    const { ctx } = this;

    // Peaceful miniature bonsai garden environment
    this.garden.render(ctx);

    // Level 1 map elements (lanes, mirror mounts, collector paths, obstacles, boundary)
    this.levelRenderer.render(ctx, {
      selectedMountId: this.selectedMountId,
      hoveredMountId: this.hoveredMountId,
      moveTarget: this.moveTarget,
      ripples: this.ripples,
    });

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
