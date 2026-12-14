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
test('lining stays closed and clear of both legs during wide kicks and turns', async () => {
  const { T, V } = await import('../src/math.js')
  const { clothSolver } = await import('../src/current.js')
  const { createLining, rows, hemRow, sectors, clearance } = await import('../src/lining.js')
  const rig = full.bones.map(({ pos, parent }) => {
    const b = new T.Bone()
    b.position.fromArray(pos)
    if (parent >= 0) b.position.sub(V(...full.bones[parent].pos))
    return b
  })
  const solve = clothSolver(rig, full.bones),
    lining = createLining(full.bones)
  const { position: p } = lining.geometry.attributes,
    stride = sectors + 1
  const at = (i) => V().fromBufferAttribute(p, i)
  const centerZ = full.bones[67].pos[2]
  const heights = []
  for (let i = 0; i < 108; i++) {
    const t = i / 18,
      beat = t * 3.8,
      kick = (1 - Math.cos(beat)) * 0.5
    for (const index of [67, 76]) {
      const side = index === 67 ? 1 : -1
      rig[index].rotation.set(
        i < 54 ? -0.39 * kick : 0.23 * side * Math.sin(beat * 2) - 0.06,
        0.1 * side * kick,
        side * (0.06 + 0.2 * kick),
      )
      rig[index + 1].rotation.x = i < 54 ? 0.09 + 0.96 * kick : 0.31 + 0.24 * side * Math.sin(beat * 2 - 1)
    }
    const wake = {
      lift: 0.59 * Math.cos(t),
      drift: 1.18 * Math.sin(t * 2),
      fast: i < 54 ? 0.51 : 1,
      drag: 1.7 * t,
    }
    const { cloth, legs } = solve(t, 1 / 18, wake)
    lining.update(t, wake, cloth, legs)
    assert.ok(p.array.every(Number.isFinite))
    for (let row = 0; row <= rows; row++) {
      const start = row * stride
      assert.ok(at(start).equals(at(start + sectors)), 'open seam')
      if (row < 3) continue
      for (let col = 0; col < sectors; col++) {
        const a = at(start + col)
        const r = Math.hypot(a.x, a.z - centerZ),
          nx = a.x / r,
          nz = (a.z - centerZ) / r
        assert.ok(r >= 1.039, 'collapsed inner ring')
        assert.ok(
          a.x * nx + a.z * nz >= clearance(legs, a.y, nx, nz) - 0.001,
          'inner ring inside leg envelope at frame ' + i + ', row ' + row + ', sector ' + col,
        )
      }
    }
    for (let panel = 0; panel < 16; panel++)
      for (let j = 1; j < 14; j++)
        assert.ok(cloth(panel, j - 1).y - cloth(panel, j).y >= 0.199, 'inverted outer skirt')
    heights.push(at(hemRow * stride).y)
  }
  assert.ok(Math.max(...heights) - Math.min(...heights) > 0.22, 'hem should move')
  // Weld the UV seam for topology checks. Only the waist and two
  // fitted leg openings may be boundary edges.
  const welded = (i) => (i < stride * (rows + 1) && i % stride === sectors ? i - sectors : i)
  const counts = new Map(),
    idx = lining.geometry.index.array
  for (let i = 0; i < idx.length; i += 3)
    for (let j = 0; j < 3; j++) {
      const a = welded(idx[i + j]),
        b = welded(idx[i + ((j + 1) % 3)])
      const key = Math.min(a, b) * p.count + Math.max(a, b)
      counts.set(key, (counts.get(key) || 0) + 1)
    }
  assert.ok([...counts.values()].every((n) => n === 1 || n === 2))
  assert.equal([...counts.values()].filter((n) => n === 1).length, sectors + 2 * (sectors / 2 + 16))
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
