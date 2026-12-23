import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// These are illustrations of bulk samples, not crystal-unit or molecular models.
// Their scale and surface features are artistic. The same element always opens
// with the same sample. No external textures or offscreen rendering passes.
const TAU = Math.PI * 2;
const noise = new ImprovedNoise();
const V = THREE.Vector3;
const hues = {
  Au: 0xffb933, Cu: 0xf47f4e, Ag: 0xfff9ee, Cs: 0xffdfa6, Ba: 0xe9dccb,
  Os: 0x9cacc7, Ir: 0xe6e3d8, Pt: 0xe5e0d9, Ti: 0xadb2b8, Ni: 0xe1d8bf,
  Co: 0xbcc5d1, Zn: 0xb6c9df, Pb: 0x8792a6, Ta: 0x929ab4, Fe: 0xa7a9ac,
  W: 0x898689, U: 0x909295, Al: 0xf0f2fb, Hg: 0xe3e6ee, Ga: 0xe5e9ff,
  P: 0xaa2c1e, S: 0xffd708, C: 0x373840, I: 0x383047, Se: 0x646472,
  B: 0x40363a, Si: 0x72758a, As: 0x8f949c, Sb: 0xb7becc, Ge: 0x9298a8,
  Te: 0xbab7b9, Bi: 0xe4bfca, Cr: 0xd2d8df, Zr: 0xc6c2bd, Tl: 0xa5a9bd
};
function randomSequence(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const item = new THREE.Mesh(geometry, material);
  item.position.set(x, y, z);
  parent.add(item);
  return item;
}

// Analytic light cards in view space. Moving highlights come from the actual
// surface normals and eye vector. No HDR panorama or cubemap prefilter required.
const vertex = /* glsl */`
  varying vec3 n, eye, pos;
  void main() {
    vec4 local = vec4(position,1.);
    #ifdef USE_INSTANCING
      local = instanceMatrix * local;
    #endif
    vec4 mv = modelViewMatrix * local;
    n = normalMatrix * normal;
    pos = position;
    eye = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }`;
const studio = /* glsl */`
  varying vec3 n, eye, pos;
  float rect(vec2 p, vec2 size, float blur) {
    vec2 t = smoothstep(size-vec2(blur), size+vec2(blur), abs(p));
    return (1.-t.x)*(1.-t.y);
  }
  vec3 lights(vec3 r, float blur) {
    float front = smoothstep(-.2,.35,r.z);
    vec3 col = vec3(.018,.018,.035) + vec3(.19,.23,.31) * max(0., r.y);
    col += vec3(.3,.24,.22) * smoothstep(.4,1.,-r.y);
    col += vec3(2.7,2.7,2.95) * rect(r.xy-vec2(-.48,.57),vec2(.37,.16),blur+.02)*front;
    col += vec3(2.,1.55,1.1) * rect(r.xy-vec2(-.72,-.08),vec2(.08,.58),blur)*front;
    col += vec3(.42,.58,1.) * rect(r.xy-vec2(.6,-.16),vec2(.21,.52),blur+.04)*front;
    col += vec3(1.9,2.45,3.2) * rect(r.xy-vec2(.79,-.08),vec2(.035,.42),blur)*front;
    col += vec3(1.25,1.2,1.35) * rect(r.xy-vec2(.08,-.57),vec2(.71,.032),blur)*front;
    col += vec3(2.,2.05,2.35) * smoothstep(.81-blur,.87+blur,r.y);
    col += (1.-front) * smoothstep(.52-blur,.75+blur,abs(r.x)) * mix(
      vec3(1.2,1.42,1.91),vec3(.65,.42,.94),smoothstep(-.3,.3,r.x));
    return col;
  }`;
