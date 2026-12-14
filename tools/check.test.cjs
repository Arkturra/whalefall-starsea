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
const files = ['assets/asset.json']
const model = (f) => JSON.parse(gunzipSync(Buffer.from(JSON.parse(read(f)).data, 'base64')))
const [full] = files.map(model)
test('web entry is self-contained except for same-origin model, images and audio', () => {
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
test('one full-detail asset, old loading screen, edge antialiasing', () => {
  assert.equal(full.bones.length, 688)
  assert.equal(full.morph.length, 4)
  assert.equal(Buffer.from(full.ix, 'base64').length / 12, 198227)
  assert.ok(web.includes('正在潜入鲸落星海') && web.includes('c=smoothEdge(v,c);'))
  assert.ok(web.includes('<div class="loader">✦</div>') && web.includes('id="hint" hidden'))
  assert.doesNotMatch(web, /assets\/lite\.json|quality=lite|流畅模式|id="splash"|id="rail"/)
})
for (const f of files)
  test(f + ' contains a consistent rig and ten working textures', async () => {
    const g = full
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
      assert.ok(meta.width >= 1024)
    }
  })

test('baked tracks are stereo PCM with headroom and matching loop pads', () => {
  for (const name of ['ocean', 'call0', 'call1', 'call2']) {
    const file = 'assets/' + name + '.wav'
    const wav = fs.readFileSync(path.join(__dirname, '..', file))
    const rev = createHash('sha256').update(wav).digest('hex').slice(0, 12)
    assert.ok(web.includes(file + '?v=' + rev))
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF')
    assert.equal(wav.readUInt32LE(40), wav.length - 44)
    assert.equal(wav.readUInt16LE(22), 2)
    assert.equal(wav.readUInt32LE(24), 24000)
    const data = wav.subarray(44)
    const samples = new Int16Array(data.buffer, data.byteOffset, data.length / 2)
    let peak = 0
    for (const v of samples) peak = Math.max(peak, Math.abs(v))
    assert.ok(peak > 3000 && peak < 24000)
    if (name === 'ocean') {
      const pad = 24000,
        loop = 15 * 24000 * 4
      assert.ok(data.subarray(0, pad * 2).equals(data.subarray(loop, loop + pad * 2)))
    } else {
      for (const v of [samples[0], samples[1], samples.at(-2), samples.at(-1)]) assert.equal(v, 0)
    }
  }
})
