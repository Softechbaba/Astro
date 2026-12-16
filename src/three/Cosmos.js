import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildAstrolabe } from './astrolabe.js';
import { buildPlanet } from './planet.js';

const FOV = 40, CAMZ = 20;

function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff'); g.addColorStop(.22, 'rgba(255,240,220,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
function glowTexture(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(([o, col]) => g.addColorStop(o, col));
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
}

/**
 * Fixed full-screen WebGL universe behind the page.
 * Objects are pinned to DOM anchors ([data-orb]) so 3D planets sit beside the right sections,
 * drifting with depth parallax as the page scrolls.
 */
export class Cosmos {
  constructor(canvas, { onProgress, reduced, skin } = {}) {
    this.skin = skin || 'dark';
    this.canvas = canvas; this.reduced = reduced; this.onProgress = onProgress || (() => {});
    this.mobile = matchMedia('(max-width: 820px)').matches;
    const ren = this.ren = new THREE.WebGLRenderer({ canvas, antialias: !this.mobile, alpha: true, powerPreference: 'high-performance' });
    ren.setClearColor(0x000000, 0);
    ren.setPixelRatio(Math.min(devicePixelRatio, this.mobile ? 1.5 : 1.75));
    ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(FOV, 1, .1, 400); this.cam.position.set(0, 0, CAMZ);
    this.mouse = new THREE.Vector2(); this.smouse = new THREE.Vector2();
    this.scrollY = 0; this.orbs = []; this.clock = new THREE.Clock(); this.running = true;
  }

  async init() {
    const { scene, ren } = this;
    const mgr = new THREE.LoadingManager();
    mgr.onProgress = (_u, l, t) => this.onProgress(l / t);
    const TL = new THREE.TextureLoader(mgr);
    const load = (u, srgb = true) => new Promise(r => TL.load(u, t => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; r(t); }, undefined, () => r(null)));
    const env = new THREE.PMREMGenerator(ren).fromScene(new RoomEnvironment(), .04).texture;

    const tx = {};
    const names = ['sun', 'jupiter', 'saturn', 'mars', 'moon', 'neptune', 'venus'];
    const [neb, ring, ...maps] = await Promise.all([
      load(this.mobile ? './media/nebula-1-m.webp' : './media/nebula-1.webp'), load('./media/tex/ring.png'),
      ...names.map(n => load(`./media/tex/${n}.jpg`)),
    ]);
    names.forEach((n, i) => (tx[n] = maps[i]));

    // nebula backdrop on a far plane that follows the camera with slight parallax
    this.bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: neb, depthWrite: false, toneMapped: false }));
    this.bg.position.z = -120; this.bg.renderOrder = -10; scene.add(this.bg);
    this.bgAspect = neb ? neb.image.width / neb.image.height : 16 / 9;

    // star layers
    const dot = dotTexture();
    this.stars = [];
    [[this.mobile ? 900 : 1800, .22, -40, 70], [this.mobile ? 500 : 900, .14, -10, 30]].forEach(([N, size, z, spread]) => {
      const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
      const pal = [[1, 1, 1], [1, .86, .62], [.72, .8, 1], [1, .72, .78]];
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - .5) * spread * 2.2; pos[i * 3 + 1] = (Math.random() - .5) * spread * 1.6; pos[i * 3 + 2] = z + (Math.random() - .5) * 12;
        col.set(pal[(Math.random() * 4) | 0], i * 3);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      p.userData.spread = spread; scene.add(p); this.stars.push(p);
    });

    // lights
    scene.add(new THREE.AmbientLight(0x6a5acd, .1));
    const key = new THREE.DirectionalLight(0xfff1dd, 3); key.position.set(-6, 3.5, 6); scene.add(key);

    // hero astrolabe (real PBR gold with environment reflections)
    await document.fonts.load('600 40px Cinzel');
    await document.fonts.load('40px "Noto Sans Symbols"', '♈');
    const astro = this.astro = buildAstrolabe({ sunTex: tx.sun, detail: this.mobile ? .7 : 1.1, font: 'Cinzel, serif' });
    astro.traverse(o => { if (o.material?.isMeshStandardMaterial) { o.material.envMap = env; o.material.envMapIntensity = 1.05; } });
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture([[0, 'rgba(255,205,120,1)'], [.22, 'rgba(255,150,70,.45)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.set(5.5, 5.5, 1); astro.add(halo); this.halo = halo;
    const pl = new THREE.PointLight(0xffc070, 18, 9); astro.add(pl);
    scene.add(astro);
    this.orbs.push({ obj: astro, anchor: 'hero', depth: 0, par: .55, kind: 'astro' });

    // anchored planets
    const defs = [
      ['moon', 'moon', 0xdde4ff, 1.5, null],
      ['saturn', 'saturn', 0xffe6b0, 1.6, ring],
      ['neptune', 'neptune', 0x7fb2ff, 1.7, null],
      ['jupiter', 'jupiter', 0xffd8a8, 2.6, null],
      ['mars', 'mars', 0xff9a70, 1.5, null],
      ['venus', 'venus', 0xffe0a0, 1.7, null],
    ];
    for (const [anchor, t, atmo, r, rg] of defs) {
      const p = buildPlanet({ map: tx[t], radius: r * (this.mobile ? .7 : 1), atmo, ring: rg, seg: this.mobile ? 64 : 96 });
      if (rg) p.rotation.set(.42, 0, -.3);
      scene.add(p);
      this.orbs.push({ obj: p, anchor, depth: -6 - Math.random() * 6, par: .75, kind: 'planet', spin: .05 + Math.random() * .06 });
    }

    // shooting stars
    const sg = glowTexture([[0, 'rgba(255,245,225,1)'], [1, 'rgba(0,0,0,0)']]);
    this.shoot = [0, 1].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sg, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.visible = false; scene.add(s); return { s, t: -Math.random() * 6 }; });

    // post: bloom on desktop only
    if (!this.mobile) {
      this.composer = new EffectComposer(ren);
      this.composer.addPass(new RenderPass(scene, this.cam));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), .42, .55, .86);
      this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass());
    }

    this.onResize = this.resize.bind(this);
    this.onMove = e => { this.mouse.set(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); };
    addEventListener('resize', this.onResize); addEventListener('pointermove', this.onMove, { passive: true });
    this.onVis = () => { this.running = !document.hidden; if (this.running) this.loop(); };
    document.addEventListener('visibilitychange', this.onVis);
    this.resize();
    this.setSkin(this.skin);
    this.onProgress(1);
    this.loop();
  }

  measure() {
    const y = scrollY;
    for (const o of this.orbs) {
      const el = document.querySelector(`[data-orb="${o.anchor}"]`);
      if (!el) { o.docY = null; continue; }
      const r = el.getBoundingClientRect();
      o.docY = r.top + y + r.height / 2; o.docTop = r.top + y; o.side = +(el.dataset.side || 0);
    }
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.mobile = w < 820;
    this.ren.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.k = (2 * CAMZ * Math.tan(FOV * Math.PI / 360)) / h; // world units per px at z=0
    // backdrop covers the frustum at its depth
    const d = CAMZ - this.bg.position.z, vh = 2 * d * Math.tan(FOV * Math.PI / 360) * 1.25, vw = vh * this.cam.aspect;
    const s = Math.max(vw, vh * this.bgAspect); this.bg.scale.set(s, s / this.bgAspect, 1);
    this.measure();
  }

  setSkin(skin) {
    this.skin = skin; const dark = skin !== 'light';
    if (!this.bg) return;
    this.bg.visible = dark; this.stars.forEach(s => (s.visible = dark));
    this.shoot?.forEach(o => (o.s.visible = false));
    this.halo.material.opacity = dark ? 1 : .55;
    this.ren.toneMappingExposure = dark ? 1.05 : 1.15;
    if (!this.running || this.reduced) this.frame();
  }

  setScroll(y) { this.scrollY = y; }

  loop() {
    if (!this.running || this.disposed) return;
    this.frame();
    if (!this.reduced) requestAnimationFrame(() => this.loop());
  }

  frame() {
    const dt = Math.min(this.clock.getDelta(), .05), t = this.clock.elapsedTime;
    const { cam, astro } = this; const W = innerWidth, H = innerHeight, sy = this.scrollY;
    this.smouse.lerp(this.mouse, .05);
    cam.position.x = this.smouse.x * 1.2; cam.position.y = -this.smouse.y * .8; cam.lookAt(0, 0, -5);

    for (const o of this.orbs) {
      if (o.docY == null) { o.obj.visible = false; continue; }
      const dist = CAMZ - o.depth; const scale = dist / CAMZ;
      const screenY = o.kind === 'astro' ? (this.mobile ? o.docTop - sy - H * .24 : o.docY - sy) : (o.docY - sy) * o.par + (1 - o.par) * H * .5;
      const wy = -(screenY - H / 2) * this.k * scale;
      const halfW = (W / 2) * this.k * scale;
      let wx;
      if (o.kind === 'astro') wx = this.mobile ? 0 : halfW * .5;
      else wx = o.side * (this.mobile ? halfW * 1.05 : halfW * .93);
      o.obj.position.set(wx, wy, o.depth);
      o.obj.visible = Math.abs(wy) < halfW * 3 + 12 && (o.kind === 'astro' || this.skin !== 'light');
      if (o.kind === 'planet' && !this.reduced) { (o.obj.userData.body || o.obj).rotation.y += dt * o.spin; }
    }

    if (astro) {
      const P = astro.userData.parts, a = this.reduced ? 0 : 1;
      const prog = Math.min(1, Math.max(0, sy / H));
      astro.scale.setScalar((this.mobile ? .5 : W < 1200 ? .72 : .82) * (1 - prog * .15));
      P.band.rotation.y += dt * .22 * a; P.plate.rotation.z += dt * .08 * a; P.arm.rotation.z += dt * .45 * a;
      P.rings.forEach((r, i) => (r.rotation.z += dt * (.12 + i * .05) * (i % 2 ? -1 : 1) * a));
      P.sun.rotation.y += dt * .2 * a; P.meridian.rotation.y = Math.sin(t * .3) * .3 * a;
      astro.rotation.x = .28 + this.smouse.y * .35 + prog * .6;
      astro.rotation.y = -.5 + this.smouse.x * .6 + Math.sin(t * .15) * .15 * a + prog * 1.2;
      this.halo.scale.setScalar(5.5 + Math.sin(t * 2) * .3 * a);
    }

    // stars drift slowly with scroll (deep parallax)
    this.stars.forEach((s, i) => {
      const sp = s.userData.spread, off = (sy * this.k * (i ? .18 : .08)) % (sp * 1.6);
      s.position.y = off - (off > sp * .8 ? sp * 1.6 : 0);
      if (!this.reduced) s.rotation.z += dt * (i ? .004 : .002);
    });
    this.bg.position.x = cam.position.x * .9; this.bg.position.y = cam.position.y * .9 + sy * this.k * .02;

    if (!this.reduced && this.skin !== 'light') for (const o of this.shoot) {
      o.t += dt;
      if (o.t > 0 && o.t < 1) {
        if (!o.p) { o.p = new THREE.Vector3((Math.random() - .1) * 30, 4 + Math.random() * 6, -20); o.v = new THREE.Vector3(-18 - Math.random() * 10, -7 - Math.random() * 5, 0); }
        const k = o.t; o.s.visible = true; o.s.position.copy(o.p).addScaledVector(o.v, k);
        o.s.scale.set(2.2 * (1 - k) + .2, .14, 1); o.s.material.rotation = Math.atan2(o.v.y, o.v.x); o.s.material.opacity = 1 - k;
      } else if (o.t >= 1) { o.t = -5 - Math.random() * 9; o.p = null; o.s.visible = false; }
    }

    if (this.composer && this.skin !== 'light') this.composer.render(); else this.ren.render(this.scene, cam);
  }

  dispose() {
    this.disposed = true;
    removeEventListener('resize', this.onResize); removeEventListener('pointermove', this.onMove);
    document.removeEventListener('visibilitychange', this.onVis);
    this.ren.dispose();
  }
}
