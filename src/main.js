import { holdMs, beginPress, advancePress, movePress, pressCourse } from './steering.js'
import { prepare, atStage } from './loader.js'
import {
  metrics,
  T,
  V,
  PI,
  TAU,
  sin,
  cos,
  pow,
  exp,
  min,
  max,
  sat,
  mix,
  ease,
  decay,
  draw,
  resize,
  state as S,
  cam,
  canvas,
  updateWater,
  keys,
  pointer,
} from './core.js'
import { animateGirl, load, doll } from './girl.js'
import { animateWhale, leviathan } from './whale.js'
import { ecosystem, ripple, bubbles } from './life.js'
import { generate, seafloor, region, zones, starlight } from './biomes.js'
import { wildlife } from './wildlife.js'
import { setup, $, views, symbols, modes, svg, toast } from './ui.js'
import { audio, audible, amplitude, sing, ambience, locked, unlock, configure } from './audio.js'
setup()
let yaw = 0,
  pitch = 0,
  zoom = 1,
  angle = 0,
  tilt = 0,
  dolly = 1,
  paused = false,
  last = 0,
  shot = false,
  begin = true,
  wait = 0
let dragging = null,
  pinch = 0,
  gesture = false,
  clean = false
const touches = new Map(),
  ray = new T.Raycaster(),
  target = V(),
  eye = V(),
  dir = V(),
  tmp = V(),
  start = V()
