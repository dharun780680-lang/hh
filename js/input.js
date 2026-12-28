export class InputManager {
  constructor(canvas, worldSize) {
    this.canvas = canvas;
    this.worldSize = worldSize;
    this.keys = new Set();

    // Pointer state in logical world coordinates
    this.pointer = { x: 0, y: 0, inside: false };

    // Callbacks
    this.onTogglePause = null;
    this.onStart = null;
    this.onInteract = null;
    this.onRotateCCW = null;
    this.onCycleMount = null;
    this.onPointerClick = null;

    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handlePointerLeave = this.handlePointerLeave.bind(this);
  }

  attach() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
  }

  detach() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    this.keys.clear();
  }

  toWorldCoords(event) {
    const rect = this.canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * this.worldSize.width;
    const y = ((event.clientY - rect.top) / rect.height) * this.worldSize.height;
    return { x, y };
  }

  handlePointerMove(event) {
    const pos = this.toWorldCoords(event);
    this.pointer.x = pos.x;
    this.pointer.y = pos.y;
    this.pointer.inside = true;
  }

  handlePointerDown(event) {
    const pos = this.toWorldCoords(event);
    this.pointer.x = pos.x;
    this.pointer.y = pos.y;
    this.pointer.inside = true;
    this.onPointerClick?.(pos.x, pos.y);
  }

  handlePointerLeave() {
    this.pointer.inside = false;
  }

  handleKeyDown(event) {
    const code = event.code;

    if (
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space' ||
      code === 'Tab'
    ) {
      event.preventDefault();
    }

    if (!event.repeat) {
      if (code === 'KeyP' || code === 'Escape') {
        this.onTogglePause?.();
      } else if (code === 'Enter') {
        this.onStart?.();
      } else if (code === 'Tab') {
        this.onCycleMount?.();
      } else if (code === 'KeyE' || code === 'Space') {
        this.onInteract?.();
      } else if (code === 'KeyQ') {
        this.onRotateCCW?.();
      }
    }

    this.keys.add(code);
  }

  handleKeyUp(event) {
    this.keys.delete(event.code);
  }

  getMovementVector() {
    let x = 0;
    let y = 0;

    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) x -= 1;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) x += 1;
    if (this.keys.has('ArrowUp') || this.keys.has('KeyW')) y -= 1;
    if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) y += 1;

    if (x !== 0 && y !== 0) {
      const inv = 1 / Math.SQRT2;
      x *= inv;
      y *= inv;
    }

    return { x, y };
  }
}
