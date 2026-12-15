// Keep the offline files and the browser worker on the same PCM encoder.
module.exports = async () => {
  const { renderTrack } = await import('../src/track.js')
  const names = ['ocean', 'call0', 'call1', 'call2']
  return Object.fromEntries(names.map((name) => [name, Buffer.from(renderTrack(name))]))
}
