import {
  lite,
  T,
  V,
  PI,
  TAU,
  sin,
  cos,
  min,
  max,
  abs,
  mix,
  sat,
  ease,
  decay,
  state as S,
  grid,
  attr,
  shader,
  world,
  mesh,
  uni,
  rgb,
  cam,
} from './core.js'
import { point } from './life.js'
export const zones = [
  ['绯珊花园', '鹿角珊瑚 · 蝶鱼', 'ff987c'],
  ['翡翠藻林', '巨藻 · 海龟', '69e2bd'],
  ['沉星古城', '石拱廊 · 黄金鱼群', 'efcc85'],
  ['月伞秘境', '荧光伞林 · 水母', 'ff9cdc'],
  ['星穹之海', '弦月 · 星河 · 蝠鲼', 'adbeff'],
]
const { floor, round } = Math
export function region(x, z) {
  let u = floor((x + 24 + 6 * sin(z * 0.08) + 3 * sin(x * 0.04 + z * 0.05)) / 48)
  let v = floor((-z + 24 + 5 * sin(x * 0.091) - 4 * sin(z * 0.067)) / 48)
  // The first traverse visits all five regions. Further out, vary geography by province.
  // Each five-region band is a permutation. Neighbouring bands keep different ends.
  let strip = floor(v / 5),
    k = v - strip * 5
  let offset = (u * 3 + strip * 2) % 5
  return (
    (5 +
      offset +
      [
        [0, 1, 2, 3, 4],
        [0, 2, 3, 1, 4],
        [0, 3, 1, 2, 4],
        [0, 2, 1, 3, 4],
      ][(u * 73 + strip * 23) & 3][k]) %
    5
  )
}
export function generator(cx, cz) {
  let seed = Math.imul(cx + 8287, 1597334677) ^ Math.imul(cz - 6187, 3812015801)
  return (a = 0, b = 1) => {
    seed = (seed + 0x6d2b79f5) | 0
    let h = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    h ^= h + Math.imul(h ^ (h >>> 7), 61 | h)
    return mix(a, b, ((h ^ (h >>> 14)) >>> 0) / 4294967296)
  }
}
const hmap = (x, z) =>
  -3.05 -
  12.6 * starlight(x, z) +
  0.71 * sin(x * 0.27 + sin(z * 0.41)) +
  0.48 * sin(z * 0.43 + x * 0.23) +
  0.49 * cos(x * 0.63 - z * 0.18) +
  0.19 * sin(x * 1.24 + z * 0.82)
const step = 11,
  templates = [],
  tiles = new Map(),
  particles = []
