import { deepNoise, call } from './song.js'

const rate = 24000
// Supply the native audio resampler with the same neighbours at the two ends
// of the loop. The player skips this padding when it wraps.
function padLoop(samples) {
  const trim = rate / 4
  const out = new Float32Array(samples.length + trim * 2)
  out.set(samples.subarray(-trim))
  out.set(samples, trim)
  out.set(samples.subarray(0, trim), trim + samples.length)
  return out
}

// Generate the exact stereo WAV used by the offline edition. This only runs
// at build time or in a dedicated worker, never inside the animation loop.
export function renderTrack(name) {
  const channels = name === 'ocean' ? deepNoise(rate).map(padLoop) : call(rate, Number(name.slice(-1)))
  const n = channels[0].length
  const bytes = new ArrayBuffer(44 + n * 4)
  const pcm = new DataView(bytes)
  function label(index, s) {
    for (let i = 0; i < s.length; i++) pcm.setUint8(index + i, s.charCodeAt(i))
  }
  label(0, 'RIFF')
  pcm.setUint32(4, bytes.byteLength - 8, true)
  label(8, 'WAVEfmt ')
  pcm.setUint32(16, 16, true)
  pcm.setUint16(20, 1, true)
  pcm.setUint16(22, 2, true)
  pcm.setUint32(24, rate, true)
  pcm.setUint32(28, rate * 4, true)
  pcm.setUint16(32, 4, true)
  pcm.setUint16(34, 16, true)
  label(36, 'data')
  pcm.setUint32(40, n * 4, true)
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 2; c++) {
      const sample = channels[c][i]
      if (!Number.isFinite(sample) || Math.abs(sample) >= 1) throw Error('Invalid audio sample')
      pcm.setInt16(44 + 4 * i + c * 2, Math.round(sample * 32767), true)
    }
  }
  return bytes
}
