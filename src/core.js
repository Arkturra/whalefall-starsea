import * as T from 'three'
export { T }
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  { sin, cos, PI, exp, pow, min, max, sqrt, abs } = Math,
  TAU = PI * 2
export const sat = (x) => min(1, max(0, x)),
  mix = (a, b, t) => a + (b - a) * t,
  ease = (x) => sat(x) ** 2 * (3 - 2 * sat(x)),
  decay = (k, dt) => 1 - exp(-k * dt)
let seed = 123456
export const rand = (a = 0, b = 1) =>
    mix(a, b, (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296),
  pick = (a) => a[Math.floor(rand(0, a.length))]
export const rgb = (h) => new T.Color('#' + h).convertLinearToSRGB(),
  uni = (value) => ({ value })
export const world = new T.Scene(),
  cam = new T.PerspectiveCamera(35, 1, 0.04, 120),
  canvas = document.querySelector('#ocean')
const boot = window.dive,
  gl = boot.gl
const renderer = new T.WebGLRenderer({
  canvas,
  context: gl,
  antialias: false,
  alpha: false,
  preserveDrawingBuffer: false,
})
renderer.autoClear = false
renderer.info.autoReset = false
renderer.debug.onShaderError = (_gl, program, vs, fs) => {
  console.error(gl.getProgramInfoLog(program), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs))
  boot.fail('显卡未能编译水下光影', 'SHADER')
}
const hdr = !!gl.getExtension('EXT_color_buffer_float')
const passes = 5
let bypass = false
export const metrics = renderer.info.render
export const keys = {},
  pointer = new T.Vector2(),
  state = {
    time: 0,
    depth: 0.27,
    toDepth: 0.27,
    mode: 3,
    view: 0,
    call: 0,
    callStart: -99,
    bubbles: 0,
    aspect: 1,
    focus: V(),
    hand: V(),
    eye: V(),
    hero: V(),
    tip: V(),
    tail: V(),
    flow: V(),
    stir: V(),
    aim: null,
    spin: 0,
    speed: 0,
    turn: 0,
    swim: 0,
  }
Object.assign(state, {
  travel: V(),
  delta: V(),
  forward: V(0, 0, -1),
  right: V(1, 0, 0),
  hands: [state.hand, V()],
  feet: [V(), V()],
  nav: false,
  auto: true,
  intro: 3.5,
  blend: 0,
  pace: 0,
  cycle: 0,
  beat: 0,
  stride: 0,
  pitch: 0,
  bank: 0,
  heading: 0,
  height: 0,
  trip: 0,
  style: 0,
  zone: 0,
  cross: 0,
  stars: 0,
  starTarget: 0,
  resetWhale: true,
})
const byte = new Uint8Array(512 * 512 * 4)
for (let i = 0; i < byte.length; i++) byte[i] = rand(0, 256)
const noise = new T.DataTexture(byte, 512, 512, T.RGBAFormat)
noise.wrapS = noise.wrapT = T.RepeatWrapping
noise.magFilter = T.LinearFilter
noise.minFilter = T.LinearMipmapLinearFilter
noise.generateMipmaps = true
noise.needsUpdate = true
export const U = {
  cosmos: uni(0),
  tm: uni(0),
  sea: uni(noise),
  res: uni(new T.Vector2()),
  depth: uni(0.27),
  song: uni(0),
  age: uni(99),
  night: uni(1),
}
export const seas = [
  ['041536', '083875', '10bfc9', '43ffeb', '17669b'],
  ['041c28', '075550', '69dfae', 'b0ff99', '166e62'],
  ['111c3e', '145674', 'deb985', 'ffe994', '35668a'],
  ['100933', '163373', '1581bc', 'ff94de', '3e5a9b'],
  ['040514', '191044', '723cb4', 'ffb7ef', '373672'],
].map((row) => row.map(rgb))
const names = ['abyss', 'ocean', 'sky', 'glint', 'sun', 'bio', 'mist']
const palette = [
  ['082045', '096496', '6bcfe0', 'fff7ba', 'ffda8a', '8cfdff', '287da9'],
  ['042052', '026a99', '19e1e4', 'e3ffff', '8affe6', '38fff6', '107ca4'],
  ['160e42', '663579', 'fc8b72', 'ffe4a7', 'ff9d4e', 'ff91ce', '784387'],
  ['020923', '062762', '057fb0', '86fcff', '4cd6ff', '4bfffc', '0c4a85'],
].map((row) => row.map(rgb))
names.forEach((k, j) => (U[k] = uni(palette[3][j].clone())))
export const base = `
uniform sampler2D sea;
uniform float cosmos,tm,depth,song,age,night;
uniform vec3 abyss,ocean,sky,glint,sun,bio,mist;
uniform vec2 res;
const float PI=3.14159265;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float curve(float l,float h,float x){float t=sat((x-l)/(h-l));return t*t*(3.-2.*t);}
float noise2(vec2 p){
 vec2 f=fract(p);return texture2D(sea,(floor(p)+f*f*(3.-2.*f)+.5)/512.).x;
}
mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float fb(vec2 q){mat2 m=mat2(1.68,1.21,-1.21,1.68);return noise2(q)*.5+noise2(m*q)*.27+noise2(m*m*q)*.15+noise2(m*m*m*q)*.08;}
float water(vec3 p){
 vec2 v=(p.xz+.52*p.y*vec2(.52,1.)+.17*p.xy)*3.6;
 vec2 u=v+vec2(.42*tm,-.19*tm);
 vec2 a=vec2(noise2(u*.75),noise2(v*.8-.19*tm))*1.9;
 v+=a;
 float z=noise2(v+tm*.27)+.57*noise2(v*2.-tm*.23)-.82;
 return .66*exp(-abs(z)*15.)+.34*exp(-abs(noise2(v*1.2-.21*tm)-.5)*20.);
}
vec3 fogSea(vec3 col,vec3 pt,float d){
 vec3 f=mix(abyss,mist,curve(-5.,3.,pt.y)*.89+.04);
 return mix(col,f,1.-exp(-max(0.,d)*(.054+.029*depth)));
}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`
export function shader(vs, fs, opt = {}, uniforms = {}) {
  return new T.ShaderMaterial({
    defines: hdr ? {} : { SDR: 1 },
    forceSinglePass: true,
    uniforms: { ...U, ...uniforms },
    vertexShader: base + vs,
    fragmentShader: base + fs,
    ...opt,
  })
}
export const basicVS = `
varying vec3 pt,nor,local;varying vec2 st;
void main(){
 local=position;st=uv;
 pt=(modelMatrix*vec4(position,1.)).xyz;
 nor=normalize(mat3(modelMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`
