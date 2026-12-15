import { gunzipSync } from 'fflate'

// Native inflation when available, including an offline JS decoder for
// browsers without DecompressionStream.
export async function decompress(bytes) {
  if (typeof DecompressionStream === 'function') {
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
      return new Uint8Array(await new Response(stream).arrayBuffer())
    } catch {}
  }
  return gunzipSync(bytes)
}

export async function expand(bytes) {
  const header = new DataView(bytes.buffer, bytes.byteOffset, 8)
  if (header.getUint32(0) !== 0x57465331) throw Error('DATA')
  let imageStart = 8 + header.getUint32(4, true)
  const data = await decompress(bytes.subarray(8, imageStart))
  let offset = 4 + new DataView(data.buffer, data.byteOffset, 4).getUint32(0, true)
  const { verts, indices, images, mats, bones, morph } = JSON.parse(
    new TextDecoder().decode(data.subarray(4, offset)),
  )
  if (offset + verts * 25 + indices * 3 !== data.length) throw Error('DATA')
  function decode(Type, rows, stride, width = Type.BYTES_PER_ELEMENT) {
    const n = rows * stride
    const out = new Type(n)
    for (let c = 0; c < stride; c++) {
      let v = 0
      for (let i = c; i < n; i += stride) {
        let delta = data[offset]
        if (width >= 2) delta |= data[offset + n] << 8
        if (width >= 3) delta |= data[offset + 2 * n] << 16
        v += (delta >>> 1) ^ -(delta & 1)
        out[i] = v
        offset++
      }
    }
    offset += (width - 1) * n
    return out
  }
  const pos = decode(Int16Array, verts, 3)
  const norm = decode(Int8Array, verts, 3)
  const uv = decode(Uint16Array, verts, 2)
  const ind = new Uint16Array(data.slice(offset, offset + verts * 8).buffer)
  offset += verts * 8
  const w = data.slice(offset, offset + verts * 4)
  offset += verts * 4
  const ix = decode(Uint32Array, indices, 1, 3)
  const textures = images.map((n) => {
    const start = imageStart
    imageStart += n
    return bytes.subarray(start, imageStart)
  })
  if (imageStart !== bytes.length) throw Error('DATA')
  return { geo: { pos, norm, uv, ind, w, ix, mats, bones, morph }, images: textures }
}
