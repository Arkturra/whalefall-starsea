import {
  T,
  V,
  TAU,
  PI,
  sin,
  cos,
  max,
  min,
  mix,
  sat,
  abs,
  ease,
  world,
  shader,
  state as S,
  cam,
  rand,
} from './core.js'
import { builder } from './biomes.js'
// Local +X points to the animal's nose. Fin drive and a travelling
// wave down the spine are evaluated in this frame before instancing.
const paint = shader(
  `
attribute vec4 dye;attribute vec2 effect;
varying vec3 pt,n,al,loc;
varying vec3 tag;
void main(){
 vec3 p=position;
 float kind=effect.y;
 float phase=tm*(kind==2.?1.48:kind==3.?2.4:kind==4.?1.74:kind==5.?2.51:6.2)+float(gl_InstanceID)*2.79;
 if(kind==2.||kind==3.){
 float v=abs(p.z);
 p.y+=effect.x*sin(phase-v*1.35+p.x*.92);
 p.x+=effect.x*.27*cos(phase-v*.82);
 }else if(kind==4.){
 p.z+=curve(.64,-2.32,p.x)*.34*sin(phase*1.5+p.x*1.76);
 }else{
 p.z+=curve(.19,-.92,p.x)*.23*sin(phase+p.x*3.45);
 }
 pt=(instanceMatrix*vec4(p,1.)).xyz;
 n=normalize(mat3(instanceMatrix)*normal);loc=position;
 al=dye.rgb;tag=vec3(kind,dye.w,effect.x);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`,
  `
varying vec3 pt,n,al,loc,tag;
void main(){
 vec3 normal=normalize(n),eye=normalize(cameraPosition-pt);
 if(dot(eye,normal)<0.)normal=-normal;
 float d=distance(cameraPosition,pt),top=sat(.49+normal.y*.42+.17*normal.z);
 vec3 c=al*(.48+.58*top)+tag.y*al;
 float edge=pow(1.-sat(dot(normal,eye)),2.7);
 if(floor(tag.x+.5)==2.){
 vec2 q=loc.xz*vec2(4.8,6.);
 q.x+=.5*floor(q.y);
 float spot=length(fract(q)-.5);
 c+=vec3(.24,.17,.045)*curve(.37,.48,spot);
 c*=.76+.36*noise2(q);
 }
 if(floor(tag.x+.5)==3.){
 float a=length(fract(vec2(loc.x*12.,loc.z*7.))-.5);
 c+=mix(glint,bio,.56)*curve(.17,.058,a)*curve(.19,.79,abs(loc.z))*(1.+cosmos);c+=vec3(.43,.27,.82)*edge*cosmos;
 }
 if(floor(tag.x+.5)==4.&&loc.x>.33&&loc.x<.81){
 c*=1.-.6*pow(.5+.5*cos(loc.x*59.+loc.y*5.),5.)*curve(.07,.20,abs(loc.z));
 }
 if(floor(tag.x+.5)==1.&&loc.x>-.35)c*=.22+.78*curve(.21,.49,abs(sin(loc.x*9.-.56*loc.y)));
 c+=glint*(.25*water(pt)*top+.29*edge);
 gl_FragColor=vec4(fogSea(c,pt,d-2.8),1.);
}`,
  { side: T.DoubleSide },
)
function eye(b, x, y, z, size) {
  for (let side of [-1, 1]) {
    b.ball(x, y, z * side, size * 0.91, size, size * 0.72, '13142b', 0.0, 8, 6)
    b.ball(
      x + size * 0.25,
      y + size * 0.29,
      (z + 0.64 * size) * side,
      size * 0.26,
      size * 0.26,
      size * 0.14,
      'fffadd',
      0.96,
      6,
      4,
    )
  }
}
function turtle(b) {
  b.ball(0, -0.04, 0, 0.78, 0.255, 0.55, 'f4df9b')
  b.patch(32, 12, '729949', 0, 2, (u, v) => {
    let a = TAU * u,
      r = sin(v * PI * 0.52)
    return [
      0.83 * r * cos(a),
      0.31 * cos(v * PI * 0.52) + 0.022 + 0.022 * cos(12 * a) * v,
      0.63 * r * sin(a),
      0,
      0.74 + 0.34 * v,
      v ** 15 * 0.55,
    ]
  })
  for (let ring = 0; ring < 2; ring++)
    b.patch(36, 2, 'edc783', 0.18, 2, (u, v) => {
      let a = TAU * u,
        r = 0.68 + ring * 0.31 + v * 0.022
      return [
        0.83 * r * cos(a),
        0.02 + 0.31 * Math.sqrt(max(0, 1 - r * r)) + 0.021 * cos(12 * a) * r,
        0.63 * r * sin(a),
      ]
    })
  b.ball(0.73, -0.072, 0, 0.37, 0.146, 0.196, '799751')
  b.ball(1.02, -0.018, 0, 0.29, 0.194, 0.214, 'a7bf73', 0, 14, 9)
  b.ball(1.15, -0.086, 0, 0.177, 0.093, 0.18, 'f6d891')
  eye(b, 1.14, 0.033, 0.179, 0.053)
  for (let side of [-1, 1])
    for (let end = 0; end < 2; end++) {
      b.patch(12, 13, end ? '70a17b' : '79ae7d', 0.02, 2, (u, v) => {
        let a = u * TAU,
          r = (1 - v) ** 0.64,
          span = end ? 0.56 : 1.05
        return [
          (end ? -0.42 : 0.47) - v * v * (end ? 0.57 : 0.81) + r * cos(a) * (end ? 0.16 : 0.26),
          -0.045 + 0.08 * r * sin(a) - 0.19 * v,
          side * (0.32 + v * span),
          v * (end ? 0.19 : 0.51),
          0.85 + 0.29 * r,
        ]
      })
    }
}
function manta(b) {
  b.ball(0, 0.015, 0, 1, 0.198, 0.59, '425590')
  for (let side of [-1, 1]) {
    b.patch(26, 24, '334583', 0.11, 3, (u, v) => {
      let a = u * TAU,
        w = (1 - v) ** 1.4
      return [
        0.08 - 0.72 * v * v + 0.93 * w * cos(a),
        0.029 + 0.173 * w * sin(a) + 0.067 * v,
        side * (0.22 + 1.93 * v),
        0.95 * v ** 1.48,
        0.93 + 0.26 * cos(a),
        0.48 * v ** 4,
      ]
    })
    b.patch(9, 12, '5b94ae', 0.1, 3, (u, v) => {
      let a = u * TAU
      return [
        0.64 + v * 0.69,
        0.04 + 0.11 * sin(a) * (1 - v) - 0.1 * sin(v * PI),
        side * (0.27 - 0.17 * v + 0.099 * cos(a)),
      ]
    })
  }
  eye(b, 0.594, 0.073, 0.446, 0.056)
  b.span(V(-0.65, 0, 0), V(-2.55, 0.09, 0), 0.046, 0.005, '599dc6')
}
function butterfly(b, gold) {
  let c = gold ? 'ffc647' : 'ff902b'
  b.patch(13, 17, c, 0.23, 1, (u, v) => {
    let a = TAU * u,
      k = sin(PI * v) ** 0.8
    return [1.22 * v - 0.54, 0.444 * k * cos(a), 0.159 * k * sin(a)]
  })
  b.patch(8, 5, 'ffd856', 0.46, 5, (u, v) => [
    -0.39 - v * 0.48 + abs(cos(TAU * u)) * 0.076 * v,
    (0.075 + v * 0.33) * cos(TAU * u),
    0.035 * sin(TAU * u),
  ])
  for (let s of [-1, 1])
    b.patch(7, 6, 'ffed93', 0.41, 5, (u, v) => [
      0.04 - 0.52 * v + 0.25 * cos(u * TAU) * (1 - v),
      s * (0.297 + v * 0.422),
      0.02 * sin(u * TAU),
    ])
  eye(b, 0.429, 0.051, 0.102, 0.063)
}
const families = [(b) => butterfly(b, false), turtle, (b) => butterfly(b, true), manta]
const shoals = families.map((build, i) => {
  let b = builder()
  build(b)
  let o = new T.InstancedMesh(b.finish(), paint, 32)
  o.frustumCulled = false
  world.add(o)
  return {
    o,
    w: 0,
    zone: [0, 1, 2, 4][i],
    amount: [19, 5, 28, 6][i],
    size: [0.18, 0.59, 0.156, 0.82][i],
  }
})
let pose = new T.Object3D(),
  p = V()
