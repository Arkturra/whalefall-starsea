import { gunzipSync, strFromU8 } from 'fflate'
const boot = window.dive
const atStage = (text, n) =>
  new Promise((resolve) => {
    boot.stage(text, n)
    requestAnimationFrame(() => setTimeout(resolve, 0))
  })
function fetchAsset(lite) {
  const embedded = document.getElementById(lite ? 'compact' : 'model')
  if (embedded) {
    const contents = JSON.parse(embedded.textContent)
    document.getElementById('compact')?.remove()
    document.getElementById('model')?.remove()
    return Promise.resolve(contents)
  }
  if (location.protocol === 'file:') throw Error('FILE')
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest()
    x.open('GET', lite ? './assets/lite.json?v=__LITE__' : './assets/asset.json?v=__FULL__')
    x.timeout = 45000
    x.onprogress = (e) => {
      const length = e.lengthComputable ? e.total : lite ? __SMALL_BYTES__ : __LARGE_BYTES__
      const pct = Math.min(1, e.loaded / length)
      boot.stage('正在载入鲸鱼女孩', 20 + Math.round(pct * 34))
    }
    x.onerror = x.ontimeout = x.onabort = () => reject(Error('NET'))
    x.onload = () => {
      if (x.status !== 200) return reject(Error('NET'))
      try {
        const a = JSON.parse(x.responseText)
        if (!a.data || !a.images?.length) throw Error()
        resolve(a)
      } catch {
        reject(Error('DATA'))
      }
    }
    x.send()
  })
}
async function unzip(s) {
  const raw = atob(s),
    bytes = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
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
  let asset
  try {
    asset = await fetchAsset(boot.lite)
  } catch (err) {
    if (!boot.lite && !boot.embedded && err.message !== 'FILE') {
      boot.stage('正在尝试精简资源', 25)
      asset = await fetchAsset(true)
    } else throw err
  }
  if (boot.stopped) return
  await atStage('正在展开骨骼', 57)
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
  await Promise.all(Array.from({ length: boot.lite ? 2 : 3 }, decode))
  await atStage('正在连接关节', 80)
  return { geo, textures }
}
export { atStage }
