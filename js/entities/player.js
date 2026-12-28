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

  update(dt, input, bounds, obstacles = []) {
    const move = input.getMovementVector();
    const prevX = this.x;
    const prevY = this.y;

    this.x += move.x * this.speed * dt;
    this.y += move.y * this.speed * dt;

    // Keep player inside the playable boundary
    const minX = (bounds.x ?? 0) + this.radius;
    const maxX = (bounds.x ?? 0) + bounds.width - this.radius;
    const minY = (bounds.y ?? 0) + this.radius;
    const maxY = (bounds.y ?? 0) + bounds.height - this.radius;

    this.x = Math.max(minX, Math.min(maxX, this.x));
    this.y = Math.max(minY, Math.min(maxY, this.y));

    // Simple circle-vs-AABB collision with branch obstacles
    for (const ob of obstacles) {
      const closestX = Math.max(ob.x, Math.min(this.x, ob.x + ob.w));
      const closestY = Math.max(ob.y, Math.min(this.y, ob.y + ob.h));
      const dx = this.x - closestX;
      const dy = this.y - closestY;
      if (dx * dx + dy * dy < this.radius * this.radius) {
        this.x = prevX;
        this.y = prevY;
        break;
      }
    }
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
