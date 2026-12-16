import * as THREE from 'three';

export function atmosphere(radius, color, power = 4, strength = 1.4) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, s: { value: strength }, L: { value: new THREE.Vector3(-.77, .45, .5).normalize() } },
    vertexShader: `varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 c;uniform float p;uniform float s;uniform vec3 L;varying vec3 vN;varying vec3 vV;void main(){float d=dot(vN,vV);float f=pow(clamp(.62+d,0.,1.),p);float lit=smoothstep(-.45,.5,dot(-vN,-L)*-1.);gl_FragColor=vec4(c*f*s*lit,f*s*lit);}`,
    transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius * 1.06, 96, 96), mat);
}

// limb-lit shell on the front face for a crisp rim
export function rimShell(radius, color, power = 2.5, strength = .7) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, s: { value: strength }, L: { value: new THREE.Vector3(-.77, .45, .5).normalize() } },
    vertexShader: `varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 c;uniform float p;uniform float s;uniform vec3 L;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-max(dot(vN,vV),0.),p);float lit=smoothstep(-.3,.6,dot(vN,L));gl_FragColor=vec4(c*f*s*lit,f*s*lit);}`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius * 1.005, 96, 96), mat);
}

export function buildPlanet({ map, radius = 1, atmo = 0x88aaff, ring = null, roughness = .9, emissive = false, seg = 128 }) {
  const g = new THREE.Group();
  const mat = emissive ? new THREE.MeshBasicMaterial({ map }) : new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(radius, seg, seg), mat);
  g.add(body);
  if (!emissive) { g.add(rimShell(radius, atmo)); g.add(atmosphere(radius, atmo)); }
  if (ring) {
    const inner = radius * 1.35, outer = radius * 2.35;
    const rg = new THREE.RingGeometry(inner, outer, 256, 4);
    const p = rg.attributes.position, uv = rg.attributes.uv;
    for (let i = 0; i < p.count; i++) { const d = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (d - inner) / (outer - inner), .5); }
    const rm = new THREE.MeshStandardMaterial({ map: ring, transparent: true, side: THREE.DoubleSide, roughness: .8, depthWrite: false });
    const r = new THREE.Mesh(rg, rm); r.rotation.x = Math.PI / 2; g.add(r); g.userData.ring = r;
  }
  g.userData.body = body;
  return g;
}
