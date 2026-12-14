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
test('the fitted garment has a continuous waist and two independently skinned ruffles', async () => {
  const { makeBloomers } = await import('../src/bloomers.js')
  const mesh = makeBloomers()
  const { position, normal, skinWeight, skinIndex, trim } = mesh.attributes
  const faces = mesh.index.array
  assert.equal(position.count, 5607)
  assert.equal(faces.length, 10830 * 3)
  assert.ok(normal.array.every(Number.isFinite))
  assert.ok(web.includes(JSON.parse(read('src/bloomers.json')).data))
  const boundary = new Map()
  for (let i = 0; i < faces.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const a = faces[i + k],
        b = faces[i + ((k + 1) % 3)]
      assert.ok(a < position.count && a !== b)
      const key = Math.min(a, b) * position.count + Math.max(a, b)
      if (!boundary.has(key)) boundary.set(key, [a, b])
      else {
        assert.deepEqual(boundary.get(key), [b, a])
        boundary.set(key, null)
      }
    }
  }
  const next = new Map()
  for (const pair of boundary.values())
    if (pair) {
      assert.ok(!next.has(pair[0]))
      next.set(...pair)
    }
  const rings = []
  while (next.size) {
    let start = next.keys().next().value,
      i = start
    const bone = position.getY(i) > 12 ? 4 : position.getX(i) > 0 ? 67 : 76
    let length = 0
    do {
      const slot = bone === 4 ? 0 : bone === 67 ? 1 : 2
      assert.equal(skinIndex.getComponent(i, slot), bone)
      assert.equal(skinWeight.getComponent(i, slot), 1)
      // The last stitch on each split flounce is anchored to the band.
      if (bone !== 4 && !trim.getX(i)) assert.ok(trim.getY(i) > 0)
      const j = next.get(i)
      assert.ok(next.delete(i))
      i = j
      length++
    } while (i !== start)
    rings.push([bone, length])
  }
  assert.deepEqual(
    rings.sort((a, b) => a[0] - b[0]),
    [
      [4, 62],
      [67, 162],
      [76, 162],
    ],
  )
  for (let i = 0; i < position.count; i++) {
    const weight = skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i)
    assert.ok(Math.abs(weight - 1) < 1e-6)
    if (trim.getX(i)) assert.equal(trim.getY(i), 0)
  }
})
test('a stationary touch keeps the current course, even near either edge', async () => {
  const { beginPress, advancePress, movePress, pressCourse } = await import('../src/steering.js')
  const state = { heading: 1.83, height: 0.24 }
  for (const x of [15, 196, 370]) {
    const touch = { pointerType: 'touch', pointerId: 5, clientX: x, clientY: 690 }
    const p = beginPress(touch, 0, 0, 0)
    movePress(p, { ...touch, clientX: x + 6, clientY: 686 }, 130, state, 393)
    advancePress(p, 320, state, 393)
    assert.equal(p.mode, 'swim')
    movePress(p, { ...touch, clientX: x - 9 }, 560, state, 393)
    assert.deepEqual(pressCourse(p, state), { turn: 0, dive: 0 })
    const direction = x > 196 ? -1 : 1
    movePress(p, { ...touch, clientX: x + direction * 91, clientY: 630 }, 800, state, 393)
    const course = pressCourse(p, state)
    assert.ok(course.turn * direction > 0 && course.dive > 0)
    for (const fps of [15, 30, 60, 120]) {
      const s = { ...state }
      let yawRate = 0
      for (let i = 0; i < fps * 6; i++) {
        const { turn, dive } = pressCourse(p, s)
        yawRate += (turn - yawRate) * (1 - Math.exp(-11.5 / fps))
        s.heading += (yawRate * 1.35) / fps
        s.height += (dive * 1.68) / fps
      }
      assert.ok(Math.abs(s.heading - p.targetHeading) < 0.0001)
      assert.ok(Math.abs(s.height - p.targetHeight) < 0.0001)
    }
  }
})
test('dragging before the hold threshold stays in camera orbit', async () => {
  const { beginPress, advancePress, movePress } = await import('../src/steering.js')
  const touch = { pointerType: 'touch', pointerId: 8, clientX: 45, clientY: 40 }
  const p = beginPress(touch, 0, 0, 0)
  movePress(p, { ...touch, clientX: 115 }, 118, {}, 393)
  advancePress(p, 2500, {}, 393)
  assert.equal(p.mode, 'orbit')
})
test('both palms roll with the stroke and keep the wrist close to forearm alignment', async () => {
  const { createStroke } = await import('../src/stroke.js')
  const { T, V } = await import('../src/math.js')
  const rig = full.bones.slice(0, 66).map(() => new T.Bone())
  rig.forEach((b, i) => {
    const { parent, pos } = full.bones[i]
    b.position.fromArray(pos)
    if (parent >= 0) {
      b.position.sub(V(...full.bones[parent].pos))
      rig[parent].add(b)
    }
  })
  const state = { speed: 0.82, swim: 1, pace: 2.85, nav: true, bank: 0 }
  const stroke = createStroke(rig, full.bones, state)
  const position = (i) => rig[i].getWorldPosition(V())
  const direction = (i, j) => position(j).sub(position(i)).normalize()
  for (const style of [0, 1]) {
    state.cross = style
    const normals = [[], []]
    for (let tick = -128; tick < 128; tick++) {
      state.time = 8 + tick / 64
      state.cycle = 4 + tick / 128
      for (let j = 0; j < 2; j++) {
        stroke(j, state.time * 2.18 + Math.PI * j, state.time, 1 / 64, 0)
        if (tick < 0) continue
        const w = 23 + j * 27,
          axis = direction(w, w + 7)
        const normal = axis
          .clone()
          .cross(direction(w + 13, w + 4))
          .normalize()
        if (j) normal.negate()
        assert.ok(axis.angleTo(direction(w - 5, w)) < 0.3)
        if (tick > 0) assert.ok(normal.angleTo(normals[j].at(-1)) < 0.2)
        normals[j].push(normal)
      }
    }
    for (const [j, path] of normals.entries()) {
      const at = (phase) => path[(phase + j * style * 64) % 128]
      assert.ok(at(0).z > 0.85, 'palm flat during glide')
      assert.ok(at(style ? 32 : 48).y < -0.85, 'palm presses back in pull')
      assert.ok(at(style ? 88 : 80).x * (j ? -1 : 1) < -0.52, 'palm turns inward on recovery')
      assert.ok(at(127).angleTo(at(0)) < 0.2, 'smooth cycle seam')
    }
  }
})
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