const output = /* glsl */`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
const surface = studio + /* glsl */`
  uniform vec3 tint;
  uniform sampler2D grit;
  uniform float roughness, relief, metal, patina, shade;
  void main() {
    vec3 N = normalize(n), V = normalize(eye);
    // Sample in specimen space so the grain follows the object during drag.
    vec2 uv = pos.xy + pos.z*vec2(.71,-.65);
    vec3 t = texture2D(grit,uv*.39).rgb-.5;
    vec3 s = texture2D(grit,uv*.105).rgb-.5;
    vec3 grain = t + s*.44;
    N = normalize(N + relief * grain);
    float facing = clamp(dot(N,V),0.,1.);
    float rim = pow(1.-facing,4.);
    vec3 R = reflect(-V,N);
    float rough = clamp(roughness + relief*t.x*.5,.018,.6);
    vec3 albedo = tint;
    if (patina > 0.) {
      float q = 1.3*pos.y + .45*pos.x - .25*pos.z - 2.5*facing + patina + .04*grain.x;
      albedo = .48 + .40*cos(q+vec3(0.,2.1,4.2));
    }
    vec3 L = normalize(vec3(-.55,.74,.4));
    float lambert = max(0.,dot(N,L));
    vec3 env = lights(R,rough);
    vec3 diff = albedo * (.16 + lambert*1.05 + .16*max(0.,N.y));
    vec3 gloss = albedo * (env*(1.-rough*.53) + .032 + .26*lambert + rough*.08);
    vec3 result = mix(diff+.07*env,gloss,metal);
    result += mix(vec3(.22),albedo,metal) * pow(max(0.,dot(R,L)),mix(175.,16.,rough))*1.7;
    result += rim*mix(vec3(.25,.3,.44),env,.46);
    float cavity = mix(.1,1.,smoothstep(.14,1.02,length(pos)));
    result *= shade * max(.18,1.+relief*(grain.y*1.6+grain.z)) * (.36+.57*cavity);
    result *= .77+.22*N.y;
    gl_FragColor = vec4(result,1.);
` + output;

function makeFinish(texture, color, roughness, relief, metal = 1, shade = 1, patina = 0) {
  return new THREE.ShaderMaterial({
    vertexShader: vertex, fragmentShader: surface,
    uniforms: {
      tint: { value: new THREE.Color(color) }, grit: { value: texture },
      metal: { value: metal }, roughness: { value: roughness },
      relief: { value: relief }, shade: { value: shade }, patina: { value: patina }
    }
  });
}

// Indexed, seamless spherical grid with planes of fracture cut into the
// surface, then a few octaves of displacement from coarse ridges to fine pits.
function fragment(parent, finish, rng, element) {
  const noble = ['Au','Pt','Ir','Pd','Os','Rh'].includes(element.symbol);
  const cut = ['alkali','alkaline'].includes(element.category);
  const amount = noble ? 1.25 : cut ? .42 : .87;
  const faces = [];
  const count = noble ? 5 : 14;
  for (let i = 0; i < count; i++) {
    const a = (i + rng()*.4) * 2.4;
    const h = 2*(i+.5)/count - 1;
    const r = Math.sqrt(1-h*h);
    faces.push(new V(r*Math.cos(a), h, r*Math.sin(a)).multiplyScalar(1.01 + rng()*.42));
  }
  const offset = element.z*.825;
  const cols = 156, rows = 96;
  const geo = new THREE.SphereGeometry(1, cols, rows);
  const p = geo.attributes.position;
  const point = new V();
  for (let i = 0; i < p.count; i++) {
    point.fromBufferAttribute(p,i);
    const { x,y,z } = point;
    let inverseRadius = 1;
    if (cut) {
      inverseRadius = 1.2*Math.pow(x**8+y**8+z**8,.125);
    } else {
      for (const f of faces) inverseRadius = Math.max(inverseRadius,f.dot(point));
    }
    const n = (scale) => noise.noise(x*scale+offset, y*scale*.92, z*scale+offset);
    const ridge = .18-Math.abs(n(5.3));
    let delta = .31*n(1.45)+.135*n(3.5)+.115*ridge+.053*n(10)+.023*n(22)+.013*n(39);
    if (cut) delta = -.035*Math.abs(n(3))+.009*n(22)+.01*n(39);
    const r = 1/inverseRadius + delta*amount;
    p.setXYZ(i,x*r*1.18, y*r*.87, z*r*.93);
  }
  geo.computeVertexNormals();
  // Join the texture seam. Both end vertices occupy the same point.
  const normal = geo.attributes.normal;
  for (let row = 0; row <= rows; row++) {
    const start = row*(cols+1), end = start+cols;
    point.fromBufferAttribute(normal,start).add(new V().fromBufferAttribute(normal,end)).normalize();
    normal.setXYZ(start,point.x,point.y,point.z);
    normal.setXYZ(end,point.x,point.y,point.z);
  }
  const isP = element.symbol==='P';
  mesh(parent,geo,finish(hues[element.symbol] || 0xc1c3c7, isP ? .55 : cut ? .19 : .26,
    isP ? .46 : cut ? .115 : .31, isP ? .06 : .94)).rotation.set(.33,-.35,.22);
}

// A faceted habit defined by a stack of planar rings. Duplicate vertices
// at the boundaries retain the sharp specular breaks between crystal faces.
function crystal(sides, rings, rng, jitter = .06) {
  const points = [], data = [];
  for (let j = 0; j < sides; ++j) {
    const a = j*TAU/sides;
    const r = 1 + (rng()-.5)*jitter;
    points.push(new V(Math.cos(a)*r,(rng()-.5)*jitter,Math.sin(a)*r));
  }
  function add(i,j) {
    const [y,r] = rings[i];
    const p = points[j%sides];
    data.push(p.x*r, y+p.y*r, p.z*r);
  }
  for (let i=1;i<rings.length;++i) for (let j=0;j<sides;++j) {
    if (rings[i-1][1]) { add(i-1,j); add(i,j); add(i-1,j+1); }
    if (rings[i][1]) { add(i,j); add(i,j+1); add(i-1,j+1); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(data,3));
  geo.computeVertexNormals();
  return geo;
}

function plates(parent, finish, rng, symbol) {
  const carbon = symbol==='C';
  const groups = carbon ? 4 : 10;
  const material = Array.from({length:5},(_,i)=>finish(hues[symbol],.2,.14,.84,.62+i*.19));
  for (let i=0;i<groups;i++) {
    const g = new THREE.Group();
    const a = i*2.4;
    const r = i===0 ? 0 : .52 + rng()*.18;
    g.position.set(Math.sin(a)*r,-r*.4,Math.cos(a)*r);
    g.rotation.set(.35+rng()*.39,rng()*TAU, carbon ? -.16+Math.sin(a)*.38 : rng()*2.5);
    const count = i===0 ? 19 : 8;
    for (let j=0;j<count;++j) {
      const width = (.85+rng()*.23)*(i===0 ? 1 : .56);
      const shape = crystal(carbon ? 6 : 4,[[-1,0],[-1,.97],[-.6,1],[.65,1],[1,.985],[1,0]],rng,.22);
      const layer = mesh(g, shape, material[Math.floor(rng()*material.length)], .04*rng(), (j-count*.5)*.05, .03*rng());
      layer.scale.set(width,.028,width*.78);
      layer.rotation.y = .26*rng();
    }
    parent.add(g);
  }
}

function cluster(parent, finish, rng, symbol) {
  const sulfur = symbol==='S';
  const branched = symbol==='Cu' || symbol==='Ag';
  const grain = sulfur ? .074 : branched ? .19 : .14;
  const mats = Array.from({length:6},(_,i)=>finish(hues[symbol]||0xc5c9d7,.15,grain,
    sulfur ? .38 : .9, .5+i*.176));
  const rings = sulfur ? [[-1,0],[-.18,.98],[-.125,1],[.12,1],[.15,.97],[.94,.1],[1,0]]
    : branched ? [[-1,0],[-.6,.68],[-.33,1],[.26,1],[.78,.6],[1,0]]
    : [[-1,0],[-.4,.81],[.36,1],[.95,.54],[1,0]];
  const count = branched ? 15 : sulfur ? 63 : 31;
  for (let i=0;i<count;i++) {
    const a = i*2.4, u = Math.sqrt(i/count);
    const tilt = u*1.67;
    const direction = new V(Math.sin(tilt)*Math.cos(a),Math.cos(tilt),Math.sin(tilt)*Math.sin(a));
    const n = branched ? 11 : 1;
    const size = i===0 ? 1.08 : (.9-u*.5) * (.54+rng()*.67) * (sulfur && i>11 ? .57 : 1);
    for (let j=0;j<n;j++) {
      const b = j/n;
      const width = size*.62*(branched ? (.84-.56*b) : sulfur ? .82 : 1);
      const pos = direction.clone().multiplyScalar(branched ? .1+b*(.67+size*.53) : .27+u*.57);
      const o = mesh(parent, crystal(4, rings, rng, sulfur ? .045 : branched ? .22 : .44),
        mats[Math.min(5,Math.floor(rng()*5+b))]);
      o.position.copy(pos);
      if (branched) o.position.add(new V(Math.sin(3*j),Math.cos(2*j),Math.sin(j)).multiplyScalar(width*.45));
      o.scale.set(width, branched ? width : size, width*(.68+rng()*.27));
      o.quaternion.setFromUnitVectors(new V(0,1,0),direction);
      o.rotateY(rng()*TAU);
      if (sulfur && i>11) o.rotateX(.42*Math.sin(i));
    }
  }
  parent.rotation.set(.39,.53,-.31);
}

function hopper(parent, finish) {
  const geometry = new RoundedBoxGeometry(1,1,1,1,.05);
  const mats = Array.from({length:8},(_,j)=>finish(0xffffff,.16,.045,.98,1.18-j*.084,2+j*.73));
  for (const [x,y,z,w,rx,rz] of [[0,0,0,1.5,0,0],[-.63,-.64,.51,1.02,1.58,0],
    [.64,-.63,.38,1.05,0,-1.57],[-.46,-.61,-.62,.89,0,1.51],[.37,-.6,-.52,1.11,-1.57,0]]) {
    const g = new THREE.Group();
    g.position.set(x,y,z);
    g.rotation.set(rx,0,rz);
    g.scale.setScalar(w);
    for (let j=0;j<8;j++) {
      const d = 1-j*.118;
      const mat = mats[j];
      for (const side of [-1,1]) {
        mesh(g, geometry, mat,0,-j*.076,side*(d-.075)*.5).scale.set(d,.12,.075);
        mesh(g, geometry, mat,side*(d-.075)*.5,-j*.076,0).scale.set(.075,.12,d-.15);
      }
    }
    parent.add(g);
  }
  parent.rotation.set(.71,-.53,.18);
}

// Batch static crystal faces sharing a finish. Bake relative transforms once
// so turning a sample only updates the parent, not every flake or step.
function batchCrystals(group) {
  const parts = new Map();
  group.updateMatrixWorld();
  const inv = group.matrixWorld.clone().invert();
  group.traverse(o=>{
    if (!o.isMesh) return;
    const transformed = o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld));
    if (!parts.has(o.material)) parts.set(o.material,[]);
    parts.get(o.material).push(transformed);
  });
  group.clear();
  for (const [mat, geometries] of parts) mesh(group, mergeGeometries(geometries),mat);
}

function mercury(parent, finish) {
  const mat = finish(hues.Hg,.026,.003);
  const geometry = new THREE.SphereGeometry(1,64,40);
  const drops = [[-.14,0,0,1],[.91,-.39,.44,.26],[1.17,-.49,.19,.083],
    [-1.13,-.4,.54,.14],[-.97,-.48,.78,.075],[.27,-.35,1.12,.185],[.63,-.54,.97,.064]];
  for (const [x,y,z,r] of drops) {
    mesh(parent,geometry,mat,x,y,z).scale.set(r,r*(1-r*.37),r*.94);
  }
  parent.rotation.x = .32;
}

const glass = studio + /* glsl */`
  uniform vec3 hue;
  uniform float absorption;
  void main() {
    vec3 N = normalize(n), V = normalize(eye);
    float edge = pow(1.-abs(dot(N,V)),2.5);
    vec3 R = reflect(-V,N);
    vec3 env = lights(R,.028);
    float depth = clamp(1.-edge,.08,1.) * absorption;
    float strength = (.06+.56*edge)*length(env);
    vec3 color = mix(vec3(.12,.16,.24),hue,depth);
    color += env*(.18+.73*edge) + edge*vec3(.21,.38,.6);
    float alpha = clamp(.05 + .62*edge + strength + depth*.46,.0,.92);
    gl_FragColor = vec4(color,alpha);
` + output;

function ampoule(parent, finish, rng, element) {
  const { symbol,category } = element;
  const bromine = symbol === 'Br';
  const mono = category === 'noble';
  const color = { F: 0xfce982, Cl: 0xbed23e, Br: 0xd3340e }[symbol];
  const profile = [[0,-1.35],[.53,-1.35],[.632,-1.346],[.68,-1.33],[.705,-1.29],
    [.72,-1.23],[.72,.58],[.712,.66],[.69,.72],[.657,.76],[.51,.875],[.47,.92],
    [.455,.97],[.455,1.10],[.48,1.12],[.49,1.19],[0,1.19]];
  const lathe = path => new THREE.LatheGeometry(path.map(([r,y])=>new THREE.Vector2(r,y)),96);
  const bottle = mesh(parent,lathe(profile),new THREE.ShaderMaterial({
    vertexShader:vertex,fragmentShader:glass,side:THREE.DoubleSide,
    transparent:true,depthWrite:false,
    uniforms:{ hue:{value:new THREE.Color(color||0x8fafff)}, absorption:{value:color ? .67 : .085} }
  }));
  bottle.renderOrder = 1;
  const cap = finish(0xc8c1bf,.18,.05);
  const edge = finish(0x8a91a9,.16,.06);
  const black = finish(0x34373d,.42,.08,.27);
  mesh(parent,lathe([[0,1.056],[.49,1.056],[.524,1.067],[.524,1.307],[.52,1.33],
    [.498,1.346],[.355,1.346],[.348,1.324],[0,1.324]]),cap);
  mesh(parent,new THREE.CylinderGeometry(.336,.336,.022,72),black,0,1.326);
  mesh(parent,new THREE.CylinderGeometry(.468,.468,.108,72),black,0,1.019);
  for (const [r,y,w,m] of [[.663,-1.277,.025,edge],[.502,1.086,.026,edge],
    [.517,1.126,.01,black],[.517,1.3,.009,edge],[.455,.969,.009,edge]]) {
    mesh(parent,new THREE.TorusGeometry(r,w,8,84),m,0,y).rotation.x = Math.PI/2;
  }
  // Graduations are etched onto the curved glass, visible while orbiting.
  const marks = new THREE.MeshBasicMaterial({color:0xdee8ff,transparent:true,opacity:.69,depthWrite:false});
  for(let i=0;i<=20;i++) {
    const long = i%5===0;
    const mark = mesh(parent,new THREE.CylinderGeometry(.722,.722,long ? .016 : .009,8,1,true,-.93,long ? .4 : .21),marks,0,-1.1+i*.08);
    mark.renderOrder=2;
  }
  parent.rotation.set(.16,-.12,-.115);
  if (bromine) {
    mesh(parent,lathe([[0,-1.259],[.58,-1.259],[.643,-1.24],[.682,-1.16],[.682,-.126],
      [.678,-.092],[.655,-.12],[.62,-.135],[0,-.136]]),finish(0x911906,.065,.004,.38));
    return { caption:'Brom cair dan ilustrasi uapnya dalam vial tertutup.' };
  }
  const atom = new THREE.SphereGeometry(mono ? .074 : .058,18,12);
  const mat = finish(color || {O:0xfc6a80,N:0x79a2fc,H:0xe5f8ff}[symbol] || 0xceacff,.18,.01,.4);
  const instances = new THREE.InstancedMesh(atom,mat,mono ? 26 : 40);
  parent.add(instances);
  const particles = Array.from({length:mono ? 26 : 20},()=>({
    phase:rng()*TAU, r:Math.sqrt(rng())*.535, y:rng()*TAU, speed:.43+rng()*.62
  }));
  const transform = new THREE.Matrix4();
  const update = time => {
    let index = 0;
    for (const p of particles) {
      const t = p.phase + time*p.speed;
      const x = p.r*Math.cos(t), y = -.28+.85*Math.sin(p.y+time*p.speed*.91), z=p.r*Math.sin(t);
      const dx=.048*Math.cos(2.5*t),dy=.048*Math.sin(2.5*t);
      instances.setMatrixAt(index++,transform.makeTranslation(x+(mono?0:dx),y+(mono?0:dy),z));
      if (!mono) instances.setMatrixAt(index++,transform.makeTranslation(x-dx,y-dy,z));
    }
    instances.instanceMatrix.needsUpdate=true;
  };
  update(0);
  return {update,caption:`Gas ${symbol}${mono ? '' : '₂'} dalam vial. Warna dan ukuran ${mono?'atom':'molekul'} bersifat ilustratif.`};
}

// For elements without a representative macroscopic sample, deliberately
// show an abstract, animated point cloud instead of guessing appearance.
function abstract(parent,rng,element) {
  const count=4800;
  const coords=[],colors=[];
  for(let i=0;i<count;i++) {
    const t=i/count, a=i*2.39996, h=2*t-1, r=Math.sqrt(1-h*h);
    const angle=TAU*((element.z%4)+2)*t;
    const radius=(.8+.18*Math.sin(3*a+angle))*(.36+.84*Math.sqrt(rng()));
    coords.push(r*radius*Math.cos(a), h*radius, r*radius*Math.sin(a));
    colors.push(.32+.47*Math.sin(t*3),.14+.43*t,.74+.26*rng());
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const cloud = new THREE.Points(geo,new THREE.PointsMaterial({size:.018,vertexColors:true,
    transparent:true,opacity:.79,blending:THREE.AdditiveBlending,depthWrite:false}));
  parent.add(cloud);
  return {caption:'Ilustrasi abstrak. Tidak mewakili rupa sampel atau struktur atom.',
    update(t) { cloud.rotation.set(Math.sin(t*.65)*.25,t*.38,.5); }};
}

function centerAndScale(group) {
  const bounds = new THREE.Box3().setFromObject(group,true);
  const center = bounds.getCenter(new V());
  const point = new V();
  let radiusSq=0;
  group.traverse(o => {
    if (!o.geometry || o.isInstancedMesh) return;
    const p=o.geometry.attributes.position;
    for(let i=0;i<p.count;i++) {
      point.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
      radiusSq=Math.max(radiusSq,point.distanceToSquared(center));
    }
  });
  const scale=1.425/Math.sqrt(radiusSq);
  group.scale.setScalar(scale);
  group.position.copy(center).multiplyScalar(-scale);
}

export function createSpecimen(element, renderer) {
  const scene = new THREE.Scene();
  const object = new THREE.Group();
  const specimen = new THREE.Group();
  scene.add(object);
  object.add(specimen);
  const {symbol,phase,z}=element;
  const rng = randomSequence(z*8761);
  let texture;
  function finish(...args) {
    if (!texture) {
      const grain = randomSequence(42);
      const data = Uint8Array.from({length:256*256*4},()=>Math.floor(grain()*256));
      texture = new THREE.DataTexture(data,256,256);
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.magFilter = THREE.LinearFilter;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.generateMipmaps = true;
      texture.needsUpdate = true;
    }
    return makeFinish(texture,...args);
  }
  let model;
  if (phase==='unknown'||z>=99||symbol==='At'||symbol==='Fr') {
    model=abstract(specimen,rng,element);
  } else if (phase==='gas'||symbol==='Br') {
    model=ampoule(specimen,finish,rng,element);
  } else if (symbol==='Hg') {
    mercury(specimen,finish);
  } else if (symbol==='Bi') {
    hopper(specimen,finish);
  } else if (symbol==='C'||symbol==='I') {
    plates(specimen,finish,rng,symbol);
  } else if (['S','B','Si','Se','As','Sb','Ge','Te','Cu','Ag','Cr','Pb','Ga','Zn','W'].includes(symbol)) {
    cluster(specimen,finish,rng,symbol);
  } else {
    fragment(specimen,finish,rng,element);
  }
  if (!model && symbol!=='Hg' && specimen.children.length>1) batchCrystals(specimen);
  centerAndScale(specimen);
  const caption = model?.caption || {
    C:'Karbon dalam bentuk grafit berlapis.',
    Bi:'Kristal bismut. Warna pelangi berasal dari lapisan oksida tipis.',
    S:'Kristal belerang kuning.',
    P:'Ilustrasi alotrop fosfor merah.',
    Se:'Ilustrasi alotrop selenium kelabu.',
    Hg:'Tetesan raksa cair yang memantulkan cahaya.',
    I:'Kristal iodin padat.',
  }[symbol] || 'Ilustrasi sampel padat. Tekstur dan ukuran tidak berskala.';
  return {
    scene, object, caption,
    update(seconds) { model?.update?.(seconds); },
    dispose() {
      const resources = new Set();
      scene.traverse(o => {
        if (o.geometry) resources.add(o.geometry);
        if (o.material) resources.add(o.material);
        if (o.isInstancedMesh) resources.add(o);
      });
      resources.forEach(resource=>resource.dispose());
      texture?.dispose();
      scene.clear();
    }
  };
}
