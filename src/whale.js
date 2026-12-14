import {
  T,
  V,
  sin,
  cos,
  PI,
  TAU,
  min,
  max,
  mix,
  abs,
  rand,
  sqrt,
  ease,
  sat,
  state as S,
  world,
  shader,
  grid,
  mesh,
  uni,
  attr,
  add,
} from './core.js'
export const leviathan = new T.Group()
world.add(leviathan)
const stations = [
  // longitudinal coordinate, half-width, crown and belly radii, spine
  [0, 0.014, 0.01, 0.01, 0.015],
  [0.035, 0.22, 0.087, 0.135, 0.021],
  [0.12, 0.39, 0.157, 0.244, 0.032],
  [0.32, 0.566, 0.237, 0.386, 0.048],
  [0.65, 0.738, 0.332, 0.527, 0.065],
  [1.05, 0.864, 0.466, 0.674, 0.103],
  [1.38, 0.914, 0.607, 0.748, 0.139],
  [1.84, 0.938, 0.764, 0.806, 0.202],
  [2.28, 0.887, 0.814, 0.79, 0.235],
  [2.89, 0.797, 0.734, 0.681, 0.262],
  [3.62, 0.676, 0.582, 0.546, 0.318],
  [4.32, 0.504, 0.446, 0.424, 0.464],
  [5.04, 0.332, 0.35, 0.326, 0.738],
  [5.8, 0.207, 0.227, 0.245, 1.068],
  [6.44, 0.15, 0.124, 0.16, 1.23],
  [6.85, 0.138, 0.081, 0.085, 1.28],
  [7.11, 0.025, 0.012, 0.011, 1.28],
]
function section(x) {
  let j = 0
  while (j < stations.length - 2 && stations[j + 1][0] < x) j++
  const a = stations[max(0, j - 1)],
    b = stations[j],
    c = stations[j + 1],
    d = stations[min(stations.length - 1, j + 2)]
  let l = c[0] - b[0],
    t = sat((x - b[0]) / l)
  return b.map(
    (p, i) =>
      mix(p, c[i], ease(t)) +
      t * (1 - t) * l * (((1 - t) * (c[i] - a[i])) / (c[0] - a[0]) - (t * (d[i] - p)) / (d[0] - b[0])),
  )
}
function seam(x) {
  return 1.165 + 0.66 * ease(x / 1.94) + 0.36 * ease((x - 1.9) / 1.46)
}
function surface(x, a, extra = 0) {
  let [_, w, h, b, cy] = section(x),
    mouth = abs(abs(a) - seam(x))
  let scale =
    1 +
    (0.037 * Math.exp(-((mouth - 0.1) ** 2) * 129) - 0.042 * Math.exp(-mouth * mouth * 1860)) *
      (1 - ease((x - 1.6) / 0.52))
  let c = cos(a),
    u = sin(a),
    r = c > 0 ? h : b
  return [x, cy + c * (r * scale + extra), u * (w * scale + extra)]
}
const whaleVS = `
varying vec3 pt,nor,local;varying vec2 st;
void main(){
 local=position;st=uv;
 vec3 p=position;
 float flex=curve(1.9,7.55,p.x);
 float phase=tm*1.06-.93*p.x;
 float beat=sin(phase);
 p.y+=flex*(.417+song*.3)*beat;
 p.z+=flex*.31*cos(phase*.81);
 vec3 n=normal;
 n.x+=.42*n.y*flex*cos(phase);
 float fin=curve(.98,2.56,abs(p.z))*curve(5.6,3.9,p.x);
 p.y+=fin*.35*sin(tm*.92+.5);
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;
 n=mat3(instanceMatrix)*n;
 #endif
 pt=(modelMatrix*vec4(p,1.)).xyz;
 nor=normalize(mat3(modelMatrix)*n);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`
