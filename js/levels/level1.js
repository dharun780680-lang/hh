export const LEVEL_1 = {
  id: 1,
  name: 'Terrace Dawn',

  // Clearly defined playable boundary (main garden arena)
  bounds: {
    x: 105,
    y: 232,
    width: 750,
    height: 176,
  },

  // Terrace lanes connecting the upper, middle, and lower paths
  lanes: [
    // Upper left lane
    { x: 112, y: 242, w: 226, h: 32, label: 'Upper West Lane' },
    // Upper right lane
    { x: 624, y: 224, w: 228, h: 32, label: 'Upper East Lane' },
    // Center terrace bridge lane
    { x: 366, y: 292, w: 242, h: 32, label: 'Center Bridge Lane' },
    // Main foreground collector lane
    { x: 112, y: 374, w: 736, h: 34, label: 'Lower Garden Lane' },
  ],

  // Sun source emitter and final collector crystal
  emitter: { x: 138, y: 258, radius: 14 },
  collector: { x: 822, y: 390, radius: 16 },

  // Collector path guide (intended light routing across mirrors)
  collectorPaths: [
    { from: { x: 138, y: 258 }, to: { x: 292, y: 258 } },
    { from: { x: 292, y: 258 }, to: { x: 405, y: 308 } },
    { from: { x: 405, y: 308 }, to: { x: 565, y: 308 } },
    { from: { x: 565, y: 308 }, to: { x: 678, y: 240 } },
    { from: { x: 678, y: 240 }, to: { x: 678, y: 390 } },
    { from: { x: 678, y: 390 }, to: { x: 822, y: 390 } },
  ],

  // Mirror mounting pedestals
  mirrorMounts: [
    { id: 'm1', x: 292, y: 258, angle: 45, mounted: true },
    { id: 'm2', x: 405, y: 308, angle: -45, mounted: false },
    { id: 'm3', x: 565, y: 308, angle: 45, mounted: false },
    { id: 'm4', x: 678, y: 240, angle: 135, mounted: false },
    { id: 'm5', x: 678, y: 390, angle: 45, mounted: true },
  ],

  // Natural branch obstacles along lanes
  branchObstacles: [
    { x: 205, y: 368, w: 68, h: 16, rotation: -0.08 },
    { x: 468, y: 288, w: 54, h: 14, rotation: 0.12 },
    { x: 515, y: 376, w: 72, h: 16, rotation: 0.06 },
  ],

  spawn: { x: 185, y: 390 },
};

export class LevelRenderer {
  constructor(level) {
    this.level = level;
    this.time = 0;
  }

  update(dt) {
    this.time += dt;
  }

  render(ctx, interaction = {}) {
    this.renderPlayableBoundary(ctx);
    this.renderLanes(ctx);
    this.renderCollectorPaths(ctx);
    this.renderBranchObstacles(ctx);
    this.renderMoveTarget(ctx, interaction.moveTarget);
    this.renderMirrorMounts(ctx, interaction.selectedMountId, interaction.hoveredMountId);
    this.renderEmitter(ctx);
    this.renderCollector(ctx);
    this.renderRipples(ctx, interaction.ripples || []);
  }