export const add = { blending: T.AdditiveBlending, transparent: true, depthWrite: false }
export const attr = (g, name, data, n) => g.setAttribute(name, new T.Float32BufferAttribute(data, n))
export function mesh(g, m, parent = world) {
  let o = new T.Mesh(g, m)
  parent.add(o)
  return o
}
export function grid(nx, ny, fn, wrap = false) {
  const g = new T.BufferGeometry(),
    p = [],
    uv = [],
    ix = []
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      let u = i / nx,
        v = j / ny,
        a = j * (nx + 1) + i
      p.push(...fn(u, v, i, j))
      uv.push(u, v)
      if (i < nx && j < ny) ix.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1)
    }
  attr(g, 'position', p, 3)
  attr(g, 'uv', uv, 2)
  g.setIndex(ix)
  g.computeVertexNormals()
  if (wrap) {
    let n = g.attributes.normal
    for (let j = 0; j <= ny; j++) {
      let i = j * (nx + 1),
        c = V()
          .fromBufferAttribute(n, i)
          .add(V().fromBufferAttribute(n, i + nx))
          .normalize()
      n.setXYZ(i, ...c)
      n.setXYZ(i + nx, ...c)
    }
  }
  return g
}
const fullVS = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`
const back = mesh(
  new T.PlaneGeometry(2, 2),
  shader(
    `varying vec3 ray;void main(){ray=vec3(vec4(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.,0.)*viewMatrix);gl_Position=vec4(position.xy,1.,1.);}`,
    `
