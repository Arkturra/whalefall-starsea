// SRI is checked by the browser before either script can execute. A slow
// first request may finish after the fallback, so sea.js claims startup once.
const dive = window.dive
const sources = __SCRIPTS__
let next = 0
let pending = 0
function load() {
  if (dive.started || dive.stopped) return
  if (next === sources.length) {
    if (!pending) dive.fail('海域资源未能载入，请检查网络后重试', 'NET')
    return
  }
  const script = document.createElement('script')
  script.integrity = __SRI__
  script.crossOrigin = 'anonymous'
  script.referrerPolicy = 'no-referrer'
  script.src = sources[next++]
  pending++
  script.onerror = () => {
    pending--
    load()
  }
  document.head.appendChild(script)
}
load()
setTimeout(load, 2200)
setTimeout(() => {
  if (!dive.started && !dive.stopped) dive.fail('海域资源下载超时，请重试', 'NET')
}, 30000)
