import { CONFIG } from './config.js';

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = CONFIG.player.radius;
    this.speed = CONFIG.player.speed;
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
  }

  update(dt, input, bounds) {
    const move = input.getMovementVector();
    this.x += move.x * this.speed * dt;
    this.y += move.y * this.speed * dt;

    // Keep player inside the game area
    this.x = Math.max(this.radius, Math.min(bounds.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(bounds.height - this.radius, this.y));
  }

  render(ctx) {
    ctx.save();

    // Soft glow
    ctx.shadowColor = CONFIG.colors.playerGlow;
    ctx.shadowBlur = 20;

    ctx.fillStyle = CONFIG.colors.player;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Inner highlight
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(this.x - this.radius * 0.25, this.y - this.radius * 0.25, this.radius * 0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
