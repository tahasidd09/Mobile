/**
 * Procedural product models. Used twice: by the live 3D hero, and by
 * scripts/render-images.mjs to render every product image in /public/images.
 * All designs are generic (no third-party logos or trade dress).
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const C = { ink: "#141619", slate: "#2C2E3A", navy: "#050A44", blue: "#0A21C0", grey: "#B3B4BD", white: "#F2F3F7" };

const mat = (color: string, roughness = 0.35, metalness = 0.15, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: 0.4, clearcoatRoughness: 0.3, ...extra });
const chrome = () => mat("#d6d8e0", 0.18, 1);
const dark = () => mat("#0b0c10", 0.5, 0.2);
const glow = (color = "#4d63ff") => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.6 });

function mesh(g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  return o;
}
const box = (w: number, h: number, d: number, r: number, m: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new RoundedBoxGeometry(w, h, d, 6, r), m, x, y, z);
const cyl = (rt: number, rb: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new THREE.CylinderGeometry(rt, rb, h, 48), m, x, y, z);
const ball = (r: number, m: THREE.Material, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(r, 48, 32), m, x, y, z);
const group = (...c: THREE.Object3D[]) => {
  const g = new THREE.Group();
  g.add(...c);
  return g;
};

/** One earbud. `stem` gives the long-stem style, otherwise a compact in-ear shape. */
export function earbud(color: string, stem = true, side: 1 | -1 = 1) {
  const body = mat(color, 0.22, 0.25, { clearcoat: 1, clearcoatRoughness: 0.12 });
  const head = ball(0.3, body);
  head.scale.set(1.05, 0.98, 0.82);
  const nozzle = mesh(new THREE.CapsuleGeometry(0.15, 0.14, 12, 32), body, -0.2 * side, 0.03, 0.13);
  nozzle.rotation.set(0.5, 0, 1.15 * side);
  const tip = ball(0.165, mat("#2a2c36", 0.9, 0, { clearcoat: 0 }), -0.33 * side, 0.08, 0.2);
  tip.scale.set(0.75, 1, 1);
  // slim acoustic vent, not a round "eye"
  const vent = mesh(new THREE.CapsuleGeometry(0.028, 0.15, 8, 16), dark(), 0.1 * side, 0.08, 0.235);
  vent.rotation.z = 0.5 * side;
  const g = group(head, nozzle, tip, vent);
  if (stem) {
    const s = mesh(new THREE.CapsuleGeometry(0.105, 0.82, 12, 32), body, 0.09 * side, -0.55, -0.02);
    s.rotation.z = 0.07 * side;
    g.add(s, cyl(0.108, 0.096, 0.09, chrome(), 0.13 * side, -1.05, -0.02));
  } else {
    g.add(mesh(new THREE.TorusGeometry(0.17, 0.012, 12, 48), chrome(), 0.02 * side, 0, 0.245));
  }
  return g;
}

/** Charging case with a hinged lid (userData.lid) so the hero can animate it. */
export function earbudCase(color: string, round = false) {
  const shell = mat(color, 0.24, 0.35, { clearcoat: 1, clearcoatRoughness: 0.15 });
  const w = round ? 1.7 : 2;
  const r = round ? 0.42 : 0.3;
  const base = box(w, 1.05, 0.92, r, shell, 0, -0.5, 0);
  const deck = group(
    box(w * 0.78, 0.03, 0.54, 0.012, mat("#8d90a0", 0.5, 0.5), 0, 0.028, 0),
    cyl(0.12, 0.12, 0.012, dark(), -w * 0.18, 0.043, 0),
    cyl(0.12, 0.12, 0.012, dark(), w * 0.18, 0.043, 0),
  );
  const led = ball(0.035, glow(), 0, -0.34, 0.47);
  const seam = box(w * 0.5, 0.018, 0.02, 0.008, chrome(), 0, -0.08, 0.462);
  const lid = new THREE.Group();
  lid.position.set(0, 0.03, -0.42);
  lid.add(box(w, 0.5, 0.92, Math.min(r, 0.24), shell, 0, 0.25, 0.42));
  lid.rotation.x = -1.9;
  const g = group(base, deck, led, seam, lid);
  g.userData.lid = lid;
  return g;
}

export function earbudSet(color: string, stem: boolean, round = false) {
  const c = earbudCase(color, round);
  c.position.set(0, -0.25, -0.35);
  c.rotation.y = -0.25;
  const a = earbud(color, stem, -1);
  a.position.set(-1.35, stem ? 0.15 : -0.74, 0.7);
  a.rotation.set(0.1, 0.45, 0.25);
  const b = earbud(color, stem, 1);
  b.position.set(1.35, stem ? -0.05 : -0.8, 0.7);
  b.rotation.set(-0.05, -0.5, -0.3);
  return group(c, a, b);
}

function phoneShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
}
const slab = (w: number, h: number, d: number, r: number, m: THREE.Material) => {
  const g = new THREE.ExtrudeGeometry(phoneShape(w, h, r), { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 24 });
  g.translate(0, 0, -d / 2);
  return mesh(g, m);
};

export function phoneCase(kind: "matte" | "clear" | "rugged", color: string) {
  const g = new THREE.Group();
  const clear = kind === "clear";
  if (clear) {
    // phone visible inside a glossy transparent shell
    g.add(slab(1.62, 3.34, 0.1, 0.24, mat("#3a3f55", 0.3, 0.6)));
    const shell = slab(1.76, 3.5, 0.24, 0.3, mat("#dfe4ff", 0.04, 0, { transparent: true, opacity: 0.22, clearcoat: 1, depthWrite: false }));
    g.add(shell);
    const edge = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(phoneShape(1.8, 3.54, 0.31).getSpacedPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0.14)), true), 240, 0.022, 8, true), mat("#e8ebff", 0.05, 0.4));
    g.add(edge);
  } else {
    g.add(slab(1.76, 3.5, 0.2, 0.32, mat(color, kind === "matte" ? 0.72 : 0.55, 0.1, { clearcoat: kind === "matte" ? 0.05 : 0.3 })));
  }
  const island = slab(0.78, 0.82, 0.06, 0.2, mat(clear ? "#262a3b" : color, 0.3, 0.4));
  island.position.set(-0.35, 1.12, 0.19);
  g.add(island);
  for (const [x, y] of [[-0.52, 1.3], [-0.52, 0.94], [-0.18, 1.12]]) {
    const ring = cyl(0.155, 0.155, 0.08, chrome(), x, y, 0.27);
    const lens = cyl(0.115, 0.115, 0.09, mat("#04061a", 0.03, 0.6), x, y, 0.275);
    ring.rotation.x = lens.rotation.x = Math.PI / 2;
    g.add(ring, lens, ball(0.028, mat("#5566cc", 0.05, 0.5), x - 0.035, y + 0.035, 0.32));
  }
  g.add(box(0.07, 0.5, 0.12, 0.03, mat(clear ? "#c9cdda" : color, 0.3, 0.5), 0.94, 0.5, 0));
  if (kind === "rugged") {
    const bumper = mat(C.blue, 0.5, 0.2);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const b = box(0.42, 0.42, 0.36, 0.16, bumper, sx * 0.76, sy * 1.62, 0);
      g.add(b);
    }
    for (let i = 0; i < 5; i++) g.add(box(1.05, 0.055, 0.05, 0.025, dark(), 0, -0.2 - i * 0.2, 0.16));
  }
  return g;
}

function braidTexture(a: string, b: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d")!;
  x.fillStyle = a;
  x.fillRect(0, 0, 64, 64);
  x.strokeStyle = b;
  x.lineWidth = 11;
  for (let i = -64; i < 128; i += 32) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(220, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** USB-C style plug, pointing along +Y from its origin. */
function plug(color: string, narrow = false) {
  const w = narrow ? 0.24 : 0.34;
  return group(
    box(w + 0.1, 0.62, 0.24, 0.1, mat(color, 0.3, 0.7), 0, 0.34, 0),
    box(w + 0.12, 0.05, 0.26, 0.02, mat(C.blue, 0.3, 0.5), 0, 0.12, 0),
    box(w - 0.04, 0.34, 0.1, 0.045, chrome(), 0, 0.8, 0),
    cyl(0.085, 0.085, 0.22, dark(), 0, -0.05, 0),
  );
}

function lead(points: number[][], m: THREE.Material, radius = 0.085) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  return { curve, mesh: mesh(new THREE.TubeGeometry(curve, 400, radius, 16, false), m) };
}
function cap(curve: THREE.Curve<THREE.Vector3>, t: 0 | 1, color: string, narrow = false) {
  const p = plug(color, narrow);
  p.position.copy(curve.getPoint(t));
  const dir = curve.getTangent(t).multiplyScalar(t === 0 ? -1 : 1);
  p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return p;
}
function coil(turns: number, r: number) {
  const pts: number[][] = [[-1.7, 1.25, 0.2], [-1.35, 0.4, 0.1]];
  for (let i = 0; i <= turns * 12; i++) {
    const a = Math.PI + (i / 12) * Math.PI * 2;
    const rr = r + Math.sin(i * 0.7) * 0.03;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr * 0.86, -0.25 + (i / (turns * 12)) * 0.5]);
  }
  pts.push([-1.15, -0.75, 0.35], [-0.6, -1.5, 0.35], [0.5, -1.62, 0.35], [1.5, -1.25, 0.35]);
  return pts;
}

