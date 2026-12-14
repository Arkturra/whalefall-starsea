const icon = {
  compass:
    '<circle cx="12" cy="12" r="10"/><path d="M12 4 8.5 17 12 15l3.5 2Z" fill="currentColor"/><path d="M2 12h2m16 0h2"/>',
  play: '<path d="M6 4 20 12 6 20Z" fill="currentColor"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  swim: '<circle cx="18" cy="10" r="2.3"/><path d="M3 15l9-6-5-3 4-3m-3 9 5 3m-11 4q2-3 5 0t5 0 5 0 5 0"/>',
  sunrise:
    '<path d="M2 17h20M5 20h14M6 14a6 6 0 1 1 12 0M12 2v3M3.6 6l2 2M20.4 6l-2 2M2 12h1M21 12h1"/>',
  sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.3 4.3l2.1 2.1m11.2 11.2 2.1 2.1M4.3 19.7l2.1-2.1M17.6 6.4l2.1-2.1"/>',
  sunset: '<path d="M2 15h20M4 18h5m2 0h9M8 21h8M5 15a7 7 0 0 1 14 0M3 6C5 5 7 6 8 7c2-2 3-3 5-3"/>',
  moon: '<path d="M20.6 15.4A9.2 9.2 0 0 1 8.8 3a9.4 9.4 0 1 0 11.8 12.4Z"/><path d="M16 2l.9 3.1L20 6l-3.1 1-.9 3-1-3-3-1 3-.9Z" fill="currentColor" stroke="none"/><path d="M21 9v3m-1.5-1.5h3"/>',
  muted: '<path d="M3 10v4m4-7v10m4-14v18m4-15v12m4-9v6m3-4v2" opacity=".6"/><path d="M3 3l18 18"/>',
  sound: '<path d="M2 10v4M6 6v12M10 3v18m4-13v8m4-11v14m4-9v4"/>',
  full: '<path d="M3 9V4h5m8 0h5v5M3 15v5h5m13-5v5h-5"/>',
  shrink: '<path d="M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5"/>',
  lens: '<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4.2"/><path d="M18.5 9h.01"/>',
  help: '<path d="M8.2 8.4a3.92 3.92 0 1 1 5.1 3.73c-.8.37-1.3 1-1.3 2.12v.45"/><circle cx="12" cy="18.4" r=".65" fill="currentColor"/><circle cx="12" cy="12" r="10"/>',
  cine: '<rect x="2" y="5" width="14.8" height="14" rx="3"/><path d="M17 10l5-3v10l-5-3"/>',
  eye: '<path d="M1.5 12Q12-4 22.5 12Q12 28 1.5 12Z"/><circle cx="12" cy="12" r="3.6"/>',
  focus:
    '<path d="M8 3H5Q3 3 3 5v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m13-5v3q0 2-2 2h-3"/><circle cx="12" cy="12" r="5"/>',
  panorama:
    '<path d="M2 5q10 3 20 0v14q-10-3-20 0ZM3 16l5-6 4 4 3-3 6 5"/><circle cx="16" cy="9.5" r=".7"/>',
  bubble:
    '<circle cx="8.8" cy="14.7" r="6.1"/><circle cx="16.8" cy="6.3" r="3.5"/><circle cx="19.6" cy="15.9" r="1.65"/><path d="M5.7 14.4q.2-2.1 2.4-2.6"/>',
  song: '<path d="M12 20c0-9-5.2-5.7-10-15 5.2.8 8.6 1.2 10 5 1.4-3.8 4.8-4.2 10-5-4.8 9.3-10 6-10 15ZM5 21q6-2 14 0" /><path d="M12 1v5M10 3.5h4" stroke-width="1.1"/>',
  up: '<path d="m5 15 7-7 7 7"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  water: '<path d="M2 8q2-3 5 0t5 0 5 0 5 0M2 14q2-3 5 0t5 0 5 0 5 0M8 19h8"/>',
  check: '<path d="m5 13 4 4L20 6"/>',
}
export const svg = (s) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + icon[s] + '</svg>'
export const $ = (s) => document.querySelector(s)
export const views = ['横幅跟游', '第一人称伴游', '微距特写', '宏大远景', '背后追踪'],
  symbols = ['cine', 'eye', 'focus', 'panorama', 'compass'],
  modes = ['晨曦破海', '午后珊瑚海', '黄昏落日熔金', '深海极光星夜']
export function setup() {
  document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = svg(el.dataset.icon)))
  $('#mark').innerHTML = $('#logo').innerHTML
  $('#times').innerHTML = ['晨曦', '午后', '黄昏', '星夜']
    .map(
      (m, i) =>
        '<button data-phase="' +
        i +
        '" title="' +
        modes[i] +
        '  ·  ' +
        (i + 1) +
        '" aria-pressed="' +
        (i === 3) +
        '">' +
        svg(['sunrise', 'sun', 'sunset', 'moon'][i]) +
        m +
        '</button>',
    )
    .join('')
  $('#views').innerHTML = views
    .map(
      (v, i) =>
        '<button data-view="' +
        i +
        '" aria-pressed="' +
        (i === 0) +
        '">' +
        svg(symbols[i]) +
        v +
        svg('check') +
        '</button>',
    )
    .join('')
}
let task
export function toast(text) {
  const label = $('#toast')
  label.textContent = text
  label.classList.add('show')
  clearTimeout(task)
  task = setTimeout(() => label.classList.remove('show'), 2110)
}
