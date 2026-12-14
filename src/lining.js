import { T, TAU, sin, cos, mix, sat, ease, max, min } from './math.js'

// Intersect the current leg, in pelvis coordinates, with a horizontal
// fabric ring. Measure along the panel's actual outward direction.
export function legProjection({ h, k, a }, y, nx, nz) {
  const from = y >= k.y ? h : k,
    to = y >= k.y ? k : a
  const t = sat((from.y - y) / max(0.08, from.y - to.y))
  return nx * mix(from.x, to.x, t) + nz * mix(from.z, to.z, t)
}
export function clearance(legs, y, nx, nz) {
  const reach = max(legProjection(legs[0], y, nx, nz), legProjection(legs[1], y, nx, nz))
  return reach + mix(1.135, 0.78, ease((11.15 - y) / 5.4))
}

// The inner dress hangs from the original waistband. It has a short,
// gathered return at its hem, so even a view along the swimming axis
// sees the indigo folds. Its slower wave travels inside the outer panels.
export const sectors = 96,
  rows = 14,
  hemRow = 11
export function createLining(meta) {
  const g = new T.BufferGeometry(),
    stride = sectors + 1,
    back = sectors / 2
  const seam = stride * (rows + 1),
    divisions = 16,
    ring = back + divisions
  const inset = seam + divisions - 1,
    count = inset + ring * 4
  const pos = new T.BufferAttribute(new Float32Array(count * 3), 3).setUsage(T.DynamicDrawUsage)
  const uv = new T.BufferAttribute(new Float32Array(count * 2), 2)
  const index = [],
    centerZ = (meta[67].pos[2] + meta[76].pos[2]) * 0.5
  const directions = Array.from({ length: sectors }, (_, i) => {
    const angle = (TAU * i) / sectors,
      x = sin(angle),
      z = cos(angle)
    const c = (i * 16) / sectors,
      id = Math.floor(c)
    return {
      x,
      z,
      angle,
      id,
      f: c - id,
      base: 1.47 + 0.49 * x * x + 0.12 * z,
      length: 5.58 + 0.38 * z * z + 0.26 * sin(angle * 2) ** 2 + 0.1 * cos(12 * angle),
    }
  })
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= sectors; i++) {
      const v = j * stride + i
      uv.setXY(v, i / sectors, j / hemRow)
      if (j && i) index.push(v - stride - 1, v - 1, v, v - stride - 1, v, v - stride)
    }

  // Sew the folded lining to a pair of moving leg openings. Both panels
  // share an inseam. Their cuffs terminate inside the fitted short legs.
  const front = rows * stride,
    rear = front + back
  for (let k = 1; k < divisions; k++) uv.setXY(seam + k - 1, k / (2 * divisions), 1.42)
  const panels = [1, -1].map((side, l) => {
    const offset = inset + l * ring * 2
    const loop = Array.from({ length: ring }, (_, i) => {
      const source = i <= back ? front + (side > 0 ? i : sectors - i) : seam + ring - i - 1
      const a = (TAU * i) / ring - TAU / 8
      uv.setXY(offset + i, i / ring, 1.38)
      uv.setXY(offset + ring + i, i / ring, 1.48)
      return { source, x: side * sin(a), z: cos(a) }
    })
    for (let i = 0; i < ring; i++) {
      const k = (i + 1) % ring,
        a = loop[i].source,
        b = loop[k].source,
        c = offset + i,
        d = offset + k
      index.push(a, b, c, c, b, d, c, d, c + ring, d, d + ring, c + ring)
    }
    return { offset, loop }
  })
  g.setAttribute('position', pos)
  g.setAttribute('uv', uv)
  g.setIndex(index)
  const limit = (p, x, z) => x * p.x + z * (p.z - centerZ)
  function update(t, wake, cloth, legs) {
    const wave = t * 1.49 + 0.64 * wake.drag
    for (let i = 0; i < sectors; i++) {
      const { x, z, angle, id, f, base, length } = directions[i]
      const stream = wake.drift * x + wake.lift * z
      const lengthAt =
        length + 0.22 * wake.fast + 0.13 * sin(wave + angle * 3) + 0.082 * cos(1.42 * wave - angle * 5)
      let row = 0
      for (let j = 0; j <= rows; j++) {
        const v = min(j / hemRow, 1),
          fold = max(0, (j - hemRow) / (rows - hemRow))
        const y = 11.78 - lengthAt * v + 0.95 * fold * fold
        // Resample the moving outside surface at this height. The underside
        // returns upwards, so its row can move back toward the waist.
        while (row < 12 && cloth(id, row + 1).y > y) row++
        while (row > 0 && cloth(id, row).y < y) row--
        const p = cloth(id, row),
          q = cloth(id, row + 1)
        const u = sat((p.y - y) / max(0.08, p.y - q.y))
        const shell = mix(
          mix(limit(p, x, z), limit(q, x, z), u),
          mix(limit(cloth(id + 1, row), x, z), limit(cloth(id + 1, row + 1), x, z), u),
          f,
        )
        const bend = wave - 3.8 * v
        const pleats = 0.115 * cos(12 * angle + 0.77 * sin(bend + angle * 2)) + 0.048 * sin(6 * angle - bend)
        const width =
          base +
          v * (0.76 + 0.32 * x * x - 0.26 * z) +
          v * v * (0.22 * stream + 0.1 * sin(3 * angle + bend) + pleats - 0.12 * wake.fast)
        // Both knees move forward together in a frog kick. The support
        // distance behind them can become negative. Retain the hoop's
        // minimum radius so the return cannot fold through its own axis.
        const inner = max(
          1.04 + 0.23 * x * x,
          mix(base - 0.08, clearance(legs, y, x, z) - centerZ * z + 0.044, ease((11.82 - y) / 1.32)),
        )
        const relaxed = max(inner + 0.026, min(width, shell - 0.235))
        const radius = mix(relaxed, inner, ease(fold))
        pos.setXYZ(j * stride + i, x * radius, y, centerZ + z * radius)
      }
    }
    for (let j = 0; j <= rows; j++) pos.copyAt(j * stride + sectors, pos, j * stride)

    for (let i = 1; i < divisions; i++) {
      const u = i / divisions
      pos.setXYZ(
        seam + i - 1,
        0,
        mix(pos.getY(front), pos.getY(rear), u) + 1.74 * sin(0.5 * TAU * u),
        mix(pos.getZ(front), pos.getZ(rear), u),
      )
    }
    for (let l = 0; l < panels.length; l++) {
      const { offset, loop } = panels[l],
        leg = legs[l]
      const cy = 8.52,
        cx = legProjection(leg, cy, 1, 0),
        cz = legProjection(leg, cy, 0, 1)
      for (let i = 0; i < ring; i++) {
        const { source, x, z } = loop[i]
        pos.setXYZ(
          offset + i,
          mix(pos.getX(source), cx + 0.93 * x, 0.64),
          mix(pos.getY(source), cy, 0.51),
          mix(pos.getZ(source), cz + 0.93 * z, 0.64),
        )
        pos.setXYZ(offset + ring + i, cx + 0.53 * x, cy, cz + 0.53 * z)
      }
    }
    pos.needsUpdate = true
  }
  return { geometry: g, update }
}

