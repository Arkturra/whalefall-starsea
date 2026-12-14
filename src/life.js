import {
  lite,
  T,
  V,
  TAU,
  PI,
  sin,
  cos,
  min,
  max,
  sqrt,
  abs,
  mix,
  ease,
  sat,
  pow,
  rand,
  pick,
  decay,
  world,
  cam,
  state as S,
  mesh,
  shader,
  grid,
  add,
  attr,
  uni,
} from './core.js'
import { nodes, whalePoint } from './whale.js'
// Luminous medusae. The transparent bells and the oral arms have a shared respiratory cycle.
const medusas = []
function jelly(x, y, z, r, hue, angle) {
  let group = new T.Group()
  world.add(group)
  let seed = rand(0, 6.28),
    base = V(x, y, z)
  medusas.push({ group, r, base, angle, seed })
  let vars = { hue: uni(hue), seed: uni(seed) }
  let vs = `
 uniform float seed;
 varying vec2 st;varying vec3 n,pt;
 void main(){
 st=uv;
 vec3 p=position;
 float k=sin(tm*1.86+seed-uv.y);
 p.xz*=1.+k*.118*uv.y;
 p.y*=1.-k*.123;
 n=normalize(mat3(modelMatrix)*normal);
 pt=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`
  const colors = `
 uniform float hue,seed;
 varying vec2 st;varying vec3 pt;
 vec3 tint(){return mix(vec3(.26,.64,1.),mix(vec3(.82,.26,1.),vec3(1.,.39,.29),hue),.72);}
 `
  let bell = mesh(
    grid(
      lite ? 36 : 80,
      lite ? 12 : 27,
      (u, v) => {
        let a = u * TAU,
          k = v * 1.83,
          s = sin(k) * (1 + 0.024 * cos(14 * a) * v)
        return [cos(a) * s, cos(k) * 0.8 + 0.08 * cos(a * 14) * v ** 4, sin(a) * s]
      },
      true,
    ),
    shader(
      vs,
      colors +
        `
 varying vec3 n;
 void main(){
 float a=st.x*2.*PI,v=st.y;
 float rim=sq(1.-sat(abs(dot(normalize(n),normalize(cameraPosition-pt)))));
 float line=pow(.5+.5*cos(14.*a+.32*sin(v*8.)),13.);
 float frill=pow(v,10.);
 float light=pow(1.-v,2.)+.42*line+frill+.87*rim;
 float pat=curve(.75,.97,noise2(st*vec2(93.,22.)))*curve(.28,.71,v);
 vec3 col=tint()*(.23+.52*light)+light*.36+pat*.73+song*.14;
 col+=vec3(1.,.57,.49)*pow(.5+.5*cos(a*4.),5.)*curve(.6,.1,v)*.7;
 gl_FragColor=vec4(col,.245+.089*night);
 }`,
      { ...add, side: T.DoubleSide },
      vars,
    ),
    group,
  )
  let g = new T.BufferGeometry(),
    p = [],
    uv = [],
    ix = [],
    props = []
  const steps = lite ? 15 : 34
  for (let j = 0; j < 22; j += lite ? 2 : 1) {
    let a = (j / 22) * TAU,
      w = j % 6 === 0 ? 0.08 : rand(0.006, 0.015),
      radius = w > 0.02 ? rand(0.08, 0.38) : rand(0.65, 0.96),
      len = w > 0.02 ? rand(1.4, 2.6) : rand(1.1, 3.9)
    for (let k = 0; k <= steps; k++)
      for (let i = 0; i < 2; i++) {
        let v = k / steps,
          id = p.length / 3
        p.push(cos(a) * radius, -len * v - 0.14, sin(a) * radius)
        props.push(a, w)
        uv.push(i, v)
        if (i === 0 && k < steps) ix.push(id, id + 1, id + 2, id + 2, id + 1, id + 3)
      }
  }
  attr(g, 'position', p, 3)
  attr(g, 'uv', uv, 2)
  attr(g, 'prop', props, 2)
  g.setIndex(ix)
  mesh(
    g,
    shader(
      `
 attribute vec2 prop;varying vec2 st;varying vec3 pt;uniform float seed;
 void main(){
 st=uv;vec3 p=position;
 float v=uv.y,phase=seed+tm*1.86+prop.x;
 p.xz*=.93+.118*sin(tm*1.86+seed-1.-v*3.)-.33*v;
 p.x+=v*(.51*sin(tm*.82+seed)+.22*sin(phase-v*11.));
 p.z+=v*.32*cos(phase-v*7.);
 p.x+=(uv.x-.5)*prop.y*(1.-v*.8)*(2.+sin(phase-39.*v));
 pt=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`,
      colors +
        `
 void main(){float a=st.y;
 vec3 c=mix(tint(),vec3(.77,.75,1.),.42+.38*sin(a*32.-tm*2.));
 gl_FragColor=vec4(c,(1.-a)*.76*(.79+.18*sin(a*42.-tm*2.)));
 }`,
      { ...add, side: T.DoubleSide },
      vars,
    ),
    group,
  )
}
jelly(-2.42, -0.02, 1.07, 0.246, 0.34, -0.37)
jelly(-2.14, 0.45, 0.05, 0.121, 0.07, -0.25)
jelly(-3.45, 0.17, -2.5, 0.165, 0.74, 0.22)
jelly(-3.78, 0.66, -2.6, 0.08, 0.12, -0.12)
jelly(2.67, -1.05, 0.73, 0.175, 0.58, 0.34)
jelly(2.45, -0.72, -0.42, 0.09, 0.35, 0.14)
jelly(3.46, -0.99, -1.7, 0.088, 0.43, 0.27)
for (let i = 0; i < (lite ? 7 : 15); i++)
  jelly(rand(-8, 8), rand(-3.2, 2.7), rand(-13, -4), rand(0.05, 0.22), rand(), rand(-0.4, 0.4))
