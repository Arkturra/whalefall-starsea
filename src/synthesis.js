import { call } from './song.js'
// Transfer generated samples instead of blocking the animation loop.
for (let index = 0; index < 3; index++) {
  const channels = call(24000, index)
  self.postMessage(
    { index, channels },
    channels.map((x) => x.buffer),
  )
}
self.close()
