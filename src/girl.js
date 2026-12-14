import { fitRig, foot, articulateHand, makeTail } from './articulation.js'
import { clothSolver, currentSolver } from './current.js'
import {
  T,
  V,
  TAU,
  PI,
  cos,
  sin,
  pow,
  sqrt,
  min,
  max,
  exp,
  mix,
  ease,
  sat,
  uni,
  decay,
  state as S,
  cam,
  world,
  shader,
  grid,
  mesh,
  attr,
  rand,
} from './core.js'
// These capsule endpoints share the exact world pose used by the skinning palette.
const contacts = [
  13, 18, 23, 29, 40, 45, 50, 56, 67, 68, 69, 76, 77, 78, 6, 4, 8, 434, 435, 436, 437, 438, 439, 440,
  557, 561, 565, 570,
].map((i) => ({ i, v: V() }))
const rear = V(),
  down = V(),
  colliders = [...contacts.map((c) => c.v), rear, down]
const skin = `
#include <common>
#include <skinning_pars_vertex>
attribute vec3 wink,happy,smile,talk;
varying float ear;
uniform vec4 mood;
uniform vec3 joints[30];
uniform float kind;
vec3 keepOut(vec3 p,vec3 a,vec3 b,float r){
 vec3 v=b-a;
 vec3 dv=p-a-v*sat(dot(p-a,v)/max(.00001,dot(v,v)));
 float d=length(dv);
 return p+dv*(max(0.,r-d)/max(.001,d));
}
// Sample the cross section of a bent leg in the current pelvis frame.
// A fixed bind-pose row no longer describes the calf during a kick.
vec3 leg(int i,vec3 p,vec3 axis){
 vec3 thigh=joints[i+1]-joints[i],shin=joints[i+2]-joints[i+1];
 float past=dot(p-joints[i+1],axis);
 float a=clamp(past/max(.21,dot(thigh,axis)),-1.,0.);
 float b=sat(past/max(.19,dot(shin,axis)));
 return joints[i+1]+a*thigh+b*shin;
}
varying vec3 pt,nor,rest;
varying vec2 st;
// Shortest rotation from the upper arm to the tangent of the bent sleeve.
vec3 followBend(vec3 r,vec3 a,vec3 b){
 vec3 k=cross(a,b);
 return r+cross(k,r)+cross(k,cross(k,r))/max(.01,1.+dot(a,b));
}
void main(){
 st=uv;rest=position;
 ear=dot(skinWeight,step(vec4(403.5),skinIndex)*step(skinIndex,vec4(409.5)));
 vec3 transformed=position+wink*mood.x+happy*mood.y+smile*mood.z+talk*mood.w;
 vec3 objectNormal=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 // Restore the shoulder volume lost by linear skinning.
 if(kind==15.||kind==5.||kind==16.){
  vec3 p=vec3(abs(position.x),position.yz);
  vec3 spoke=p-vec3(1.330,16.222,-.557);
  float taper=curve(1.13,.28,length(spoke));
  if(taper>0.){
   spoke.x*=sign(position.x);
   mat3 m=mat3(skinMatrix);
   mat3 a=m*(mat3(1.5)-.5*transpose(m)*m);
   mat3 b=a*(mat3(1.5)-.5*transpose(a)*a);
   float amount=taper*.56;
   transformed+=(b-m)*spoke*amount;
   objectNormal+=(b-m)*normal*amount;
  }
 }
 pt=(modelMatrix*vec4(transformed,1.)).xyz;
 // The original cuff weights switch almost entirely over one narrow ring.
 // Sweep the outer sleeve along a tangent-continuous quadratic arc instead.
 if(kind==15.){
  float side=sign(position.x);
  vec3 rel=position-vec3(3.88951*side,13.95653,-.64939);
  if(dot(rel,rel)<1.69){
   int i=side>0.?0:4;
   vec3 arm=normalize(joints[i+1]-joints[i]);
   vec3 fore=normalize(joints[i+2]-joints[i+1]);
   vec3 axis=normalize(vec3(.745*side,-.665,-.045));
   float s=dot(rel,axis);
   float halfSpan=.54+.30*sqrt(max(0.,1.-dot(arm,fore)));
   float h=sat(.5+.5*s/halfSpan);
   vec3 tangent=normalize(mix(arm,fore,h));
   vec3 center=s*mix(arm,fore,h)+halfSpan*h*(1.-h)*(fore-arm);
   mat3 upper=mat3(getBoneMatrix(side>0.?14.:41.));
   vec3 radial=followBend(upper*(rel-axis*s),arm,tangent);
   float scale=length(upper[0]);
   float blend=curve(1.14,.50,abs(s));
   pt=mix(pt,joints[i+1]+scale*center+radial,blend);
   vec3 newNormal=followBend(upper*normal,arm,tangent);
   objectNormal=mix(objectNormal,mat3(bindMatrixInverse)*newNormal,blend);
  }
 }
 if(kind==8.||kind==10.){
  vec3 q=pt;
  float amount=curve(18.55,16.82,rest.y);
  // Keep the longer locks in the wake behind the shoulders.
  if(kind==8.){
   vec3 back=joints[28],along=joints[29];
   vec3 side=cross(along,back);
   vec3 spine=mix(joints[14],joints[15],sat((14.62-rest.y)/1.55));
   q+=back*max(0.,.203-dot(q-spine,back))*curve(17.85,15.8,rest.y);
   q=keepOut(q,joints[14],joints[15],.213);
   // Keep long locks on the outer side of both the skirt and the tail.
   // Taper the envelope across the back, leaving room for the locks to fan.
   float s=dot(q-joints[17],along);
    float reach=curve(-.27,-.052,s);
   float height=.056;
   for(int k=24;k<27;k++){
    vec3 v=joints[k+1]-joints[k];
    float u=sat(dot(q-joints[k],along)/max(.035,dot(v,along)));
    vec3 p=joints[k]+u*v;
    float d=dot(q-p,along),x=dot(q-p,side);
    height=max(height,dot(p-joints[17],back)+.066-.54*x*x-4.*d*d);
   }
   // A smooth swept ridge above the moving tail. It carries hair over the
   // dorsal surface even if a fast turn would put a lock inside the capsule.
   for(int k=17;k<=22;k++){
    vec3 v=joints[k+1]-joints[k];
    vec3 p=joints[k]+v*sat(dot(q-joints[k],along)/max(.032,dot(v,along)));
    float d=dot(q-p,along),x=dot(q-p,side);
    float rad=.175-.014*max(0.,float(k)-19.);
    float h=dot(p-joints[17],back)+rad-2.53*x*x-4.8*d*d;
    height=max(height,h);
   }
   float extra=.008+.022*curve(-1.2,-4.9,rest.z);
   q+=back*reach*max(0.,height+extra-dot(q-joints[17],back));
  }
  for(int i=0;i<=4;i+=4){
   q=keepOut(q,joints[i],joints[i+1],.118);
   q=keepOut(q,joints[i+1],joints[i+2],.095);
   q=keepOut(q,joints[i+2],joints[i+3],.083);
  }
  pt=mix(pt,q,amount);
 }
 if((kind==13.||kind==4.)&&rest.y<11.5){
  vec3 hip=.5*(joints[8]+joints[11]),axis=joints[29];
  vec3 a=leg(8,pt,axis),b=leg(11,pt,axis);
  float depth=dot(pt-hip,axis);
  vec3 r=pt-hip-axis*depth;
  vec3 radial=r/max(.001,length(r));
  float lim=max(dot(a-hip,radial),dot(b-hip,radial));
  // Atlas islands on this PMX separate lining, lace and blue shell. Keep
  // their order when the moving shin presses multiple layers outward.
  bool lining=uv.y>.52&&(uv.x>.62||uv.y>.9);
  float shell=kind==4.?.065:(lining?0.:.037);
  float contact=lim+mix(.129,.088,curve(.19,.84,depth))+shell;
  float clearance=contact-length(r);
  float push=.5*(clearance+sqrt(clearance*clearance+.00036));
  float hem=kind==13.?curve(7.4,4.9,rest.y):0.;
  pt+=radial*(push+hem*(lining?-.008:.007))*curve(11.5,9.55,rest.y);
 }
 nor=normalize(mat3(modelMatrix)*objectNormal);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`
