// One-time conversion of the supplied Marvelous Designer 9 garment.
// Only the fitted mesh ships with the artwork. No project metadata is copied.
const { readFileSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const { createHash } = require('node:crypto')
const { gzipSync } = require('node:zlib')
const { unzipSync } = require('fflate')
const assert = require('node:assert/strict')

const source = readFileSync(process.argv[2])
const garment =
  source.subarray(0, 5).toString() === ' ZPAC'
    ? source
    : unzipSync(source, { filter: (f) => f.name === '2.zpac' && f.originalSize === 832616 })['2.zpac']
assert.ok(garment, 'Pass the original zip or 2.zpac')
assert.equal(
  createHash('sha256').update(garment).digest('hex'),
  '30f778772d0e894ece3cd934ef9941d74a5f3a27e36cfe2e0d442d0282de4833',
  'The fit and the panel order are specific to the supplied garment',
)
const file = Buffer.from(garment)
const archive = file.subarray(file.readUInt32LE(32))
const pac = Buffer.from(unzipSync(archive, { filter: (f) => f.name === '2.pac' })['2.pac'])
const positions = [],
  panels = [],
  index = [],
  weld = new Map()
let offset = 0
function seek(label) {
  const i = pac.indexOf(label, offset)
  assert.ok(i >= 0, label)
  return i + label.length
}
// MD stores identical simulated seam samples on adjacent pattern pieces.
// Weld exact matches only, preserving the overlapping gathers at the hem.
for (let part = 0; part < 16; part++) {
  const xyz = seek('baPosition3D')
  offset = seek('mapMesh2D')
  const tri = seek('baBaseTri')
  const count = pac.readUInt32LE(seek('uiBaseVertexCount'))
  const faces = pac.readUInt32LE(seek('uiBaseTriangleCount'))
  const local = []
  for (let i = 0; i < count; i++) {
    const pos = [0, 1, 2].map((a) => pac.readFloatLE(xyz + 12 * i + 4 * a))
    const key = pos.join('/')
    if (!weld.has(key)) {
      weld.set(key, positions.length)
      positions.push(pos)
      panels.push([])
    }
    const id = weld.get(key)
    panels[id].push(part)
    local.push(id)
  }
  for (let j = 0; j < 3 * faces; j++) {
    const vertex = pac.readUInt32LE(tri + 4 * j)
    assert.ok(vertex < count)
    index.push(local[vertex])
  }
  offset = seek('uiBaseVertexCount')
}
assert.equal(positions.length, 5607)
assert.equal(index.length, 32490)

const mix = (a, b, t) => a + (b - a) * t
function ease(a, b, x) {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
// Cross sections in the garment's millimetres and the PMX's bind units.
// y, height, lateral scale, front/back balance, depth scale
const sections = [
  [910, 8.92, 0.01145, -0.245, 0.01155],
  [975, 9.86, 0.01147, -0.239, 0.01175],
  [1000, 10.3, 0.0116, -0.242, 0.01156],
  [1030, 10.85, 0.01199, -0.35, 0.01078],
  [1060, 11.41, 0.01204, -0.484, 0.01066],
  [1084, 11.86, 0.01172, -0.485, 0.0111],
  [1108, 12.34, 0.01123, -0.452, 0.01148],
  [1138, 12.76, 0.01046, -0.389, 0.01157],
]
function fit([x, y, z], parts) {
  const row = sections.findIndex((s) => y <= s[0])
  const a = sections[row - 1],
    b = sections[row]
  const [, height, width, center, depth] = a.map((v, i) => mix(v, b[i], (y - a[0]) / (b[0] - a[0])))
  const side = parts.includes(14) ? -1 : parts.includes(15) ? 1 : Math.sign(x)
  let px = x * width,
    pz = center + z * depth
  // Round each leg opening around its own thigh. Allow the scallops
  // outside this envelope to retain the original simulated folds.
  const dx = px - side * 0.995,
    dz = pz + 0.362
  const d = Math.hypot(dx / 0.954, dz / 1.034)
  const extra = Math.max(0, 1 / Math.max(0.1, d) - 1) * ease(10.86, 10.04, height)
  px += dx * extra
  pz += dz * extra
  // Reserve volume at the front through flexion of the two hips.
  pz +=
    0.174 *
    ease(0.02, 0.49, pz) *
    ease(10.18, 11.37, height) *
    ease(12.85, 12.09, height) *
    ease(1.8, 0.74, Math.abs(px))
  const outer = ease(0.58, 1.02, Math.abs(px)) * ease(2.06, 1.61, Math.abs(px))
  const rise = ease(9.95, 10.63, height) * ease(12.4, 11.92, height)
  pz += 0.23 * outer * rise * ease(-0.23, 0.29, pz)
  const seat = ease(10.32, 11.22, height) * ease(12.08, 11.59, height)
  pz -= 0.064 * seat * ease(-0.65, -1.36, pz) * ease(1.68, 1.16, Math.abs(px))
  // Tuck the waistband beneath the original fitted skirt panels.
  const waist = ease(11.73, 12.28, height)
  px *= 1 - 0.064 * waist * ease(0.52, -0.33, pz)
  pz += 0.11 * waist * ease(-0.43, -1.44, pz)
  px *=
    1 +
    0.044 *
      ease(10.22, 10.87, height) *
      ease(12.13, 11.67, height) *
      ease(-0.49, 0.21, pz) *
      ease(1.12, 1.6, Math.abs(px))
  const elastic = parts.some((i) => i >= 14) && parts.some((i) => i < 14)
  if (elastic) {
    const shrink = 1 / Math.hypot(dx / 0.81, dz / 0.85)
    px = side * 0.995 + dx * shrink
    pz = -0.362 + dz * shrink
  }
  const cuff = parts.some((i) => [2, 5, 9, 12, 14, 15].includes(i))
  const leg = cuff
    ? 1
    : ease(11.98, 10.65, height) * mix(ease(11.27, 10.27, height), 1, ease(0.05, 0.9, Math.abs(px)))
  const left = cuff ? (side > 0 ? 1 : 0) : ease(-0.38, 0.38, px)
  const l = Math.round(255 * leg * left),
    r = Math.round(255 * leg) - l
  const seam = parts.length > 1 ? 255 : 0
  return { p: [px, height, pz], l, r, seam }
}

// Use edge distance, not height, to let the ruffles flutter up to their
// free edges while keeping every stitched point still relative to its cuff.
const edges = positions.map(() => new Set())
for (let i = 0; i < index.length; i += 3)
  for (let j = 0; j < 3; j++) {
    const u = index[i + j],
      v = index[i + ((j + 1) % 3)]
    edges[u].add(v)
    edges[v].add(u)
  }
const sewn = panels.map((parts) => parts.some((p) => p < 14))
let flutter = sewn.map((f) => (f ? 0 : 1))
for (let n = 0; n < 10; n++) {
  flutter = flutter.map((v, i) => {
    if (sewn[i]) return 0
    let sum = 0
    for (const j of edges[i]) sum += flutter[j]
    return sum / edges[i].size
  })
}
const bytes = Buffer.alloc(positions.length * 10 + index.length * 2)
for (const [i, pos] of positions.entries()) {
  const { p, l, r, seam } = fit(pos, panels[i])
  p.forEach((value, k) => bytes.writeInt16LE(Math.round(value * 2000), 6 * i + 2 * k))
  bytes.set([l, r, seam, Math.round(flutter[i] * 255)], positions.length * 6 + i * 4)
}
let last = 0
for (const [i, id] of index.entries()) {
  bytes.writeInt16LE(id - last, positions.length * 10 + 2 * i)
  last = id
}
const data = gzipSync(bytes, { level: 9 }).toString('base64')
writeFileSync(
  join(__dirname, '../src/bloomers.json'),
  JSON.stringify({ vertices: positions.length, data }) + '\n',
)
console.log('16 panels,', positions.length, 'vertices,', index.length / 3, 'triangles,', data.length, 'bytes')
