import { state as S } from './core.js'
// A single playback graph at the output device's own rate. Decode ahead of
// time so the first touch, a repeated call and a loop never run synthesis.
const files = __TRACKS__,
  levels = { whales: 0.55, waves: 0.32 }
const cache = new Map(),
  loading = new Map(),
  gains = {}
export let audible = true
let ctx,
  mix,
  pressure,
  meter,
  samples,
  playing,
  ocean,
  pending = false,
  nextVoice = 0,
  playAt = Infinity,
  oldDepth = -1,
  stopped = false,
  lastAnalysis = -1,
  level = 0

// Network-independent playback. Each task transfers a finished buffer to
// the main thread and exits. Restricted or slow workers fall back to PCM.
function renderLocal(name) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([__AUDIO_WORKER__], { type: 'text/javascript' }))
    let worker, timer
    function done(bytes) {
      clearTimeout(timer)
      worker?.terminate()
      URL.revokeObjectURL(url)
      if (bytes) resolve(bytes)
      else reject(Error('Audio worker unavailable'))
    }
    try {
      worker = new Worker(url)
      worker.onmessage = (event) => done(event.data)
      worker.onerror = (event) => {
        event.preventDefault()
        done()
      }
      timer = setTimeout(() => done(), 7000)
      worker.postMessage(name)
    } catch {
      done()
    }
  })
}

