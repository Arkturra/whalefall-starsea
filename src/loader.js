import { expand, decompress } from './compact.js'
import { readCompact, readParts, readFull, modelRoutes } from './model.js'
const boot = window.dive
const atStage = (text, n) =>
  new Promise((resolve) => {
    boot.stage(text, n)
    requestAnimationFrame(() => setTimeout(resolve, 0))
  })
async function fetchAsset() {
  const embedded = document.getElementById('model')
  if (embedded) {
    const contents = JSON.parse(embedded.textContent)
    embedded.remove()
    return contents
  }
  if (location.protocol === 'file:') throw Error('FILE')
  const session = new AbortController()
  const stop = () => session.abort()
  document.addEventListener('stoptide', stop)
  let shown = 20,
    timer,
    startBackup
  function show(p, text = '正在载入鲸鱼女孩') {
    shown = Math.max(shown, 20 + Math.floor(34 * p))
    if (!session.signal.aborted) boot.stage(text, shown)
  }
  const delayed = new Promise((resolve) => {
    startBackup = resolve
  })
  const routes =
    __FAST_ROUTES__ && globalThis.crypto && globalThis.crypto.subtle
      ? __FAST_ROUTES__
      : modelRoutes(__COMPACT__, location.hostname)
  function restartTimer() {
    clearTimeout(timer)
    timer = setTimeout(startBackup, routes.length > 1 ? 8500 : 3800)
  }
  async function primary() {
    restartTimer()
    try {
      const bytes = await readCompact(__COMPACT__, routes, session.signal, (p, alternate) => {
        restartTimer()
        show(p, alternate ? '正在通过备用线路载入' : '正在载入鲸鱼女孩')
      })
      clearTimeout(timer)
      return await expand(bytes)
    } catch (error) {
      startBackup()
      throw error
    }
  }
  async function backup() {
    await delayed
    if (session.signal.aborted) throw Error('STOP')
    show(0, '正在切换备用模型文件')
    // The previous release's URL may still be present in the browser cache.
    try {
      return await readFull(
        './assets/asset.json?v=__FULL__',
        __LARGE_BYTES__,
        '__FULL__',
        session.signal,
        (p) => show(p, '正在载入完整模型'),
      )
    } catch {
      if (session.signal.aborted) throw Error('STOP')
    }
    try {
      const packed = await readParts(
        __MODEL_PARTS__,
        session.signal,
        (p, retry) => show(p, retry ? '正在重连，保留已载入的部分' : '正在分段载入模型'),
        6000,
      )
      return await inflate(packed)
    } catch {
      if (session.signal.aborted) throw Error('STOP')
    }
    return readFull('./assets/asset.json', __LARGE_BYTES__, '__FULL__', session.signal, (p) => show(p))
  }
  try {
    return await Promise.any([primary(), backup()])
  } catch (error) {
    if (boot.stopped) return
    throw Error(error.errors?.some((e) => e.message === 'DATA') ? 'DATA' : 'NET')
  } finally {
    clearTimeout(timer)
    stop()
    document.removeEventListener('stoptide', stop)
  }
}
async function unzip(s) {
  const raw = atob(s),
    bytes = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
  return inflate(bytes)
}
async function inflate(bytes) {
  return JSON.parse(new TextDecoder().decode(await decompress(bytes)))
}
async function image(src) {
  if (typeof src === 'string') return decodeImage(src)
  const url = URL.createObjectURL(new Blob([src], { type: 'image/webp' }))
  try {
    return await decodeImage(url)
  } finally {
    URL.revokeObjectURL(url)
  }
}
function decodeImage(src) {
  return new Promise((resolve, reject) => {
    const im = new Image()
    const timer = setTimeout(() => reject(Error('IMAGE')), 18000)
    im.onload = () => {
      clearTimeout(timer)
      resolve(im)
    }
    im.onerror = () => {
      clearTimeout(timer)
      reject(Error('IMAGE'))
    }
    im.decoding = 'async'
    im.src = src
  })
}
export async function prepare() {
  await atStage('正在载入鲸鱼女孩', 20)
  const asset = await fetchAsset()
  if (boot.stopped) return
  if ((!asset?.data && !asset?.geo) || !asset.images?.length) throw Error('DATA')
  await atStage('正在展开角色模型', 57)
  let geo
  try {
    geo = asset.geo ?? (await unzip(asset.data))
  } catch {
    throw Error('DATA')
  }
  asset.data = null
  await atStage('正在绘制衣裙与发丝', 64)
  let next = 0,
    done = 0
  const textures = asset.images
  async function decode() {
    while (next < textures.length && !boot.stopped) {
      const index = next++
      textures[index] = await image(textures[index])
      boot.stage('正在绘制衣裙与发丝', 64 + Math.round((++done * 15) / textures.length))
    }
  }
  await Promise.all(Array.from({ length: 2 }, decode))
  await atStage('正在唤醒泳姿', 80)
  return { geo, textures }
}
export { atStage }
