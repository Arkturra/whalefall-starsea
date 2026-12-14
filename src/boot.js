// Run in its own script, before the renderer or model is evaluated.
;(function () {
  const byId = (id) => document.getElementById(id)
  const params = new URLSearchParams(location.search)
  const galleryOnly = params.get('quality') === 'gallery'
  const dive = (window.dive = {
    stopped: false,
    debug: params.get('stats') === '1',
    stage,
    fail,
    ready: false,
  })
  const photos = __PHOTOS__
  const titles = ['星海相遇', '翡翠藻林', '暮光掠影']
  const veil = byId('veil'),
    gallery = byId('gallery'),
    hint = byId('hint')
  let timeout,
    slow = false,
    progress = ''
  const entry = new URL(location.href)
  entry.searchParams.delete('quality')
  byId('backTo3D').href = entry.href
  byId('again').onclick = () => location.reload()
  byId('photos').onclick = () => {
    if (!gallery.hidden) return
    showGallery('这里收录了三幅海域实景。')
  }
  function showGallery(reason) {
    clearTimeout(timeout)
    dive.stopped = true
    document.dispatchEvent(new Event('stoptide'))
    veil.hidden = true
    byId('hud').hidden = true
    byId('ocean').hidden = true
    byId('return').hidden = true
    byId('jump').hidden = true
    byId('stats').hidden = true
    if (byId('guide').open) byId('guide').close()
    gallery.hidden = false
    byId('galleryReason').textContent = reason
    let slide = 0
    function change() {
      byId('postcard').src = photos[slide]
      byId('postcard').alt = byId('place').textContent = titles[slide]
      slide = (slide + 1) % photos.length
    }
    byId('next').onclick = change
    change()
    for (let i = 0; i < 35; i++) {
      const mote = document.createElement('i')
      mote.style.cssText =
        'left:' +
        ((i * 33.7) % 100) +
        '%;animation-delay:-' +
        i * 0.93 +
        's;animation-duration:' +
        (8 + (i % 11)) +
        's'
      byId('glimmers').appendChild(mote)
    }
  }
  function stage(msg, value) {
    if (dive.stopped) return
    progress = msg + '　·　' + value + '%'
    if (slow) hint.textContent = progress
  }
  function fail(reason, code = 'START') {
    if (dive.stopped) return
    clearTimeout(timeout)
    dive.stopped = true
    document.dispatchEvent(new Event('stoptide'))
    veil.hidden = false
    veil.classList.remove('out')
    if (byId('guide').open) byId('guide').close()
    byId('status').textContent = reason
    hint.hidden = false
    hint.textContent = code + '　·　请重试，或先欣赏画廊'
    byId('retry').hidden = false
  }
  dive.finish = () => {
    if (dive.stopped) return
    clearTimeout(timeout)
    dive.ready = true
    veil.classList.add('out')
    setTimeout(() => {
      if (!dive.stopped) veil.hidden = true
    }, 800)
  }
  addEventListener('error', () => {
    if (!dive.ready) fail('启动程序遇到问题，请刷新后重试', 'SCRIPT')
  })
  addEventListener('unhandledrejection', () => {
    if (!dive.ready) fail('海域资源未能载入', 'LOAD')
  })
  if (galleryOnly) {
    showGallery('三幅来自旅途中的海域实景。')
    return
  }
  const canvas = byId('ocean')
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    fail('图形连接中断，请关闭占用显存的页面后重试', 'GPU')
  })
  stage('正在检查图形支持', 5)
  for (const profile of ['high-performance', 'default']) {
    try {
      dive.gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        stencil: false,
        powerPreference: profile,
      })
    } catch {}
    if (dive.gl) break
  }
  if (!dive.gl) {
    showGallery('浏览器未能启动 WebGL 2。请检查图形加速并重启浏览器，再试 3D。')
    return
  }
  timeout = setTimeout(() => {
    if (dive.ready || dive.stopped) return
    slow = true
    hint.hidden = false
    hint.textContent = progress
    byId('retry').hidden = false
  }, 12000)
  stage('正在唤醒海洋', 12)
})()
