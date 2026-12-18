// The original's own physics run in node, for the port's match suite.
// The functions are taken verbatim from games/bumper/index.html; the
// picture and the sound are stubbed. Math.random is a fixed 0.5.
// Not part of the port (Aether only); lives in build/bumper.tmp/oracle.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');

function grab(name) {
  const at = src.indexOf('function ' + name + '(');
  if (at < 0) throw new Error('no ' + name);
  let i = src.indexOf('{', at), depth = 0;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) return src.slice(at, i + 1); }
  }
  throw new Error('unbalanced ' + name);
}

Math.random = () => 0.5;
const noop = () => {};
const POW_KEYS = ['big','mag','spr','shl','nit','slam','goo'];
const pool = { spawn: noop, burst: noop };
const stubs = `
const noop = () => {};
const POW_KEYS = ['big','mag','spr','shl','nit','slam','goo'];
const CAR_R = 1.34, VIS = 1.27, SEA_Y = -17, BOOST_CD = 1.9, TEETER_T = 1.95, BALL_R = 1.08, SLAM_R = 7.4;
const FAN_LEN = 7.2, FAN_W = 2.5, FAN_CHARGE = 0.95, FAN_BLOW = 1.15;
const clamp = (v,a,b) => v<a?a:v>b?b:v;
const lerp = (a,b,t) => a+(b-a)*t;
const rnd = (a,b) => a+Math.random()*(b-a);
const pick = a => a[(Math.random()*a.length)|0];
const wrapAng = a => { while (a > Math.PI) a -= Math.PI*2; while (a < -Math.PI) a += Math.PI*2; return a; };
let state = 'play', roundTime = 10, time = 0, hitStop = 0, shake = 0, slowMo = 0, flash = 0, camKick = 0, camFollow = null;
let edgeHinted = true, toastOn = false, toastEl = null, potato = null, mode = 'brawl';
let barArm = null, barAngle = null, barSpin = 0, barLen = 8;
let ballOn = false, ballX = 0, ballZ = 0, ballY = BALL_R, bvx = 0, bvz = 0, bvy = 0, bRoll = 0, bSquash = 0, bHitCd = 0;
const ball = { visible: false, position: { set: noop }, userData: { sphere: { scale: { set: noop }, rotation: { set: noop } }, shadow: null } };
const posts = [], pads = [], fans = [], cracks = [], pows = [];
const DIFF = { aiMul: 1, aggro: 1, pImp: 1, boost: 1 };
const keys = {};
const oil = { visible: false, position: { x: 0, z: 0 } };
const arena = { r: 10 };
const cardEls = [0,1,2,3,4].map(() => ({ el: { classList: { add: noop, remove: noop } } }));
const setTimeout = noop;
const ringPulse = noop, sparkBurst = noop, popText = noop, stampDecal = noop, splashAt = noop, foamRing = noop;
const crowdCheer = noop, toast = noop, followFall = noop, starBurst = noop, award = noop, addHeat = noop, passPotato = noop, spawnDebris = noop;
const sfxBoing = noop, sfxHonk = noop, sfxBonk = noop, sfxBoost = noop, sfxThud = noop, sfxHeat = noop, sfxCrumble = noop, sfxWhoosh = noop, sfxBeep = noop;
const sparks = POOL, drops = POOL, puffs = POOL, confetti = POOL;
let downs = [];
let player = null;
let cars = [];
function onCarDown(c) { downs.push([c.i, Math.round(time*60)]); }
`;
const body = stubs + ['clutchSave', 'tryBoost', 'stepCar', 'collideCars', 'collidePosts', 'magnetForces',
  'updateBall', 'updatePads', 'setupBall'].map(grab).join('\n');
const make = new Function('POOL', body + `
return {
  get arena() { return arena; }, posts, pads, keys,
  set barArm(v) { barArm = v; }, set barAngle(v) { barAngle = v; }, get barAngle() { return barAngle; },
  set barSpin(v) { barSpin = v; }, set barLen(v) { barLen = v; },
  set oilOn(v) { oil.visible = v; }, oil,
  setupBall, get ball() { return [ballX, ballZ, ballY, bvx, bvz, bvy]; },
  tick(dt) { time += dt; },
  get time() { return time; },
  set state(v) { state = v; },
  set player(v) { player = v; },
  set cars(v) { cars = v; },
  stepCar, tryBoost, collideCars, collidePosts, magnetForces, updateBall, updatePads,
  get downs() { return downs; }
};`);

