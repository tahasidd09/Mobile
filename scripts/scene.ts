import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as M from "../src/lib/models";

const at = (o: THREE.Object3D, p: number[], r: number[] = [0, 0, 0], s = 1) => {
  const g = new THREE.Group();
  g.add(o);
  g.position.set(p[0], p[1], p[2]);
  g.rotation.set(r[0], r[1], r[2]);
  g.scale.setScalar(s);
  return g;
};
const all = (...c: THREE.Object3D[]) => { const g = new THREE.Group(); g.add(...c); return g; };

const products: Record<string, () => THREE.Object3D> = {
  "earbuds-premium": () => M.earbudSet("#d9dbe4", true),
  "earbuds-compact": () => M.earbudSet("#454859", false, false),
  "earbuds-everyday": () => M.earbudSet("#8d91a3", true),
  "earbuds-mini": () => M.earbudSet("#0A21C0", false, true),
  "case-matte": () => at(M.phoneCase("matte", "#1b2168"), [0, 0, 0], [0.05, -0.4, 0.12]),
  "case-clear": () => at(M.phoneCase("clear", "#ffffff"), [0, 0, 0], [0.05, 0.4, -0.1]),
  "case-shockproof": () => at(M.phoneCase("rugged", "#2C2E3A"), [0, 0, 0], [0.05, -0.35, -0.14]),
  "cable-usbc": () => M.cable("usbc"),
  "cable-braided": () => M.cable("braided"),
  "cable-universal": () => M.cable("universal"),
  "charger-gan": () => at(M.charger(), [0, 0, 0], [0.4, -0.55, 0]),
  "charger-car": () => M.carCharger(),
  "power-bank": () => at(M.powerBank(), [0, 0, 0], [0.1, -0.5, 0.14]),
  "phone-stand": () => at(M.phoneStand(), [0, 0, 0], [0.25, -0.65, 0]),
};
const compositions: Record<string, () => THREE.Object3D> = {
  "collection": () => all(
    at(M.phoneCase("matte", "#1b2168"), [-0.5, 0.4, -1], [0, 0.35, 0.16]),
    at(M.powerBank(), [1.6, 0.1, -0.8], [0, -0.45, -0.1], 0.9),
    at(M.earbudCase("#d9dbe4"), [0.6, -1, 0.7], [0.15, -0.3, 0], 0.95),
    at(M.earbud("#d9dbe4", true, -1), [-1.25, -0.6, 1], [0.1, 0.4, 0.35]),
    at(M.charger(), [-2.1, -1, 0], [0.2, 0.6, 0], 0.7),
  ),
  "experience": () => all(
    at(M.phoneCase("clear", "#fff"), [0.8, 0.2, -0.6], [0, -0.45, -0.14]),
    at(M.earbudSet("#d9dbe4", true), [-0.7, -0.7, 0.7], [0, 0.2, 0], 0.85),
    at(M.cable("braided"), [-0.9, 0.7, -1.4], [0, 0, 0.5], 0.75),
  ),
};

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

(window as any).names = [...Object.keys(products), ...Object.keys(compositions)];
(window as any).render = (name: string, w: number, h: number) => {
  renderer.setSize(w, h);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight("#ffffff", 2.2); key.position.set(-3, 5, 5);
  const rim = new THREE.DirectionalLight("#3148ff", 5); rim.position.set(5, 1, -3);
  const fill = new THREE.DirectionalLight("#B3B4BD", 0.5); fill.position.set(4, -2, 4);
  scene.add(key, rim, fill);
  const obj = (products[name] ?? compositions[name])();
  scene.add(obj);
  const b = new THREE.Box3().setFromObject(obj);
  const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
  obj.position.sub(c);
  // soft contact shadow
  const cv = document.createElement("canvas"); cv.width = cv.height = 256;
  const x = cv.getContext("2d")!;
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(s.x * 1.25, Math.max(s.z, 1.4) * 1.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = -s.y / 2 - 0.12;
  scene.add(sh);
  const cam = new THREE.PerspectiveCamera(24, w / h, 0.1, 100);
  const t = Math.tan(THREE.MathUtils.degToRad(12));
  const dist = Math.max((s.y * 0.62) / t, (s.x * 0.62) / (t * cam.aspect)) + s.z / 2;
  cam.position.set(0, dist * 0.2, dist);
  cam.lookAt(0, 0, 0);
  renderer.render(scene, cam);
  return renderer.domElement.toDataURL("image/webp", 0.9);
};
