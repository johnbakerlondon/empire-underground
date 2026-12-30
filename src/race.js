export class RaceManager {
  constructor(playerCar, aiDrivers, waypoints, totalLaps = 3) {
    this.playerCar = playerCar;
    this.aiDrivers = aiDrivers;
    this.waypoints = waypoints;
    this.n = waypoints.length;
    this.totalLaps = totalLaps;
    this.playerWP = 0;
    this.playerLap = 0;
    this.aiWP = aiDrivers.map((d) => d.wpIndex);
    this.aiLap = aiDrivers.map(() => 0);
    this.started = false;
    this.finished = false;
    this.raceTime = 0;
    this.finishTime = 0;
    this.positions = [];
  }
  start() { this.started = true; this.raceTime = 0; }
  _advance(pos, wp) {
    const n = this.n;
    let wrapped = false;
    for (let k = 0; k < 3; k++) {
      const w = this.waypoints[wp];
      const d = Math.hypot(w.x - pos.x, w.z - pos.z);
      const w2 = this.waypoints[(wp + 1) % n];
      const d2 = Math.hypot(w2.x - pos.x, w2.z - pos.z);
      if (d < 13 || (d2 < 12 && d > 15)) {
        wp = (wp + 1) % n;
        if (wp === 0) wrapped = true;
      } else break;
    }
    return { wp, wrapped };
  }
  update(dt) {
    if (!this.started) return;
    if (!this.finished) this.raceTime += dt;
    const p = this._advance(this.playerCar.position, this.playerWP);
    this.playerWP = p.wp;
    if (p.wrapped && !this.finished) this.playerLap++;
    for (let i = 0; i < this.aiDrivers.length; i++) {
      const a = this._advance(this.aiDrivers[i].car.position, this.aiWP[i]);
      this.aiWP[i] = a.wp;
      if (a.wrapped) this.aiLap[i]++;
    }
    const list = [{ id: 'player', progress: this.playerLap * this.n + this.playerWP }];
    for (let i = 0; i < this.aiDrivers.length; i++) {
      list.push({ id: 'ai' + i, progress: this.aiLap[i] * this.n + this.aiWP[i] });
    }
    list.sort((a, b) => b.progress - a.progress);
    this.positions = list;
    if (this.playerLap >= this.totalLaps && !this.finished) {
      this.finished = true;
      this.finishTime = this.raceTime;
    }
  }
  playerPosition() {
    const i = this.positions.findIndex((p) => p.id === 'player');
    return i >= 0 ? i + 1 : 1;
  }
  playerProgress() { return this.playerLap * this.n + this.playerWP; }
  aiProgress(i) { return this.aiLap[i] * this.n + this.aiWP[i]; }
  elapsedTime() { return this.finished ? this.finishTime : this.raceTime; }
}