function car(i, x, z, h) {
  const root = { visible: true, position: { set: noop }, rotation: { x: 0, y: 0, z: 0, set: noop } };
  return { i, name: 'T' + i, role: i === 0 ? 'player' : 'bully', hex: 0, m: { root }, active: true,
    x, z, vx: 0, vz: 0, h, av: 0, spin: 0, y: 0, vy: 0,
    alive: true, falling: false, inSea: false, wins: 0,
    mass: 1, rad: CAR_R, scl: 1, onGround: true,
    boostCd: 0, boostT: 0, hopT: 0, shield: 0, kos: 0, airT: 0, teeterT: 0, score: 0, combo: 0, comboT: 0, lives: 3,
    pow: { big: 0, mag: 0, spr: 0, shl: 0, nit: 0, slam: 0, goo: 0 },
    sq: 1, sqv: 0, tiltX: 0, tiltZ: 0, tiltVX: 0, tiltVZ: 0, wheelRot: 0, eyeShake: 0, honkCd: 0, hitFlash: 0,
    ai: { t: 0, tgt: null, dx: 0, dz: 0, err: 0, panic: 0, mood: 0, wander: 0, wx: 0, wz: 0, side: 1, threat: null } };
}
const CAR_R = 1.34;

// A scenario: cars, a floor radius, extras, and the inputs by step.
// inputs(step, car) -> {thr, steer, drift, fight}; boosts: [[step, car]].
function run(sc) {
  const g = make(pool);
  g.arena.r = sc.r;
  const cars = sc.cars.map((c, i) => car(i, c[0], c[1], c[2]));
  g.player = cars[0]; g.cars = cars;
  if (sc.posts) for (const p of sc.posts) g.posts.push({ m: {}, x: p[0], z: p[1], r: 0.62, squash: 0, spin: 0 });
  if (sc.bar) { g.barArm = {}; g.barAngle = sc.bar[0]; g.barSpin = sc.bar[1]; g.barLen = sc.bar[2]; }
  if (sc.oil) { g.oilOn = true; g.oil.position.x = sc.oil[0]; g.oil.position.z = sc.oil[1]; }
  if (sc.ball) g.setupBall(sc.r);
  if (sc.pads) for (const p of sc.pads) g.pads.push({ m: { scale: { set: noop }, visible: true }, dome: { material: {}, scale: {} },
    x: p[0], z: p[1], r: 1.3, squash: 0, cd: 0, t: 3 });
  if (sc.pows) for (const [i, k, v] of sc.pows) { cars[i].pow[k] = v; if (k === 'shl') cars[i].shield = 1; }
  const out = [];
  const dt = 1 / 60;
  for (let step = 0; step < sc.steps; step++) {
    // the player's keys, for the teeter's fight
    for (const k in g.keys) delete g.keys[k];
    for (const [at, i] of (sc.boosts || [])) if (at === step) g.tryBoost(cars[i]);
    g.tick(dt);
    if (sc.bar) { g.barAngle = g.barAngle + sc.bar[1] * dt; }
    for (const c of cars) {
      const inp = sc.input(step, c.i);
      if (c.i === 0 && inp.fight) g.keys.KeyW = true;
      g.stepCar(c, dt, inp);
    }
    g.collideCars(dt); g.collidePosts(dt); g.magnetForces(dt);
    g.updateBall(dt, sc.r); g.updatePads(dt, sc.r);
    if ((step + 1) % 30 === 0) out.push([step + 1, cars.map(c => [c.x, c.z, c.h, c.y, c.vx, c.vz, c.alive ? (c.falling ? 2 : 1) : 0])]);
  }
  return { out, downs: g.downs };
}

const fwd = (thr, steer) => ({ thr, steer, drift: false, fight: false });
const S = [];
// 1. head on: you drive into a toy that sits still
S.push({ name: 'head-on', r: 10.4, steps: 240, cars: [[0, -4, 0], [0, 2, Math.PI]],
  input: (t, i) => i === 0 ? fwd(1, 0) : fwd(0, 0) });
// 2. a boost ram
S.push({ name: 'boost ram', r: 10.4, steps: 240, cars: [[0, -5, 0], [0.4, 1, Math.PI]], boosts: [[20, 0]],
  input: (t, i) => i === 0 ? fwd(1, 0) : fwd(0, 0) });