export function locked() {
  return audible && ctx?.state !== 'running'
}
export function unlock() {
  if (ctx && locked() && !document.hidden && !stopped) {
    ctx.resume().catch(() => {})
  }
}
export function amplitude() {
  if (!audible || !meter || !meter.getFloatTimeDomainData || ctx.state !== 'running') return 0
  if (ctx.currentTime - lastAnalysis < 1 / 30) return level
  lastAnalysis = ctx.currentTime
  meter.getFloatTimeDomainData(samples)
  let sum = 0
  for (const s of samples) sum += s * s
  level = Math.min(1, Math.sqrt(sum / samples.length) * 11)
  return level
}
function target(param, value, tau) {
  const t = ctx.currentTime
  // setTargetAtTime uses the current interpolated gain at its start time.
  param.cancelScheduledValues(t)
  param.setTargetAtTime(value, t, tau)
}
function fade() {
  if (!ctx) return
  const on = audible && !document.hidden && !stopped
  target(mix.gain, on ? 0.72 : 0, on ? 0.16 : 0.034)
}
export function configure(key, value) {
  levels[key] = Math.min(1, Math.max(0, value / 100))
  if (ctx) target(gains[key].gain, levels[key], 0.055)
}
async function pcm(name) {
  const tag = document.getElementById('pcm-' + name)
  if (tag) {
    const raw = atob(tag.textContent)
    const bytes = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
    return bytes.buffer
  }
  try {
    return await renderLocal(name)
  } catch {
    // The original pre-rendered WAVs are also available on static hosts.
  }
  const controller = new AbortController()
  const time = setTimeout(() => controller.abort(), 30000)
  try {
    const response = await fetch(files[name], { signal: controller.signal })
    if (!response.ok) throw Error('Audio ' + response.status)
    return await response.arrayBuffer()
  } finally {
    clearTimeout(time)
  }
}
function loadTrack(name) {
  if (cache.has(name)) return Promise.resolve(cache.get(name))
  if (loading.has(name)) return loading.get(name)
  const job = pcm(name)
    .then((raw) => ctx.decodeAudioData(raw))
    .then((buf) => {
      cache.set(name, buf)
      document.getElementById('pcm-' + name)?.remove()
      return buf
    })
    .finally(() => loading.delete(name))
  loading.set(name, job)
  return job
}
function beginOcean(buffer) {
  if (ocean || stopped) return
  const source = ctx.createBufferSource(),
    attack = ctx.createGain()
  source.buffer = buffer
  source.loop = true
  source.loopStart = 0.25
  source.loopEnd = 15.25
  const at = ctx.currentTime + 0.08
  attack.gain.value = 0
  attack.gain.setTargetAtTime(1, at, 0.34)
  source.connect(attack).connect(pressure)
  source.start(at, source.loopStart)
  ocean = source
}
function prepare(name, retries = 1) {
  if (stopped) return
  loadTrack(name)
    .then((buf) => {
      if (stopped) return
      if (name === 'ocean') beginOcean(buf)
      else {
        if (playAt === Infinity) playAt = ctx.currentTime + 1.55
        if (pending && audible && ctx.state === 'running') voice(true)
      }
    })
    .catch((error) => {
      if (stopped) return
      if (retries) setTimeout(() => prepare(name, retries - 1), 1400)
      else console.warn('音轨未能载入', name, error)
    })
}
function start() {
  const Audio = window.AudioContext || window.webkitAudioContext
  try {
    ctx = window.dive.earlyAudio || new Audio({ latencyHint: 'playback' })
    window.dive.earlyAudio = null
  } catch {
    ctx = new Audio()
  }
  mix = ctx.createGain()
  mix.gain.value = 0
  for (const key in levels) {
    const channel = (gains[key] = ctx.createGain())
    channel.gain.value = levels[key]
    channel.connect(mix)
  }
  // Retain ample peak headroom even when both sliders are at 100%.
  meter = ctx.createAnalyser()
  meter.fftSize = 512
  samples = new Float32Array(meter.fftSize)
  mix.connect(meter).connect(ctx.destination)
  pressure = ctx.createBiquadFilter()
  pressure.type = 'lowpass'
  pressure.frequency.value = 590
  pressure.Q.value = -3
  const rumble = ctx.createBiquadFilter()
  rumble.type = 'highpass'
  rumble.frequency.value = 52
  rumble.Q.value = -3
  pressure.connect(rumble).connect(gains.waves)
  ctx.onstatechange = () => {
    if (ctx.state === 'running') {
      fade()
      if (pending && audible) voice(true)
    }
    document.dispatchEvent(new Event('soundstate'))
  }
  document.addEventListener('visibilitychange', () => {
    fade()
    if (!document.hidden) unlock()
  })
  document.addEventListener(
    'stoptide',
    () => {
      stopped = true
      fade()
    },
    { once: true },
  )
  prepare('ocean')
  prepare('call0')
  // Keep later calls off the startup download path.
  setTimeout(() => prepare('call1'), 7500)
  setTimeout(() => prepare('call2'), 16000)
}
export function audio(on) {
  if (stopped) return
  if (!ctx && on) {
    try {
      start()
    } catch {
      ctx?.close?.().catch(() => {})
      ctx = null
      audible = false
      return
    }
  }
  audible = on
  if (!on) pending = false
  if (on) unlock()
  fade()
}
function voice(boost) {
  if (!ctx || !audible || stopped) return
  if (ctx.state !== 'running' || document.hidden) {
    pending = boost
    return
  }
  const i = nextVoice % 3
  const buffer = cache.get('call' + i) || cache.get('call0') || cache.get('call1') || cache.get('call2')
  if (!buffer) {
    pending = boost
    if (boost) prepare('call0')
    return
  }
  pending = false
  nextVoice++
  const src = ctx.createBufferSource(),
    env = ctx.createGain(),
    at = ctx.currentTime + 0.065
  src.buffer = buffer
  src.connect(env).connect(gains.whales)
  env.gain.value = 0
  env.gain.setTargetAtTime(boost ? 1.06 : 0.86, at, 0.042)
  if (playing) {
    const previous = playing
    previous.env.gain.setTargetAtTime(0, at, 0.076)
    // Leave more than ten time constants before the actual stop.
    previous.src.stop(at + 0.84)
  }
  src.start(at)
  playing = { src, env }
  src.onended = () => {
    if (playing?.src === src) playing = null
    src.disconnect()
    env.disconnect()
  }
  playAt = at + 22 + Math.random() * 8
}
export function sing() {
  if (!audible) audio(true)
  if (ctx) voice(true)
}
export function ambience() {
  if (!ctx || !audible || ctx.state !== 'running' || document.hidden || stopped) return
  if (ctx.currentTime >= playAt) voice(false)
  if (Math.abs(oldDepth - S.depth) > 0.003) {
    oldDepth = S.depth
    target(pressure.frequency, 735 - 500 * S.depth, 0.44)
  }
}
