import { renderTrack } from './track.js'

self.onmessage = ({ data }) => {
  const bytes = renderTrack(data)
  self.postMessage(bytes, [bytes])
}
