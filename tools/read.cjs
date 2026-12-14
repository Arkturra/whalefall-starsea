const fs = require('fs'),
  path = require('path')
if (!process.argv[2]) throw Error('Pass the path of your local PMX as the first argument')
const src = path.resolve(process.argv[2])
let data = fs.readFileSync(src),
  p = 4
let i = () => data.readInt32LE((p += 4) - 4),
  f = () => data.readFloatLE((p += 4) - 4),
  b = () => data[p++],
  u = () => data.readUInt16LE((p += 2) - 2),
  s = () => data.readInt16LE((p += 2) - 2),
  ar = (n, t = f) => Array.from({ length: n }, t),
  v = () => ar(3)
let ver = f(),
  [enc, uvN, vi, ti, mi, bi, oi, ri] = ar(b(), b)
let str = () => {
    let n = i()
    return data.toString(enc ? 'utf8' : 'utf16le', p, (p += n))
  },
  idx = (t) => (t == 1 ? data.readInt8(p++) : t == 2 ? s() : i()),
  B = () => idx(bi),
  V = () => (vi == 1 ? b() : vi == 2 ? u() : i())
const info = [str(), str(), str(), str()]
const count = i(),
  pos = [],
  norm = [],
  uv = [],
  ind = [],
  w = []
for (let j = 0; j < count; j++) {
  pos.push(...v())
  norm.push(...v())
  uv.push(f(), f())
  p += uvN * 16
  const kind = b()
  if (!kind) {
    ind.push(B(), 0, 0, 0)
    w.push(1, 0, 0, 0)
  } else if (kind == 1 || kind == 3) {
    ind.push(B(), B(), 0, 0)
    let a = f()
    w.push(a, 1 - a, 0, 0)
    if (kind == 3) p += 36
  } else if (kind == 2 || kind == 4) {
    ind.push(...ar(4, B))
    w.push(...ar(4))
  } else throw Error(kind)
  p += 4
}
const ix = ar(i(), V),
  tex = ar(i(), str),
  mats = ar(i(), () => {
    let name = str(),
      en = str(),
      col = ar(4),
      spec = v(),
      shine = f(),
      amb = v(),
      flag = b(),
      edge = ar(5),
      tx = idx(ti),
      env = idx(ti),
      mode = b(),
      toon = b() ? b() : idx(ti),
      memo = str(),
      size = i()
    return { name, col, flag, tx, size }
  })
const bones = ar(i(), (_, j) => {
  const name = str(),
    en = str(),
    pos = v(),
    parent = B(),
    layer = i(),
    flag = u()
  const end = flag & 1 ? B() : v()
  let grant
  if (flag & 768) grant = [B(), f(), flag & 768]
  if (flag & 1024) p += 12
  if (flag & 2048) p += 24
  if (flag & 8192) p += 4
  if (flag & 32) {
    B()
    p += 8
    ar(i(), () => {
      B()
      if (b()) p += 24
    })
  }
  return { name, pos, parent, end, grant }
})
const morph = ar(i(), () => {
  let name = str(),
    en = str(),
    cat = b(),
    kind = b(),
    n = i(),
    vals = []
  for (let j = 0; j < n; j++) {
    if (kind == 1) vals.push(V(), ...v())
    else
      p += [oi + 4, 0, bi + 28, vi + 16, vi + 16, vi + 16, vi + 16, vi + 16, mi + 113, oi + 4, ri + 25][
        kind
      ]
  }
  return { name, kind, n, vals }
})
console.log({ ver, info, count, indices: ix.length, bones: bones.length, tex }, mats)
console.log(morph.map(({ name, kind, n }, j) => j + ':' + name + '/' + kind + '/' + n).join(' '))
fs.writeFileSync(
  'bones.txt',
  bones
    .map(
      ({ name, pos, parent, end, grant }, j) =>
        j +
        ' ' +
        name +
        ' ' +
        pos.map((x) => x.toFixed(2)).join(' ') +
        ' p' +
        parent +
        (grant ? ' g' + grant : ''),
    )
    .join('\n'),
)
module.exports = { pos, norm, uv, ind, w, ix, tex, mats, bones, morph, info, src }
