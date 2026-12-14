const { pos, norm, ind, w, uv, ix, mats, tex, info, bones, morph, src } = require('./read.cjs')
const fs = require('fs'),
  path = require('path'),
  sharp = require('sharp'),
  z = require('zlib')
const raw = (t, a) => Buffer.from(new t(a).buffer).toString('base64')
;(async () => {
  let images = []
  for (let [j, file] of tex.entries()) {
    let fn = path.join(path.dirname(src), file)
    if (j === 7 && !fs.existsSync(fn))
      fn = path.join(path.dirname(src), 'textures/DS_T_Upper_Stocking.png')
    const size = [2048, 3072, 1536, 1536, 2048, 1024, 2048, 1024, 1536, 1024][j]
    images.push(
      'data:image/webp;base64,' +
        (await sharp(fn).resize(size).webp({ quality: 93 }).toBuffer()).toString('base64'),
    )
  }
  for (let j = 2; j < pos.length; j += 3) {
    pos[j] *= -1
    norm[j] *= -1
  }
  for (let j = 0; j < ix.length; j += 3) [ix[j], ix[j + 2]] = [ix[j + 2], ix[j]]
  bones.forEach((b) => (b.pos[2] *= -1))
  let geo = {
    pos: raw(
      Int16Array,
      pos.map((a) => Math.round(a * 1400)),
    ),
    norm: raw(
      Int8Array,
      norm.map((a) => Math.round(a * 127)),
    ),
    uv: raw(
      Uint16Array,
      uv.map((a) => Math.round(a * 65535)),
    ),
    ind: raw(
      Uint16Array,
      ind.map((a) => Math.max(0, a)),
    ),
    w: raw(
      Uint8Array,
      w.map((a) => Math.round(a * 255)),
    ),
    ix: raw(Uint32Array, ix),
    mats,
    bones,
    morph: [4, 5, 15, 12].map((k) => morph[k].vals),
  }
  fs.writeFileSync(
    path.join(__dirname, '../assets/asset.json'),
    JSON.stringify({
      data: z.gzipSync(JSON.stringify(geo), { level: 9 }).toString('base64'),
      images,
      info,
    }),
  )
})()