const clamp = (x, lo, hi) => max(lo, min(hi, x))
function screen(e) {
  pointer.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight)
  ray.setFromCamera(pointer, cam)
}
function waterPoint() {
  let dist = cam.position.distanceTo(doll.position)
  return ray.ray.at(max(1, dist - 0.38), V())
}
function guide() {
  if ($('#guide').open) $('#guide').close()
  else {
    menu(false)
    $('#guide').showModal()
  }
}
function menu(show) {
  $('#views').hidden = !show
  $('#camera').setAttribute('aria-expanded', show)
}
function showHUD(v) {
  panel(false)
  clean = v
  $('#hud').classList.toggle('clean', v)
  $('#return').hidden = !v
  menu(false)
}
function mode(i) {
  S.mode = i
  document
    .querySelectorAll('[data-phase]')
    .forEach((el) => el.setAttribute('aria-pressed', +el.dataset.phase === i))
  toast(modes[i])
}
function view(i) {
  S.view = i
  yaw = pitch = 0
  zoom = 1
  document
    .querySelectorAll('[data-view]')
    .forEach((el) => el.setAttribute('aria-pressed', +el.dataset.view === i))
  $('#viewName').textContent = views[i]
  $('#viewIcon').innerHTML = svg(symbols[i])
  menu(false)
  toast(views[i])
}
function panel(on) {
  $('#mixer').hidden = !on
  $('#sound').setAttribute('aria-expanded', on)
  syncAudio()
}
function syncAudio() {
  const b = $('#sound')
  b.classList.toggle('live', audible && !locked())
  b.innerHTML = svg(audible ? 'sound' : 'muted')
  $('#wake').hidden = !locked() || !$('#mixer').hidden
  $('#mute').textContent = audible ? '静音 · M' : '开启 · M'
}
function soundSetup() {
  document.addEventListener(
    'stoptide',
    () => {
      if (audible) audio(false)
    },
    { once: true },
  )
  document.addEventListener('soundstate', syncAudio)
  for (let event of ['pointerdown', 'pointerup', 'keydown', 'touchend'])
    document.addEventListener(event, unlock, { capture: true, passive: true })
  $('#wake').onclick = () => {
    unlock()
    syncAudio()
  }
  $('#sound').onclick = () => panel($('#mixer').hidden)
  $('#mute').onclick = () => {
    audio(!audible)
    syncAudio()
  }
  for (let k of ['whales', 'waves']) {
    $('#' + k).oninput = (e) => {
      if (!audible) {
        audio(true)
        syncAudio()
      }
      configure(k, e.target.value)
      $('#' + k + 'Num').textContent = e.target.value + '%'
    }
  }
  audio(true)
  syncAudio()
}
function whaleSong() {
  if (S.time - S.callStart < 1.35 && !paused) return
  paused = false
  S.callStart = S.time
  sing()
  syncAudio()
  ripple(S.tip.distanceTo(S.hero) < 16 ? S.tip : S.hand, 3, true)
  ripple(S.hand, 1.17)
  bubbles(S.hand, 21)
  $('#song').classList.add('call')
  clearTimeout(wait)
  wait = setTimeout(() => $('#song').classList.remove('call'), 3840)
}
function release() {
  paused = false
  bubbles(S.hand)
  ripple(S.hand, 0.7)
}
function setDepth(v) {
  S.toDepth = (v - 3) / 117
  $('#level').value = v
  $('#meters').innerHTML = v + ' <em>m</em>'
  $('#needle').style.top = S.toDepth * 100 + '%'
}
function full() {
  if (document.fullscreenElement) document.exitFullscreen()
  else if (document.documentElement.requestFullscreen)
    document.documentElement.requestFullscreen().catch(() => toast('浏览器未允许全屏'))
  else toast('请使用浏览器的全屏功能')
}
function cancelPress() {
  dragging = null
  touches.clear()
  pinch = 0
  gesture = false
  S.aim = null
}
function reset() {
  cancelPress()
  S.travel.setScalar(0)
  S.delta.setScalar(0)
  S.pace = S.trip = S.push = S.braking = S.heading = S.swim = S.pitch = S.height = S.blend = headingCam = 0
  S.stars = 0
  S.resetWhale = true
  S.nav = false
  setCruise(false)
  S.zone = 0
  S.bank = 0
  begin = true
  angle = tilt = 0
  dolly = 1
  S.intro = 0
  S.swirlAt = -10
  view(0)
  S.spin = 0
  S.hero.setScalar(0)
  S.flow.setScalar(0)
  S.turn = 0
  S.aim = null
  paused = false
  setDepth(35)
  toast('回到相遇之处')
}
// Physical keys work across IMEs. Some virtual keyboards only send a character.
function keyCodeFor(e) {
  if (e.code && e.code !== 'Unidentified') return e.code
  if (/^[a-z]$/i.test(e.key)) return 'Key' + e.key.toUpperCase()
  if (/^[0-9]$/.test(e.key)) return 'Digit' + e.key
  return e.key === ' ' ? 'Space' : e.key === 'Shift' ? 'ShiftLeft' : e.key || ''
}
function bind() {
  $('#atlas').innerHTML = zones
    .map(
      ([name, tag, color], i) =>
        '<button data-dest="' +
        i +
        '"><b style="color:#' +
        color +
        '">✦</b><span>' +
        name +
        '<small>' +
        tag +
        '</small></span></button>',
    )
    .join('')
  $('#zone').onclick = () => {
    $('#atlas').hidden = !$('#atlas').hidden
    menu(false)
  }
  document.querySelectorAll('[data-dest]').forEach(
    (b) =>
      (b.onclick = () => {
        choose(+b.dataset.dest)
        $('#atlas').hidden = true
      }),
  )
  $('#cruise').onclick = () => {
    S.intro = 0
    paused = false
    setCruise(!S.auto)
    const touch = matchMedia('(pointer:coarse)').matches
    toast(
      S.auto
        ? touch
          ? '自动巡游'
          : '自动巡游 · A / D 转向'
        : touch
          ? '长按直游 · 滑动改变方向'
          : '手动游动 · 按住 W 前进',
    )
  }
  $('#stroke').onclick = () => setStyle((S.style + 1) % 3)
  setCruise(true)
  $('#camera').onclick = () => menu($('#views').hidden)
  document.querySelectorAll('[data-phase]').forEach((el) => (el.onclick = () => mode(+el.dataset.phase)))
  document.querySelectorAll('[data-view]').forEach((el) => (el.onclick = () => view(+el.dataset.view)))
  const guideBox = $('#guide')
  $('#help').onclick = () => {
    if (!guideBox.open) guide()
  }
  $('#close').onclick = (e) => {
    e.stopPropagation()
    guideBox.close()
  }
  guideBox.onclick = (e) => {
    if (e.target !== guideBox || !guideBox.open) return
    const r = guideBox.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      guideBox.close()
  }
  $('#clean').onclick = (e) => {
    e.stopPropagation()
    guideBox.close()
    showHUD(true)
  }
  $('#return').onclick = () => showHUD(false)
  $('#level').oninput = (e) => setDepth(+e.target.value)
  soundSetup()
  $('#bubble').onclick = release
  $('#song').onclick = whaleSong
  $('#fullscreen').onclick = full
  $('#capture').onclick = () => (shot = true)
  document.addEventListener(
    'fullscreenchange',
    () => ($('#fullscreen').innerHTML = svg(document.fullscreenElement ? 'shrink' : 'full')),
  )
  document.addEventListener('pointerdown', (e) => {
    if (!$('#mixer').hidden && !e.target.closest('#sound,#mixer,#wake')) panel(false)
    if (!e.target.closest('#angle')) menu(false)
    if (!e.target.closest('#voyage')) $('#atlas').hidden = true
  })
  addEventListener('keydown', (e) => {
    if (window.dive.stopped || e.ctrlKey || e.altKey || e.metaKey) return
    let k = keyCodeFor(e)
    if (!k) return
    if ($('#guide').open) {
      if (k === 'KeyH') guide()
      return
    }
    if (k === 'Escape') {
      panel(false)
      $('#atlas').hidden = true
      menu(false)
      showHUD(false)
      return
    }
    if (e.target.closest('#mixer') && !$('#mixer').hidden && k !== 'KeyM') return
    if (k === 'Tab') {
      e.preventDefault()
      if (!e.repeat) showHUD(!clean)
      return
    }
    if (k === 'Space' || k.startsWith('Arrow')) e.preventDefault()
    if (e.repeat) return
    keys[k] = true
    if (k === 'KeyS' || k === 'ArrowDown') {
      setCruise(false)
      S.braking = 0.66
    }
    if (k === 'KeyW' || k === 'ArrowUp') {
      setCruise(false)
      S.braking = 0
      S.push = 0.21
    }
    if (k === 'KeyV') view(S.view === 4 ? 0 : 4)
    if (/^Digit[1234]$/.test(k)) mode(+k.slice(-1) - 1)
    if (k === 'KeyG') $('#cruise').click()
    if (k === 'KeyT') $('#stroke').click()
    if (k === 'KeyN') choose((S.zone + 1) % zones.length)
    if (k === 'KeyM') $('#mute').click()
    if (k === 'KeyP') shot = true
    if (k === 'KeyF') full()
    if (k === 'KeyB') release()
    if (k === 'Space') whaleSong()
    if (k === 'KeyC') view((S.view + 1) % views.length)
    if (k === 'KeyH') guide()
    if (k === 'KeyK') {
      paused = !paused
      toast(paused ? '时光静止' : '继续漫游')
    }
    if (k === 'KeyR') reset()
  })
  addEventListener('keyup', (e) => delete keys[keyCodeFor(e)])
  addEventListener('blur', () => {
    Object.keys(keys).forEach((k) => delete keys[k])
    cancelPress()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelPress()
  })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      zoom = clamp(zoom * exp(e.deltaY * 0.001), 0.57, 1.89)
    },
    { passive: false },
  )
  const span = () => {
    let [a, b] = touches.values()
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    screen(e)
    canvas.setPointerCapture(e.pointerId)
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (touches.size > 1) {
      pinch = span()
      gesture = true
      dragging = null
      S.aim = null
      return
    }
    dragging = beginPress(e, performance.now(), yaw, pitch)
    gesture = false
  }
  canvas.onpointermove = (e) => {
    screen(e)
    if (!touches.has(e.pointerId)) return
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (touches.size === 2) {
      let d = span()
      if (pinch) zoom = clamp((zoom * pinch) / max(d, 1), 0.57, 1.89)
      pinch = d
      return
    }
    if (!dragging || touches.size !== 1 || dragging.id !== e.pointerId) return
    movePress(dragging, e, performance.now(), S, min(innerWidth, innerHeight))
    let x = e.clientX - dragging.x,
      y = e.clientY - dragging.y
    if (dragging.mode === 'orbit') gesture = true
    if (gesture) {
      yaw = dragging.yaw - x * 0.0053
      pitch = clamp(dragging.pitch + y * 0.0032, -0.22, 0.51)
    }
  }
  canvas.onpointerup = (e) => {
    if (!touches.has(e.pointerId)) return
    touches.delete(e.pointerId)
    if (touches.size) return
    if (!gesture && dragging?.mode === 'waiting' && performance.now() - dragging.at < holdMs) {
      screen(e)
      if (leviathan.visible && ray.intersectObject(leviathan, true).length) whaleSong()
      else {
        paused = false
        S.stir.copy(waterPoint())
        S.swirlAt = S.time
        ripple(S.stir, 0.67, true)
        bubbles(S.stir, 9)
      }
    }
    cancelPress()
  }
  canvas.onpointercancel = cancelPress
  canvas.onlostpointercapture = (e) => {
    if (touches.has(e.pointerId)) cancelPress()
  }
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.ondblclick = (e) => e.preventDefault()
}
const down = (k) => (keys[k] ? 1 : 0)
const held = (k, b) => down(k) || down(b)
let headingCam = 0
function setCruise(on) {
  S.auto = on
  if (on) {
    S.push = 0
    S.braking = 0
  }
  $('#cruise').setAttribute('aria-pressed', on)
  $('#cruiseText').textContent = on ? '自动巡游' : '手动游动'
  $('#cruiseIcon').innerHTML = svg(on ? 'pause' : 'play')
}
function setStyle(i) {
  S.style = i
  $('#styleName').textContent = ['自由变换', '蛙泳', '交替划臂'][i]
  toast('泳姿 · ' + $('#styleName').textContent)
}
function choose(i) {
  cancelPress()
  const curtain = $('#jump')
  curtain.classList.add('cover')
  setTimeout(() => {
    S.resetWhale = true
    S.stars = +(i === 4)
    S.travel.set(0, 0, -48 * i + 7)
    S.zone = i
    S.heading = headingCam = 0
    S.intro = 0
    S.nav = true
    S.blend = 1
    S.height = 0
    S.turn = S.pitch = 0
    S.hero.setScalar(0)
    S.aim = null
    paused = false
    begin = true
    setCruise(true)
    S.pace = 2.86
    S.swim = 1
    S.swirlAt = -10
    S.stir.setScalar(0)
    yaw = pitch = angle = tilt = 0
    zoom = dolly = 1
    menu(false)
    toast(zones[i][0] + '　·　' + zones[i][1])
    requestAnimationFrame(() => requestAnimationFrame(() => curtain.classList.remove('cover')))
  }, 365)
}
function steer(dt, now) {
  let turn = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft')
  let go = held('KeyW', 'ArrowUp'),
    brake = held('KeyS', 'ArrowDown')
  let dive = down('KeyQ') - down('KeyE')
  S.braking = max(0, (S.braking || 0) - dt)
  S.push = max(0, (S.push || 0) - dt)
  if (S.braking > 0) brake = 1
  if (S.push > 0) go = 1
  if (dragging) advancePress(dragging, now, S, min(innerWidth, innerHeight))
  const guiding = dragging?.mode === 'swim'
  if (guiding) {
    const course = pressCourse(dragging, S)
    turn = course.turn
    dive = course.dive
    go = 1
    paused = false
  }
  if ((go || brake) && S.auto) setCruise(false)
  S.intro = max(0, S.intro - dt)
  if (go || turn || dive || brake || (S.auto && !S.intro)) S.nav = true
  S.blend = mix(S.blend, +S.nav, decay(1.39, dt))
  if (S.auto && !turn && S.nav) turn = (0.031 * cos(S.trip * 0.32) * S.pace) / 2.85
  S.turn = mix(S.turn, turn, decay(guiding ? 11.5 : 4.2, dt))
  S.heading += S.turn * dt * 1.35
  S.bank = mix(S.bank, S.turn, decay(3.48, dt))
  S.forward.set(sin(S.heading), 0, -cos(S.heading))
  S.right.set(cos(S.heading), 0, sin(S.heading))
  let goal = brake ? 0 : go ? 3.56 : S.auto && S.nav ? 2.85 : turn || dive ? 1.43 : 0
  if ((down('ShiftLeft') || down('ShiftRight')) && S.nav && !brake) goal = 6.46
  S.pace = mix(S.pace, goal, decay(brake ? 4.37 : goal ? 1.91 : 1.92, dt))
  S.speed = sat(S.pace / 3.47)
  S.swim = mix(S.swim, ease(S.pace / 1.58), decay(4.6, dt))
  S.cycle += dt * (0.241 + 0.097 * S.pace) * mix(0.96, 1.033, S.cross)
  const part = S.cycle % 12
  let form = S.style || (part < 5 ? 1 : 2)
  S.cross = mix(S.cross, +(form === 2), decay(1.86, dt))

  let room = dive > 0 ? 2.53 - S.height : S.height + 0.67
  S.pitch = mix(S.pitch, dive * 0.47 * ease(room / 0.45), decay(3.45, dt))
  S.height = clamp(S.height + dt * dive * 1.68, -0.67, 2.53)
  // Push at the end of a frog kick, or twice per alternating stroke.
  let stroke = S.cycle * TAU
  let drive = mix(
    1 + 0.21 * cos(stroke + 1.06) + 0.073 * cos(2 * stroke + 0.41),
    1 + 0.093 * cos(2 * stroke + 1.84),
    S.cross,
  )
  let delta = S.pace * dt * drive * cos(S.pitch)
  S.delta.copy(S.forward).multiplyScalar(delta)
  S.travel.add(S.delta)
  S.trip += delta
  S.hero.set(0, S.height + S.blend * (0.22 * sin(S.trip * 0.39) + 0.19 * sin(S.travel.z * 0.23)), 0)
  S.flow.copy(S.forward).multiplyScalar(S.speed)
  S.flow.y = S.pitch
  S.starTarget = starlight(S.travel.x, S.travel.z)
  const idx = region(S.travel.x, S.travel.z)
  if (S.zone !== idx) {
    S.zone = idx
    toast(zones[idx][0] + '　·　' + zones[idx][1])
  }
  if ($('#biome').textContent !== zones[idx][0]) {
    $('#biome').textContent = zones[idx][0]
    $('#zone').style.setProperty('--tint', '#' + zones[idx][2])
  }
  let meters = Math.floor(S.trip) + ' m'
  if ($('#trip').textContent !== meters) $('#trip').textContent = meters
  $('#bearing').style.transform = 'rotate(' + S.heading + 'rad)'
}
function camera(t, dt) {
  let k = begin ? 1 : decay(4.67, dt)
  angle = mix(angle, yaw, decay(7, dt))
  tilt = mix(tilt, pitch, decay(7, dt))
  dolly = mix(dolly, zoom, decay(6, dt))
  headingCam = mix(headingCam, S.heading, decay(5.6, dt))
  let fit = max(1, pow(1.58 / S.aspect, 0.67)),
    nav = S.blend
  let a = angle + mix(0.083 * sin(t * 0.24), 1.59 + 0.22 * sin(t * 0.162) - headingCam, nav),
    p =
      tilt +
      mix(0.016 * cos(t * 0.32), -0.024 + 0.058 * cos(t * 0.26) + 0.102 * S.pitch - 0.057 * S.stars, nav)
  let radius = (mix(7.79, 7.53, nav) + 0.29 * cos(0.21 * t) - S.call * 0.26) * fit
  target
    .copy(S.hero)
    .addScaledVector(S.forward, 0.48 * nav)
    .addScaledVector(S.right, -0.37 * nav)
  target.y += 0.21 * nav
  if (S.view === 4) {
    a = angle - headingCam + 0.317
    p = tilt + 0.543 - 0.152 * S.pitch
    radius = 6.91 * max(1, pow(0.98 / S.aspect, 0.58))
    target.copy(S.hero).addScaledVector(S.forward, 0.8)
    target.y += -0.024 + 0.74 * S.pitch
  }
  if (S.view === 3) {
    radius = (10.52 + 0.49 * sin(t * 0.22)) * fit
    target.copy(S.hero).addScaledVector(S.right, -0.94).addScaledVector(S.forward, 1.18)
    a += 0.22 * sin(0.16 * t) - 0.33 * nav
    p += 0.217
  }
  // Raise the level orbit smoothly as it crosses the trailing axis.
  // Fade out toward the low angle only. Fading out on an upward drag
  // would make the camera drop while the user is trying to lift it.
  if (S.view === 0 || S.view === 3) {
    const behind = ease((cos(a + headingCam) - 0.46) / 0.54)
    const assist = behind * nav * S.swim * ease((tilt + 0.22) / 0.22)
    p += assist * (S.view === 3 ? 0.3 : 0.552)
    target.y += 0.08 * assist
  }
  if (S.view === 2) {
    target.copy(S.eye).addScaledVector(S.forward, -0.123 * nav)
    target.y -= 0.113
    // Leave room for the extended palms, and see over the near arm on the glide.
    const reach = nav * S.swim
    radius = (1.78 + 0.46 * reach) * max(1, pow(0.99 / S.aspect, 0.7))
    a = angle + mix(0.47, PI - 0.69 - headingCam, nav) + 0.16 * sin(t * 0.39) - 0.12 * reach
    p = tilt + 0.02 + 0.09 * reach
  }
  if (S.view === 1) {
    eye.copy(S.eye).addScaledVector(S.forward, 0.078 * nav)
    eye.y += 0.111 * nav * S.swim
    eye.add(tmp.set(0.205, 0.028, 0.204).multiplyScalar(1 - nav))
    let v = tmp.subVectors(S.tip, eye)
    let aim = S.heading - angle
    dir.set(sin(aim), S.pitch * 0.77 - tilt - 0.075, -cos(aim)).normalize()
    target.copy(eye).addScaledVector(v.normalize().lerp(dir, nav).normalize(), 1.75)
    k = begin ? 1 : decay(10, dt)
  } else {
    radius *= dolly
    eye.copy(target).add(dir.set(sin(a) * cos(p), sin(p), cos(a) * cos(p)).multiplyScalar(radius))
    eye.y = max(-1.22, eye.y)
  }
  let fov = S.view === 1 ? clamp(75 * dolly, 38, 95) : S.view === 2 ? 35 : 35 + nav * 6.36 + S.speed * 1.17
  cam.fov = mix(cam.fov, fov, k)
  cam.updateProjectionMatrix()
  cam.position.lerp(eye, k)
  S.focus.lerp(target, k)
  cam.lookAt(S.focus)
  cam.updateMatrixWorld()
  begin = false
}
function save() {
  shot = false
  canvas.toBlob((blob) => {
    if (!blob) return
    let a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = '鲸落星海 · ' + modes[S.mode] + ' ' + Date.now() + '.png'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    toast('已捕捉此刻')
  })
}
async function main() {
  const boot = window.dive
  const data = await prepare()
  if (boot.stopped) return
  load(data)
  await atStage('正在生成海底景观', 87)
  if (boot.stopped) return
  bind()
  setDepth(35)
  let ready = false,
    quality = 1,
    frames = 0,
    elapsed = 0,
    good = 0,
    settle = 5
  const panel = $('#stats')
  panel.hidden = !boot.debug
  const monitor = $('#monitor')
  monitor.setAttribute('aria-pressed', boot.debug)
  monitor.onclick = () => {
    boot.debug = !boot.debug
    monitor.setAttribute('aria-pressed', boot.debug)
    monitor.textContent = boot.debug ? '隐藏帧率' : '显示帧率'
    panel.hidden = !boot.debug
    if (boot.debug) report('测量中')
  }
  monitor.textContent = boot.debug ? '隐藏帧率' : '显示帧率'
  function report(rate) {
    if (!boot.debug) return
    panel.textContent =
      '高清' +
      ' · ' +
      canvas.width +
      '×' +
      canvas.height +
      ' · ' +
      metrics.triangles +
      ' 面 · ' +
      metrics.calls +
      ' 次 · ' +
      rate
  }
  document.addEventListener('visibilitychange', () => {
    last = 0
    frames = elapsed = 0
    settle = 4
  })
  await atStage('正在绘制第一帧', 94)
  function frame(now) {
    if (boot.stopped) return
    try {
      let actual = last ? (now - last) / 1000 : 0.016
      let d = min(0.085, max(0, (now - last) / 1000))
      last = now
      if (!ready) d = 0.016
      let dt = paused ? 0 : d
      S.time += dt
      S.depth = mix(S.depth, S.toDepth, decay(2, d))
      let t = S.time,
        a = t - S.callStart
      if (!paused) S.call = ease(a / 0.78) * ease((5.4 - a) / 4.3) * (0.84 + 0.16 * amplitude())
      steer(dt, now)
      updateWater(d)
      animateWhale(t, dt)
      animateGirl(t, dt)
      camera(t, d)
      generate()
      wildlife(t, dt)
      ecosystem(t, dt, seafloor)
      ambience()
      draw()
      if (shot) save()

      if (!ready) {
        ready = true
        if (boot.stopped) return
        report(Math.round(performance.now()) + ' ms')
        boot.finish()
        setTimeout(() => {
          if (!dragging && !gesture && !boot.stopped)
            toast(
              matchMedia('(pointer:coarse)').matches
                ? '长按直游　·　滑动转向　·　双指缩放'
                : 'V 背后追踪　·　A / D 转向　·　S 停游　·　N 换海域',
            )
        }, 1050)
      }
      // Respond early to a slow GPU, recover resolution only after sustained headroom.
      if (settle > 0) settle--
      else if (!document.hidden) {
        frames++
        elapsed += actual
        if (elapsed >= 1.15 && frames >= 6) {
          const fps = frames / elapsed,
            minQ = 0.86
          report(fps.toFixed(1) + ' fps')
          let next = quality
          good = fps > 39 ? good + 1 : 0
          if (fps < 24) next = max(minQ, quality - 0.07)
          else if (good >= 3) {
            next = min(1, quality + 0.07)
            good = 0
          }
          if (next !== quality) {
            resize(next)
            quality = next
            settle = 4
          }
          frames = elapsed = 0
        }
      }
      requestAnimationFrame(frame)
    } catch (e) {
      problem(e)
    }
  }
  requestAnimationFrame(frame)
}
function problem(error) {
  console.error(error)
  const messages = {
    FILE: '请用本地服务器打开项目，或使用离线单文件',
    NET: '未能下载模型，请检查网络后重试',
    DATA: '模型解压失败，请重新载入',
    IMAGE: '贴图读取失败，请重试或更新浏览器',
    GPU: '图形连接中断，请关闭其他 3D 页面后重试',
  }
  const code = error?.message
  window.dive.fail(messages[code] || '未能绘制海域，请重新载入', messages[code] ? code : 'DRAW')
}
main().catch(problem)
