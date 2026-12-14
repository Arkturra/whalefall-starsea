// Bake the original soundscape once, never in the render loop.
const rate = 24000
function encode(channels) {
  const n = channels[0].length
  const pcm = Buffer.alloc(44 + n * 4)
  pcm.write('RIFF')
  pcm.writeUInt32LE(pcm.length - 8, 4)
  pcm.write('WAVEfmt ', 8)
  pcm.writeUInt32LE(16, 16)
  pcm.writeUInt16LE(1, 20)
  pcm.writeUInt16LE(2, 22)
  pcm.writeUInt32LE(rate, 24)
  pcm.writeUInt32LE(rate * 4, 28)
  pcm.writeUInt16LE(4, 32)
  pcm.writeUInt16LE(16, 34)
  pcm.write('data', 36)
  pcm.writeUInt32LE(n * 4, 40)
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 2; c++) {
      const sample = channels[c][i]
      if (!Number.isFinite(sample) || Math.abs(sample) >= 1) throw Error('Invalid audio sample')
      pcm.writeInt16LE(Math.round(sample * 32767), 44 + 4 * i + c * 2)
    }
  }
  return pcm
}
// Supply identical padding on both sides of the repeat point. This allows
// native rate conversion to use neighbouring samples even at the loop seam.
function padLoop(samples) {
  const trim = rate / 4
  const out = new Float32Array(samples.length + trim * 2)
  out.set(samples.subarray(-trim))
  out.set(samples, trim)
  out.set(samples.subarray(0, trim), trim + samples.length)
  return out
}
module.exports = async () => {
  const { deepNoise, call } = await import('../src/song.js')
  const out = { ocean: encode(deepNoise(rate).map(padLoop)) }
  for (let i = 0; i < 3; i++) out['call' + i] = encode(call(rate, i))
  return out
}
