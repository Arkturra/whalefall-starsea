// Drag distances are in CSS pixels. One press defines one fixed course
// reference even if the follow camera moves or the finger rests off-centre.
const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v))
const trim = (v, slop) => Math.sign(v) * Math.max(0, Math.abs(v) - slop)
export const holdMs = 315
export function beginPress(e, now, yaw, pitch) {
  return {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    yaw,
    pitch,
    at: now,
    slop: e.pointerType === 'touch' ? 13 : 5,
    mode: 'waiting',
  }
}
export function advancePress(p, now, state, shortSide) {
  if (p.mode !== 'waiting' || now - p.at < holdMs) return
  p.mode = 'swim'
  p.heading = state.heading
  p.height = state.height
  p.span = Math.max(280, Math.min(shortSide, 610))
  p.targetHeading = p.heading
  p.targetHeight = p.height
}
export function movePress(p, e, now, state, shortSide) {
  if (p.id !== e.pointerId) return
  advancePress(p, now, state, shortSide)
  const x = e.clientX - p.x,
    y = e.clientY - p.y
  if (p.mode === 'waiting' && Math.hypot(x, y) > p.slop) p.mode = 'orbit'
  if (p.mode !== 'swim') return
  // A held displacement sets an angle, never a persistent yaw velocity.
  p.targetHeading = p.heading + clamp((trim(x, p.slop) * 3.7) / p.span, Math.PI * 0.79)
  p.targetHeight = Math.max(-0.67, Math.min(2.53, p.height - (trim(y, p.slop) * 5.4) / p.span))
}
export function pressCourse(p, state) {
  return {
    turn: clamp((p.targetHeading - state.heading) * 2.1, 1),
    dive: clamp((p.targetHeight - state.height) * 1.85, 1),
  }
}
