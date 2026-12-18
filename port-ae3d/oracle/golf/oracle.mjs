// The original's ball physics, run in node, to make goldens for the port's
// suite. collideBox, collideSphere and stepBall and the HOLES table are taken
// verbatim from ../../../games/golf/index.html; the builders below register
// colliders exactly as the original's do (their visual parts dropped), and the
// dynamics/cup/loop code is the original's physics lines with the frame clock
// replaced by the hole clock at a fixed 120 Hz step.
import * as THREE from '../../../../vendor/three.module.js';
import fs from 'fs';
const src = fs.readFileSync(new URL('../../../../games/golf/index.html', import.meta.url), 'utf8');
const cut = (a, b) => { const i = src.indexOf(a); const j = src.indexOf(b, i); if (i < 0 || j < 0) throw a; return src.slice(i, j); };
const physics = cut('function collideBox(b, ob) {', '// ---------- shot preview');
const holesSrc = cut('const HOLES = [', '\n];\n') + '\n];\n';

const G_MOON = 3.6, BALL_R = 0.22, MIN_SHOT = 1.8, MAX_SHOT = 11.5, SPIN_ACC = 3.1, RAIL_ACCEL = 15.0;
const GEARFX = { power: 1, grip: 1, rest: 1, smash: 1 };
const C = { grass: 0x7ccfa4, grassDeep: 0x5ab489, grassAlt: 0x9adcbd, wall: 0x9c95c6, wallDeep: 0x7f78ab, wallTop: 0xcfc9e8, hull: 0x4b4870, hullLit: 0x6f6b9c, cyan: 0x7fe6ff, pink: 0xff92c4, gold: 0xffd79a, mint: 0x9df0cd, lav: 0xb9a4ef, cream: 0xfaf1e0, white: 0xffffff, dark: 0x14122b, sand: 0xf2ddb4, rego: 0xa9a5b8 };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const S = { windmill: null, rush: null, loopAnim: null, cup: V(0, 0, 0), state: 'rolling' };
let trailHeat = 0, squash = 0;
const nop = () => {};
const sndBounce = nop, sndBoing = nop, sndRail = nop, sndFall = nop, sndLoop = nop, tone = nop, noiseHit = nop;
const addShake = nop, hitStop = nop, fovKick = nop, rushAward = nop, showMsg = nop, loopSweep = nop;
const fx = { burst: nop, clear: nop };
const sparks = fx, puffs = fx, confetti = fx, trail = fx, debris = fx;
const sparkColors = [], dustColors = [], sandPuffColors = [], shardColors = [];
const shatterFX = nop;
let colBoxes = [], colSpheres = [], colLoops = [], moverList = [], sweepArms = [], wells = [], driftList = [], doorList = [];
let sandZones = [], frostZones = [], padList = [], portals = [], ventList = [], railList = [], spinList = [], gateList = [];
let riftList = [], fieldList = [], gustList = [], crumbleList = [], crackerList = [];
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3(), _q1 = new THREE.Quaternion();
const _YAXIS = new THREE.Vector3(0, 1, 0);