  renderMoveTarget(ctx, target) {
    if (!target) return;
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 6);
    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 + pulse * 0.35})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(target.x, target.y, 7 + pulse * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  renderRipples(ctx, ripples) {
    ctx.save();
    for (const r of ripples) {
      ctx.strokeStyle = `rgba(255, 244, 180, ${r.alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  renderPlayableBoundary(ctx) {
    const b = this.level.bounds;
    ctx.save();

    // Subtle shaded boundary border to make playable zone clear
    ctx.strokeStyle = 'rgba(245, 238, 210, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.width, b.height, 14);
    ctx.stroke();
    ctx.setLineDash([]);

    // Corner bamboo marker posts
    const corners = [
      [b.x, b.y],
      [b.x + b.width, b.y],
      [b.x, b.y + b.height],
      [b.x + b.width, b.y + b.height],
    ];
    for (const [cx, cy] of corners) {
      ctx.fillStyle = '#5f432c';
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d9c39e';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  renderLanes(ctx) {
    ctx.save();
    for (const lane of this.level.lanes) {
      // Soft recessed gravel/moss walkway
      ctx.fillStyle = 'rgba(235, 226, 200, 0.24)';
      ctx.beginPath();
      ctx.roundRect(lane.x, lane.y, lane.w, lane.h, 8);
      ctx.fill();

      ctx.strokeStyle = 'rgba(92, 74, 52, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  renderCollectorPaths(ctx) {
    ctx.save();
    const dashOffset = -this.time * 24;
    ctx.strokeStyle = 'rgba(255, 238, 150, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 8]);
    ctx.lineDashOffset = dashOffset;

    ctx.beginPath();
    for (const seg of this.level.collectorPaths) {
      ctx.moveTo(seg.from.x, seg.from.y);
      ctx.lineTo(seg.to.x, seg.to.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  renderMirrorMounts(ctx, selectedMountId = null, hoveredMountId = null) {
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 2.5);
    ctx.save();

    for (const m of this.level.mirrorMounts) {
      const isSelected = m.id === selectedMountId;
      const isHovered = m.id === hoveredMountId;

      ctx.save();
      ctx.translate(m.x, m.y);

      // Selection / hover ring
      if (isSelected || isHovered) {
        ctx.strokeStyle = isSelected ? 'rgba(253, 224, 71, 0.95)' : 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = isSelected ? 2.5 : 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 21 + pulse * 2, 15 + pulse * 1.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Stone mounting pedestal base
      ctx.fillStyle = 'rgba(40, 50, 40, 0.24)';
      ctx.beginPath();
      ctx.ellipse(0, 6, 17, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#8b9296';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = m.mounted ? '#e6f7ff' : `rgba(255, 232, 130, ${0.45 + pulse * 0.45})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Mirror plate or empty socket cross
      if (m.mounted) {
        ctx.save();
        ctx.rotate((m.angle * Math.PI) / 180);
        ctx.fillStyle = '#bae6fd';
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-11, -3, 22, 6, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.strokeStyle = 'rgba(255, 240, 170, 0.75)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.lineTo(5, 0);
        ctx.moveTo(0, -5);
        ctx.lineTo(0, 5);
        ctx.stroke();
      }

      // Floating prompt for selected mount
      if (isSelected) {
        const label = m.mounted ? `E: Rotate (${m.angle}°)` : 'E: Place Mirror';
        ctx.font = '600 10px system-ui, -apple-system, sans-serif';
        const tw = ctx.measureText(label).width;
        ctx.fillStyle = 'rgba(15, 23, 20, 0.8)';
        ctx.beginPath();
        ctx.roundRect(-tw / 2 - 6, -32, tw + 12, 16, 6);
        ctx.fill();
        ctx.fillStyle = '#fef9c3';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, -24);
      }

      ctx.restore();
    }

    ctx.restore();
  }

  renderBranchObstacles(ctx) {
    ctx.save();
    for (const ob of this.level.branchObstacles) {
      ctx.save();
      ctx.translate(ob.x + ob.w / 2, ob.y + ob.h / 2);
      ctx.rotate(ob.rotation);

      // Ground shadow
      ctx.fillStyle = 'rgba(30, 42, 26, 0.28)';
      ctx.beginPath();
      ctx.roundRect(-ob.w / 2 + 2, -ob.h / 2 + 4, ob.w, ob.h, 8);
      ctx.fill();

      // Fallen bonsai branch log
      ctx.fillStyle = '#5c3f28';
      ctx.beginPath();
      ctx.roundRect(-ob.w / 2, -ob.h / 2, ob.w, ob.h, 8);
      ctx.fill();

      // Bark highlight
      ctx.fillStyle = '#7a573d';
      ctx.beginPath();
      ctx.roundRect(-ob.w / 2 + 4, -ob.h / 2 + 2, ob.w - 8, ob.h * 0.4, 4);
      ctx.fill();

      // Small moss patch
      ctx.fillStyle = '#5a9b4e';
      ctx.beginPath();
      ctx.ellipse(-ob.w * 0.18, -ob.h * 0.35, 10, 4.5, -0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
    ctx.restore();
  }

  renderEmitter(ctx) {
    const e = this.level.emitter;
    const glow = 0.5 + 0.5 * Math.sin(this.time * 3);
    ctx.save();
    const grad = ctx.createRadialGradient(e.x, e.y, 2, e.x, e.y, 28 + glow * 6);
    grad.addColorStop(0, 'rgba(255, 250, 200, 0.95)');
    grad.addColorStop(0.5, 'rgba(253, 224, 71, 0.45)');
    grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(e.x, e.y, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.radius * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  renderCollector(ctx) {
    const c = this.level.collector;
    const glow = 0.5 + 0.5 * Math.sin(this.time * 2.2 + 1);
    ctx.save();
    ctx.translate(c.x, c.y);

    // Pedestal ring
    ctx.fillStyle = 'rgba(20, 40, 50, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 7, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft crystal aura
    const grad = ctx.createRadialGradient(0, -2, 2, 0, -2, 26 + glow * 5);
    grad.addColorStop(0, 'rgba(186, 230, 253, 0.95)');
    grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.4)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -2, 31, 0, Math.PI * 2);
    ctx.fill();

    // Diamond collector crystal
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(11, -2);
    ctx.lineTo(0, 10);
    ctx.lineTo(-11, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }
}
