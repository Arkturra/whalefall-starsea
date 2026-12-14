import * as T from 'three'
export { T }
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  { sin, cos, PI, exp, pow, min, max, sqrt, abs } = Math,
  TAU = PI * 2
export const sat = (x) => min(1, max(0, x)),
  mix = (a, b, t) => a + (b - a) * t,
  ease = (x) => sat(x) ** 2 * (3 - 2 * sat(x)),
  decay = (k, dt) => 1 - exp(-k * dt)