const shade = shader(
  `
attribute vec4 dye;
attribute vec2 effect;
varying vec3 pt,nor,al,anchor;
varying vec4 params;
uniform vec3 driftWorld,heroLoc;
void main(){
 vec4 root=modelMatrix*instanceMatrix[3];
 anchor=root.xyz;
 vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 if(distance(anchor.xz,cameraPosition.xz)>62.){
 gl_Position=vec4(2.,2.,2.,1.);return;
 }
 float k=effect.x;
 if(k>0.){
 float a=tm*1.29+(root.x+driftWorld.x)*.62+(root.z+driftWorld.z)*.32+position.y*1.04;
 p.x+=k*(sin(a)*.46+.63);p.z+=k*cos(.82*a)*.32;
 }
 pt=p;al=dye.rgb;params=vec4(dye.w,effect.y,uv);
 nor=normalize(mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,
  `
varying vec3 pt,nor,al,anchor;
varying vec4 params;
uniform vec3 driftWorld,heroLoc;

void main(){
 vec3 eye=cameraPosition;
 float d=distance(pt,eye);
 if(d>54.||cosmos>.985)discard;
 vec3 ab=heroLoc-eye;
 float s=sat(dot(pt-eye,ab)/max(.01,dot(ab,ab)));
 // Maintain an open view of the swimmer without deforming nearby scenery.
 float tube=distance(pt,eye+ab*s);
 float cut=(1.-curve(.09,.984,cosmos))*curve(.6,1.42,d)*curve(.42+.68*s,.93+.68*s,tube);
 float tag=floor(params.y+.5);
 if(tag==1.)cut=(1.-curve(.12,.97,cosmos))*curve(.26,.51,d);
 cut*=1.-curve(45.,54.,d);
 if(cut<1.&&cut<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 vec3 n=normalize(nor);
 if(dot(n,eye-pt)<0.)n=-n;
 vec3 pos=pt+driftWorld;
 vec2 q=pos.xz+pos.yy*vec2(.58,.39);
 float speck=noise2(q*61.);
 float stain=fb(q*2.);
 float light=sat(n.y*.42+.48+dot(n,vec3(-.14,0.,.17)));
 float caust=water(pt+driftWorld*.23);
 float rim=sq(1.-sat(abs(dot(n,normalize(eye-pt)))));
 float glow=params.x;
 vec3 c=al*(.31+.68*light)*(.69+.51*stain+.11*speck);
 c+=glint*(.24*light+.02)*caust+.09*rim*sky;
 if(tag==1.){ // undulating floor and the edge of the star field
 float band=sin(q.x*14.+q.y*7.+6.*stain);
 c=mix(c,mix(mist,sky,.41)*(.33+.28*light),.38);
 c*=.82+.54*stain+.063*band;
 c+=.14*light*curve(.57,.67,stain)*vec3(.46,.87,.72);
 c+=.18*glint*caust;
 if(params.x>.002&&params.x>hash(floor(gl_FragCoord.xy))*.56+.13)discard;
 }else if(tag==3.){ // carved limestone
 c+=vec3(.13,.089,.046)*curve(.63,.8,stain);
 c=mix(c,vec3(.035,.19,.18),curve(.54,.79,stain)*.79);
 }else if(tag==4.){
 c+=al*.32*pow(.5+.5*cos(params.z*94.),4.);
 }
 if(tag==1.)glow=0.;
 c+=al*glow*(.93+.25*sin(tm*1.61+pos.y*3.+anchor.x)+night*.18+song*.4);
 vec3 haze=mix(abyss,mist,.35+.66*curve(-4.,3.7,pt.y));
 c=mix(c,haze,1.-exp(-max(0.,d-2.)*(.056+.021*depth)));
 vec3 look=normalize(pt-eye);
 float azimuth=atan(look.x,-look.z);
 float a=atan(.74*sin(2.28*azimuth+.108),.457-look.y);
 float curtain=fb(vec2(14.*a,tm*.086));
 c+=glint*curve(1.8,18.,d)*(.038+.62*curtain*curtain*curtain)*curve(-.69,.61,look.y);
 c+=sun*curve(6.,21.,d)*.055*sq(noise2(vec2(a*94.+curtain,tm*.15)));
 c+=glint*.05*curve(4.,18.,d)*(.54+.38*sin((pt.x+pt.z)*.83+pt.y*.18));
 gl_FragColor=vec4(c,1.);
}`,
  { side: T.DoubleSide },
  { driftWorld: uni(V()), heroLoc: uni(S.hero) },
)
// Prototypes combine all surfaces of a plant or structure in one geometry.
export function builder() {
  const pos = [],
    colors = [],
    spec = [],
    uv = [],
    idx = []
  const patch = (n, m, col, e, tag, fn) => {
    if (lite) {
      if (n > 3) n = max(3, round(n * 0.62))
      if (m > 2) m = max(2, round(m * 0.64))
    }
    let off = pos.length / 3,
      base = typeof col === 'string' ? rgb(col) : null
    for (let j = 0; j <= m; j++)
      for (let i = 0; i <= n; i++) {
        let u = i / n,
          v = j / m,
          k = off + j * (n + 1) + i
        let [x, y, z, bend = 0, gain = 1, extra = 0] = fn(u, v)
        let shade = base || col(u, v)
        pos.push(x, y, z)
        colors.push(shade.r * gain, shade.g * gain, shade.b * gain, e + extra)
        spec.push(bend, tag)
        uv.push(u, v)
        if (i < n && j < m) idx.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1)
      }
  }
  function ball(x, y, z, w, h, d, c, e = 0, n = 10, m = 6) {
    patch(n, m, c, e, 0, (u, v) => [
      x + cos(TAU * u) * sin(PI * v) * w,
      y - h * cos(PI * v),
      z + sin(TAU * u) * sin(PI * v) * d,
    ])
  }
  function span(a, b, w, r, col, glow = 0, tag = 0, n = 7) {
    let dir = b.clone().sub(a).normalize(),
      l = V(0, 0, 1).cross(dir)
    if (l.lengthSq() < 0.01) l = V(1, 0, 0).cross(dir)
    l.normalize()
    let h = l.clone().cross(dir)
    patch(n, 1, col, glow, tag, (u, v) => {
      let p = a.clone().lerp(b, v),
        rad = mix(w, r, v)
      return [...p.addScaledVector(l, cos(TAU * u) * rad).addScaledVector(h, sin(TAU * u) * rad)]
    })
  }
  function column(x, y, z, w, r, h, c, e = 0, n = 12, tag = 3) {
    span(V(x, y, z), V(x, y + h, z), w, r, c, e, tag, n)
  }
  function finish(flat = false) {
    let g = new T.BufferGeometry()
    attr(g, 'position', pos, 3)
    attr(g, 'uv', uv, 2)
    attr(g, 'dye', colors, 4)
    attr(g, 'effect', spec, 2)
    g.setIndex(idx)
    if (flat) g = g.toNonIndexed()
    g.computeVertexNormals()
    return g
  }
  return { patch, ball, span, column, finish }
}
const mats = {}
function prefab(key, build, flat = false, limit = 420) {
  let b = builder(),
    rnd = generator(97, templates.length)
  build(b, rnd)
  let g = b.finish(flat)
  if (key === 'arch') {
    let tag = g.attributes.effect
    for (let j = 0; j < tag.count; j++) tag.setY(j, 6)
  }
  let o = new T.InstancedMesh(g, shade, Math.ceil(limit * 2.25))
  o.count = 0
  o.frustumCulled = false
  o.instanceMatrix.setUsage(T.DynamicDrawUsage)
  g.computeBoundingSphere()
  o.userData.key = key
  world.add(o)
  templates.push(o)
  mats[key] = o
}
prefab(
  'rock',
  ({ patch }, r) => {
    patch(11, 6, '2d4162', 0, 0, (u, v) => {
      let a = TAU * u,
        radius =
          (1 - v) ** 0.258 *
          (1 + 0.168 * cos(a * 5 + v * 3) + 0.13 * cos(a * 3 - v * 11) + 0.09 * cos(a * 8 + v * 12))
      return [
        radius * cos(a) + 0.44 * v,
        v * 1.44 - 0.39 + 0.127 * sin(a * 4) * sin(PI * v),
        radius * sin(a),
        0,
        0.4 + v * 0.62,
      ]
    })
  },
  true,
  1300,
)
prefab(
  'blade',
  ({ patch }, r) => {
    for (let i = 0; i < 10; i++) {
      let a = r(0, TAU),
        w = r(0.043, 0.144),
        h = r(0.26, 1.17),
        x = r(-0.2, 0.2),
        z = r(-0.22, 0.22)
      patch(2, 4, i % 3 === 0 ? '22bcb6' : '327e9c', 0.03, 0, (u, v) => {
        let b = w * (2 * u - 1) * (1 - v ** 2),
          k = h * v * v * 0.54
        return [
          x + b * sin(a) + k * cos(a),
          h * v - 0.12,
          z + b * cos(a) - k * sin(a),
          v * 0.25,
          0.43 + v * 0.62,
        ]
      })
    }
  },
  false,
  1200,
)
for (let i = 0; i < 3; i++) {
  prefab(
    'fan' + i,
    ({ span, ball }, rnd) => {
      let col = ['ff527d', 'ff9562', 'bc54e3'][i],
        pale = ['ffc9c6', 'ffe9a4', 'e5c0ff'][i]
      function fork(p, a, z, h, w, left) {
        let q = p.clone().add(V(sin(a) * h, cos(a) * h, z * h))
        let mid = p
          .clone()
          .lerp(q, 0.54)
          .add(V(h * rnd(-0.15, 0.15), h * 0.08, h * rnd(-0.13, 0.13)))
        let shine = 0.06 + (4 - left) * 0.08
        span(p, mid, w, w * 0.84, col, shine, 0, 5)
        span(mid, q, w * 0.86, w * 0.67, col, shine + 0.03, 0, 5)
        if (!left) {
          ball(...q, 0.036, 0.053, 0.036, pale, 0.97, 5, 3)
          return
        }
        if (!lite && left < 4 && rnd() < 0.72) {
          let bud = mid.clone().add(V(rnd(-0.1, 0.1), rnd(0.096, 0.26), rnd(-0.12, 0.12)))
          span(mid, bud, 0.026, 0.018, col, shine + 0.19, 0, 5)
          ball(...bud, 0.029, 0.037, 0.029, pale, 0.85, 4, 3)
        }
        for (let side of [-1, 1])
          fork(
            q,
            a * 0.66 + side * rnd(0.29, 0.92),
            z * 0.51 + rnd(-0.55, 0.55),
            h * rnd(0.67, 1.04),
            w * 0.71,
            left - 1,
          )
      }
      fork(V(0, -0.11, 0), 0.05, 0, 0.49, 0.118, lite ? 3 : 4)
      for (let s of [-1, 1]) fork(V(0, 0.012, 0), s * 1.01, rnd(-1, 1), 0.48, 0.069, lite ? 2 : 3)
    },
    false,
    250,
  )
}
prefab('shelf', ({ patch }, r) => {
  for (let i = 0; i < 6; i++) {
    let a = i * 2.41,
      h = i * 0.116,
      w = r(0.36, 0.87)
    patch(18, 4, i % 2 ? 'f67875' : 'f39b50', 0.07, 0, (u, v) => {
      let k = u * TAU,
        l = w * v * (1 + 0.085 * cos(k * 6))
      return [
        0.34 * cos(a) + l * cos(k),
        h + 0.207 * v * v + 0.071 * cos(7 * k) * v,
        0.34 * sin(a) + l * sin(k),
        0,
        0.61 + 0.36 * v,
        v ** 9 * 0.61,
      ]
    })
  }
})
prefab(
  'kelp',
  ({ patch, ball }, r) => {
    for (let j = 0; j < 4; j++) {
      let h = r(4.7, 8.9),
        x = r(-0.51, 0.51),
        z = r(-0.48, 0.48),
        ph = r(0, PI * 2)
      function stalk(v) {
        return [x + 0.43 * sin(ph + v * 4), h * v, z + 0.31 * cos(5 * v + ph)]
      }
      patch(4, 16, '88a44c', 0, 0, (u, v) => {
        let [a, b, c] = stalk(v)
        return [a + 0.039 * cos(u * TAU), b, c + 0.039 * sin(u * TAU), v * 1.4]
      })
      for (let i = 0; i < 16; i++) {
        let m = (i + 1) / 18,
          rot = i * 2.46 + ph,
          L = r(0.6, 1.19)
        let [sx, sy, sz] = stalk(m)
        patch(2, 5, ['3daf77', 'a4c748', '1a9167', '72b958'][i % 4], 0.066, 0, (u, v) => {
          let len = (0.62 * v + 0.29 * sin(v * 2.6)) * L,
            w = (u - 0.5) * sin(v * PI) ** 0.69 * 0.47
          return [
            sx + cos(rot) * len - sin(rot) * w,
            sy + L * (0.79 * v ** 1.7 - 0.09 * sin(PI * u) + 0.13 * sin(v * 7)),
            sz + sin(rot) * len + cos(rot) * w,
            m * 1.4 + v * 0.35,
            0.49 + 0.54 * v,
            0.2 * v ** 5,
          ]
        })
      }
    }
  },
  false,
  180,
)
// A bed of sea anemones. Elastic motion increases at the tip of each tentacle.
prefab(
  'anemone',
  ({ patch, ball }, r) => {
    for (let j = 0; j < 32; j += lite ? 2 : 1) {
      let a = 2.4 * j,
        k = Math.sqrt(j / 32),
        x = cos(a),
        z = sin(a),
        h = r(0.23, 0.58) * (1 - k * 0.32),
        w = r(0.019, 0.041)
      patch(6, 6, j % 3 ? 'ff745b' : 'f984be', 0.08, 0, (u, v) => {
        let rad = w * (1 - v * 0.42 + 0.4 * v ** 8),
          curl = k * (0.14 + 0.27 * v) + 0.04 * sin(6 * v + a)
        return [
          x * curl + rad * cos(TAU * u),
          h * v - 0.09,
          z * curl + rad * sin(TAU * u),
          0.18 * v * v,
          0.3 + 0.78 * v,
          v ** 6 * 1.52,
        ]
      })
    }
  },
  false,
  310,
)
prefab(
  'tower',
  ({ column, patch }, r) => {
    for (let i = 0; i < 4; i++)
      column(0, i * 0.174 - 0.12, 0, 0.93 - i * 0.12, 0.92 - i * 0.12, 0.19, '9bb7b2')
    column(0, 0.56, 0, 0.47, 0.364, 4.2, 'cfbf9d', 0.02, 18)
    for (let i = 0; i < 12; i++) {
      let a = (i * TAU) / 12
      column(0.396 * cos(a), 0.55, 0.396 * sin(a), 0.057, 0.029, 4.12, 'd8c595', 0, 5)
    }
    for (let h of [0.62, 0.86, 4.4, 4.55, 4.68, 4.8])
      column(
        0,
        h,
        0,
        h > 4.7 ? 0.68 : 0.514,
        h > 4.7 ? 0.69 : 0.53,
        0.131,
        h > 4.4 ? 'ffe5a1' : '8db6a5',
        h === 4.55 ? 0.48 : 0,
      )
    column(0, 4.92, 0, 0.69, 0, 0.023, 'bfb082')
  },
  false,
  250,
)
prefab(
  'arch',
  ({ column, span, patch, ball }) => {
    for (let j of [-1, 1]) {
      let x = j * 2.48
      column(x, -0.2, 0, 0.57, 0.41, 3.86, 'd7c59c', 0.02, 12)
      for (let h of [0, 0.22, 3.32, 3.49]) column(x, h, 0, 0.68, 0.64, 0.18, 'ddbc7d', 0.1)
    }
    for (let i = 0; i < 19; i++) {
      const arc = (u, r, z) => {
        let a = (PI * (i + 0.015 + 0.97 * u)) / 19
        return [r * cos(a), 3.62 + r * sin(a), z]
      }
      for (let sign of [-1, 1])
        patch(1, 1, 'd6cda6', 0, 3, (u, v) => arc(u, 2.04 + 0.87 * v, 0.46 * sign))
      for (let radius of [2.04, 2.91])
        patch(1, 1, 'b1b6a6', 0, 3, (u, v) => arc(u, radius, v * 0.92 - 0.46))
      for (let k of [0, 1])
        patch(1, 1, 'b9ac89', 0, 3, (u, v) => arc(k, 2.04 + 0.87 * u, v * 0.92 - 0.46))
      for (let j of [-1, 1]) ball(...arc(0.5, 2.41, j * 0.48), 0.095, 0.095, 0.044, 'ffda7d', 1.34, 5, 4)
    }
  },
  true,
  80,
)
prefab(
  'lantern',
  ({ column, patch, ball }) => {
    column(0, -0.16, 0, 0.31, 0.107, 2.83, '8771c5', 0.21)
    patch(32, 9, 'e384ff', 0.28, 4, (u, v) => {
      let a = TAU * u,
        k = v * 1.82,
        r = sin(k) * (1 + 0.058 * cos(a * 12) * v)
      return [cos(a) * r, 2.6 + 0.66 * cos(k) + 0.056 * cos(a * 12) * v, sin(a) * r, 0, 1, v ** 9 * 1.28]
    })
    for (let j = 0; j < 18; j++) {
      let a = (j * TAU) / 18,
        r = 0.87
      column(
        r * cos(a),
        1.83 + 0.24 * sin(a * 4),
        r * sin(a),
        0.008,
        0.024,
        0.71 - 0.24 * sin(a * 4),
        'eaaaff',
        0.68,
        4,
      )
      ball(r * cos(a), 1.83 + 0.24 * sin(a * 4), r * sin(a), 0.04, 0.114, 0.04, 'ffccff', 1.69, 5, 4)
    }
  },
  false,
  230,
)
const floorPalette = ['5792ac', '336e60', 'b4a575', '4a497e', '10123e'].map(rgb)
export function starlight(x, z) {
  let ix = floor(x / step),
    iz = floor(z / step)
  let a = ease(x / step - ix),
    b = ease(z / step - iz)
  let get = (u, w) => +(region((ix + u) * step, (iz + w) * step) === 4)
  return mix(mix(get(0, 0), get(1, 0), a), mix(get(0, 1), get(1, 1), a), b)
}
function groundColor(x, z) {
  let ix = floor(x / step),
    iz = floor(z / step)
  let a = ease(x / step - ix),
    b = ease(z / step - iz)
  let get = (u, w) => floorPalette[region((ix + u) * step, (iz + w) * step)]
  return get(0, 0)
    .clone()
    .lerp(get(1, 0), a)
    .lerp(get(0, 1).clone().lerp(get(1, 1), a), b)
}
function tile(cx, cz) {
  let x0 = cx * step,
    z0 = cz * step,
    r = generator(cx, cz),
    things = [],
    lights = [],
    id = region(x0, z0)
  function add(key, x, z, sz, sy = sz, angle = r(0, TAU), height = hmap(x, z)) {
    const obj = mats[key],
      bounds = obj.geometry.boundingSphere
    const transform = new T.Matrix4().compose(
      vec.set(x - x0, height, z - z0),
      rot.setFromAxisAngle(axis, angle),
      scale.set(sz, sy, sz),
    )
    const center = bounds.center.clone().applyMatrix4(transform)
    // The seaweed shader moves tips independently of the root.
    const radius = bounds.radius * max(sz, sy) + (key === 'kelp' ? 2 : 0.52)
    things.push({ obj, transform, center, radius, x, z, key, sz, sy })
  }
  let b = builder()
  b.patch(
    16,
    16,
    (u, v) => groundColor(x0 + (u - 0.5) * step, z0 + (v - 0.5) * step),
    0,
    1,
    (u, v) => {
      let a = (u - 0.5) * step,
        c = (v - 0.5) * step,
        x = x0 + a,
        z = z0 + c
      let ground = hmap(x, z) + 0.11 * sin(x * 3 + z * 1.74) * cos(z * 3.17)
      return [a, ground, c, 0, 0.74 + 0.33 * ease((ground + 4.2) * 0.48), starlight(x, z)]
    },
  )
  const floor = new T.InstancedMesh(b.finish(), shade, 1)
  floor.setMatrixAt(0, new T.Matrix4())
  floor.computeBoundingSphere()
  world.add(floor)
  if (id === 4) return { things, lights, floor }
  for (let j = 0; j < 13; j++) {
    let x = x0 + r(-5.6, 5.6),
      z = z0 + r(-5.6, 5.6),
      size = r(0.47, 1.78)
    let tall = abs(x) > 4.3 && j < 1,
      high = tall ? r(1.7, 4.3) : r(0.41, 1.42)
    if (abs(x) < 2.16) high *= 0.43
    add('rock', x, z, size * (tall ? 1.4 : 1), high)
    if (j % 2 === 1) add('blade', x - 0.52, z + 0.22, r(0.64, 1.66))
    if (j < 6 && !tall && abs(x) > 1.88) {
      let key = 'fan' + floorInt(r(0, 3))
      add(key, x, z, r(0.35, 0.86), r(0.34, 1.18), r(-0.8, 0.8), hmap(x, z) + high * 0.91)
    }
  }
  for (let j = 0; j < 14; j++) {
    let x = x0 + r(-5.23, 5.23),
      z = z0 + r(-5.23, 5.23)
    if (abs(x) < 2.52) x += x < 0 ? -2.7 : 2.7
    // Leave a corridor for the whale and a clear camera track beside the swim path.
    if (id > 0 && x > -6.75 && x < -0.5) x -= 4.61
    if (id > 0 && x > 1.9 && x < 8.35) x += 6.79
    let size = r(0.61, 1.41)
    let key = ['fan' + floorInt(r(0, 3)), 'kelp', 'tower', 'lantern'][id]
    if (j < [11, 4, 3, 6][id]) {
      if (id === 0 && j % 3 === 1) key = 'shelf'
      if (id === 2) size = r(0.67, 1.31)
      add(key, x, z, size, id === 2 ? size * r(0.5, 1.21) : size, id === 0 ? r(-0.98, 0.98) : r(0, TAU))
      if (id >= 3) lights.push([x, hmap(x, z), z, size, id])
    } else add(j % 3 ? 'blade' : 'shelf', x, z, r(0.41, 1.32))
  }
  {
    for (let j = 0; j < (id === 0 ? 6 : 3); j++) {
      let x = x0 + r(-4.8, 4.8),
        z = z0 + r(-4.8, 4.8)
      add('anemone', x, z, r(0.74, 1.87))
    }
  }
  if (id === 2) {
    let h = max(-3.39, hmap(x0, z0) - 0.33)
    add('arch', x0, z0, 1.04, 1.07, r(-0.19, 0.19), h - 0.1)
    for (let j of [-1, 1]) add('tower', x0 + j * 3.87, z0 - 2, 1.13, cx === 0 ? 0.38 : 1.18, 0)
  }
  return { things, lights, floor }
}
const floorInt = Math.floor,
  matrix = new T.Matrix4(),
  rot = new T.Quaternion(),
  axis = V(0, 1, 0),
  vec = V(),
  scale = V()
let cxOld = Infinity,
  czOld = Infinity
const vp = new T.Matrix4(),
  visible = new T.Frustum(),
  bound = new T.Sphere()
const center = V(),
  previous = V(1e6, 1e6, 1e6),
  look = new T.Quaternion()
let prevFov = 0,
  prevAspect = 0,
  empty = false
// Cull entire patches before sending instanced meshes to the GPU. Keep a margin
// around the frustum so tiny camera movements can reuse the previous batches.
function rebuild() {
  visible.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse))
  previous.copy(cam.position).add(S.travel)
  look.copy(cam.quaternion)
  prevFov = cam.fov
  prevAspect = cam.aspect
  for (const obj of templates) obj.count = 0
  for (const [dx, dz] of rings) {
    const cell = tiles.get(cxOld + dx + '|' + (czOld + dz))
    if (!cell) continue
    const c = cell.floor.position
    bound.center.copy(c)
    bound.radius = 19
    if (!visible.intersectsSphere(bound)) continue
    for (const item of cell.things) {
      const { obj, transform, center, radius, key, x, z, sy, sz } = item
      if (obj.count >= obj.instanceMatrix.count) continue
      const d2 = (x - previous.x) ** 2 + (z - previous.z) ** 2
      if (d2 > (54 + radius) ** 2) continue
      if (key === 'anemone' && d2 > (lite ? 150 : 460)) continue
      if (key === 'blade' && d2 > (lite ? 300 : 1100)) continue
      if (key.startsWith('fan') && d2 > (lite ? 470 : 1280)) continue
      if (d2 > (lite ? 690 : 1620) && sz < 0.88 && sy < 1.14) continue
      bound.center.copy(center).add(c)
      bound.radius = radius + 1.3
      if (!visible.intersectsSphere(bound)) continue
      matrix.copy(transform)
      matrix.elements[12] += c.x + S.travel.x
      matrix.elements[14] += c.z + S.travel.z
      obj.setMatrixAt(obj.count++, matrix)
    }
  }
  for (const obj of templates) {
    obj.visible = obj.count > 0
    if (obj.visible) {
      obj.instanceMatrix.clearUpdateRanges()
      obj.instanceMatrix.addUpdateRange(0, obj.count * 16)
      obj.instanceMatrix.needsUpdate = true
    }
  }
}
const rings = []
for (let x = -7; x <= 7; x++)
  for (let z = -7; z <= 7; z++) {
    let r = x * x + z * z
    if (r <= (lite ? 34 : 54)) rings.push([x, z, r])
  }
rings.sort((a, b) => a[2] - b[2])
export function generate() {
  const x = S.travel.x,
    z = S.travel.z,
    cx = round(x / step),
    cz = round(z / step)
  let changed = cx !== cxOld || cz !== czOld
  if (changed) {
    cxOld = cx
    czOld = cz
    const keep = new Set()
    particles.length = 0
    for (const [dx, dz] of rings) {
      const i = cx + dx,
        j = cz + dz,
        id = i + '|' + j
      keep.add(id)
      let cell = tiles.get(id)
      if (!cell) {
        cell = tile(i, j)
        cell.x = i * step
        cell.z = j * step
        tiles.set(id, cell)
      }
      particles.push(...cell.lights)
    }
    for (const [id, cell] of tiles)
      if (!keep.has(id)) {
        world.remove(cell.floor)
        cell.floor.geometry.dispose()
        cell.floor.dispose()
        tiles.delete(id)
      }
  }
  const stars = S.stars > 0.985
  for (const cell of tiles.values()) {
    const floor = cell.floor
    floor.position.set(cell.x - x, 0, cell.z - z)
    floor.visible = !stars
  }
  if (stars) {
    if (!empty) for (const obj of templates) obj.visible = false
    empty = true
    return
  }
  center.copy(cam.position).add(S.travel)
  if (
    changed ||
    empty ||
    previous.distanceToSquared(center) > 0.2 ||
    Math.abs(look.dot(cam.quaternion)) < 0.99996 ||
    Math.abs(prevFov - cam.fov) > 0.65 ||
    cam.aspect !== prevAspect
  )
    rebuild()
  empty = false
  for (const obj of templates) obj.position.copy(S.travel).negate()
  shade.uniforms.driftWorld.value.copy(S.travel)
}
export function seafloor(t) {
  for (let [x, y, z, size, id] of particles) {
    let dx = x - S.travel.x,
      dz = z - S.travel.z
    if (dx * dx + dz * dz > 730) continue
    point(dx, y + size * 2.54, dz, size * 3.3, 3, 0.78, 0.55 + 0.22 * sin(x + t * 1.33))
  }
  if (S.stars > 0.001) {
    for (let i = 0; i < 780; i += lite ? 2 : 1) {
      let a = 2.4 * i + t * 0.031,
        r = 2 + ((i * 3.761) % 14)
      let v = sin(a * 3.25 + t * 0.11) * 0.54 + 0.37 * cos(i * 17.26 + t * 0.6)
      let y = -2.39 + 0.029 * r * r + v + 0.08 * r * sin(i * 0.26)
      let shine = S.stars * (0.63 + 0.36 * cos(i * 44.13 + t * 1.57))
      point(
        cos(a) * r,
        y,
        sin(a) * r,
        0.026 + (i % 13 === 0 ? 0.116 : 0.018),
        i % 13 === 0 ? 1 : 0,
        i % 3 === 0 ? 0.94 : 0.26,
        shine * 1.04,
      )
    }
  }
}