const tint = `
uniform sampler2D albedo;uniform float kind;varying float ear;
varying vec3 pt,nor,rest;
varying vec2 st;
void main(){
 vec3 al=texture2D(albedo,st).rgb;
 vec3 v=normalize(cameraPosition-pt),n=normalize(nor);
 if(kind==13.||kind==4.){
  vec3 folded=normalize(cross(dFdx(pt),dFdy(pt)));
  if(dot(folded,n)<0.)folded=-folded;
  n=normalize(mix(n,folded,.51));
 }
 if(dot(n,v)<0.)n=-n;
 float rim=pow(1.-sat(dot(n,v)),2.25);
 float up=dot(n,normalize(vec3(.37,.85,.35)));
 float k=curve(-.34,.38,up);
 float hair=(kind==3.||kind==8.||kind==9.||kind==10.)?1.:0.;
 float face=kind==1.?1.:0.;
 float eye=(kind==2.||kind==17.||kind==0.)?1.:0.;
 float skin=max(face,(kind==5.)?1.:0.);
 vec3 key=mix(vec3(.91,.94,1.),glint,.3);
 vec3 low=vec3(.28,.40,.74)+sky*.18;
 vec3 c=al*mix(low,key*1.03,k);
 c=mix(c,al*vec3(.99,.89,.9)*mix(.76,1.,k),skin*.85);
 c=mix(c,al*vec3(1.08,1.15,1.29),eye);
 c+=vec3(.0,.08,.19)*hair*(.3+.7*k);
 float bang=curve(.66,.8,n.y)*curve(1.,.81,n.y);
 c+=hair*bang*sun*.23;
 float caust=water(pt*1.4);
 c+=glint*caust*(.055+.26*k)*(.4+.6*al.g)*(1.-.8*face)*(1.-eye);
 float edge=sat(.34+dot(n,normalize(vec3(.4,1.,-.6))));
 c+=rim*(.115+.80*edge)*mix(bio,glint,.6)*(1.-.83*face)*(1.-eye);
 c+=vec3(.09,.15,.25)*rim*(1.-skin);
 if(kind==13.||kind==4.||kind==15.){
 float trim=curve(.27,.53,al.r)*curve(.89,.75,al.r);
 float band=curve(6.,4.,rest.y);
 c+=bio*(.4+.65*night+song)*(.26*trim+.14*band);
 }
 if(kind==7.&&ear>.0){
 // Lift only the six ear-fin influences. Preserve the warm painted lining.
 float lining=curve(-.021,.085,al.r-al.b);
 vec3 lilac=al*vec3(.99,1.09,1.22)+vec3(.052,.121,.248)*(.78+.34*k);
 vec3 enamel=mix(lilac,al*1.018+vec3(.058,.074,.096),lining);
 c=mix(c,enamel*(.9+.15*k)+glint*(.041*caust)+.126*rim*bio,ear);
 }
 if(kind==13.){
 float angle=atan(rest.z,rest.x);
 float w=rest.y-4.97-.14*cos(angle*16.);
 float scales=exp(-abs(w)*17.)+.48*exp(-abs(w-.13)*24.);
 float dew=pow(.5+.5*cos(angle*48.),9.)*exp(-abs(w+.19)*12.);
 c+=mix(bio,glint,.31)*(scales*.67+dew*1.25)*(.15+.67*night+.71*song);
 }
 if(kind==17.)c+=bio*.17*al.b*al.b;
 c*=mix(.85,.95,max(eye,face));
 gl_FragColor=vec4(fogSea(c,pt,distance(cameraPosition,pt)-6.),1.);
}`
export const doll = new T.Group()
world.add(doll)
let rig, meta, body, veil, dress, flow, water, tailPose
const mood = new T.Vector4(),
  dynamics = []