export function cable(kind: "usbc" | "braided" | "universal") {
  const g = new THREE.Group();
  const m =
    kind === "braided"
      ? new THREE.MeshStandardMaterial({ map: braidTexture("#0A21C0", "#B3B4BD"), roughness: 0.75 })
      : mat(kind === "usbc" ? C.white : "#3d4052", 0.4, 0.1);
  const main = lead(coil(kind === "universal" ? 2 : 3, 1.05), m);
  g.add(main.mesh, cap(main.curve, 0, "#c2c5d1"), cap(main.curve, 1, "#c2c5d1"));
  if (kind === "universal") {
    const end = main.curve.getPoint(0.9);
    for (const pts of [[[end.x, end.y, end.z], [0.9, -1.1, 0.5], [1.4, -0.55, 0.5], [1.75, 0.15, 0.5]], [[end.x, end.y, end.z], [0.6, -1.25, 0.6], [0.9, -0.6, 0.7], [1.05, 0.35, 0.7]]]) {
      const l = lead(pts, m, 0.065);
      g.add(l.mesh, cap(l.curve, 1, "#c2c5d1", true));
    }
  }
  return g;
}

export function charger() {
  const body = mat(C.white, 0.28, 0.05);
  const g = group(box(1.5, 1.7, 1.25, 0.28, body), box(1.51, 0.09, 1.26, 0.045, mat(C.blue, 0.3, 0.4), 0, -0.5, 0));
  for (const x of [-0.28, 0.28]) g.add(box(0.14, 0.62, 0.14, 0.06, chrome(), x, 1.12, 0));
  g.add(box(0.46, 0.17, 0.04, 0.07, dark(), 0, 0.22, 0.63), box(0.5, 0.2, 0.04, 0.03, dark(), 0, -0.14, 0.62), box(0.3, 0.06, 0.05, 0.02, mat(C.blue), 0, -0.14, 0.63));
  return g;
}

export function carCharger() {
  const metal = mat("#3a3d4c", 0.25, 0.9);
  const head = cyl(0.62, 0.55, 0.7, metal, 0, 0.75, 0);
  const g = group(head, cyl(0.4, 0.4, 1.5, metal, 0, -0.35, 0), cyl(0.18, 0.4, 0.25, chrome(), 0, -1.2, 0), mesh(new THREE.TorusGeometry(0.5, 0.045, 16, 64), glow(), 0, 1.12, 0));
  g.children[3].rotation.x = Math.PI / 2;
  g.add(cyl(0.6, 0.6, 0.06, mat("#15161d", 0.4, 0.4), 0, 1.11, 0));
  for (const x of [-0.24, 0.24]) g.add(box(0.2, 0.05, 0.5, 0.02, dark(), x, 1.15, 0));
  for (const x of [-0.43, 0.43]) g.add(box(0.07, 0.5, 0.2, 0.03, chrome(), x, -0.3, 0));
  g.rotation.set(0.55, 0.3, -0.5);
  return group(g);
}

export function powerBank() {
  const g = group(box(1.65, 3, 0.55, 0.22, mat("#1a1f63", 0.38, 0.55)), box(1.2, 0.04, 0.03, 0.012, chrome(), 0, 1.05, 0.28));
  for (let i = 0; i < 4; i++) g.add(ball(0.045, i < 3 ? glow() : dark(), -0.27 + i * 0.18, -0.95, 0.28));
  g.add(box(0.42, 0.06, 0.16, 0.025, dark(), -0.3, 1.51, 0), box(0.32, 0.06, 0.13, 0.025, dark(), 0.3, 1.51, 0));
  return g;
}

export function phoneStand() {
  const alu = mat("#8f93a6", 0.3, 0.9);
  const back = box(1.5, 2.5, 0.16, 0.08, alu, 0, 0.35, -0.45);
  back.rotation.x = -0.35;
  const g = group(box(1.8, 0.18, 1.7, 0.08, alu, 0, -1.1, 0), back, box(1.5, 0.18, 0.5, 0.08, alu, 0, -0.65, 0.45), box(1.5, 0.3, 0.12, 0.05, alu, 0, -0.52, 0.68));
  g.add(box(1.2, 0.05, 0.28, 0.02, dark(), 0, -0.54, 0.43));
  return g;
}
