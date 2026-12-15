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
test('accelerated entry verifies the renderer and preloads the matching original model', () => {
  const page = read('cn/index.html')
  const engine = read('cn/sea.js')
  const sri = 'sha384-' + createHash('sha384').update(engine).digest('base64')
  assert.ok(page.includes(sri))
  assert.ok(page.includes('cdn.jsdmirror.cn/gh/Arkturra/whalefall-starsea@main/cn/sea.js'))
  assert.ok(page.includes('./cn/sea.js?v='))
  assert.ok(Buffer.byteLength(page) < 50000)
  const [, preload] = page.match(/as="fetch"[^>]+href="([^"]+)"/)
  assert.ok(engine.includes(preload))
  const file = 'assets/' + preload.split('/').pop()
  const hash = createHash('sha256').update(fs.readFileSync(path.join(__dirname, '..', file))).digest('hex')
  for (const program of [engine, web]) {
    assert.ok(program.includes(hash))
    assert.ok(program.includes('./' + file))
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
function armRig(T, V) {
  const rig = full.bones.slice(0, 66).map(() => new T.Bone())
  rig.forEach((b, i) => {
    const { parent, pos } = full.bones[i]
    b.position.fromArray(pos)
    if (parent >= 0) {
      b.position.sub(V(...full.bones[parent].pos))
      rig[parent].add(b)
    }
  })
  return rig
}
test('both palms roll with the stroke and keep the wrist close to forearm alignment', async () => {
  const { createStroke } = await import('../src/stroke.js')
  const { T, V } = await import('../src/math.js')
  const rig = armRig(T, V)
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
test('both strokes articulate all thirty finger joints and cup each palm without drift', async () => {
  const { createStroke } = await import('../src/stroke.js')
  const { T, V } = await import('../src/math.js')
  for (const cross of [0, 1]) {
    const rig = armRig(T, V)
    // At full speed the small independent wrist sway is zero.
    const state = { speed: 1, swim: 1, pace: 3.56, nav: true, bank: 0, cross }
    const stroke = createStroke(rig, full.bones, state)
    const wrists = [23, 50]
    const joints = wrists.flatMap((w) => rig.slice(w + 1, w + 16))
    const excursion = joints.map(() => 0)
    const arch = [0, 0]
    const rest = wrists.map((w) => rig[w + 13].position.clone())
    let initial
    for (let tick = -120; tick <= 120; tick++) {
      state.time = 8 + tick / 60
      state.cycle = 4 + tick / 120
      for (const [j, w] of wrists.entries()) {
        stroke(j, state.time * 2.18 + Math.PI * j, state.time, 1 / 60, 0)
        const pos = rig[w + 13].position
        assert.ok(Math.abs(pos.length() - rest[j].length()) < 1e-6)
        arch[j] = Math.max(arch[j], pos.distanceTo(rest[j]))
      }
      if (tick < 0) continue
      if (!cross) {
        // The wrist origins are slightly asymmetric in the PMX bind pose.
        const relative = (w, i) => rig[w + i].getWorldPosition(V()).sub(rig[w].getWorldPosition(V()))
        for (let i = 1; i <= 15; i++) {
          const mirrored = relative(23, i).multiply(V(-1, 1, 1))
          assert.ok(mirrored.distanceTo(relative(50, i)) < 0.001, 'mirrored breaststroke joint ' + i)
        }
      }
      if (!tick) initial = joints.map((b) => b.quaternion.clone())
      joints.forEach((b, i) => {
        const difference = initial[i].angleTo(b.quaternion)
        excursion[i] = Math.max(excursion[i], difference)
        if (tick === 120) assert.ok(difference < 1e-4, 'finger pose repeats after one stroke')
      })
    }
    assert.ok(arch.every((x) => x > 0.02))
    excursion.forEach((angle, i) => assert.ok(angle > 0.05, 'finger joint ' + i + ' moves'))
  }
})
test('the bubble hand gathers, opens on release and follows simulation time', async () => {
  const { createStroke } = await import('../src/stroke.js')
  const { bubbleRelease } = await import('../src/hand.js')
  const { T, V } = await import('../src/math.js')
  const rig = armRig(T, V)
  const state = { speed: 0, swim: 0, pace: 0, nav: false, bank: 0, cycle: 0, cross: 0, bubbleAt: 10 }
  const stroke = createStroke(rig, full.bones, state)
  const bend = () => rig[28].quaternion.angleTo(new T.Quaternion())
  let gathered
  for (let tick = -60; tick <= 60; tick++) {
    state.time = 10 + tick / 100
    stroke(0, state.time * 2.18, state.time, 0.01, 1)
    if (tick === 20) {
      gathered = bend()
      const pose = rig.slice(23, 39).map((b) => b.quaternion.clone())
      stroke(0, state.time * 2.18, state.time, 0, 1)
      pose.forEach((q, i) => assert.ok(q.angleTo(rig[23 + i].quaternion) < 1e-6))
    }
    if (tick === Math.round(100 * bubbleRelease)) assert.ok(bend() < gathered * 0.5)
  }
  assert.ok(gathered > 0.48 && bend() < 0.09)
})
test('single-download model preserves all original attributes, bones and texture bytes', async () => {
  const { expand } = await import('../src/compact.js')
  const compact = require('./compact.cjs')
  const asset = JSON.parse(read(files[0]))
  const packed = compact(asset)
  const hash = createHash('sha256').update(packed).digest('hex').slice(0, 12)
  const url = 'assets/whale-' + hash + '.bin'
  assert.ok(web.includes(url))
  assert.ok(packed.equals(fs.readFileSync(path.join(__dirname, '..', url))))
  assert.ok(packed.length < 3000000)
  const { geo, images } = await expand(packed)
  for (const k of ['pos', 'norm', 'uv', 'ind', 'w', 'ix'])
    assert.ok(Buffer.from(geo[k].buffer).equals(Buffer.from(full[k], 'base64')), k)
  for (const k of ['mats', 'bones', 'morph']) assert.deepEqual(geo[k], full[k])
  assert.equal(images.length, asset.images.length)
  images.forEach((bytes, i) =>
    assert.ok(Buffer.from(bytes).equals(Buffer.from(asset.images[i].split(',')[1], 'base64'))),
  )
  await assert.rejects(expand(packed.subarray(0, packed.length - 1)), /DATA/)
})
test('slow transfers race verified mirrors, fast loads use only the original, and losers stop', async (t) => {
  const { readCompact, modelRoutes } = await import('../src/model.js')
  const [url] = web.match(/\.\/assets\/whale-[0-9a-f]{12}\.bin/)
  const packed = fs.readFileSync(path.join(__dirname, '..', url))
  const asset = { url, size: packed.length, hash: createHash('sha256').update(packed).digest('hex') }
  const routes = modelRoutes(asset, 'arkturra.github.io')
  assert.equal(routes.length, 3)
  assert.deepEqual(modelRoutes(asset, 'self.hosted'), [url])
  const started = []
  let cancelled = false
  const session = new AbortController()
  t.mock.method(globalThis, 'fetch', async (path, options) => {
    started.push(path)
    if (started.length === 1) {
      return new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(packed.subarray(0, 3000))
            options.signal.addEventListener('abort', () => {
              cancelled = true
              controller.error(Error('cancelled'))
            })
          },
        }),
      )
    }
    assert.equal(options.referrerPolicy, 'no-referrer')
    if (path === routes[1]) return new Response(Buffer.alloc(asset.size))
    return new Response(packed)
  })
  assert.ok(packed.equals(await readCompact(asset, routes, session.signal, () => {}, 25)))
  assert.ok(cancelled)
  assert.deepEqual(started, routes)
  assert.ok(packed.equals(await readCompact(asset, routes, session.signal, () => {})))
  assert.deepEqual(started, [...routes, url])
})
test('the deployed chunks reconstruct the full model exactly, including all textures', () => {
  const assets = path.join(__dirname, '..', 'assets')
  const parts = fs
    .readdirSync(assets)
    .filter((f) => /^model-\d+\.bin$/.test(f))
    .sort()
  assert.ok(parts.length > 1)
  const files = parts.map((name) => {
    const bytes = fs.readFileSync(path.join(assets, name))
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
    assert.ok(bytes.length <= 448 * 1024)
    assert.ok(web.includes('assets/' + name) && web.includes(hash))
    return bytes
  })
  assert.ok(gunzipSync(Buffer.concat(files)).equals(fs.readFileSync(path.join(assets, 'asset.json'))))
})
test('only broken parts retry, progress never regresses, and hung requests time out', async (t) => {
  const { readParts } = await import('../src/model.js')
  const expected = Buffer.from('aabbccddeeff')
  const parts = Array.from({ length: 6 }, (_, i) => ({
    url: String(i),
    size: 2,
    hash: createHash('sha256')
      .update(expected.subarray(2 * i, 2 * i + 2))
      .digest('hex')
      .slice(0, 12),
  }))
  const counts = parts.map(() => 0)
  const progress = []
  t.mock.method(globalThis, 'fetch', async (path, { signal }) => {
    const index = Number(path[0])
    if (++counts[index] === 1) {
      if (index === 1) return new Response('b')
      if (index === 2) return new Response('xx')
      if (index === 3) return new Response('', { status: 503 })
      if (index === 4)
        return new Promise((_, reject) => signal.addEventListener('abort', () => reject(Error('timeout'))))
    }
    return new Response(expected.subarray(2 * index, 2 * index + 2))
  })
  const bytes = await readParts(parts, new AbortController().signal, (n) => progress.push(n), 80)
  assert.ok(expected.equals(bytes))
  assert.deepEqual(counts, [1, 2, 2, 2, 2, 1])
  assert.equal(progress.at(-1), 1)
  assert.deepEqual(
    progress,
    [...progress].sort((a, b) => a - b),
  )
})
test('switching to the gallery cancels the batch without starting another request', async (t) => {
  const { readParts } = await import('../src/model.js')
  const session = new AbortController()
  let pending = 0
  t.mock.method(
    globalThis,
    'fetch',
    (_, { signal }) =>
      new Promise((_, reject) => {
        pending++
        signal.addEventListener('abort', () => {
          pending--
          reject(Error('cancelled'))
        })
      }),
  )
  const task = readParts(Array(10).fill({ url: 'part', size: 4, hash: 'abcd' }), session.signal, () => {})
  assert.equal(pending, 3)
  session.abort()
  await assert.rejects(task, /cancelled/)
  assert.equal(pending, 0)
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
test('original v1.2.1 model with edge antialiasing', () => {
  assert.equal(full.bones.length, 688)
  assert.equal(full.morph.length, 4)
  assert.equal(Buffer.from(full.ix, 'base64').length / 12, 198227)
  assert.ok(web.includes('c=smoothEdge(v,c);'))
  assert.doesNotMatch(web, /Bloomers|Starsea lining/i)
  assert.doesNotMatch(web, /assets\/lite\.json|quality=lite|流畅模式|id="splash"|id="rail"/)
})
test('solid ocean loading screen has a progressbar and needs no illustration download', () => {
  assert.match(web, /id="soundings" role="progressbar"/)
  assert.ok(web.includes('id="hint" hidden'))
  assert.match(web, /class="sea-crest"[^>]*><svg/)
  assert.doesNotMatch(web, /__TIDE_|assets\/tide|tide-art|<!--CREST-->/)
  assert.doesNotMatch(read('src/overture.css'), /url\(/)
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

test('worker output matches all offline WAVs with headroom and loop pads', async () => {
  const { renderTrack } = await import('../src/track.js')
  for (const name of ['ocean', 'call0', 'call1', 'call2']) {
    const file = 'assets/' + name + '.wav'
    const wav = fs.readFileSync(path.join(__dirname, '..', file))
    assert.ok(wav.equals(Buffer.from(renderTrack(name))))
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
