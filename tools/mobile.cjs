// Offline LOD generation. Preserve UV seams, joint weights, all bones and face morphs.
const { MeshoptSimplifier: simplify } = require('meshoptimizer')
const { gzipSync, gunzipSync } = require('node:zlib')
const sharp = require('sharp')
const encoded = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64')
function typed(type, s) {
  const bytes = Buffer.from(s, 'base64')
  return new type(bytes.buffer, bytes.byteOffset, bytes.length / type.BYTES_PER_ELEMENT)
}
async function mobileAsset(source) {
  await simplify.ready
  const geo = JSON.parse(gunzipSync(Buffer.from(source.data, 'base64')))
  const pos = typed(Int16Array, geo.pos),
    norm = typed(Int8Array, geo.norm),
    uv = typed(Uint16Array, geo.uv)
  const joints = typed(Uint16Array, geo.ind),
    weights = typed(Uint8Array, geo.w),
    original = typed(Uint32Array, geo.ix)
  const coords = Float32Array.from(pos, (x) => x / 1400)
  const lock = new Uint8Array(coords.length / 3),
    attrs = new Float32Array(lock.length * 5)
  for (let i = 0; i < lock.length; i++) {
    for (let k = 0; k < 3; k++) attrs[5 * i + k] = norm[i * 3 + k] / 127
    for (let k = 0; k < 2; k++) attrs[5 * i + 3 + k] = uv[i * 2 + k] / 65535
    const j = joints[i * 4]
    if ((j >= 23 && j <= 39) || (j >= 50 && j <= 66)) lock[i] = 1
  }
  // Some mouth morphs also affect vertices in the body material.
  for (const block of geo.morph) for (let i = 0; i < block.length; i += 4) lock[block[i]] = 1
  const ratios = [1, 1, 1, 0.7, 0.37, 0.6, 0, 0.36, 0.41, 0.64, 0.52, 1, 0.54, 0.38, 0.44, 0.55, 0.35, 1]
  let start = 0,
    indices = []
  for (const [i, mat] of geo.mats.entries()) {
    const part = original.subarray(start, start + mat.size)
    start += mat.size
    let out = part
    if (!mat.col[3]) out = []
    else if (ratios[i] < 1) {
      ;[out] = simplify.simplifyWithAttributes(
        part,
        coords,
        3,
        attrs,
        5,
        [0.02, 0.02, 0.02, 0.14, 0.14],
        lock,
        Math.floor((part.length * ratios[i]) / 3) * 3,
        0.008,
        ['LockBorder', 'Sparse'],
      )
    }
    mat.size = out.length
    for (const idx of out) indices.push(idx)
  }
  const ix = Uint32Array.from(indices)
  const [map, total] = simplify.compactMesh(ix)
  for (const [name, src, size] of [
    ['pos', pos, 3],
    ['norm', norm, 3],
    ['uv', uv, 2],
    ['ind', joints, 4],
    ['w', weights, 4],
  ]) {
    const next = new src.constructor(total * size)
    for (let i = 0; i < map.length; i++)
      if (map[i] < total) for (let c = 0; c < size; c++) next[map[i] * size + c] = src[i * size + c]
    geo[name] = encoded(next)
  }
  geo.ix = encoded(ix)
  geo.morph = geo.morph.map((block) => {
    const out = []
    for (let j = 0; j < block.length; j += 4) {
      const v = map[block[j]]
      if (v < total) out.push(v, block[j + 1], block[j + 2], block[j + 3])
    }
    return out
  })
  const images = []
  for (const [i, img] of source.images.entries()) {
    const width = [1024, 1024, 512, 768, 768, 512, 1024, 512, 768, 512][i]
    const bytes = Buffer.from(img.split(',')[1], 'base64')
    const pic = await sharp(bytes)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: i === 0 ? 92 : 85 })
      .toBuffer()
    images.push('data:image/webp;base64,' + pic.toString('base64'))
  }
  console.log('Mobile mesh', total, 'vertices,', ix.length / 3, 'triangles')
  return { ...source, images, data: gzipSync(JSON.stringify(geo), { level: 9 }).toString('base64') }
}
module.exports = mobileAsset