export const liningVS = `
varying vec2 st;
varying vec3 pt;
void main(){
  st=uv;
  pt=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}`
export const liningFS = `
varying vec2 st;
varying vec3 pt;
void main(){
  vec3 n=normalize(cross(dFdx(pt),dFdy(pt)));
  float v=st.y,a=st.x*2.*PI;
  float light=.5+.5*dot(n,normalize(vec3(.32,.79,.47)));
  float fold=.5+.5*cos(12.*a+.5*sin(3.*v-.65*tm));
  float trim=curve(.65,1.,v)*curve(1.27,.96,v);
  vec3 c=mix(vec3(.096,.161,.291),vec3(.15,.294,.461),trim);
  c*=.71+.26*light+.19*fold;
  c+=vec3(.008,.019,.041)*curve(1.,1.35,v)*(.5+.5*cos(6.*a+3.5*v));
  // Two curved flukes meet at each embroidered notch. A narrow thread
  // and small pin lights catch the cool light at night.
  float x=abs(fract(st.x*12.+.5)-.5)*2.;
  float y=abs(1.-v);
  float seam=.043+.022*cos(a*12.);
  float line=1.-smoothstep(.004,.008+fwidth(y),abs(y-seam));
  float shape=.123+.041*x-.062*sin(x*PI);
  float blade=curve(.009+.035*sin(x*PI),.0,abs(y-shape))*curve(.91,.49,x);
  float star=exp(-x*x*155.-sq(y-.185)*5000.);
  vec3 thread=mix(vec3(.21,.39,.54),bio,.33);
  c+=thread*(.39*line+.37*blade+.62*star)*(.54+.37*night+.22*song);
  c+=glint*.074*water(pt*1.35)*(.38+.62*trim);
  gl_FragColor=vec4(fogSea(c,pt,distance(cameraPosition,pt)-6.),1.);
}`
