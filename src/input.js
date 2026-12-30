export class Input {
  constructor() {
    this.keys = {};
    this.touch = { up: false, down: false, left: false, right: false, brake: false, nitro: false };
    this.resetQueued = false;
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyR' && !e.repeat) this.resetQueued = true;
      this.keys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.keys = {}; this.clearTouch(); });
  }
  clearTouch() {
    for (const k of Object.keys(this.touch)) this.touch[k] = false;
  }
  get up() { return !!(this.keys['KeyW'] || this.keys['ArrowUp'] || this.touch.up); }
  get down() { return !!(this.keys['KeyS'] || this.keys['ArrowDown'] || this.touch.down); }
  get left() { return !!(this.keys['KeyA'] || this.keys['ArrowLeft'] || this.touch.left); }
  get right() { return !!(this.keys['KeyD'] || this.keys['ArrowRight'] || this.touch.right); }
  get brake() { return !!(this.keys['Space'] || this.touch.brake); }
  get nitro() { return !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touch.nitro); }
  get reset() { if (this.resetQueued) { this.resetQueued = false; return true; } return false; }
}
