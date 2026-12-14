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
    hint = byId('hint'),
    progress = byId('soundings'),
    status = byId('status'),
    reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  let timeout,
    shown = 0
  byId('hud').inert = true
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
    if (dive.stopped || dive.ready || value < shown) return
    shown = value
    if (status.textContent !== msg) status.textContent = msg
    progress.setAttribute('aria-valuenow', shown)
    byId('waterline').style.width = shown + '%'
    byId('percent').textContent = shown + '%'
  }
  function offerHelp(message) {
    veil.classList.add('recovery')
    hint.hidden = false
    hint.textContent = message
    byId('retry').hidden = false
  }
  function fail(reason, code = 'START') {
    if (dive.stopped) return
    clearTimeout(timeout)
    dive.stopped = true
    document.dispatchEvent(new Event('stoptide'))
    veil.hidden = false
    veil.classList.remove('out')
    if (byId('guide').open) byId('guide').close()
    veil.classList.add('failed')
    byId('hud').inert = true
    status.textContent = reason
    offerHelp(code + '　·　请重试，或先欣赏画廊')
  }
  dive.finish = () => {
    if (dive.stopped) return
    clearTimeout(timeout)
    stage('海域已就绪', 100)
    dive.ready = true
    byId('hud').inert = false
    byId('retry').hidden = hint.hidden = true
    veil.classList.add('out')
    setTimeout(
      () => {
        if (!dive.stopped) veil.hidden = true
      },
      reduced ? 0 : 800,
    )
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
  // Composited CSS motes keep moving during model decoding. No render loop
  // or additional WebGL context is needed on the loading screen.
  if (!reduced) {
    const motes = byId('drift')
    for (let i = 0; i < (innerWidth < 600 ? 26 : 54); i++) {
      const mote = document.createElement('i')
      mote.style.cssText =
        'left:' +
        ((i * 61.8 + 7) % 100) +
        '%;top:' +
        ((i * 27.16 + 36) % 114) +
        '%;animation-delay:-' +
        i * 1.31 +
        's;animation-duration:' +
        (6 + (i % 7)) +
        's'
      motes.appendChild(mote)
    }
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
    offerHelp('载入时间较长，可以继续等待或重试')
  }, 12000)
  stage('正在唤醒海洋', 12)
})()