varying vec3 ray;
float specks(vec2 q,float threshold,float size){
 vec2 g=floor(q),uv=fract(q)-.5;
 float k=hash(g);vec2 loc=uv-.67*(vec2(hash(g+7.),hash(g+.43))-.5);
 float blink=.67+.33*sin(638.*k+tm*1.7);
 return curve(threshold,1.,k)*blink*(exp(-dot(loc,loc)*size)+.038*exp(-dot(loc,loc)*18.));
}
vec3 celestial(vec3 d,float x,float y){
 vec2 p=vec2(x,asin(clamp(d.y,-1.,1.)));
 float arc=sin(x*2.+.49)*.24+.04+.046*cos(x*5.0+.24);
 vec2 b=vec2(x,p.y-arc);
 vec2 q=b*vec2(3.2,4.7)+.017*tm;
 float grain=fb(q*1.1+fb(q*.8)*1.56);
 float haze=fb(q*3.48+grain*2.1);
 float dust=fb(q*14.+haze*2.);
 float river=exp(-abs(b.y-.11*(grain-.46))*5.4);
 float plume=pow(sat((grain*.59+haze*.32+dust*.22-.29)*1.64),2.17);
 vec3 cloud=mix(vec3(.13,.39,.99),vec3(.72,.18,.66),.55+.45*sin(x*4.6+grain*4.1+tm*.055));
 vec3 field=vec3(.007,.013,.083)+vec3(.024,.025,.13)*grain+cloud*(plume+.15)*river*1.94;
 field+=vec3(.73,.88,1.)*pow(river,1.91)*plume*.82;
 field+=vec3(.14,.085,.32)*exp(-abs(y+.33+.06*sin(x*4.))*7.)*grain;
 vec2 stars=p+vec2(.0018*tm,0.);
 float s=specks(stars*210.,.69,196.)+specks(stars*398.,.76,85.)*.47;
 field+=vec3(.65,.84,1.)*s*(.41+river*2.8);
 field+=vec3(1.,.83,.6)*specks(stars*91.,.943,76.)*2.34;
 field+=vec3(.29,.64,1.)*specks(stars*49.,.954,163.)*1.39;
 // Warm sliver of a moon, separated from the cold galactic dust.
 vec3 m=normalize(vec3(-.94,.228,-.40));
 float rad=distance(d,m),inside=distance(d,normalize(m+vec3(.021,.032,-.046)));
 float disk=curve(.092,.09,rad);
 vec3 lunar=vec3(1.,.846,.61);
 field=mix(field,vec3(.136,.116,.266)+vec3(.08,.09,.15)*haze,disk);
 field+=lunar*(1.79*disk*curve(.09,.094,inside)+.235*exp(-10.*abs(rad-.09))+.19*exp(-28.*abs(rad-.09)));
 return field;
}
void main(){
 vec3 r=normalize(ray);
 float y=r.y+.02-depth*.073;
 float x=atan(r.x,-r.z);
 float lift=curve(-.35,.35,y);
 float s=.74*sin(2.28*x+.108);
 float shaft=atan(s+.11*sin(tm*.36+x*2.7),.618-y);
 float fall=exp(-s*s*2.55);
 vec2 clouds=vec2(x,y)*6.+vec2(.022*tm,0.);
 float vapor=fb(clouds+2.*fb(clouds*.55));
 float bell=exp(-2.7*length(vec2(s,(y-.31)*1.26)));
 vec3 col=mix(abyss,ocean,lift);
 col=mix(col,sky,sat((.37*lift+.45*fall+.21*vapor)*lift-.1)*(.98-.38*depth));
 col+=sky*.21*bell;
 col*=.56+.67*vapor;
 float df=.457-y;
 float u=s/max(.035,df);
 float a=atan(s,df);
 float f=fb(vec2(14.*a,tm*.086));
 float lines=noise2(vec2(a*94.+.7*f,tm*.151));
 float rays=pow(f,3.)*1.35+sq(lines)*.096+.035*noise2(vec2(a*320.,tm*.13));
 float volume=curve(-.49,.42,y)*fall;
 col+=mix(sun,glint,.37)*rays*volume*(.44+.30*fall);
 col+=mix(sun,glint,.33)*.097*pow(noise2(vec2(shaft*86.,tm*.25)),2.)*volume;
 col+=glint*.4*exp(-9.*length(vec2(s*.66,(y-.345))));
 // Underside of the surface, compressed to the horizon
 vec2 surf=r.xz/max(.012,y)*vec2(2.7,5.)+cameraPosition.xz*.14;
 vec2 q=surf+vec2(.24,-.2)*tm;
 float n=fb(q+fb(surf*1.4+tm*.2)*1.8);
 float chop=fb(surf*3.4+n*3.-tm*.37);
 float w=n+.52*chop;
 float refl=curve(.193,.338,y+.036*(w-.71))*curve(.0,.23,y);
 float spec=curve(.84,.99,w)*1.3+curve(.63,.95,chop)*.54;
 col=mix(col,col*(.30+.66*w)+mix(sky,glint,.65)*(spec+.18*w)*(.52+fall),refl*(1.-depth*.82));
 col+=glint*exp(-sq(s*4.1))*refl*(.31+spec)*.85;
 // Slowly folded curtains become visible in the deeper layers of the night sea
 float fade=curve(.22,.95,depth);
 col*=1.-fade*.44;
 float fold=x+.032*sin(x*18.+.31*tm)+.08*sin(x*5.2-.21*tm);
 float flow=.037*sin(fold*17.+tm*.43)+.039*sin(fold*8.-tm*.23);
 float band=y-.04-flow-.13*sin(5.*x+.49);
 float shade=noise2(vec2(fold*19.,tm*.11))*.55+noise2(vec2(fold*73.,tm*.24))*.35+noise2(vec2(fold*311.,tm*.042))*.1;
 float aurora=exp(-abs(band)*12.)*curve(-.045,.033,band)*shade;
 vec3 accents=mix(vec3(.35,.11,.96),vec3(.02,1.,.72),.5+.5*sin(fold*11.));
 col+=accents*night*(.26+.83*fade)*aurora;
 col+=vec3(.06,.008,.146)*night*exp(-abs(y+.087+flow*.9)*7.)*(.4+shade);
 // Distant suspended pinpoints
 vec2 stars=vec2(x,y)*168.;
 float spark=hash(floor(stars));
 col+=glint*curve(.975,1.,spark)*exp(-dot(fract(stars)-.5,fract(stars)-.5)*70.)*(.53+.38*sin(tm+spark*580.))*(.13+night*1.13);
 if(cosmos>.002)col=mix(col,celestial(r,x,y)+accents*.21*aurora,cosmos);
 col+=song*.12*bio*bell;
 gl_FragColor=vec4(col,1.);
}`,
    { depthWrite: false, depthTest: false },
  ),
)
back.frustumCulled = false
back.renderOrder = -10000
// Half-float bloom pyramid with an optically soft shoulder.
const rt = () =>
  new T.WebGLRenderTarget(2, 2, { type: hdr ? T.HalfFloatType : T.UnsignedByteType, depthBuffer: false })
const main = rt()
main.depthBuffer = true
const levels = Array.from({ length: passes }, () => [rt(), rt()])
const quad = new T.Mesh(new T.PlaneGeometry(2, 2)),
  ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
quad.frustumCulled = false
const blur = shader(
  fullVS,
  `varying vec2 v;uniform vec2 dir;uniform sampler2D tex;uniform bool bright;
