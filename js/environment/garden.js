export class Garden {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.time = 0;

    // Terraced miniature garden platforms (drawn back-to-front)
    this.terraces = [
      // Back-left elevated terrace
      { x: 100, y: 235, w: 250, h: 28, depth: 56, grassColor: '#69a85a', grassTop: '#86c46d' },
      // Back-right elevated terrace
      { x: 615, y: 215, w: 255, h: 28, depth: 62, grassColor: '#63a054', grassTop: '#80be68' },
      // Center bridge / upper terrace
      { x: 355, y: 285, w: 265, h: 26, depth: 54, grassColor: '#5d9b51', grassTop: '#7dbb64' },
      // Foreground main wide terrace
      { x: 85, y: 390, w: 790, h: 34, depth: 82, grassColor: '#4e8e46', grassTop: '#71b35a' },
    ];

    // Bonsai trees perched on terraces
    this.trees = [
      {
        x: 185,
        y: 236,
        scale: 0.92,
        phase: 0.2,
        style: 'pine',
        pads: [
          { dx: -44, dy: -68, rx: 36, ry: 15, c1: '#2f6b3e', c2: '#4f9154' },
          { dx: 18, dy: -96, rx: 42, ry: 17, c1: '#2b6139', c2: '#4c8e50' },
          { dx: -8, dy: -124, rx: 32, ry: 14, c1: '#357343', c2: '#64a85f' },
          { dx: 42, dy: -66, rx: 28, ry: 12, c1: '#2f6b3e', c2: '#569a58' },
        ],
      },
      {
        x: 755,
        y: 216,
        scale: 1.05,
        phase: 1.5,
        style: 'pine',
        pads: [
          { dx: -42, dy: -74, rx: 38, ry: 15, c1: '#2c653a', c2: '#4f9154' },
          { dx: 26, dy: -88, rx: 34, ry: 14, c1: '#357343', c2: '#5ea15c' },
          { dx: -6, dy: -118, rx: 44, ry: 18, c1: '#285a35', c2: '#4b8d50' },
          { dx: 12, dy: -144, rx: 28, ry: 12, c1: '#3b7c48', c2: '#6db066' },
        ],
      },
      {
        x: 492,
        y: 286,
        scale: 0.85,
        phase: 2.7,
        style: 'maple',
        pads: [
          { dx: -30, dy: -56, rx: 28, ry: 13, c1: '#2f6e40', c2: '#559958' },
          { dx: 26, dy: -68, rx: 30, ry: 13, c1: '#397c47', c2: '#66ad62' },
          { dx: -4, dy: -94, rx: 36, ry: 16, c1: '#337343', c2: '#5fa45d' },
        ],
      },
      {
        x: 170,
        y: 392,
        scale: 0.72,
        phase: 0.9,
        style: 'pine',
        pads: [
          { dx: -28, dy: -52, rx: 26, ry: 12, c1: '#2d683b', c2: '#4f9154' },
          { dx: 18, dy: -66, rx: 30, ry: 13, c1: '#357343', c2: '#62a65e' },
          { dx: -2, dy: -88, rx: 24, ry: 11, c1: '#3b7c48', c2: '#6eb266' },
        ],
      },
      {
        x: 800,
        y: 392,
        scale: 0.78,
        phase: 3.4,
        style: 'maple',
        pads: [
          { dx: -24, dy: -56, rx: 28, ry: 12, c1: '#2f6b3e', c2: '#569a58' },
          { dx: 22, dy: -70, rx: 26, ry: 11, c1: '#357343', c2: '#64a85f' },
          { dx: -4, dy: -92, rx: 30, ry: 13, c1: '#3d8049', c2: '#72b66a' },
        ],
      },
    ];

    // Decorative zen stones across terraces
    this.stones = [
      // Back-left
      { x: 285, y: 237, rx: 20, ry: 12, moss: true },
      { x: 308, y: 240, rx: 11, ry: 7, moss: false },
      // Back-right
      { x: 660, y: 217, rx: 18, ry: 11, moss: true },
      { x: 682, y: 220, rx: 10, ry: 6, moss: false },
      // Center
      { x: 405, y: 287, rx: 16, ry: 10, moss: true },
      { x: 560, y: 288, rx: 14, ry: 8, moss: false },
      // Foreground
      { x: 295, y: 392, rx: 26, ry: 15, moss: true },
      { x: 328, y: 395, rx: 13, ry: 8, moss: false },
      { x: 675, y: 393, rx: 22, ry: 13, moss: true },
      { x: 648, y: 396, rx: 11, ry: 7, moss: false },
    ];

    // Grass tufts & tiny flowers
    this.grassTufts = [
      { x: 130, y: 236, s: 1.0 },
      { x: 245, y: 236, s: 0.9 },
      { x: 640, y: 216, s: 1.0 },
      { x: 825, y: 216, s: 0.85 },
      { x: 382, y: 286, s: 0.9 },
      { x: 590, y: 286, s: 0.9 },
      { x: 125, y: 391, s: 1.1 },
      { x: 240, y: 391, s: 0.95 },
      { x: 385, y: 391, s: 1.0 },
      { x: 470, y: 391, s: 0.85 },
      { x: 575, y: 391, s: 1.05 },
      { x: 725, y: 391, s: 0.9 },
      { x: 842, y: 391, s: 1.0 },
    ];

    // Soft drifting clouds
    this.clouds = [
      { x: 120, y: 78, scale: 1.0, speed: 6 },
      { x: 460, y: 54, scale: 1.25, speed: 4.2 },
      { x: 790, y: 92, scale: 0.85, speed: 5.2 },
    ];

    // Floating sunlit dust / petals
    this.petals = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 47) % width,
      y: (i * 73) % (height - 90),
      size: 2 + (i % 3) * 0.9,
      speedX: 8 + (i % 5) * 3,
      speedY: 4 + (i % 4) * 2.2,
      phase: i * 0.8,
      color: i % 3 === 0 ? 'rgba(255, 244, 214, 0.72)' : 'rgba(255, 224, 228, 0.65)',
    }));
  }

  update(dt) {
    this.time += dt;

    for (const cloud of this.clouds) {
      cloud.x += cloud.speed * dt;
      if (cloud.x > this.width + 140) {
        cloud.x = -140;
      }
    }

    for (const petal of this.petals) {
      petal.x += petal.speedX * dt + Math.sin(this.time * 1.1 + petal.phase) * 6 * dt;
      petal.y += petal.speedY * dt;
      if (petal.x > this.width + 20) petal.x = -20;
      if (petal.y > this.height + 10) {
        petal.y = -10;
        petal.x = (petal.x + 170) % this.width;
      }
    }
  }

  render(ctx) {
    this.renderSky(ctx);
    this.renderSun(ctx);
    this.renderClouds(ctx);
    this.renderMountains(ctx);

    // Draw terraces back-to-front with their trees, stones, and grass
    for (let i = 0; i < this.terraces.length; i++) {
      const terrace = this.terraces[i];
      this.renderTerrace(ctx, terrace);
    }

    // Bonsai trees perched neatly on terraces
    for (const tree of this.trees) {
      this.renderBonsaiTree(ctx, tree);
    }

    // Decorative stones
    for (const stone of this.stones) {
      this.renderStone(ctx, stone);
    }

    // Grass tufts & tiny blossoms
    for (const tuft of this.grassTufts) {
      this.renderGrassTuft(ctx, tuft);
    }

    // Stepping stones across foreground terrace
    this.renderSteppingStones(ctx);

    // Ambient floating petals / sunlight motes
    this.renderPetals(ctx);
  }

  renderSky(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    grad.addColorStop(0, '#8cc4e8');
    grad.addColorStop(0.45, '#c8e4ef');
    grad.addColorStop(0.78, '#efe8d5');
    grad.addColorStop(1, '#d9d8bd');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  renderSun(ctx) {
    const sunX = 720;
    const sunY = 105;

    const halo = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 190);
    halo.addColorStop(0, 'rgba(255, 250, 224, 0.92)');
    halo.addColorStop(0.3, 'rgba(255, 240, 190, 0.35)');
    halo.addColorStop(1, 'rgba(255, 240, 190, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 190, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 252, 235, 0.95)';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
    ctx.fill();
  }

  renderClouds(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
    for (const c of this.clouds) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.scale, c.scale);
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.arc(24, -8, 28, 0, Math.PI * 2);
      ctx.arc(54, 0, 20, 0, Math.PI * 2);
      ctx.arc(-20, 4, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  renderMountains(ctx) {
    // Far misty ridge
    ctx.fillStyle = 'rgba(132, 164, 173, 0.42)';
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    ctx.lineTo(0, 310);
    ctx.quadraticCurveTo(160, 210, 320, 275);
    ctx.quadraticCurveTo(490, 185, 670, 265);
    ctx.quadraticCurveTo(820, 210, 960, 280);
    ctx.lineTo(960, this.height);
    ctx.closePath();
    ctx.fill();

    // Closer soft sage hills
    ctx.fillStyle = 'rgba(116, 156, 128, 0.48)';
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    ctx.lineTo(0, 355);
    ctx.quadraticCurveTo(190, 270, 395, 338);
    ctx.quadraticCurveTo(585, 278, 765, 332);
    ctx.quadraticCurveTo(885, 295, 960, 345);
    ctx.lineTo(960, this.height);
    ctx.closePath();
    ctx.fill();
  }

  renderTerrace(ctx, t) {
    const r = 14;
    ctx.save();

    // Soft ambient shadow beneath terrace
    ctx.fillStyle = 'rgba(42, 58, 42, 0.16)';
    ctx.beginPath();
    ctx.roundRect(t.x + 8, t.y + t.depth - 6, t.w - 16, 18, 9);
    ctx.fill();

    // Earth / soil base block
    const soilGrad = ctx.createLinearGradient(0, t.y + t.h - 6, 0, t.y + t.depth);
    soilGrad.addColorStop(0, '#7c583c');
    soilGrad.addColorStop(0.55, '#64452e');
    soilGrad.addColorStop(1, '#4b3322');
    ctx.fillStyle = soilGrad;
    ctx.beginPath();
    ctx.roundRect(t.x, t.y + 8, t.w, t.depth, r);
    ctx.fill();

    // Subtle soil strata & pebbles
    ctx.fillStyle = 'rgba(255, 224, 190, 0.08)';
    ctx.fillRect(t.x + 14, t.y + t.h + 8, t.w - 28, 4);
    ctx.fillStyle = 'rgba(40, 24, 14, 0.22)';
    const pebbleCount = Math.floor(t.w / 62);
    for (let i = 0; i < pebbleCount; i++) {
      const px = t.x + 30 + i * 62;
      const py = t.y + t.h + 14 + (i % 2) * 10;
      ctx.beginPath();
      ctx.ellipse(px, py, 7, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main grass overhang layer
    ctx.fillStyle = t.grassColor;
    ctx.beginPath();
    ctx.roundRect(t.x - 4, t.y, t.w + 8, t.h, 12);
    ctx.fill();

    // Top sunlit grass surface
    ctx.fillStyle = t.grassTop;
    ctx.beginPath();
    ctx.roundRect(t.x - 4, t.y, t.w + 8, t.h * 0.56, [12, 12, 6, 6]);
    ctx.fill();

    // Soft lip highlight along grass edge
    ctx.strokeStyle = 'rgba(235, 255, 200, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(t.x + 10, t.y + 2);
    ctx.lineTo(t.x + t.w - 10, t.y + 2);
    ctx.stroke();

    ctx.restore();
  }

  renderBonsaiTree(ctx, tree) {
    const sway = Math.sin(this.time * 1.15 + tree.phase) * 2.2;
    ctx.save();
    ctx.translate(tree.x, tree.y);
    ctx.scale(tree.scale, tree.scale);

    // Ground shadow
    ctx.fillStyle = 'rgba(30, 56, 30, 0.22)';
    ctx.beginPath();
    ctx.ellipse(4, 2, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Curved organic trunk
    ctx.strokeStyle = '#5c402c';
    ctx.lineCap = 'round';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(-18, -28, 22, -62, sway * 0.6, -108);
    ctx.stroke();

    // Trunk highlight
    ctx.strokeStyle = '#7a573d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-2, -2);
    ctx.bezierCurveTo(-16, -28, 19, -62, -2 + sway * 0.6, -106);
    ctx.stroke();

    // Branches
    ctx.strokeStyle = '#5c402c';
    ctx.lineWidth = 5;
    for (const pad of tree.pads) {
      ctx.beginPath();
      ctx.moveTo(sway * 0.3, Math.max(pad.dy + 22, -92));
      ctx.quadraticCurveTo(pad.dx * 0.45, pad.dy + 16, pad.dx + sway, pad.dy + 4);
      ctx.stroke();
    }

    // Layered bonsai foliage pads
    for (const pad of tree.pads) {
      const px = pad.dx + sway;
      const py = pad.dy;

      // Shadow underside
      ctx.fillStyle = pad.c1;
      ctx.beginPath();
      ctx.ellipse(px, py + 3, pad.rx, pad.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // Sunlit upper canopy
      ctx.fillStyle = pad.c2;
      ctx.beginPath();
      ctx.ellipse(px - 2, py - 2, pad.rx * 0.88, pad.ry * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  renderStone(ctx, s) {
    ctx.save();
    ctx.translate(s.x, s.y);

    // Shadow
    ctx.fillStyle = 'rgba(28, 48, 28, 0.22)';
    ctx.beginPath();
    ctx.ellipse(2, 3, s.rx * 1.05, s.ry * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stone body
    ctx.fillStyle = '#7b8285';
    ctx.beginPath();
    ctx.ellipse(0, -s.ry * 0.45, s.rx, s.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Top highlight
    ctx.fillStyle = '#a0a8ab';
    ctx.beginPath();
    ctx.ellipse(-s.rx * 0.18, -s.ry * 0.72, s.rx * 0.62, s.ry * 0.45, -0.15, 0, Math.PI * 2);
    ctx.fill();

    if (s.moss) {
      ctx.fillStyle = '#5c9d50';
      ctx.beginPath();
      ctx.ellipse(-s.rx * 0.25, -s.ry * 0.9, s.rx * 0.48, s.ry * 0.28, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  renderGrassTuft(ctx, tuft) {
    const sway = Math.sin(this.time * 1.6 + tuft.x * 0.05) * 1.6;
    ctx.save();
    ctx.translate(tuft.x, tuft.y);
    ctx.scale(tuft.s, tuft.s);
    ctx.strokeStyle = '#3d7d38';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    const blades = [-6, -2, 3, 7];
    for (const bx of blades) {
      ctx.beginPath();
      ctx.moveTo(bx, 1);
      ctx.quadraticCurveTo(bx + sway * 0.5, -7, bx + bx * 0.25 + sway, -12 - Math.abs(bx) * 0.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  renderSteppingStones(ctx) {
    const stones = [
      { x: 410, y: 407, rx: 22, ry: 7 },
      { x: 465, y: 410, rx: 19, ry: 6 },
      { x: 518, y: 406, rx: 24, ry: 7 },
      { x: 572, y: 410, rx: 18, ry: 6 },
    ];
    ctx.save();
    for (const st of stones) {
      ctx.fillStyle = '#9aa19e';
      ctx.beginPath();
      ctx.ellipse(st.x, st.y, st.rx, st.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.ellipse(st.x - 3, st.y - 2, st.rx * 0.65, st.ry * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  renderPetals(ctx) {
    ctx.save();
    for (const p of this.petals) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size, p.size * 0.65, this.time + p.phase, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