const unpack = (cls, s) => {
  let str = atob(s),
    ar = new Uint8Array(str.length)
  for (let j = 0; j < str.length; j++) ar[j] = str.charCodeAt(j)
  return new cls(ar.buffer)
}
export function load({ geo: a, textures }) {
  const tex = textures.map((im) => {
    let tx = new T.Texture(im)
    tx.flipY = false
    tx.anisotropy = window.dive.lite ? 1 : 4
    tx.needsUpdate = true
    return tx
  })
  const g = new T.BufferGeometry(),
    p = Float32Array.from(unpack(Int16Array, a.pos), (x) => x / 1400)
  attr(g, 'position', p, 3)
  for (let [n, key, typ, k, norm] of [
    ['normal', 'norm', Int8Array, 3, true],
    ['uv', 'uv', Uint16Array, 2, true],
    ['skinIndex', 'ind', Uint16Array, 4, false],
    ['skinWeight', 'w', Uint8Array, 4, true],
  ]) {
    g.setAttribute(n, new T.BufferAttribute(unpack(typ, a[key]), k, norm))
  }
  a.morph.forEach((m, k) => {
    const d = new Float32Array(p.length)
    for (let j = 0; j < m.length; j += 4) d.set([m[j + 1], m[j + 2], -m[j + 3]], m[j] * 3)
    attr(g, ['wink', 'happy', 'smile', 'talk'][k], d, 3)
  })
  g.setIndex(new T.BufferAttribute(unpack(Uint32Array, a.ix), 1))
  let off = 0
  let materials = a.mats.map(({ col, tx, size }, i) => {
    if (size && col[3]) g.addGroup(off, size, i)
    off += size
    return shader(
      skin,
      tint,
      { side: T.DoubleSide },
      { albedo: uni(tex[tx]), kind: uni(i), mood: uni(mood), joints: uni(colliders) },
    )
  })
  fitRig(a, g)
  meta = a.bones
  rig = meta.map((m) => {
    let b = new T.Bone()
    b.name = m.name
    return b
  })
  body = new T.SkinnedMesh(g, materials)
  meta.forEach(({ pos, parent }, i) => {
    let b = rig[i]
    b.position.set(...pos)
    if (parent >= 0) {
      rig[parent].add(b)
      b.position.sub(V(...meta[parent].pos))
    } else body.add(b)
    if ((i >= 84 && i < 364) || (i >= 410 && i < 434) || (i >= 669 && i <= 672) || i >= 684) {
      let depth = 0,
        root = i
      while (meta[root].parent > 83 && depth < 30) {
        depth++
        root = meta[root].parent
      }
      dynamics.push({ i, x: 0, z: 0, dx: 0, dz: 0, y: 0, dy: 0, depth, root })
    }
  })
  body.bind(new T.Skeleton(rig))
  body.normalizeSkinWeights()
  body.frustumCulled = false
  body.position.y = -11.55
  doll.add(body)
  doll.scale.setScalar(0.118)
  veil = makeVeil()
  dress = clothSolver(rig, meta)
  flow = currentSolver(doll)
  tailPose = makeTail(rig, meta)
}
const set = (i, x, y, z) => rig[i].rotation.set(x, y, z, 'XYZ')
// Angular masses driven by sampled flow. Each chain propagates rotations to its children.
function drift(t, dt) {
  water = flow(t, dt)
  const { fast, drift, lift, drag, tipX, tipZ } = water
  let steps = Math.ceil(dt / 0.013),
    h = dt / max(1, steps)
  for (let o of dynamics) {
    const { i, depth, root } = o,
      [x, y, z] = meta[i].pos
    let a = t * 1.37 + y * 0.48 + x * 0.22,
      b = t * 0.96 + y * 0.73 - z * 0.29
    let tx = 0,
      ty = 0,
      tz = 0,
      k = 19
    if (i < 136) {
      const loose = i >= 100 ? 0.63 : 0.13
      tx = loose * (0.063 * sin(a) + 0.112 * S.swim + 0.075 * fast - 0.05 * lift)
      tz = loose * (0.047 * cos(b) + 0.074 * drift)
    } else if (i <= 363 || i >= 684) {
      const rootX = meta[root].pos[0]
      const r = sat(depth * 0.196),
        wave = t * 1.35 + drag - depth * 0.68 + rootX * 0.64
      const windX = mix(drift, tipX, r),
        windZ = mix(lift, tipZ, r)
      let spread =
        (0.054 * sin(wave) + 0.027 * cos(depth * 0.84 - t * 1.48 + rootX + x * 0.39)) *
        (0.84 + fast * 0.56)
      let weight = depth === 0 ? 0.32 : depth === 1 ? 0.256 : depth === 2 ? 0.119 : 0.018
      // Counter the swimming head tilt and leave the ends to follow the current.
      tx =
        weight * S.swim +
        (0.042 + 0.083 * fast) * (1 - r * 0.78) +
        spread * (0.66 + r) -
        0.085 * windZ -
        0.085 * fast * r
      tz = 0.017 * rootX + 0.054 * cos(wave * 0.84 + 0.51 * rootX) + windX * (0.074 + r * 0.068)
      ty = depth === 0 ? -rig[8].rotation.y * S.swim * 0.72 : sin(wave + 0.7) * 0.012
      k = 52 - 24 * r + fast * 8
    } else {
      tx = 0.069 * sin(a) + 0.029 * lift
      tz = 0.077 * cos(b + 0.52 * i) + 0.069 * drift
    }
    const damping = 1.53 * sqrt(k)
    for (let j = 0; j < steps; j++) {
      o.dx += ((tx - o.x) * k - damping * o.dx) * h
      o.x += h * o.dx
      o.dy += ((ty - o.y) * k - damping * o.dy) * h
      o.y += h * o.dy
      o.dz += ((tz - o.z) * k - damping * o.dz) * h
      o.z += h * o.dz
    }
    set(i, o.x, o.y, o.z)
  }
  const cloth = dress(t, dt, water)
  tailPose(t, dt, water, cloth)
}
// One row per 1/16 cycle, in degrees. Elevation, forward reach, upper arm
// rotation, elbow bend, forearm pronation, wrist curl and water pressure.
const breast = [
  [85, 17, -78, 12, -8, 1, 0.1],
  [85, 16, -76, 11, -6, 1, 0.1],
  [81, 15, -69, 10, -5, 2, 0.12],
  [73, 15, -56, 13, -9, 5, 0.22],
  [62, 16, -39, 22, -13, 8, 0.4],
  [49, 19, -23, 36, -14, 10, 0.62],
  [36, 24, -14, 55, -10, 9, 0.78],
  [26, 31, -16, 68, -4, 6, 0.83],
  [17, 42, -24, 80, 4, 5, 0.8],
  [15, 49, -38, 83, 14, 3, 0.66],
  [25, 53, -54, 75, 19, 1, 0.51],
  [43, 49, -68, 62, 16, -2, 0.32],
  [62, 40, -77, 47, 10, -2, 0.23],
  [74, 30, -81, 32, 3, 0, 0.17],
  [81, 22, -81, 21, -3, 1, 0.12],
  [84, 18, -80, 15, -7, 1, 0.1],
]
const crawl = [
  [83, 17, -64, 11, -17, 1, 0.1],
  [81, 18, -50, 14, -22, 4, 0.14],
  [74, 21, -33, 26, -24, 8, 0.41],
  [60, 25, -12, 46, -16, 9, 0.71],
  [38, 31, 11, 68, -2, 7, 0.85],
  [9, 37, 27, 76, 12, 4, 0.88],
  [-22, 36, 39, 64, 20, 2, 0.82],
  [-49, 27, 45, 43, 26, 1, 0.65],
  [-64, 15, 38, 26, 22, 1, 0.42],
  [-58, 9, 20, 30, 14, 3, 0.27],
  [-36, 13, 1, 46, 2, 5, 0.19],
  [-7, 21, -19, 58, -12, 8, 0.18],
  [23, 24, -38, 58, -24, 9, 0.15],
  [49, 22, -56, 45, -28, 7, 0.19],
  [68, 19, -66, 28, -23, 4, 0.16],
  [80, 18, -69, 16, -18, 1, 0.13],
]
function sample(track, cycle, j) {
  let x = (cycle % 1) * track.length,
    k = Math.floor(x),
    a = x - k,
    n = track.length
  let l = track[(k + n - 1) % n][j],
    v = track[k][j],
    r = track[(k + 1) % n][j],
    h = track[(k + 2) % n][j]
  return v + a * 0.5 * (r - l + a * (2 * l - 5 * v + 4 * r - h + a * (3 * (v - r) + h - l)))
}
// The feet turn out after the hands sweep in. Extension and glide follow the kick.
const frogTrack = [
  [-0.04, 0.062, 0.018, 0.953],
  [-0.027, 0.08, 0.018, 0.924],
  [-0.028, 0.095, 0.025, 0.913],
  [-0.057, 0.149, 0.043, 0.84],
  [-0.122, 0.311, 0.082, 0.664],
  [-0.265, 0.68, 0.14, 0.39],
  [-0.39, 0.99, 0.183, 0.133],
  [-0.337, 0.886, 0.239, 0.289],
  [-0.138, 0.501, 0.25, 0.614],
  [-0.059, 0.198, 0.18, 0.91],
  [-0.013, 0.075, 0.061, 0.984],
  [-0.026, 0.05, 0.018, 0.981],
]
const qA = new T.Quaternion(),
  qB = qA.clone(),
  euler = new T.Euler()
