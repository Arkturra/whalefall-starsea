const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { gunzipSync } = require('node:zlib')
const { createHash } = require('node:crypto')
const vm = require('node:vm')
const path = require('node:path')
const sharp = require('sharp')
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8')
const web = read('index.html')
const files = ['assets/asset.json', 'assets/lite.json']
const model = (f) => JSON.parse(gunzipSync(Buffer.from(JSON.parse(read(f)).data, 'base64')))
const [full, lite] = files.map(model)
test('web entry is self-contained except for same-origin model and images', () => {
  assert.ok(Buffer.byteLength(web) < 1100000)
  assert.doesNotMatch(
    web,
    /localhost|127\.0\.0\.1|[A-Z]:[\\/]Users|<script[^>]*\ssrc=|__FULL__|__LITE__|__SYNTH__|\/\*BOOT\*\//i,
  )
  for (const file of files) {
    const rev = createHash('sha256').update(read(file)).digest('hex').slice(0, 12)
    assert.ok(web.includes(file + '?v=' + rev))
  }
  const blocks = [...web.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  assert.equal(blocks.length, 2)
  for (const [, js] of blocks) new vm.Script(js)
  for (const file of ['THREE-LICENSE.txt', 'FFLATE-LICENSE.txt']) assert.ok(web.includes(read(file)))
})
test('the mobile asset preserves the skeleton, materials and facial morphs', () => {
  assert.equal(full.bones.length, 688)
  assert.deepEqual(lite.bones, full.bones)
  assert.deepEqual(
    lite.mats.map((m) => m.name),
    full.mats.map((m) => m.name),
  )
  assert.deepEqual(
    lite.morph.map((m) => m.length),
    full.morph.map((m) => m.length),
  )
  assert.ok(lite.ix.length < full.ix.length * 0.55)
  assert.ok(Buffer.byteLength(read(files[1])) < 2600000)
})
for (const [k, f] of files.entries())
  test(f + ' contains a consistent rig and ten working textures', async () => {
    const g = k ? lite : full
    const n = Buffer.from(g.pos, 'base64').length / 6
    for (const [key, stride] of [
      ['norm', 3],
      ['uv', 4],
      ['ind', 8],
      ['w', 4],
    ])
      assert.equal(Buffer.from(g[key], 'base64').length, n * stride)
    const idx = new Uint32Array(Uint8Array.from(Buffer.from(g.ix, 'base64')).buffer)
    assert.equal(
      idx.length,
      g.mats.reduce((s, m) => s + m.size, 0),
    )
    assert.ok(idx.every((v) => v < n))
    for (const m of g.morph) for (let i = 0; i < m.length; i += 4) assert.ok(m[i] < n)
    const images = JSON.parse(read(f)).images
    assert.equal(images.length, 10)
    for (const s of images) {
      const meta = await sharp(Buffer.from(s.split(',')[1], 'base64')).metadata()
      assert.equal(meta.format, 'webp')
      if (k) assert.ok(meta.width <= 1024)
    }
  })
