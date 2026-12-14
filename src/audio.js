import { state as S } from './core.js'
import { call, deepNoise } from './song.js'
export let audible = true
let ctx,
  mix,
  pressure,
  meter,
  samples,
  playing,
  playAt = 1.6,
  voiceId = 0
const levels = { whales: 0.55, waves: 0.32 }
const gains = {},
  cache = []
export function locked() {
  return audible && ctx?.state !== 'running'
}
export function unlock() {
  if (ctx && locked()) ctx.resume().catch(() => {})
}
export function amplitude() {
  if (!audible || !meter || !meter.getFloatTimeDomainData) return 0
  meter.getFloatTimeDomainData(samples)
  let s = 0
  for (let v of samples) s += v * v
  return Math.min(1, Math.sqrt(s / samples.length) * 9)
}
function buffer(channels) {
  const b = ctx.createBuffer(2, channels[0].length, 24000)
  channels.forEach((a, i) => b.copyToChannel(a, i))
  return b
}
export function configure(k, v) {
  levels[k] = v / 100
  if (ctx) gains[k].gain.setTargetAtTime(levels[k], ctx.currentTime, 0.07)
}
function start() {
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  ctx.onstatechange = () => document.dispatchEvent(new Event('soundstate'))
  mix = ctx.createGain()
  mix.gain.value = 0
  for (let k in levels) {
    const g = (gains[k] = ctx.createGain())
    g.gain.value = levels[k]
    g.connect(mix)
  }
  let limit = ctx.createDynamicsCompressor()
  limit.threshold.value = -12
  limit.knee.value = 6
  limit.ratio.value = 4
  meter = ctx.createAnalyser()
  meter.fftSize = 1024
  samples = new Float32Array(meter.fftSize)
  mix.connect(limit).connect(meter).connect(ctx.destination)
  pressure = ctx.createBiquadFilter()
  pressure.type = 'lowpass'
  pressure.frequency.value = 590
  pressure.Q.value = -3
  const ocean = ctx.createBufferSource()
  ocean.buffer = buffer(deepNoise(24000))
  ocean.loop = true
  ocean.connect(pressure).connect(gains.waves)
  ocean.start()
  let i = 0
  function prepare() {
    if (!cache[i]) cache[i] = buffer(call(24000, i))
    if (++i < 3) setTimeout(prepare, 630)
  }
  let worker, url
  function fallback() {
    worker?.terminate()
    if (url) URL.revokeObjectURL(url)
    setTimeout(prepare, 520)
  }
  try {
    url = URL.createObjectURL(new Blob([__SYNTH__], { type: 'text/javascript' }))
    worker = new Worker(url)
    worker.onerror = fallback
    worker.onmessage = ({ data }) => {
      if (!cache[data.index]) cache[data.index] = buffer(data.channels)
      if (data.index === 2) URL.revokeObjectURL(url)
    }
  } catch {
    fallback()
  }
}
export function audio(on) {
  if (!ctx)
    try {
      start()
    } catch {
      ctx?.close?.()
      ctx = null
      audible = false
      return
    }
  audible = on
  if (on) unlock()
  mix.gain.setTargetAtTime(on ? 0.83 : 0, ctx.currentTime, on ? 0.38 : 0.058)
}
function voice(boost) {
  const i = voiceId++ % 3,
    src = ctx.createBufferSource(),
    env = ctx.createGain()
  src.buffer = cache[i] ?? (cache[i] = buffer(call(24000, i)))
  const now = ctx.currentTime
  if (playing) {
    playing.env.gain.setTargetAtTime(0, now, 0.2)
    playing.src.stop(now + 1.2)
  }
  src.connect(env).connect(gains.whales)
  env.gain.value = boost ? 1.1 : 0.83
  src.start()
  playing = { src, env }
  src.onended = () => {
    if (playing?.src === src) playing = null
    src.disconnect()
    env.disconnect()
  }
  playAt = now + 22 + Math.random() * 8
}
export function sing() {
  if (!audible) audio(true)
  if (ctx) voice(true)
}
let oldDepth = -1
export function ambience() {
  if (!ctx || !audible || ctx.state !== 'running') return
  if (ctx.currentTime >= playAt) voice(false)
  if (Math.abs(oldDepth - S.depth) > 0.003) {
    oldDepth = S.depth
    pressure.frequency.setTargetAtTime(735 - 500 * S.depth, ctx.currentTime, 0.44)
  }
}
