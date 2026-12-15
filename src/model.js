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
      const tag = Array.from(digest.subarray(0, 6), (v) => v.toString(16).padStart(2, '0')).join('')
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

// Only request a backup when the main connection goes quiet. A working slow
// connection can keep going while the other route catches up.
export function readCompact({ url, size, hash }, signal, progress) {
  return download(url, size, hash, false, signal, (n) => progress(n / size), 11000, 'default')
}
