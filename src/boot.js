// Run in its own script, before the renderer or model is evaluated.
;(function () {
  const byId = (id) => document.getElementById(id)
  const params = new URLSearchParams(location.search)
  const requested = params.get('quality')
  const quality = ['high', 'lite', 'gallery'].includes(requested) ? requested : 'auto'
  const embedded = __EMBEDDED__
  const small =
    matchMedia('(pointer:coarse)').matches ||
    Math.min(innerWidth, innerHeight) <= 540 ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
    navigator.hardwareConcurrency <= 4 ||
    navigator.connection?.saveData
  const dive = (window.dive = {
    quality,
    lite: quality === 'lite' || (quality === 'auto' && !!small),
    stopped: false,
    debug: params.get('stats') === '1',
    embedded,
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
    slow = false
  const links = document.querySelectorAll('[data-quality], #backTo3D, #faster')
  links.forEach((a) => {
    const url = new URL(location.href)
    url.searchParams.set('quality', a.dataset.quality || 'lite')
    a.href = url.href
    if (a.dataset.quality === quality) a.setAttribute('aria-current', 'true')
  })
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
    byId('status').textContent = msg
    byId('rail').firstElementChild.style.width = value + '%'
    if (!slow) hint.textContent = (dive.lite ? '流畅' : '高清') + '　·　' + value + '%'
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
    hint.textContent = code + '　·　' + (dive.lite ? '请重试，或先欣赏画廊' : '可切换流畅模式后重试')
    byId('rail').hidden = true
    byId('retry').hidden = false
    byId('faster').hidden = quality === 'lite'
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
  if (quality === 'gallery') {
    showGallery('三幅来自旅途中的海域实景。')
    return
  }
  const canvas = byId('ocean')
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    fail('图形连接中断，请关闭占用显存的页面后重试', 'GPU')
  })
  stage('正在检查图形支持', 5)
  for (const profile of dive.lite ? ['default', 'low-power'] : ['high-performance', 'default']) {
    try {
      dive.gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        stencil: false,
        powerPreference: profile,
      })
    } catch {}
    if (dive.gl) {
      if (quality === 'auto' && profile === 'default') dive.lite = true
      break
    }
  }
  if (!dive.gl) {
    showGallery('浏览器未能启动 WebGL 2。请检查图形加速并重启浏览器，再试 3D。')
    return
  }
  if (quality === 'auto' && !dive.gl.getExtension('EXT_color_buffer_float')) dive.lite = true
  if (dive.lite) document.body.classList.add('lite')
  byId('qualityInfo').textContent = '当前使用' + (dive.lite ? '流畅' : '高清') + '画质，切换后将重新出发'
  timeout = setTimeout(() => {
    if (dive.ready || dive.stopped) return
    slow = true
    hint.textContent = dive.lite
      ? '载入较慢，可继续等待或重新载入'
      : '载入较慢，可继续等待或切换流畅模式'
    byId('retry').hidden = false
    byId('faster').hidden = quality === 'lite'
  }, 12000)
  stage('正在唤醒海洋', 12)
})()