const radians = PI / 180
// A periodic cubic B-spline keeps angular speed and acceleration continuous,
// including at the seam between two strokes.
function motion(track, phase, c) {
  const x = (phase - Math.floor(phase)) * track.length,
    i = Math.floor(x),
    u = x - i,
    v = 1 - u,
    n = track.length
  return (
    (track[(i + n - 1) % n][c] * v * v * v +
      track[i][c] * (4 - 6 * u * u + 3 * u * u * u) +
      track[(i + 1) % n][c] * (4 - 6 * v * v + 3 * v * v * v) +
      track[(i + 2) % n][c] * u * u * u) /
    6
  )
}
const armFrames = []
function armFrame(j) {
  const a = 13 + 27 * j,
    s = j ? -1 : 1
  const direction = (i, k) =>
    V(...meta[k].pos)
      .sub(V(...meta[i].pos))
      .normalize()
  const basis = (v) =>
    new T.Quaternion().setFromEuler(
      new T.Euler(0, -s * Math.asin(v.z), s * Math.atan2(v.y, s * v.x), 'ZYX'),
    )
  const upper = direction(a, a + 5),
    lower = direction(a + 5, a + 10)
  const U = basis(upper),
    L = basis(lower),
    H = basis(direction(a + 10, a + 17))
  return {
    angles: new Float64Array(7),
    ready: false,
    upper,
    lower,
    U,
    L,
    ui: U.clone().invert(),
    li: L.clone().invert(),
    hi: H.invert(),
  }
}
const turnQ = new T.Quaternion(),
  armQ = new T.Quaternion(),
  localQ = new T.Quaternion()
