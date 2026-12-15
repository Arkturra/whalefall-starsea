const { gunzipSync } = require('node:zlib')
const { gzipSync } = require('fflate')

// Delta code each coordinate independently, preserving every bit. Group
// equal significance bytes together so runs of small changes compress well.
function planes(b64, Type, stride, width = Type.BYTES_PER_ELEMENT) {
  const input = Buffer.from(b64, 'base64')
  const v = new Type(input.buffer, input.byteOffset, input.length / Type.BYTES_PER_ELEMENT)
  const out = Buffer.alloc(v.length * width)
  const shift = 32 - Type.BYTES_PER_ELEMENT * 8
  const rows = v.length / stride
  for (let i = 0; i < v.length; i++) {
    const diff = ((v[i] - (i < stride ? 0 : v[i - stride])) << shift) >> shift
    const delta = (diff << 1) ^ (diff >> 31)
    if (width < 4 && delta >>> (width * 8)) throw Error('Model delta out of range')
    const offset = rows * (i % stride) + Math.floor(i / stride)
    for (let b = 0; b < width; b++) out[offset + b * v.length] = delta >>> (8 * b)
  }
  return out
}

module.exports = function compact(asset) {
  const { pos, norm, uv, ind, w, ix, mats, bones, morph } = JSON.parse(
    gunzipSync(Buffer.from(asset.data, 'base64')),
  )
  const images = asset.images.map((url) => Buffer.from(url.split(',')[1], 'base64'))
  const metadata = Buffer.from(
    JSON.stringify({
      verts: Buffer.byteLength(pos, 'base64') / 6,
      indices: Buffer.byteLength(ix, 'base64') / 4,
      images: images.map((b) => b.length),
      mats,
      bones,
      morph,
    }),
  )
  const length = Buffer.alloc(4)
  length.writeUInt32LE(metadata.length)
  const data = gzipSync(
    Buffer.concat([
      length,
      metadata,
      planes(pos, Int16Array, 3),
      planes(norm, Int8Array, 3),
      planes(uv, Uint16Array, 2),
      Buffer.from(ind, 'base64'),
      Buffer.from(w, 'base64'),
      planes(ix, Uint32Array, 1, 3),
    ]),
    { level: 9, mtime: 0 },
  )
  const header = Buffer.alloc(8)
  header.write('WFS1')
  header.writeUInt32LE(data.length, 4)
  return Buffer.concat([header, data, ...images])
}