const whaleFS = `
varying vec3 pt,nor,local;varying vec2 st;
uniform float part;
float mote(vec2 p,float f){
 vec2 g=floor(p);
 vec2 s=fract(p)-.5+(texture2D(sea,(g+.5)/512.).rg-.5)*.57;
 float h=hash(g);
 float k=length(s);
 return curve(1.-f,1.,h)*(curve(.22,.06,k)+.19*exp(-k*6.));
}
void main(){
 vec3 n=normalize(nor),v=normalize(cameraPosition-pt);
 if(dot(n,v)<0.)n=-n;
 float x=local.x;
 float a=abs((st.x-.5)*6.283185);
 float sm=1.165+.66*curve(0.,1.94,x)+.36*curve(1.9,3.36,x);
 float mouth=a-sm;
 float top=sat(.41+dot(n,normalize(vec3(-.42,1.,-.36)))*.72);
 float rim=pow(1.-sat(dot(n,v)),2.7);
 vec2 map=vec2(x,a*.79)+.23*local.zy;
 if(part!=0.)map=local.xz+local.yy*.47;
 float spots=fb(map*4.4),cloud=fb(map*11.+spots*3.);
 float grain=fb(map*68.);
 vec3 dark=vec3(.026,.054,.17);
 vec3 c=mix(dark,mix(vec3(.072,.185,.36),sky,.17),top*.86+spots*.25);
 c*=.67+.45*cloud+.25*grain;
 c+=mix(vec3(.13,.22,.49),sun,.63)*pow(top,4.)*(.22+.41*spots);
 float vent=0.,edge=0.;
 if(part==0.){
 float y=mouth-.055-.09*(spots-.5);
 vent=curve(.015,.058,y)*curve(5.33,3.05,x-.8*cloud);
 float groove=(3.14159-a)*(.79+.21*curve(0.,1.15,x))+.03*sin(x*2.+a*3.);
 float lines=pow(.5+.5*cos(groove*55.),4.)*curve(4.,2.,x)*curve(.02,.43,x);
 vec3 ivory=mix(vec3(.20,.28,.51),vec3(.76,.92,1.),sat(.3+.45*dot(n,vec3(-.65,.62,.54))+.41*cloud));
 ivory*=.96-.30*lines+.062*sin(groove*55.);
 c=mix(c,ivory,vent*.96);
 c*=1.-.76*curve(.031,.005,abs(mouth))*curve(2.,1.53,x);
 edge=curve(.049,.015,abs(mouth-.05))*curve(2.,1.55,x);
 c+=vec3(.25,.42,.55)*edge;
 }else{
 float pale=curve(.18,.75,-n.y+cloud*.36);
 float trim=curve(.125,.015,abs(st.x-.5))*curve(.15,.45,st.y);
 c=mix(c,vec3(.53,.82,.95)*(.66+.51*cloud),pale*.72+trim*.51);
 }
 float trace=mote(map*21.,.22)+.6*mote(map*58.,.16)+mote(map*9.,.24)*.7;
 float field=curve(.27,.71,spots+.14*sin(a*6.+x*3.));
 float shine=curve(1.,0.,abs(x-age*3.4))*(.55+song);
 c+=mix(bio,vec3(.71,.92,1.),.41)*trace*(.22+field*1.42)*(1.-vent*.96)*(.47+.52*night+shine);
 float bands=sin(x*1.9+.5)*.32+1.23+.16*cos(x*3.4);
 float path=a-bands;
 if(part==0.){
 float mask=curve(1.27,2.06,x)*curve(6.68,5.17,x);
 float line=exp(-abs(path)*190.)+.38*exp(-abs(path-.052)*205.);
 float dots=exp(-abs(path+.094)*130.)*pow(.5+.5*cos(x*90.),4.);
 c+=mix(glint,vec3(1.,.8,.39),.78)*mask*(.92*line+dots)*(.89+shine);
 c+=vec3(.03,.18,.29)*exp(-abs(path)*6.)*mask;
 }
 c+=mix(glint,bio,.3)*(.13+.42*top)*water(pt*.86+.2*local)*(.77+night*.48);
 c+=rim*(.22+.85*top)*mix(glint,sun,.54);
 c+=bio*shine*(.11+.25*cloud);
 gl_FragColor=vec4(fogSea(c,pt,length(cameraPosition-pt)-6.05),1.);
}`
const coat = [0, 1].map((part) => shader(whaleVS, whaleFS, { side: T.DoubleSide }, { part: uni(part) }))
mesh(
  grid(160, 222, (u, v) => surface(7.11 * (0.52 * v + 0.48 * v * v), (u - 0.5) * TAU), true),
  coat[0],
  leviathan,
)
for (let side of [-1, 1]) {
  // Long swept scalloped flippers
  mesh(
    grid(
      56,
      84,
      (u, v) => {
        let a = u * TAU,
          l = sin(v * PI) ** 0.7,
          shape = 0.29 * (1 - v) + 0.284 * l
        let x = 2.21 + 1.44 * v + 0.26 * sin(PI * v) + shape * cos(a) + 0.038 * sin(v * 49) * l * cos(a)
        let y =
          0.02 -
          1.26 * v -
          0.14 * sin(v * PI) +
          sin(a) * (0.15 * (1 - v) + 0.033 * l) +
          0.15 * l * cos(a)
        let z = side * (0.63 + 1.66 * v - 0.21 * v * v - 0.2 * l * cos(a))
        return [x, y, z]
      },
      true,
    ),
    coat[1],
    leviathan,
  )
  // Flukes curl in opposite perspective planes
  mesh(
    grid(
      64,
      74,
      (u, v) => {
        let a = u * TAU,
          w = (1 - v) ** 0.58 * (0.4 + 0.32 * sin(v * PI)),
          x = 6.65 + 0.73 * v ** 2 + 0.15 * sin(PI * v) + cos(a) * w
        let z = side * (0.002 + 1.29 * v)
        return [
          x,
          1.257 +
            0.303 * v +
            0.151 * v * v -
            0.536 * side * v +
            (0.1 * sin(a) + 0.048 * cos(a)) * (1 - v),
          z,
        ]
      },
      true,
    ),
    coat[1],
    leviathan,
  )
}
mesh(
  grid(
    36,
    24,
    (u, v) => [
      4.45 + 0.38 * v + 0.42 * cos(TAU * u) * (1 - v) ** 1.4,
      0.85 + v * 0.51,
      0.12 * sin(TAU * u) * (1 - v),
    ],
    true,
  ),
  coat[1],
  leviathan,
)
const beadGeo = new T.SphereGeometry(1, 24, 16)
const solid = (col) =>
  shader(
    whaleVS,
    `varying vec3 nor,pt;void main(){float l=dot(normalize(nor),vec3(.0,.85,.44));gl_FragColor=vec4(vec3(${col})*(.84+.34*l),1.);}`,
  )
