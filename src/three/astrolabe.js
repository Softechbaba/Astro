import * as THREE from 'three';

const SIGNS = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const NAMES = ['MESHA','VRISHABHA','MITHUNA','KARKA','SIMHA','KANYA','TULA','VRISCHIKA','DHANU','MAKARA','KUMBHA','MEENA'];

function bandTexture(font) {
  const w = 4096, h = 512, c = document.createElement('canvas');
  c.width = w; c.height = h; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#0b0a2e'); g.addColorStop(.5, '#1b1660'); g.addColorStop(1, '#0b0a2e');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // metal mask channel drawn separately; here: gold lines & glyphs
  x.strokeStyle = x.fillStyle = '#f5cf7a';
  x.lineWidth = 14; x.strokeRect(-10, 18, w + 20, h - 36);
  x.lineWidth = 4; x.strokeRect(-10, 48, w + 20, h - 96);
  for (let i = 0; i < 360; i++) {
    const X = i / 360 * w, L = i % 30 === 0 ? 90 : i % 5 === 0 ? 46 : 26;
    x.lineWidth = i % 5 ? 3 : 6; x.beginPath(); x.moveTo(X, 48); x.lineTo(X, 48 + L); x.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const X0 = i / 12 * w, cx = X0 + w / 24;
    x.lineWidth = 6; x.beginPath(); x.moveTo(X0, 48); x.lineTo(X0, h - 48); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `200px "Noto Sans Symbols","Noto Sans Symbols","DejaVu Sans","Segoe UI Symbol",serif`; x.fillText(SIGNS[i] + '︎', cx, 285);
    x.font = `600 44px ${font}`; x.fillText(NAMES[i], cx, h - 82);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  t.wrapS = THREE.RepeatWrapping;
  // metalness map: gold where bright
  const m = document.createElement('canvas'); m.width = w; m.height = h; const mx = m.getContext('2d');
  mx.drawImage(c, 0, 0); const id = mx.getImageData(0, 0, w, h); const d = id.data;
  for (let i = 0; i < d.length; i += 4) { const v = d[i] > 150 ? 255 : 40; d[i] = d[i + 1] = d[i + 2] = v; }
  mx.putImageData(id, 0, 0);
  const mt = new THREE.CanvasTexture(m); mt.wrapS = THREE.RepeatWrapping; mt.anisotropy = 16;
  return { map: t, metal: mt };
}

function dialTexture(font) {
  const s = 2048, c = document.createElement('canvas'); c.width = c.height = s;
  const x = c.getContext('2d'); x.translate(s / 2, s / 2);
  const g = x.createRadialGradient(0, 0, 0, 0, 0, s / 2);
  g.addColorStop(0, '#2a2180'); g.addColorStop(.7, '#140f4a'); g.addColorStop(1, '#0a0828');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, s / 2, 0, 7); x.fill();
  x.strokeStyle = x.fillStyle = '#f5cf7a';
  const ring = (r, lw) => { x.lineWidth = lw; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); };
  ring(1010, 22); ring(960, 5); ring(800, 5); ring(620, 8); ring(300, 6);
  for (let i = 0; i < 360; i++) { const a = i * Math.PI / 180, L = i % 30 === 0 ? 70 : i % 5 === 0 ? 40 : 20;
    x.lineWidth = i % 5 ? 3 : 6; x.beginPath(); x.moveTo(Math.cos(a) * 960, Math.sin(a) * 960); x.lineTo(Math.cos(a) * (960 - L), Math.sin(a) * (960 - L)); x.stroke(); }
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    x.lineWidth = 6; x.beginPath(); x.moveTo(Math.cos(a) * 620, Math.sin(a) * 620); x.lineTo(Math.cos(a) * 880, Math.sin(a) * 880); x.stroke();
    x.save(); x.rotate(a + Math.PI / 12 + Math.PI / 2); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `150px "Noto Sans Symbols","DejaVu Sans","Segoe UI Symbol",serif`; x.fillText(SIGNS[i] + '︎', 0, -710);
    x.font = `600 40px ${font}`; x.fillText(NAMES[i], 0, -840); x.restore(); }
  // star pattern (north indian chart in middle)
  x.lineWidth = 6; const r = 300;
  for (let k = 0; k < 2; k++) { x.save(); x.rotate(k * Math.PI / 4); x.strokeRect(-r * .7, -r * .7, r * 1.4, r * 1.4); x.restore(); }
  for (let i = 0; i < 27; i++) { const a = i * 2 * Math.PI / 27; x.beginPath(); x.arc(Math.cos(a) * 560, Math.sin(a) * 560, 12, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  const m = document.createElement('canvas'); m.width = m.height = s; const mx = m.getContext('2d'); mx.drawImage(c, 0, 0);
  const id = mx.getImageData(0, 0, s, s); const d = id.data;
  for (let i = 0; i < d.length; i += 4) { const v = d[i] > 150 ? 255 : 30; d[i] = d[i + 1] = d[i + 2] = v; }
  mx.putImageData(id, 0, 0); const mt = new THREE.CanvasTexture(m); mt.anisotropy = 16;
  return { map: t, metal: mt };
}

export function buildAstrolabe({ font = 'Cinzel, serif', sunTex = null, detail = 1 } = {}) {
  const root = new THREE.Group();
  const seg = Math.round(256 * detail), tseg = Math.round(24 * detail);
  const gold = new THREE.MeshStandardMaterial({ color: 0xf1c15f, metalness: 1, roughness: .22 });
  const goldS = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 1, roughness: .35 });
  const rose = new THREE.MeshStandardMaterial({ color: 0xf0a37a, metalness: 1, roughness: .28 });
  const parts = { rings: [], spin: [] };

  // outer meridian + horizon rings (thick, with inner lip)
  const R = 5;
  const meridian = new THREE.Group();
  const mk = (r, tube, mat) => new THREE.Mesh(new THREE.TorusGeometry(r, tube, tseg, seg), mat);
  const m1 = mk(R, .12, gold); meridian.add(m1);
  const m1b = mk(R - .22, .05, goldS); meridian.add(m1b);
  // ticks around meridian
  const tick = new THREE.BoxGeometry(.05, .3, .08);
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; const b = new THREE.Mesh(tick, goldS);
    b.position.set(Math.cos(a) * (R - .11), Math.sin(a) * (R - .11), 0); b.rotation.z = a + Math.PI / 2; b.scale.y = i % 6 ? .6 : 1.2; meridian.add(b); }
  root.add(meridian); parts.meridian = meridian;

  const horizon = mk(R + .05, .09, goldS); horizon.rotation.x = Math.PI / 2; root.add(horizon);

  // ecliptic zodiac band (cylinder strip)
  const bt = bandTexture(font);
  const bandMat = new THREE.MeshStandardMaterial({ map: bt.map, metalnessMap: bt.metal, metalness: 1, roughness: .32, side: THREE.DoubleSide });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, .9, seg, 1, true), bandMat);
  const bandEdge1 = mk(4.2, .05, gold); bandEdge1.rotation.x = Math.PI / 2; bandEdge1.position.y = .45;
  const bandEdge2 = bandEdge1.clone(); bandEdge2.position.y = -.45;
  const ecl = new THREE.Group(); ecl.add(band, bandEdge1, bandEdge2); ecl.rotation.set(.41, 0, .2);
  root.add(ecl); parts.band = band; parts.ecl = ecl;

  // tilted colure rings
  [[3.6, 1.2, .3], [3.6, -1.0, .9], [3.0, 1.57, .5]].forEach(([r, a, b], i) => {
    const m = mk(r, .06, i === 1 ? rose : gold); m.rotation.set(a, b, 0); root.add(m); parts.rings.push(m);
  });

  // central dial (flat astrolabe plate) seen through
  const dt = dialTexture(font);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(2.5, seg),
    new THREE.MeshStandardMaterial({ map: dt.map, metalnessMap: dt.metal, metalness: 1, roughness: .3, side: THREE.DoubleSide, transparent: true }));
  const rim = mk(2.5, .07, gold);
  const plate = new THREE.Group(); plate.add(dial, rim); plate.rotation.set(-.2, .5, 0); root.add(plate); parts.plate = plate;

  // axis rod with finials
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2 * R + 1.2, 24), gold);
  rod.rotation.z = .41; root.add(rod);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(.18, 32, 32), gold);
  const f1 = fin.clone(); f1.position.set(-Math.sin(.41) * (R + .6), Math.cos(.41) * (R + .6), 0);
  const f2 = fin.clone(); f2.position.copy(f1.position).multiplyScalar(-1); root.add(f1, f2);

  // sun core
  const sunMat = sunTex ? new THREE.MeshBasicMaterial({ map: sunTex, color: 0xffffff }) : new THREE.MeshBasicMaterial({ color: 0xffc060 });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(.9, 96, 96), sunMat);
  root.add(sun); parts.sun = sun;

  // pointer (rete arm)
  const armShape = new THREE.Shape(); armShape.moveTo(0, -.08); armShape.lineTo(2.4, 0); armShape.lineTo(0, .08); armShape.lineTo(-.4, 0);
  const arm = new THREE.Mesh(new THREE.ExtrudeGeometry(armShape, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 }), gold);
  arm.position.z = .05; plate.add(arm); parts.arm = arm;

  root.userData.parts = parts;
  return root;
}