// 3. both charge each other, a glancing blow
S.push({ name: 'glancing', r: 10.4, steps: 240, cars: [[-1, -5, 0], [1, 5, Math.PI]], boosts: [[30, 1]],
  input: (t, i) => fwd(1, i === 0 ? 0.15 : -0.1) });
// 4. off the lip with nothing held: teeter, then the sea
S.push({ name: 'off the lip', r: 8.1, steps: 330, cars: [[0, 0, 0]],
  input: (t, i) => t < 70 ? fwd(1, 0) : fwd(0, 0) });
// 5. off the lip, then hold a key: scramble back
S.push({ name: 'scramble', r: 8.1, steps: 300, cars: [[0, 0, 0]],
  input: (t, i) => t < 70 ? fwd(1, 0) : { thr: 0, steer: 0, drift: false, fight: t > 120 } });
// 6. a toy over the lip fights back (the AI's rule)
S.push({ name: 'toy at the lip', r: 8.1, steps: 300, cars: [[5, -5, 0], [0, 0, 0]],
  input: (t, i) => i === 1 ? (t < 70 ? fwd(1, 0) : fwd(-0.5, 0)) : fwd(0, 0) });
// 7. into a bumper post
S.push({ name: 'post', r: 10.4, steps: 240, cars: [[0, -5, 0.2]], posts: [[0, 1]],
  input: (t, i) => fwd(1, 0) });
// 8. the spinning bar sweeps a parked car
S.push({ name: 'bar', r: 9.2, steps: 300, cars: [[3, 0, 0], [-6, 0, 1]], bar: [1.2, 1.3, 8.4],
  input: (t, i) => fwd(0, 0) });
// 9. drifting across the oil
S.push({ name: 'oil drift', r: 10.4, steps: 300, cars: [[-5, -3, 0.9]], oil: [0, 0],
  input: (t, i) => ({ thr: 1, steer: t > 40 ? 1 : 0, drift: t > 40 && t < 160, fight: false }) });
// 10. a BIG car and a MAGNET
S.push({ name: 'big and magnet', r: 10.4, steps: 300, cars: [[0, -4, 0], [5, 3, -2], [-5, 2, 2]],
  pows: [[0, 'big', 9], [0, 'mag', 7]],
  input: (t, i) => i === 0 ? fwd(0.8, 0.2) : fwd(0, 0) });
// 11. a launch pad and the beach ball
S.push({ name: 'pad and ball', r: 9.2, steps: 360, cars: [[0, -5, 0], [3, 3, 2]], ball: true, pads: [[0, -1.5]],
  input: (t, i) => i === 0 ? fwd(1, 0) : fwd(0.4, 0.6) });
// 12. four toys charge the middle
S.push({ name: 'melee', r: 9.8, steps: 360, cars: [[0, 4.9, Math.PI], [-4.9, 0, Math.PI/2], [0, -4.9, 0], [4.9, 0, -Math.PI/2]],
  boosts: [[0, 0], [0, 1], [0, 2], [0, 3], [150, 2]],
  input: (t, i) => fwd(1, [0.05, -0.08, 0.12, 0][i]) });
// 13. a shield eats the fall
S.push({ name: 'shield', r: 8.1, steps: 240, cars: [[0, 0, 0]], pows: [[0, 'shl', 14]],
  input: (t, i) => fwd(1, 0) });
// 14. springs hop, goo spins, nitro
S.push({ name: 'springs goo nitro', r: 10.4, steps: 300, cars: [[0, -4, 0], [3, 0, 1], [-3, 2, -1]],
  pows: [[0, 'spr', 6], [1, 'goo', 2.8], [2, 'nit', 5]], boosts: [[10, 2]],
  input: (t, i) => fwd(1, i === 2 ? 0.3 : 0) });
// 15. a clutch save: off the lip, falling, then SPACE
S.push({ name: 'clutch save', r: 8.1, steps: 300, cars: [[0, 0, 0]], boosts: [[200, 0]],
  input: (t, i) => t < 70 ? fwd(1, 0) : fwd(0, 0) });

const res = S.map(sc => Object.assign({ name: sc.name }, run(sc)));
process.stdout.write(JSON.stringify(res));