const eyeDark = solid('.013,.03,.077'),
  eyeLight = solid('1.73,1.04,.30'),
  spark = solid('2.1,2.2,2.3'),
  bump = solid('.18,.38,.52')
// One batch for all 52 small bumps on the whale's snout.
const bumps = new T.InstancedMesh(beadGeo, bump, 52),
  transform = new T.Matrix4()
bumps.count = 0
leviathan.add(bumps)
function bead(p, sc, m) {
  let b = mesh(beadGeo, m, leviathan)
  b.position.set(...p)
  b.scale.set(...sc)
  return b
}
for (let side of [-1, 1]) {
  const base = V(...surface(1.5, 1.61 * side, 0.002))
  let b = bead(base, [0.127, 0.076, 0.036], eyeDark)
  b.rotation.z = -0.13
  b.rotation.y = 0.16
  bead(base.clone().add(V(-0.018, 0, 0.026 * side)), [0.065, 0.061, 0.023], eyeLight)
  bead(base.clone().add(V(-0.026, 0.007, 0.043 * side)), [0.047, 0.05, 0.017], eyeDark)
  bead(base.clone().add(V(-0.044, 0.025, 0.058 * side)), [0.018, 0.017, 0.008], spark)
  for (let j = 0; j < 26; j++) {
    let x = rand(0.1, 1.21),
      a = rand(0.19, 1.19),
      r = rand(0.006, 0.024)
    transform.makeScale(r * 1.46, r, r).setPosition(...surface(x, side * a, -r * 0.61))
    bumps.setMatrixAt(bumps.count++, transform)
  }
}
export const nodes = []
for (let i = 0; i < 13; i++) {
  let x = 0.83 + i * 0.345,
    a = 1.23 + 0.32 * sin(x * 1.9 + 0.5) + 0.16 * cos(x * 3.4)
  let p = surface(x, a, 0.02)
  nodes.push({ x, p: V(...p), size: rand(0.038, 0.094) })
}
export function whalePoint(p, out, t) {
  let x = p.x,
    flex = ease((x - 1.9) / 5.65),
    phase = t * 1.06 - x * 0.93
  out.copy(p)
  out.y += flex * (0.417 + S.call * 0.3) * sin(phase)
  out.z += flex * 0.45 * cos(phase * 0.81)
  return out.applyMatrix4(leviathan.matrixWorld)
}
const nose = V(),
  desired = V(),
  opening = V()