function addBox(cx, cy, cz, sx, sy, sz, opts = {}) {
  const { yaw = 0, pitch = 0, roll = 0, rest = 0.6, kind = 'static' } = opts;
  const ob = { c: V(cx, cy, cz), e: V(sx / 2, sy / 2, sz / 2), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ')), rest, kind, mesh: { visible: true, position: V(0,0,0) }, vel: V(0, 0, 0) };
  colBoxes.push(ob); return ob;
}
function addSphere(cx, cy, cz, r, opts = {}) {
  const { rest = 1.4 } = opts;
  const ob = { c: V(cx, cy, cz), r, mesh: { visible: true }, rest, pulse: 0 };
  colSpheres.push(ob); return ob;
}
function plat(cx, topY, cz, w, d, opts = {}) {
  const t = 0.62;
  const ob = addBox(cx, topY - 0.16 - t / 2, cz, w, t, d, { rest: 0.5 });
  addBox(cx, topY - 0.09, cz, w, 0.18, d, { noMesh: true, rest: 0.5, kind: 'ground' });
  return ob;
}
function wall(cx, cy, cz, len, yaw, opts = {}) {
  const { h = 0.46, t = 0.28 } = opts;
  return addBox(cx, cy + h / 2 - 0.05, cz, t, h, len, { yaw, rest: 0.46 });
}
function ramp(cx, baseY, cz, w, run, rise, yaw = 0) {
  const ang = Math.atan2(rise, run);
  const len = Math.hypot(run, rise) + 0.4;
  const dir = V(Math.sin(yaw), 0, Math.cos(yaw));
  const p0 = V(cx, baseY, cz);
  const p1 = p0.clone().addScaledVector(dir, run).add(V(0, rise, 0));
  const mid = p0.clone().add(p1).multiplyScalar(0.5);
  return addBox(mid.x, mid.y - 0.14, mid.z, w, 0.3, len, { yaw, pitch: -ang, rest: 0.42 });
}
function bunker(x, topY, z, r) { sandZones.push({ c: V(x, topY, z), r: r * 1.06 }); }
function inSand(p) { for (const s of sandZones) { const dx = p.x - s.c.x, dz = p.z - s.c.z; if (dx * dx + dz * dz < s.r * s.r) return s; } return null; }
function frost(x, topY, z, r) { frostZones.push({ c: V(x, topY, z), r: r * 1.02 }); }
function inFrost(p) { for (const s of frostZones) { const dx = p.x - s.c.x, dz = p.z - s.c.z; if (dx * dx + dz * dz < s.r * s.r) return s; } return null; }
function bouncePad(x, topY, z, r, power = 7.4, color, launch = null) { const p = { c: V(x, topY, z), r, power, launch }; padList.push(p); return p; }
function gravWell(x, y, z, coreR, strength, range) { const w = { c: V(x, y, z), coreR, strength, range }; wells.push(w); addSphere(x, y, z, coreR, { rest: 1.25 }); return w; }
function makeSweeper(x, topY, z, len, speed, phase = 0) {
  const ob = addBox(x, topY + 0.2, z, len, 0.26, 0.2, { rest: 0.7, kind: 'rblade' });
  ob.om = speed; const a = { ob, om: speed, ang: phase, c: ob.c }; sweepArms.push(a); return a;
}
function wormhole(x, topY, z, r, color, dirZ = 1) { const p = { c: V(x, topY, z), r, partner: null, dirZ }; portals.push(p); return p; }
function linkPortals(a, b) { a.partner = b; b.partner = a; }
function vent(x, topY, z, r, dx, dz, power) { const f = V(dx, 0, dz).normalize(); const v = { c: V(x, topY, z), r, f, power }; ventList.push(v); return v; }
function drifter(x, topY, z, r, axis, amp, speed, phase = 0) {
  const ob = addSphere(x, topY + r + 0.06, z, r, { rest: 1.2 }); ob.vel = V(0, 0, 0); ob.mover = true;
  driftList.push({ ob, axis, amp, speed, phase, base: axis === 'x' ? x : z });
}
function magRail(x, topY, z, w, d, dx, dz, power) { const f = V(dx, 0, dz).normalize(); const a = V(-f.z, 0, f.x); railList.push({ c: V(x, topY, z), w, d, f, a, power, hot: 0 }); }
function spinDisc(x, topY, z, r, spin = 2.4) { spinList.push({ c: V(x, topY, z), r, spin, hot: 0 }); }
function boostGate(x, y, z, yaw, r = 1.05, power = 5.4) { const n = V(Math.sin(yaw), 0, Math.cos(yaw)); gateList.push({ c: V(x, y, z), n, r, power, flash: 0, hits: 0 }); }
function cracker(x, topY, z, r, opts = {}) {
  const { hp = 4.4 } = opts;
  const ob = addSphere(x, topY + r * 0.9, z, r * 0.94, { rest: 0.72 });
  ob.crack = true; ob.hp = hp; ob.maxHp = hp; ob.broken = false; ob.flash = 0; crackerList.push(ob); return ob;
}
function breakCracker(ob) { if (ob.broken) return; ob.broken = true; ob.off = true; }
function rift(cx, topY, cz, w, d) { riftList.push({ c: V(cx, topY, cz), w, d }); }
function inRift(p) { for (const r of riftList) if (Math.abs(p.x - r.c.x) < r.w / 2 && Math.abs(p.z - r.c.z) < r.d / 2 && p.y < r.c.y + 0.34) return r; return null; }
function blastDoor(x, topY, z, halfW, speed, phase = 0, h = 0.56) {
  const pw = halfW * 2, lift = 0.62;
  const ob = addBox(x, topY + h / 2 + lift, z, pw, h, 0.24, { noMesh: true, rest: 0.72 });
  doorList.push({ panels: [{ ob, home: topY + h / 2 + lift, px: undefined }], travel: lift, speed, phase, t0: 0 });
}
function liftField(x, y, z, r, opts = {}) { const { lift = 1.35, pull = 1.5 } = opts; fieldList.push({ c: V(x, y, z), r, lift, pull, in: 0 }); }
function gustZone(cx, topY, cz, w, d, dx, dz, power) { const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; gustList.push({ c: V(cx, topY, cz), w, d, f: V(dx, 0, dz), power }); }
function crumblePad(cx, topY, cz, w, d, opts = {}) {
  const { cols = 3, rows = 2, delay = 0.5, hold = 2.4 } = opts;
  const tw = w / cols, td = d / rows;
  const group = { tiles: [], t: 0, state: 'idle', delay, hold };
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = cx - w / 2 + tw * (c + 0.5), z = cz - d / 2 + td * (r + 0.5);
    const ob = addBox(x, topY - 0.13, z, tw - 0.06, 0.26, td - 0.06, { noMesh: true, rest: 0.35, kind: 'crumble' });
    ob.crumble = group; group.tiles.push({ ob, y0: topY - 0.13, y: topY - 0.13, vy: 0 });
  }
  crumbleList.push(group);
}
function triggerCrumble(g) { if (g.state !== 'idle') return; g.state = 'wait'; g.t = 0; for (const tl of g.tiles) tl.vy = 0; }
function updateCrumble(dt) {
  for (const g of crumbleList) {
    g.t += dt;
    if (g.state === 'idle') continue;
    if (g.state === 'wait') { if (g.t >= g.delay) { g.state = 'fall'; g.t = 0; for (const tl of g.tiles) tl.ob.off = true; } continue; }
    if (g.state === 'fall') {
      let low = 0;
      for (const tl of g.tiles) { tl.vy -= 7.5 * dt; tl.y += tl.vy * dt; if (tl.y < tl.y0 - 9) low++; }
      if (low === g.tiles.length || g.t > g.hold) { g.state = 'rise'; g.t = 0; }
      continue;
    }
    const k = Math.min(1, g.t / 0.55);
    if (k >= 1) { g.state = 'idle'; g.t = 0; for (const tl of g.tiles) { tl.y = tl.y0; tl.ob.off = false; } }
  }
}
function makeWindmill(z, hubY = 1.45, speed = 1.6) {
  const hub = V(0, hubY, z), BL = 1.2;
  const c1 = addBox(0, hubY, z, 0.46, BL * 2, 0.14, { noMesh: true, rest: 0.85, kind: 'blade' });
  const c2 = addBox(0, hubY, z, 0.46, BL * 2, 0.14, { noMesh: true, rest: 0.85, kind: 'blade' });
  return { angle: 0, speed, colliders: [c1, c2], hub, omega: V(0, 0, 0) };
}
function makeLoop(z, R = 1.9, gapHalf = 0.5) { const cy = R + 0.02; const lp = { c: V(0, cy, z), R, gapHalf, z }; colLoops.push(lp); return lp; }
function makeMover(cx, topY, cz, w, d, amp, speed, phase = 0) {
  const ob = addBox(cx, topY - 0.22, cz, w, 0.44, d, { rest: 0.35, kind: 'mover' });
  moverList.push({ ob, baseX: cx, amp, speed, phase }); return ob;
}
function makeCup(x, topY, z) { return V(x, topY, z); }
const startGate = nop, chevrons = nop, pylon = nop, turfDressing = nop, sceneryGround = nop, teeMarker = nop, launchPad = nop, arcBeads = nop, landTarget = nop;