export function wildlife(t, dt) {
  for (let fish of shoals) {
    let { o, amount, zone, size } = fish
    fish.w = mix(fish.w, zone === 4 ? S.stars : zone === S.zone ? 1 : 0, 1 - Math.exp(-2.52 * dt))
    o.count = 0
    if (fish.w < 0.016) {
      o.visible = false
      continue
    }
    o.visible = true
    let small = zone === 0 || zone === 2
    for (let i = 0; i < amount; i++) {
      let seed = i * 1.618,
        phase = seed + t * (small ? 0.65 : 0.27)
      let g = i % 2 === 0 ? 1 : -1
      let shift = (S.trip * 0.28 + t * 0.39 + seed * 3.17) % 18
      let along = small ? 3 + 2.63 * sin(0.46 * t + g) + sin(phase * 1.4) * 1.12 : 13 - shift
      let across = small
        ? g * 1.8 + 1.15 * cos(phase) + sin(0.54 * t) * 1.39
        : g * (2.41 + 1.19 * sin(phase))
      let y = small
        ? -0.64 + 0.6 * sin(phase * 2.78) + 0.58 * sin(t * 0.58 + g)
        : 0.4 + 0.93 * cos(seed * 3.42) + 0.51 * sin(phase * 1.24)
      if (!small && i === 0) {
        along = 3 + 2.3 * sin(0.29 * t)
        across = 1.91 + 0.44 * cos(t * 0.56)
        y = -0.78 + 0.38 * sin(phase)
      }
      p.copy(S.hero).addScaledVector(S.forward, along).addScaledVector(S.right, across)
      p.y += y
      let k =
        fish.w * size * (0.85 + 0.2 * cos(42 * seed)) * ease((p.distanceTo(cam.position) - 1.54) / 1.21)
      if (!small && i) k *= ease(shift / 2) * ease((18 - shift) / 2)
      if (small) {
        let v = S.eye.clone().sub(cam.position)
        let f = p.clone().sub(cam.position).dot(v) / max(0.01, v.lengthSq())
        if (f < 1.05) k *= ease((p.distanceTo(v.multiplyScalar(f).add(cam.position)) - 0.26) / 0.44)
      }
      if (k < 0.001) continue
      pose.position.copy(p)
      pose.scale.setScalar(k)
      pose.rotation.set(
        0.16 * cos(phase),
        PI / 2 - S.heading + (small ? 0.8 : 0.47) * cos(phase * 0.8),
        0.14 * sin(phase),
        'YZX',
      )
      pose.updateMatrix()
      o.setMatrixAt(o.count++, pose.matrix)
    }
    o.instanceMatrix.needsUpdate = true
  }
}
