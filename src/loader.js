import { gunzipSync, strFromU8 } from 'fflate'
import { readParts, readFull } from './model.js'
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
  let shown = 20
  try {
    try {
      const packed = await readParts(__MODEL_PARTS__, session.signal, (p, retry) => {
        shown = 20 + Math.floor(p * 33)
        boot.stage(retry ? '正在重连，保留已载入的部分' : '正在载入鲸鱼女孩', shown)
      })
      return await inflate(packed)
    } catch {
      if (boot.stopped) return
    }
    // Old deployments may still be serving the original JSON alone.
    boot.stage('正在切换备用模型文件', shown)
    let failure = 'NET'
    for (const path of ['./assets/asset.json?v=__FULL__', './assets/asset.json']) {
      try {
        return await readFull(path, __LARGE_BYTES__, '__FULL__', session.signal, (p) =>
          boot.stage('正在载入完整模型', shown + Math.floor((55 - shown) * p)),
        )
      } catch (error) {
        if (boot.stopped) return
        if (error.message === 'DATA' || error instanceof SyntaxError) failure = 'DATA'
      }
    }
    throw Error(failure)
  } finally {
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
  if (typeof DecompressionStream === 'function') {
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
      return await new Response(stream).json()
    } catch {
      /* Handle browsers with partial or disabled Streams support. */
    }
  }
  return JSON.parse(strFromU8(gunzipSync(bytes)))
}
function image(src) {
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
  if (!asset?.data || !asset.images?.length) throw Error('DATA')
  await atStage('正在展开角色模型', 57)
  let geo
  try {
    geo = await unzip(asset.data)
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