let course = 0,
  joining = 1,
  freeSince = 0,
  lastAuto = true
const approach = (u, v, a) => u + Math.atan2(sin(v - u), cos(v - u)) * a
export function animateWhale(t, dt) {
  const w = leviathan,
    m = S.blend
  const surge = 3.78 + 1.47 * sin(t * 0.216) + 0.42 * sin(t * 0.72)
  const flank = -4.85 + 1.18 * sin(t * 0.31 + 0.79)
  desired.copy(S.hero).addScaledVector(S.forward, surge).addScaledVector(S.right, flank)
  desired.y += 1.06 + 0.56 * sin(t * 0.46) + S.stars * 0.28
  opening.set(
    0.26 + 0.095 * cos(t * 0.45) - 0.116 * S.call,
    0.12 + 0.089 * sin(t * 0.96 + 0.75),
    -0.48 + 0.135 * cos(t * 0.67),
  )
  desired.lerp(opening, 1 - m)
  const aim = approach(-PI / 2 - 0.86 - 0.037 * sin(0.45 * t), S.heading - 0.136 * sin(0.33 * t), m)
  if (S.resetWhale) {
    nose.copy(desired)
    course = aim
    joining = 1
    S.resetWhale = false
  } else if (S.auto || !S.nav) {
    if (!lastAuto) {
      joining = 0
      // If out of sight, return from deep water, never teleport in the frame.
      if (nose.distanceTo(S.hero) > 27) {
        nose.copy(desired).addScaledVector(S.right, -20).addScaledVector(S.forward, -10)
        course = S.heading
      }
    }
    joining = min(1, joining + dt * 0.29)
    nose.lerp(desired, 1 - Math.exp(-dt * (0.49 + 1.68 * joining)))
    course = approach(course, aim, 1 - Math.exp(-dt * (0.84 + 1.53 * joining)))
  } else {
    if (lastAuto) freeSince = t
    // Keep integrating the whale in world space while the swimmer steers independently.
    const a = t - freeSince
    course += dt * (-0.116 + 0.16 * sin(0.38 * a) + 0.053 * cos(0.68 * t))
    let speed = 1.51 + 0.27 * cos(t * 0.57)
    nose.sub(S.delta)
    nose.x += dt * speed * sin(course)
    nose.z -= dt * speed * cos(course)
    nose.y += (1.34 + 0.85 * sin(t * 0.32) - nose.y) * (1 - Math.exp(-dt * 0.6))
  }
  lastAuto = S.auto || !S.nav
  w.position.copy(nose)
  w.rotation.set(
    -0.072 + 0.079 * sin(0.66 * t),
    -PI / 2 - course,
    0.031 + 0.027 * cos(0.81 * t) + m * 0.048 * sin(t * 0.76),
    'YXZ',
  )
  w.visible = w.position.distanceTo(S.hero) < 34
  w.updateMatrixWorld()
  S.tip.copy(w.position)
  whalePoint(V(7, 1.3, 0), S.tail, t)
}