void main(){
 vec3 c=texture2D(tex,v).rgb*.227;
 c+=(texture2D(tex,v-dir*1.3846).rgb+texture2D(tex,v+dir*1.3846).rgb)*.3162;
 c+=(texture2D(tex,v-dir*3.2308).rgb+texture2D(tex,v+dir*3.2308).rgb)*.0703;
 // One invalid half-float sample can otherwise spread over the whole bloom pyramid.
 if(any(isnan(c))||any(isinf(c)))c=vec3(0.);
 if(bright){float peak=max(c.r,max(c.g,c.b));
 #ifdef SDR
 c*=curve(.74,1.,peak)*.43;
 #else
 c*=curve(.84,1.43,peak)*.71;
 #endif
 }
 gl_FragColor=vec4(c,1.);
}`,
  { depthTest: false },
  { tex: uni(null), dir: uni(new T.Vector2()), bright: uni(true) },
)
const finish = shader(
  fullVS,
  `varying vec2 v;uniform sampler2D orig,b0,b1,b2,b3,b4;
// Directional antialiasing in scene space. Use bounded luminance for the
// edge test, keeping the original HDR values for highlights and bloom.
float luma(vec3 c){return dot(clamp(c,0.,1.),vec3(.299,.587,.114));}
vec3 smoothEdge(vec2 uv,vec3 center){
 vec2 px=1./res;
 float nw=luma(texture2D(orig,uv+px*vec2(-1., 1.)).rgb);
 float ne=luma(texture2D(orig,uv+px*vec2( 1., 1.)).rgb);
 float sw=luma(texture2D(orig,uv+px*vec2(-1.,-1.)).rgb);
 float se=luma(texture2D(orig,uv+px*vec2( 1.,-1.)).rgb);
 float mid=luma(center);
 float lo=min(mid,min(min(nw,ne),min(sw,se)));
 float hi=max(mid,max(max(nw,ne),max(sw,se)));
 float contrast=hi-lo;
 if(contrast<max(.034,hi*.12))return center;
 vec2 tangent=vec2((nw+ne)-(sw+se),(nw+sw)-(ne+se));
 float damp=max(.012,(nw+ne+sw+se)*.027);
 tangent=clamp(tangent/(min(abs(tangent.x),abs(tangent.y))+damp),-5.,5.)*px;
 vec3 inner=.5*(texture2D(orig,uv-tangent/6.).rgb+texture2D(orig,uv+tangent/6.).rgb);
 vec3 outer=.5*inner+.25*(texture2D(orig,uv-.5*tangent).rgb+texture2D(orig,uv+.5*tangent).rgb);
 float y=luma(outer);
 vec3 value=(y<lo||y>hi)?inner:outer;
 // Preserve isolated stars and the fine lines of the iris and fabric.
 float strength=.76*smoothstep(.034,.14,contrast);
 return mix(center,value,strength);
}
void main(){
 vec2 p=v-.5;
 vec3 c=texture2D(orig,v).rgb;
 if(any(isnan(c))||any(isinf(c)))c=texture2D(orig,v+vec2(2.,0.)/res).rgb;
 c=smoothEdge(v,c);
 vec3 bloom=texture2D(b0,v).rgb*.16+texture2D(b1,v).rgb*.21+texture2D(b2,v).rgb*.26+texture2D(b3,v).rgb*.33+texture2D(b4,v).rgb*.49;
 c+=bloom*(1.-min(c*.57,vec3(.8)));
 c=mix(c,1.-.20*exp(-max(c-.8,0.)*5.),step(.8,c));
 c*=1.-.7*dot(p,p)-.12*curve(.27,.51,abs(p.y));
 c+=.011*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(c,1.);
}`,
  { depthTest: false },
  { orig: uni(main.texture), ...Object.fromEntries(levels.map((p, j) => ['b' + j, uni(p[1].texture)])) },
)
let quality = 1
export function resize(q = quality) {
  quality = q
  let w = max(1, innerWidth),
    h = max(1, innerHeight)
  const cap = 2880000
  const native = devicePixelRatio || 1
  const base = min(max(1.22, native), 2.25, Math.sqrt(cap / (w * h)))
  const dpr = min(base, max(min(1, native), base * quality))
  cam.aspect = state.aspect = w / h
  cam.updateProjectionMatrix()
  w = max(1, Math.round(w * dpr))
  h = max(1, Math.round(h * dpr))
  if (U.res.value.x === w && U.res.value.y === h) return
  renderer.setSize(w, h, false)
  main.setSize(w, h)
  U.res.value.set(w, h)
  levels.forEach((l) => {
    w = max(1, w >> 1)
    h = max(1, h >> 1)
    l.forEach((rt) => rt.setSize(w, h))
  })
}
let nextResize
resize()
addEventListener('resize', () => {
  cancelAnimationFrame(nextResize)
  nextResize = requestAnimationFrame(() => resize())
})
export function updateWater(dt) {
  U.tm.value = state.time
  U.song.value = state.call
  U.age.value = state.time - state.callStart
  U.depth.value = state.depth
  let k = decay(1.35, dt)
  state.stars = mix(state.stars, state.starTarget, decay(1.31, dt))
  U.cosmos.value = state.stars
  let zone = seas[state.zone],
    keys = [0, 1, 2, -1, -1, 3, 4]
  names.forEach((n, j) => {
    let c = palette[state.mode][j].clone()
    if (keys[j] >= 0) c.lerp(zone[keys[j]], state.blend * (state.mode === 3 ? 0.73 : 0.49))
    U[n].value.lerp(c, k)
  })
  U.night.value = mix(U.night.value, +(state.mode === 3), k)
}
// Validate the actual render targets, including after a resize.
let checked = 0
function checkTargets() {
  const size = main.width * 65536 + main.height
  if (checked === size || bypass) return
  checked = size
  for (const rt of [main, ...levels.flat()]) {
    renderer.setRenderTarget(rt)
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      bypass = true
      renderer.setRenderTarget(null)
      break
    }
  }
}
export function draw() {
  renderer.info.reset()
  if (gl.isContextLost()) throw Error('GPU')
  checkTargets()
  renderer.setRenderTarget(bypass ? null : main)
  renderer.clear()
  renderer.render(world, cam)
  if (bypass) return
  let prev = main
  quad.material = blur
  for (let j = 0; j < passes; j++)
    for (let k = 0; k < 2; k++) {
      let target = levels[j][k],
        u = blur.uniforms
      u.tex.value = prev.texture
      u.dir.value.set(k ? 0 : 1 / target.width, k ? 1 / target.height : 0)
      u.bright.value = j === 0 && k === 0
      renderer.setRenderTarget(target)
      renderer.render(quad, ortho)
      prev = target
    }
  renderer.setRenderTarget(null)
  quad.material = finish
  renderer.render(quad, ortho)
}