// One batched layer for stardust, constellation flares and the interference colors of bubbles.
const cloud = new T.BufferGeometry(),
  cap = 5400
let positions = new Float32Array(3 * cap),
  kinds = new Float32Array(4 * cap),
  count = 0
cloud.setAttribute('position', new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage))
cloud.setAttribute('props', new T.BufferAttribute(kinds, 4).setUsage(T.DynamicDrawUsage))
let stars = new T.Points(
  cloud,
  shader(
    `
attribute vec4 props;
varying vec3 m;
void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 gl_Position=projectionMatrix*p;
 gl_PointSize=clamp(props.x*res.y*projectionMatrix[1][1]*.5/max(.01,-p.z),1.,768.);
 m=props.yzw;m.z*=curve(.24,1.24,-p.z)*curve(22.,5.,-p.z);
}`,
    `
varying vec3 m;
void main(){
 vec2 q=gl_PointCoord*2.-1.;float r=length(q);
 if(r>1.)discard;
 vec3 col=mix(mix(bio,vec3(.67,.74,1.),.47),vec3(1.,.67,.21),m.y);
 float a=exp(-4.*r*r)*(1.-r);
 if(m.x==1.){ // star
 float f=exp(-pow(abs(q.x*q.y)*235.,.85))*pow(1.-r,1.69);
 a=.44*exp(-6.*r)+2.1*f+.96*exp(-r*19.);
 }else if(m.x==2.){ // iridescent bubble
 col=mix(vec3(.16,.34,.75),glint,.54+.46*q.x);
 col+=vec3(.97,.38,.13)*sat(q.y);
 float edge=curve(.66,.952,r)*curve(1.,.93,r);
 float dot1=curve(.31,.013,length(q+vec2(.34,.59)));
 float dot2=curve(.13,.0,length(q+vec2(.56,.35)));
 a=edge*(.41+.36*sin(atan(q.y,q.x)*3.))+.068+.7*dot1+dot2;
 col+=vec3(.81,.92,1.)*dot1;
 }else if(m.x==3.){a=pow(1.-r,2.48);col=mix(vec3(.23,.26,1.),vec3(1.,.21,.37),m.y);}
 else if(m.x==4.){a=pow(1.-r,3.3);}
 else{a=.52*exp(-r*3.6)+1.12*exp(-r*r*20.);}
 gl_FragColor=vec4(col,a*m.z);
}`,
    add,
  ),
)
stars.frustumCulled = false
stars.renderOrder = 32
world.add(stars)
export function point(x, y, z, r, type, hue, brightness) {
  if (count >= cap) return
  let j = count * 3,
    k = count * 4
  positions[j] = x
  positions[j + 1] = y
  positions[j + 2] = z
  kinds[k] = r
  kinds[k + 1] = type
  kinds[k + 2] = hue
  kinds[k + 3] = brightness
  count++
}
let dust = Array.from({ length: lite ? 840 : 2250 }, (_, i) => {
  let close = i < 94
  return {
    x: rand(-7.5, 7.5),
    y: rand(-4, 4),
    z: close ? rand(2.5, 4.6) : rand(-9, 3),
    speed: rand(0.025, 0.17),
    seed: rand(0, TAU),
    h: rand() < 0.29 ? 1 : rand(0, 0.21),
    r: close ? rand(0.042, 0.14) : rand(0.011, 0.065),
    close,
  }
})
const air = []
export function bubbles(p, n = 28) {
  for (let i = 0; i < n; i++)
    air.push({
      p: p.clone(),
      v: V(rand(-0.4, 0.4), rand(0.32, 1), rand(-0.28, 0.53)),
      age: 0,
      r: rand(0.021, 0.104),
      seed: rand(0, 6),
    })
  if (air.length > 280) air.splice(0, air.length - 280)
}
const ripples = [],
  tmp = V()