const timeConstants = [0.048, 0.048, 0.065, 0.052, 0.077, 0.071, 0.082]
function strokeArm(j, side, t, dt, home) {
  const sign = j ? -1 : 1,
    a = 13 + 27 * j,
    elbow = a + 5,
    wrist = a + 10
  const frame = armFrames[j] ?? (armFrames[j] = armFrame(j))
  const { upper, lower, U, L, ui, li, hi, angles: path } = frame
  const sw = S.swim,
    change = S.cross,
    cycle = S.cycle
  const alt = cycle + j * 0.5,
    reach = home * (j ? 0.24 + 0.12 * sin(t) : 0.54 + 0.42 * cos(0.92 * t))
  const wave = sin(side),
    flow = cos(side - 0.42)
  const idle = [
    mix(-42 + 24 * wave, 19, reach),
    mix(14 + 7 * flow, 18, reach),
    -13 - 21 * flow,
    mix(35 + 14 * flow, 14, reach),
    -18 + 12 * wave,
    4 + 5 * flow,
    0.22 + 0.105 * wave,
  ]
  if (j === 0 && S.time < 3.3 && !S.nav) {
    const fade = ease((t - 0.74) / 2.56)
    idle[0] = mix(15, idle[0], fade)
    idle[1] = mix(13, idle[1], fade)
    idle[3] = mix(14, idle[3], fade)
    idle[2] = mix(-34, idle[2], fade)
  }
  for (let k = 0; k < 7; k++) {
    const lag = k === 4 ? 0.006 : k === 5 ? 0.011 : k === 6 ? 0.008 : 0
    const target = mix(motion(breast, cycle - lag, k), motion(crawl, alt - lag, k), change)
    const desired = mix(idle[k], target, sw) * (k === 6 ? 1 : radians)
    // Proximal joints lead, with a longer settling time at the palm.
    // Limit the angular step during a reset or a sudden change of stroke.
    const limit = (k === 0 ? 5.25 : k === 5 ? 2.18 : 5.9) * dt * (1 + 0.53 * sat((S.pace - 2.85) / 3.6))
    const move = (desired - path[k]) * decay(1 / timeConstants[k], dt)
    path[k] = frame.ready ? path[k] + max(-limit, min(limit, move)) : desired
  }
  frame.ready = true
  const [sweep, pitch, twist, flex, roll, curl, pressure] = path
  // The collarbone slides up and forward ahead of the hand. Compensate
  // in the shoulder so raising it doesn't pull the forearm across the face.
  const lead = mix(motion(breast, cycle + 0.014, 0), motion(crawl, alt + 0.014, 0), change)
  const lift = mix(ease((idle[0] + 65) / 138), ease((lead + 48) / 129), sw)
  const forward = mix(0.058 + 0.03 * flow, 0.015 + 0.181 * lift + 0.084 * sin(pitch), sw)
  set(a - 1, 0.031 * sw * sin(alt * TAU), -sign * forward, sign * (-0.053 + 0.317 * lift))
  const clav = rig[a - 1].quaternion
  // Use the measured bone axes in the imported pose. Only the shoulder
  // determines the bending plane. Spread long-axis rotation over the sleeve.
  const socket = twist * 0.47
  armQ.setFromEuler(euler.set(socket, -sign * pitch, sign * sweep, 'ZYX')).multiply(ui)
  rig[a].quaternion.copy(localQ.copy(clav).invert().multiply(armQ))
  for (let i = 0; i < 4; i++)
    rig[a + 1 + i].quaternion.setFromAxisAngle(upper, sign * (twist - socket) * (i === 0 ? 1 : i * 0.25))
  // One degree of freedom at the elbow. The wrist follows the forearm,
  // without a direction-vector flip at the end of a reach.
  turnQ.setFromAxisAngle(yAxis, -sign * flex)
  rig[elbow].quaternion.copy(U).multiply(turnQ).multiply(li)
  for (let i = 0; i < 4; i++)
    rig[elbow + 1 + i].quaternion.setFromAxisAngle(lower, sign * roll * (i === 0 ? 1 : i * 0.25))
  const phase = cycle * TAU + j * PI * change
  const drift = mix(0.056 * sin(side - 0.4), 0.042 * sin(phase - 0.81) - 0.023 * pressure, sw)
  const bend = curl + 0.012 * sin(2.4 * t + j) - 0.03 * min(1, S.speed) * sw * (1 - pressure)
  rig[wrist].quaternion
    .copy(L)
    .multiply(turnQ.setFromEuler(euler.set(0, -sign * drift, -sign * bend, 'ZYX')))
    .multiply(hi)
  articulateHand(rig, wrist, sign, phase, pressure, t, side)
}
const yAxis = V(0, 1, 0)
export function animateGirl(t, dt) {
  const s = sin(t * 1.18),
    f = sin(t * 0.74),
    u = cos(t * 0.84),
    glow = S.call,
    nav = S.blend,
    sw = S.swim,
    phase = S.cycle * TAU
  const crawlMix = S.cross,
    roll = -cos(phase - 0.78) * crawlMix
  const undulate = 0.68 * sin(phase - 1.18) * (1 - crawlMix) + 0.149 * sin(2 * phase + 0.23)
  const tide = sin(t * 1.79),
    tread = t * 2.18
  const home = 1 - nav
  doll.position
    .set(
      home * (-1.01 + 0.055 * f),
      -0.117 + 0.067 * s + 0.095 * sw * undulate,
      home * (0.66 + 0.047 * u),
    )
    .add(S.hero)
  const angle = 1.407 - S.pitch + 0.094 * undulate - 0.061 * min(1, S.speed)
  const pose = qA.setFromEuler(euler.set(-0.12 + 0.047 * s, 0.8 + 0.19 * u, -0.46 + 0.125 * f, 'ZXY'))
  qB.setFromEuler(
    euler.set(
      mix(0.125 + 0.09 * s, angle, sw),
      PI - S.heading + 0.081 * roll,
      sw * (-S.bank * 0.36 + roll * 0.064) + 0.04 * f,
      'YXZ',
    ),
  )
  doll.quaternion.copy(pose).slerp(qB, nav)
  // Spine, pelvic counter-rotation and head tracking
  set(
    4,
    0.033 * sin(t * 1.75) - 0.076 * undulate * sw,
    0.17 * cos(phase - 1.28) * crawlMix * sw,
    0.043 * sin(phase) * sw,
  )
  set(
    5,
    -0.042 + 0.049 * f - 0.102 * undulate * sw,
    0.078 * u + 0.2 * roll * sw,
    0.044 * s - 0.16 * S.bank,
  )
  set(6, -0.062 + 0.042 * s - 0.064 * undulate * sw, 0.07 * f + 0.19 * roll * sw, 0.039 * tide)
  set(7, -0.104 - sw * 0.33, -0.13 * home + 0.071 * f, 0.078 * home - 0.039 * roll)
  set(
    8,
    -0.072 - 0.065 * f - 0.1 * glow - 0.57 * sw,
    home * (-0.16 + 0.15 * sin(0.62 * t)) +
      0.116 * sin(t * 0.88) +
      0.24 * S.bank -
      sw * 0.34 -
      0.235 * roll * sw,
    0.14 * home + 0.051 * s - 0.061 * roll,
  )
  for (const n of [10, 11]) set(n, -0.046 * f, 0.085 * u + 0.05 * s, 0)
  for (let j = 0; j < 2; j++) {
    const sign = j ? -1 : 1,
      side = tread + PI * j
    strokeArm(j, side, t, dt, home)
    const hip = j ? 76 : 67
    // Hips start the flutter; knees soften as the foot reverses direction.
    const flutter = phase * 2 + PI * j
    const fold = sample(frogTrack, S.cycle, 0),
      knees = sample(frogTrack, S.cycle, 1)
    const apart = sample(frogTrack, S.cycle, 2),
      release = sample(frogTrack, S.cycle, 3)
    let drive = 0.24 * sin(flutter) - 0.066
    let flexion = 0.041 + 0.445 * pow(0.5 + 0.5 * sin(flutter - 1.34), 1.38)
    let kick = mix(fold, drive, crawlMix)
    let bend = mix(knees, flexion, crawlMix)
    let open = mix(apart, 0.047 + 0.022 * cos(flutter - 0.29), crawlMix)
    let toes = mix(release, 0.889 + 0.12 * sin(flutter - 2.22) - flexion * 0.48, crawlMix)
    let out = (1 - crawlMix) * ease((knees - 0.15) / 0.66)
    set(
      hip,
      mix(-0.152 + 0.22 * sin(side + 0.48), kick, sw),
      sign * (0.022 + 0.082 * out * sw),
      sign * mix(0.093 + 0.086 * cos(side), open, sw),
    )
    set(
      hip + 1,
      mix(0.57 + 0.316 * cos(side), bend, sw),
      sign * 0.009,
      sign * (0.009 + 0.061 * out) * sw,
    )
    foot(rig, meta, hip, sign, toes, out, flutter, side)
  }
  let blink = exp(-pow(((t % 5.9) - 3.85) / 0.099, 2)) + exp(-pow(((t % 14.3) - 6.16) / 0.106, 2))
  mood.set(min(1, blink) * (1 - glow), glow ** 4 * 0.98, 0.55 + 0.22 * u + 0.13 * glow, 0.25 * glow)
  drift(t, dt)
  for (const i of [0, 1, 2, 3, 7, 8, 9, 10, 11, 17])
    body.material[i].visible =
      cam.position.distanceTo(S.eye) > 0.48 || (S.view !== 1 && cam.position.distanceTo(S.eye) > 0.33)
  doll.updateMatrixWorld(true)
  for (let c of contacts) c.v.setFromMatrixPosition(rig[c.i].matrixWorld)
  rear.set(0, 0, -1).transformDirection(rig[4].matrixWorld)
  down.set(0, -1, 0).transformDirection(rig[4].matrixWorld)
  for (let j = 0; j < 2; j++) {
    let b = rig[j ? 56 : 29]
    b.localToWorld(S.hands[j].set((j ? -1 : 1) * 0.43, -0.46, 0))
    rig[j ? 78 : 69].getWorldPosition(S.feet[j])
  }
  rig[8].localToWorld(S.eye.set(0, 0.79, 0.67))
  veil(t, dt)
}
// A translucent train, with two interleaved rows of masses per panel.
function makeVeil() {
  const panels = []
  const vs = `varying vec2 st;varying vec3 pt;
 void main(){st=uv;pt=position;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`
  const fs = `varying vec2 st;varying vec3 pt;
 void main(){
 float u=st.x,v=st.y;
 float fold=pow(sin(u*14.+sin(v*7.-tm)*1.9)*.5+.5,3.);
 float edge=exp(-min(u,1.-u)*83.);
 float fade=curve(.01,.16,v)*curve(1.,.69,v);
 vec3 col=mix(vec3(.32,.32,.98),bio,fold*.57+edge*.36);
 col+=glint*edge*.5;
 gl_FragColor=vec4(col,(.12+.17*fold+.59*edge+.12*water(pt))*fade);
 }`
  let nx = window.dive.lite ? 9 : 14,
    ny = window.dive.lite ? 22 : 32
  for (let sign of [1, -1]) {
    let g = grid(nx, ny, () => [0, 0, 0]),
      o = mesh(g, shader(vs, fs, { side: T.DoubleSide, transparent: true, depthWrite: false }))
    o.frustumCulled = false
    panels.push({
      sign,
      g,
      rows: Array.from({ length: ny + 1 }, () => ({ p: V(), v: V() })),
      ready: false,
    })
  }
  return (t, dt) => {
    const across = V().crossVectors(down, rear),
      local = V(),
      vtx = V(),
      difference = V()
    for (let panel of panels) {
      let { sign, g, rows } = panel,
        root = rig[6].localToWorld(V(sign * 1.19, 0.6, -1.33))
      for (let j = 0; j <= ny; j++) {
        let a = j / ny,
          row = rows[j],
          phase = t * 1.5 - a * 7 + sign * 0.89
        let train = V(
          sign * (0.55 + 0.09 * cos(phase)) + water.tipX * 0.53 * a,
          -1.31 - 0.86 * water.fast + 0.14 * sign,
          -0.45 + 0.14 * sin(phase + water.drag) + water.tipZ * 0.51 * a,
        ).applyQuaternion(doll.quaternion)
        let target = root
          .clone()
          .addScaledVector(
            V(
              -1.52 - 0.38 * sign,
              -0.77 + 0.37 * sign + 0.23 * sin(phase),
              -0.91 + 0.16 * cos(phase),
            ).lerp(train, S.blend),
            a,
          )
        if (!panel.ready) row.p.copy(target)
        row.v.addScaledVector(target.sub(row.p), dt * 17).multiplyScalar(exp(-dt * 4.6))
        row.p.addScaledVector(row.v, dt)
        if (j === 0) row.p.copy(root)
        else {
          const prev = rows[j - 1].p
          row.p.sub(prev).clampLength(0.042, 0.087).add(prev)
        }
        let w = (0.04 + 0.18 * sin(PI * a)) * (0.8 + 0.25 * cos(phase))
        for (let i = 0; i <= nx; i++) {
          let b = (i / nx - 0.5) * 2,
            ripple = 0.38 * sin(phase * 1.42 + b * 5)
          vtx
            .copy(row.p)
            .addScaledVector(across, sign * w * b * 0.75)
            .addScaledVector(rear, w * (ripple + 0.6 * b))
          local.subVectors(vtx, colliders[15])
          const s = local.dot(down),
            lateral = local.dot(across) * sign
          const outset = 0.155 + 0.278 * ease((s + 0.29) / 0.94)
          vtx.addScaledVector(across, sign * max(0, outset - lateral) * ease(a * 12) * S.blend)
          for (let k = 17; k < 24; k++) {
            difference.subVectors(vtx, colliders[k])
            const d = difference.length()
            if (d < 0.194) vtx.addScaledVector(across, sign * (0.194 - d) * S.blend)
          }
          g.attributes.position.setXYZ(j * (nx + 1) + i, vtx.x, vtx.y, vtx.z)
        }
      }
      g.attributes.position.needsUpdate = true
      panel.ready = true
    }
  }
}