eval(physics + "\nglobalThis.stepBall = stepBall;");
const stepBall = globalThis.stepBall;
eval(holesSrc.replace('const HOLES', 'globalThis.HOLES'));

function clearCourse() {
  colBoxes = []; colSpheres = []; colLoops = []; moverList = []; sweepArms = []; wells = []; driftList = []; doorList = [];
  sandZones = []; frostZones = []; padList = []; portals = []; ventList = []; railList = []; spinList = []; gateList = [];
  riftList = []; fieldList = []; gustList = []; crumbleList = []; crackerList = [];
}
// the physics lines of updateDynamics, on the hole clock t
function dynamics(t, dt) {
  updateCrumble(dt);
  if (S.windmill) {
    const wm = S.windmill;
    wm.angle += wm.speed * dt;
    wm.omega.set(0, 0, wm.speed);
    wm.colliders[0].q.setFromAxisAngle(V(0, 0, 1), wm.angle);
    wm.colliders[1].q.setFromAxisAngle(V(0, 0, 1), wm.angle + Math.PI / 2);
  }
  for (const a of sweepArms) { a.ang = t * a.om; a.ob.q.setFromAxisAngle(_YAXIS, a.ang); }
  for (const d of driftList) {
    const off = Math.sin(t * d.speed + d.phase) * d.amp;
    const vel = Math.cos(t * d.speed + d.phase) * d.amp * d.speed;
    d.ob.c.set(d.axis === 'x' ? d.base + off : d.base, d.ob.c.y, d.axis === 'z' ? d.base + off : d.base);
    d.ob.vel.set(d.axis === 'x' ? vel : 0, 0, d.axis === 'z' ? vel : 0);
  }
  for (const d of doorList) {
    const raw = 0.5 - 0.5 * Math.cos((t - (d.t0 || 0)) * d.speed + d.phase);
    const k = raw * raw * (3 - 2 * raw);
    for (const p of d.panels) {
      const ny = p.home - k * d.travel;
      if (p.px === undefined) p.px = ny;
      p.ob.vel.y = dt > 1e-4 ? Math.max(-9, Math.min(9, (ny - p.px) / dt)) : 0;
      p.px = ny; p.ob.c.y = ny;
    }
  }
  for (const m of moverList) {
    const x = m.baseX + Math.sin(t * m.speed + m.phase) * m.amp;
    m.ob.vel.x = Math.cos(t * m.speed + m.phase) * m.amp * m.speed;
    m.ob.c.x = x;
  }
}
const B = { pos: V(0, 0, 0), vel: V(0, 0, 0), grounded: false, groundOb: null, groundN: V(0, 1, 0), silent: false, hit: false, padCd: 0, tpCd: 0, sandT: 0 };
function loopTrigger() {
  if (S.loopAnim) return;
  for (const lp of colLoops) {
    if (Math.abs(B.pos.x - lp.c.x) < 0.8 && B.pos.z > lp.c.z - 1.6 && B.pos.z < lp.c.z - 0.25 && B.pos.y < 0.9 && B.vel.z > 3.3) {
      S.loopAnim = { lp, th: -lp.gapHalf * 0.9, v: Math.max(B.vel.length() * 0.96, 5.1), Rb: lp.R - 0.18 - BALL_R, th0: -lp.gapHalf * 0.9 };
      ev.push(['loop', step]); break;
    }
  }
}
function updateLoopAnim(dt) {
  const la = S.loopAnim; const { lp } = la;
  la.v -= G_MOON * Math.sin(la.th) * dt;
  la.th += (la.v / la.Rb) * dt;
  if (la.v < 1.1) { S.loopAnim = null; B.vel.set(0, -1, -0.6); ev.push(['stall', step]); return; }
  if (la.th - la.th0 >= Math.PI * 2) { S.loopAnim = null; B.pos.set(B.pos.x, BALL_R, lp.c.z + 0.35); B.vel.set(0, 0, Math.max(la.v * 0.85, 3)); ev.push(['orbit', step]); return; }
  B.pos.set(lp.c.x, lp.c.y - la.Rb * Math.cos(la.th), lp.c.z + la.Rb * Math.sin(la.th));
  B.vel.set(0, la.Rb * Math.sin(la.th) * (la.v / la.Rb), la.Rb * Math.cos(la.th) * (la.v / la.Rb));
}
let ev = [], step = 0;
function shot(holeIdx, angle, power, wait, maxSteps = 2400) {
  clearCourse(); S.windmill = null; S.loopAnim = null;
  const r = HOLES[holeIdx].build();
  S.cup.copy(r.cup); if (r.dyn) S.windmill = r.dyn.windmill;
  B.pos.copy(r.tee); B.vel.set(0, 0, 0); B.padCd = 0; B.tpCd = 0; B.railCd = 0; B.gateCd = 0; B.sandT = 0;
  const FIXED = 1 / 120;
  let t = 0;
  const waitSteps = Math.round(wait * 120);
  for (let i = 0; i < waitSteps; i++) { t += FIXED; dynamics(t, FIXED); }
  const dir = V(Math.sin(angle), 0, Math.cos(angle));
  B.vel.copy(dir).multiplyScalar((MIN_SHOT + power * (MAX_SHOT - MIN_SHOT)));
  ev = []; const pts = []; let still = 0, end = 'timeout';
  for (step = 1; step <= maxSteps; step++) {
    t += FIXED; dynamics(t, FIXED);
    if (S.loopAnim) updateLoopAnim(FIXED);
    else { stepBall(B, FIXED); loopTrigger(); }
    if (step % 30 === 0) pts.push([step, +B.pos.x.toFixed(5), +B.pos.y.toFixed(5), +B.pos.z.toFixed(5)]);
    // cupCheck
    const dx = B.pos.x - S.cup.x, dz = B.pos.z - S.cup.z, dist = Math.hypot(dx, dz);
    if (B.pos.y < S.cup.y + 0.3 && B.pos.y > S.cup.y - 0.3) {
      const sp = B.vel.length();
      if (dist < 0.8 && sp < 4.6 && B.grounded) { _v1.set(-dx, 0, -dz).normalize(); B.vel.addScaledVector(_v1, 9.0 * FIXED); }
      if (dist < 0.26 && sp < 5.6) { end = 'sunk'; break; }
    }
    if (S.loopAnim) continue;
    if (inRift(B.pos)) { end = 'rift'; break; }
    if (B.pos.y < -9 || Math.abs(B.pos.x) > 45 || Math.abs(B.pos.z) > 45) { end = 'void'; break; }
    if (B.vel.length() < 0.24) { still += FIXED; if (still > 0.18) { end = 'rest'; break; } } else still = 0;
  }
  return { hole: holeIdx + 1, angle, power, wait, end, steps: Math.min(step, maxSteps), at: [B.pos.x, B.pos.y, B.pos.z].map(v => +v.toFixed(5)), pts, ev,
    crackers: crackerList.map(c => c.broken ? -1 : +c.hp.toFixed(4)) };
}
const out = [];
const want = JSON.parse(process.argv[2] || '[]');
for (const [h, a, p, w] of want) out.push(shot(h - 1, a, p, w));
console.log(JSON.stringify(out));
