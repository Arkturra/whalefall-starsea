// Model files are immutable at their versioned URLs. A retry skips the HTTP
// cache so that a truncated response can never trap a visitor on reload.
async function download(url, size, hash, fresh, signal, progress, idleMs, cache = 'force-cache') {
  const request = new AbortController()
  const abort = () => request.abort()
  if (signal.aborted) throw Error('STOP')
  signal.addEventListener('abort', abort)
  let timer = setTimeout(abort, idleMs)
  try {
    const response = await fetch(url, {
      signal: request.signal,
      cache: fresh ? 'reload' : cache,
      referrerPolicy: 'no-referrer',
      credentials: 'same-origin',
    })
    if (!response.ok) throw Error(response.status === 404 ? 'MISSING' : 'NET')
    let bytes
    if (response.body?.getReader) {
      const reader = response.body.getReader()
      bytes = new Uint8Array(size)
      let position = 0
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        if (position + value.length > size) throw Error('DATA')
        bytes.set(value, position)
        position += value.length
        // A slow but active download should be allowed to finish.
        clearTimeout(timer)
        timer = setTimeout(abort, idleMs)
        progress(position)
      }
      if (position !== size) throw Error('DATA')
    } else {
      bytes = new Uint8Array(await response.arrayBuffer())
      if (bytes.length !== size) throw Error('DATA')
      progress(bytes.length)
    }
    if (globalThis.crypto?.subtle) {
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
      const tag = Array.from(digest.subarray(0, hash.length / 2), (v) =>
        v.toString(16).padStart(2, '0'),
      ).join('')
      if (tag !== hash) throw Error('DATA')
    }
    return bytes
  } catch (error) {
    request.abort()
    throw error
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
  }
}

export async function readParts(parts, signal, progress, idleMs = 12000) {
  const offsets = []
  let total = 0
  for (const part of parts) {
    offsets.push(total)
    total += part.size
  }
  const output = new Uint8Array(total)
  const received = new Array(parts.length).fill(0)
  const batch = new AbortController()
  const stop = () => batch.abort()
  if (signal.aborted) throw Error('STOP')
  signal.addEventListener('abort', stop)
  let next = 0
  async function worker() {
    while (next < parts.length && !batch.signal.aborted) {
      const i = next++
      const { url, hash, size } = parts[i]
      function report(count, retry = false) {
        received[i] = Math.max(received[i], count)
        progress(received.reduce((a, b) => a + b, 0) / total, retry)
      }
      for (let attempt = 0; ; attempt++) {
        try {
          const path = attempt === 2 ? url : url + '?v=' + hash
          const bytes = await download(path, size, hash, !!attempt, batch.signal, report, idleMs)
          output.set(bytes, offsets[i])
          break
        } catch (e) {
          if (batch.signal.aborted || attempt >= 2 || e.message === 'MISSING') throw e
          report(0, true)
          await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)))
        }
      }
    }
  }
  try {
    await Promise.all(Array.from({ length: Math.min(3, parts.length) }, worker))
    if (signal.aborted) throw Error('STOP')
    return output
  } finally {
    stop()
    signal.removeEventListener('abort', stop)
  }
}

export async function readFull(url, size, hash, signal, progress) {
  const bytes = await download(url, size, hash, false, signal, (n) => progress(n / size), 9000)
  return JSON.parse(new TextDecoder().decode(bytes))
}

// The public mirrors are pinned to the exact same binary as the Pages site.
// Do not contact them from other deployments or without SHA-256 support.
export function modelRoutes({ url, hash }, host) {
  const routes = [url]
  if (
    host === 'arkturra.github.io' &&
    globalThis.crypto?.subtle &&
    hash === 'd0227ee32c1c3020fd684fba847a0d6ebde06ed8db7c487dcb19493078c8a8eb'
  ) {
    const commit = 'abe548b9b098e38b4a6981d28ded6945f229048f'
    const file = url.slice(1)
    routes.push(
      'https://raw.githubusercontent.com/Arkturra/whalefall-starsea/' + commit + file,
      'https://cdn.jsdelivr.net/gh/Arkturra/whalefall-starsea@' + commit + file,
    )
  }
  return routes
}

// A trickle of bytes can keep a stalled transfer alive for minutes. Bound
// that wait by checking the fraction delivered, as well as idle time.
export function readCompact({ size, hash }, routes, signal, progress, delay = 2400) {
  return new Promise((resolve, reject) => {
    const group = new AbortController()
    let next = 0,
      active = 0
    const received = new Array(routes.length).fill(0)
    const timers = []
    function finish(error, bytes) {
      if (group.signal.aborted) return
      for (const timer of timers) clearTimeout(timer)
      signal.removeEventListener('abort', stop)
      group.abort()
      if (error) reject(error)
      else resolve(bytes)
    }
    const stop = () => finish(Error('STOP'))
    if (signal.aborted) return stop()
    signal.addEventListener('abort', stop)
    function start() {
      if (next >= routes.length || group.signal.aborted) return
      const index = next++
      const url = routes[index]
      active++
      const report = (n) => {
        received[index] = n / size
        progress(Math.max(...received), next > 1)
      }
      report(0)
      download(url, size, hash, false, group.signal, report, 11000).then(
        (bytes) => finish(null, bytes),
        (err) => {
          active--
          received[index] = 0
          if (group.signal.aborted) return
          if (next < routes.length && (!active || index === next - 1)) start()
          else if (!active) finish(err)
        },
      )
    }
    for (const [time, threshold] of [
      [1, 0.2],
      [2.5, 0.6],
      [4.5, 0.93],
      [6, 1],
    ]) {
      timers.push(
        setTimeout(() => {
          if (Math.max(...received) < threshold) start()
        }, delay * time),
      )
    }
    start()
  })
}