export function ripple(p, amp = 1, call = false) {
  let geo = new T.PlaneGeometry(2, 2)
  let mat = shader(
    `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    `
 varying vec2 st;uniform float tick,big;
 void main(){
 vec2 p=st*2.-1.;float d=length(p),ang=atan(p.y,p.x);
 float r=d+.009*sin(ang*9.+tm*4.)+.005*sin(ang*16.-tm*2.);
 float line=0.;
 for(int i=0;i<3;i++){
 float a=tick-float(i)*.125;
 float f=abs(r-(1.-sq(1.-sat(a)))*.96);
 line+=(curve(.012,.0,f)*.7+exp(-f*29.)*.25)*curve(0.,.09,a)*curve(1.,.19,a);
 }
 gl_FragColor=vec4(mix(glint,vec3(1.,.81,.43),.33+.23*sin(ang*6.)),line*(.6+.35*big));
 }`,
    { ...add, side: T.DoubleSide },
    { tick: uni(0), big: uni(+call) },
  )
  let o = mesh(geo, mat)
  o.position.copy(p)
  if (call) o.quaternion.copy(cam.quaternion)
  else o.rotation.set(-1.17, 0.22, 0.04)
  o.scale.setScalar(amp)
  ripples.push({ o, start: S.time, life: call ? 3.6 : 2.43 })
}

const wakes = []
let lastKick = 0
function plankton(t, dt) {
  if (S.time - lastKick > 0.037 && S.swim > 0.19) {
    lastKick = S.time
    for (let joint of [...S.hands, ...S.feet]) {
      let p = joint.clone().add(V(rand(-0.039, 0.039), rand(-0.034, 0.034), rand(-0.05, 0.05)))
      wakes.push({ p, l: rand(0.42, 0.98), t, r: rand(0.018, 0.059), seed: rand(0, 6.28) })
    }
  }
  for (let i = wakes.length - 1; i >= 0; i--) {
    let w = wakes[i],
      u = (t - w.t) / w.l
    if (u >= 1) {
      wakes.splice(i, 1)
      continue
    }
    w.p.sub(S.delta)
    w.p.y += dt * (0.08 + u * 0.29)
    w.p.x += sin(w.seed + u * 5) * dt * 0.17
    if (u > 0.1) point(...w.p, w.r * (0.56 + u), 2, 0.12, (1 - u) * 0.57 * ease((u - 0.1) * 7))
  }
  if (t - S.swirlAt < 6) S.stir.addScaledVector(S.delta, -0.012)
  for (let r of ripples) r.o.position.sub(S.delta)
  for (let a of air) a.p.sub(S.delta)
  for (let j = 0; j < dust.length; j++) {
    let q = dust[j],
      k = q.seed,
      spd = q.speed
    q.x -= S.delta.x
    q.z -= S.delta.z
    if (q.x < -7.5) q.x += 15
    if (q.z > 5) q.z -= 14
    if (q.z < -9) q.z += 14
    let tail = 1 - ease(S.tail.distanceTo(tmp.set(q.x, q.y, q.z)) / 2.9)
    q.y += dt * (spd + 0.04 * cos(k + t) + tail * 0.65 * sin(t - 6.6))
    q.x += dt * (0.04 * sin(t * 0.72 + k) + 0.016 + tail * 0.38)
    if (q.y > 4) q.y -= 8
    if (q.x > 7.5) q.x -= 15
    let pulse = 0.64 + 0.36 * cos(t * 1.24 + 42 * k)
    let x = q.x + 0.072 * sin(t * 0.83 + k),
      y = q.y + 0.052 * sin(t * 0.55 + k)
    let big = j % 27 === 0
    point(
      x,
      y,
      q.z,
      q.r * (big ? 2.52 : 0.83),
      q.close ? 4 : big ? 1 : 0,
      q.h,
      q.close ? 0.31 : pulse * (big ? 1.11 : 0.76),
    )
  }
  for (let j = 0; j < 95; j++) {
    let p = dust[j + 112],
      y = ((p.y + 9 + t * p.speed * 1.74) % 6) - 3
    point(p.x + sin(t * 0.9 + j) * 0.09, y, p.z, p.r * (j % 6 === 0 ? 2.25 : 1.27), 2, 0, 0.78)
  }
  for (let j = air.length - 1; j >= 0; j--) {
    let a = air[j]
    a.age += dt
    if (a.age > 5.5) {
      air.splice(j, 1)
      continue
    }
    a.p.addScaledVector(a.v, dt)
    a.v.x += dt * 0.43 * sin(t * 3 + a.seed)
    a.v.x *= Math.exp(-dt * 0.71)
    point(...a.p, a.r * ease(a.age * 4), 2, 0.15, 1.26 * ease(5.5 - a.age))
    point(...a.p, a.r * 3.9, 4, 0, 0.34)
  }
  for (let { group, r, base, angle, seed } of medusas) {
    base.sub(S.delta)
    if (base.x > 10) base.x -= 20
    if (base.x < -10) base.x += 20
    if (base.z > 10) base.z -= 20
    if (base.z < -10) base.z += 20
    let a = t * 0.47 + seed
    group.position
      .copy(base)
      .add(
        tmp.set(
          0.105 * sin(a),
          0.173 * cos(a * 0.91) - 0.033 * sin(t * 1.86 + seed),
          0.17 * sin(a * 0.53),
        ),
      )
    group.rotation.set(0.07 * cos(a), 0.27 * sin(a), angle + 0.15 * cos(a * 0.77))
    let visibility =
      mix(1, S.zone === 3 ? 1.88 : S.zone === 4 ? 0.43 : 0.69, S.blend) *
      ease((group.position.distanceTo(cam.position) - 1.2) / 2) *
      ease((10.25 - max(abs(base.x), abs(base.z))) / 1.5)
    r *= visibility
    group.visible = r > 0.003
    group.scale.setScalar(r)
    point(...group.position, r * 5.7, 3, 0.35, 0.52)
    point(...group.position, r * 1.89, 3, 0.76, 0.57)
  }
  // Let a train of sparks follow the previous positions of the flukes.
  if (S.tail.distanceTo(S.hero) < 26)
    for (let i = 0; i < 184; i += lite ? 2 : 1) {
      let lag = ((i / 184) * 2.4 + t) % 2.4,
        a = i * 41.47,
        w = 0.16 + lag * 0.247
      tmp.set(6.87 + lag * 0.56, 1.23 + w * sin(a), 0.99 * cos(a))
      whalePoint(tmp, tmp, t - lag)
      point(...tmp, 0.031 + (i % 5) * 0.013, i % 29 ? 0 : 1, 0.14, 0.67 * ease(1 - lag / 2.4))
    }
  // A resonant tide of light wraps the whale and the dancer.
  let age = t - S.callStart
  if (age < 6.0) {
    for (let j = 0; j < 310; j++) {
      let u = j / 310,
        a = 7.45 * u + age * 0.906
      let bend = 0.13 * sin(j * 23 + t) * sin(u * PI)
      let v = sin(PI * u),
        rad = 1.85 + 0.31 * age + bend
      let pulse = ease((age - u * 1.9) / 0.51) * ease((5.74 - age + u) / 2.7) * v
      point(
        0.1 + cos(a) * rad,
        -0.61 + 0.44 * sin(a) + 1.45 * (u - 0.5) + bend,
        -0.29 + sin(a) * rad,
        0.018 + (j % 17 === 0 ? 0.109 : 0.024),
        j % 17 === 0 ? 1 : 0,
        j % 5 === 0 ? 0.26 : 0.92,
        1.43 * pulse,
      )
    }
  }
  if (S.tip.distanceTo(S.hero) < 26)
    for (let { p, size } of nodes) {
      whalePoint(p, tmp, t)
      point(...tmp, size * 1.9, 1, 0.74, 1.07 + 0.36 * sin(t * 1.46 + p.x * 5))
      point(...tmp, size * 4.4, 4, 0.26, 0.63)
    }
  for (let j = ripples.length - 1; j >= 0; j--) {
    let { o, start, life } = ripples[j],
      a = (t - start) / life
    o.material.uniforms.tick.value = a
    if (a > 1) {
      world.remove(o)
      o.material.dispose()
      o.geometry.dispose()
      ripples.splice(j, 1)
    }
  }
}
// A school sees neighbours in a local radius, then steers to a migration target.
function makeFish() {
  let geo = grid(
    lite ? 6 : 10,
    lite ? 10 : 18,
    (u, v) => {
      let a = TAU * u,
        k = pow(max(0, sin(PI * v)), 0.67) * (0.94 - 0.84 * v) + 0.04
      let tail = ease((v - 0.72) / 0.28)
      return [
        0.46 - v + 0.112 * tail * (1 - abs(sin(a))),
        (0.184 * k + 0.153 * tail) * sin(a),
        0.095 * k * cos(a),
      ]
    },
    true,
  )
  let mat = shader(
    `
 varying vec3 pt,nor,local;
 void main(){
 vec3 p=position;local=p;
 p.z+=.151*sin(tm*9.+float(gl_InstanceID)*3.+p.x*6.)*curve(.16,-.45,p.x);
 pt=(instanceMatrix*vec4(p,1.)).xyz;nor=normalize(mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`,
    `
 varying vec3 pt,nor,local;void main(){
 vec3 n=normalize(nor);
 float k=curve(-.59,.96,n.y);
 float flash=pow(sat(dot(n,normalize(vec3(.0,.45,1.)))),9.);
 vec3 c=mix(vec3(.059,.24,.44),mix(glint,vec3(.85,.9,1.),.51),k*.79);
 c+=flash*vec3(1.,.84,.53)+vec3(.13,.15,.27)*curve(.018,0.,abs(local.y));
 c*=1.-.8*curve(.035,.018,length(local.xy-vec2(.31,.025)));
 gl_FragColor=vec4(fogSea(c,pt,distance(pt,cameraPosition)-4.),1.);
 }`,
    { side: T.DoubleSide },
  )
  const homes = [
    V(-2.97, 0.87, -1.63),
    V(0.12, -1.28, -0.36),
    V(4.15, 1.49, -5.75),
    V(-0.7, 0.57, -7.15),
    V(2.54, -1.77, -2.64),
  ]
  const counts = lite ? [18, 18, 21, 24, 19] : [36, 27, 41, 52, 33]
  const starts = counts.map((_, i) => counts.slice(0, i).reduce((a, b) => a + b, 0))
  const fish = homes.flatMap((h, i) =>
    Array.from({ length: counts[i] }, () => ({
      i,
      p: h.clone().add(V(rand(-1.36, 1.36), rand(-0.42, 0.42), rand(-0.63, 0.63))),
      v: V(i % 2 ? -0.46 : 0.46, rand(-0.17, 0.17), rand(-0.1, 0.1)),
      size: rand(0.068, 0.189) * (i === 3 ? 0.83 : 1),
    })),
  )
  const group = new T.InstancedMesh(geo, mat, fish.length)
  group.frustumCulled = false
  world.add(group)
  const obj = new T.Object3D(),
    acc = V(),
    sep = V(),
    center = V(),
    align = V(),
    diff = V(),
    target = V(),
    axis = V(1, 0, 0)
  return (t, dt) => {
    const summoned = t - S.swirlAt < 6
    for (let j = 0; j < fish.length; j++) {
      let b = fish[j],
        { i, p, v, size } = b
      center.setScalar(0)
      align.setScalar(0)
      sep.setScalar(0)
      let n = 0
      for (let m = starts[i], end = m + counts[i]; m < end; m++) {
        let other = fish[m]
        if (other.i !== i || m === j) continue
        let d = diff.subVectors(p, other.p).lengthSq()
        if (d < 0.47) {
          center.add(other.p)
          align.add(other.v)
          n++
          if (d < 0.048) sep.addScaledVector(diff, 1 / (0.004 + d))
        }
      }
      acc.copy(sep).multiplyScalar(0.24)
      if (n)
        acc
          .addScaledVector(center.multiplyScalar(1 / n).sub(p), 0.56)
          .addScaledVector(align.multiplyScalar(1 / n).sub(v), 1.06)
      let phase = t * 0.39 + i * 2.43
      target
        .copy(homes[i])
        .add(diff.set(1.85 * sin(phase), 0.42 * cos(phase * 1.22), 0.82 * cos(phase * 0.81)))
      let active = summoned && i === 1
      if (S.blend > 0.04 && !active) {
        let side = (i % 2 ? 1 : -1) * (2.33 + 0.92 * sin(phase * 0.71))
        let ahead = 2 + i * 2.44 + 2.55 * cos(phase)
        target.lerp(
          tmp
            .copy(S.hero)
            .addScaledVector(S.forward, ahead)
            .addScaledVector(S.right, side)
            .add(V(0, 0.87 * sin(phase * 1.7 + i) + 0.34, 0)),
          S.blend,
        )
      }
      if (active)
        target
          .copy(S.stir)
          .add(
            diff.set(
              0.46 * cos(t * 2 + j * 0.76),
              0.29 * sin(t * 2 + j * 0.76),
              0.33 * sin(t * 2 + j * 0.76),
            ),
          )
      acc.addScaledVector(diff.subVectors(target, p), active ? 3.9 : 0.34)
      let wake = 1 - ease(diff.subVectors(p, S.tail).length() / 3.6)
      acc.addScaledVector(diff, wake * 1.62)
      acc.y += wake * 1.46 * sin(t * 1.06 - 6.61)
      let dist = diff.subVectors(p, S.eye).length()
      if (dist < 0.56) acc.addScaledVector(diff, 6)
      dist = diff.subVectors(p, S.tip).length()
      if (dist < 1.06) acc.addScaledVector(diff, 2.6)
      if (S.call > 0.1) acc.addScaledVector(diff.normalize(), S.call * 0.43)
      acc.y += 0.06 * cos(j + t * 1.62)
      v.addScaledVector(acc, dt).clampLength(0.22, active ? 3.46 : 0.58 + 0.8 * S.speed)
      p.addScaledVector(v, dt)
      obj.position.copy(p)
      obj.scale.setScalar(size)
      obj.quaternion.setFromUnitVectors(axis, diff.copy(v).normalize())
      obj.updateMatrix()
      group.setMatrixAt(j, obj.matrix)
    }
    group.instanceMatrix.needsUpdate = true
  }
}
const swarm = makeFish()
export function ecosystem(t, dt, detail) {
  count = 0
  plankton(t, dt)
  swarm(t, dt)
  detail?.(t)
  cloud.setDrawRange(0, count)
  cloud.attributes.position.needsUpdate = true
  cloud.attributes.props.needsUpdate = true
}
