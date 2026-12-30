export const CAR_SPECS = {
  player: {
    name: 'TOYOTA SUPRA RZ', short: 'SUPRA RZ', mass: 1490,
    frontWeight: 0.53, wheelbase: 2.55, track: 1.54, cgHeight: 0.46,
    wheelRadius: 0.325,
    gears: [3.25, 2.02, 1.42, 1.05, 0.86, 0.71], finalDrive: 3.75, efficiency: 0.86,
    redline: 6900, idle: 900,
    torque: [[900, 240], [2200, 380], [3600, 440], [5200, 450], [6000, 415], [6900, 320]],
    power: 235, cdA: 0.72, rollResist: 0.014,
    gripF: 1.22, gripR: 1.28, brakeForce: 17500, handbrakeForce: 6500,
    handbrakeGrip: 0.42, steerMax: 0.62, reverseForce: 6200, nitroTorque: 1.45,
  },
  rival: [
    { name: 'NISSAN SKYLINE GT-R R32', short: 'SKYLINE R32', mass: 1430, power: 206, grip: 1.30, accel: 1.0, max: 50 },
    { name: 'NISSAN 300ZX TWIN TURBO', short: '300ZX', mass: 1490, power: 170, grip: 1.24, accel: 0.92, max: 48 },
    { name: 'MAZDA RX-7 FD', short: 'RX-7 FD', mass: 1310, power: 190, grip: 1.27, accel: 0.99, max: 49 },
    { name: 'NISSAN 240SX', short: '240SX', mass: 1260, power: 150, grip: 1.22, accel: 0.9, max: 46 },
  ],
};
