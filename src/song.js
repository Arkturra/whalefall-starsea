// Two original sources, generated locally at 24 kHz and resampled by Web Audio.
// Pitch tracks are in Hz. Interpolate their logs to avoid abrupt changes of interval.
const { sin, cos, PI, exp, log, max, min, pow } = Math
const TAU = 2 * PI
const seed = (x) => () => (x = (Math.imul(1664525, x) + 1013904223) >>> 0) / 2147483648 - 1
const sat = (x) => min(1, max(x, 0))
function soft(x) {
  x = sat(x)
  return x * x * (3 - 2 * x)
}
function melody(points, t) {
  const f = t * (points.length - 1),
    i = Math.floor(f),
    u = f - i
  const a = points[max(i - 1, 0)],
    b = points[i],
    c = points[min(i + 1, points.length - 1)],
    d = points[min(i + 2, points.length - 1)]
  return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)))
}
// Three original call-and-response phrases. The first whistle is a floating
// formant near 600 Hz, followed by a more irregular sinking call, then a
// softer low voice with a strong second partial. No recording is embedded.
const phrases = [
  [
    [518, 571, 562, 573, 619, 623, 617, 611, 608, 609, 601, 595, 602, 594, 587, 601, 610, 591],
    [427, 505, 522, 495, 486, 468, 477, 453, 468, 437, 406, 448, 435, 421, 381],
    [212, 240, 246, 243, 241, 238, 234, 230, 232, 229, 231, 226, 217],
  ],
  [
    [493, 551, 591, 571, 519, 422, 405, 401, 549, 576, 568, 559, 599, 593, 606, 608, 626, 632],
    [527, 488, 476, 465, 467, 435, 446, 414, 365, 390, 372, 341, 410],
    [209, 235, 242, 254, 239, 238, 242, 237, 236, 227, 220, 228, 221],
  ],
  [
    [512, 543, 551, 583, 601, 608, 611, 599, 572, 554, 567, 562, 577, 568, 531],
    [424, 491, 519, 504, 497, 493, 479, 469, 482, 489, 516, 503, 487, 465],
    [206, 231, 247, 236, 241, 236, 243, 250, 247, 244, 228, 224, 214],
  ],
]
export function call(rate, index = 0) {
  const rand = seed(313 + index * 719),
    length = Math.ceil(rate * 15.6)
  const dry = new Float32Array(length),
    stereo = [new Float32Array(length), new Float32Array(length)]
  function sing(at, len, notes, amp, pan, kind) {
    const pitch = notes.map(log)
    let p = 0,
      vibr = 0,
      flutter = rand() * PI,
      air = 0,
      slow = 0,
      hiss = 0
    let drift = rand() * PI,
      dt = 1 / rate
    for (let j = 0; j < Math.floor(len * rate); j++) {
      const u = (j * dt) / len,
        t = j * dt,
        i = j + Math.floor(at * rate)
      let env = soft(u / (kind === 1 ? 0.2 : 0.24)) * soft((1 - u) / (kind === 1 ? 0.48 : 0.38))
      const rough = kind === 1 ? 1 : kind === 2 ? 0.28 : 0.17
      air += (rand() - air) * dt * 131
      slow += (air - slow) * dt * 46
      hiss += (rand() - hiss) * dt * 2100
      flutter += TAU * dt * (5.4 + 0.91 * sin(t * 4.2 + drift) + 1.12 * sin(t * 1.82) + slow * 14)
      vibr += TAU * dt * (9.2 + 1.86 * cos(2.8 * t) + 0.87 * sin(5.3 * t + drift))
      const strain = soft((u - 0.08) / 0.34)
      const f =
        exp(melody(pitch, u)) *
        (1 +
          0.005 * sin(flutter) +
          (0.002 + rough * 0.025) * sin(vibr + 0.9 * slow) * strain +
          slow * (0.23 + rough * 0.83) +
          0.053 * air)
      p += TAU * dt * f
      let wav =
        kind === 2
          ? 0.47 * sin(p) + 0.81 * sin(2 * p + 0.23) + 0.062 * sin(3 * p)
          : sin(p) + (0.033 + rough * 0.115) * sin(2 * p + 0.46) + 0.024 * sin(3 * p)
      let undulation =
        0.84 +
        0.098 * sin(flutter + 0.64) +
        (0.038 + 0.18 * rough) * cos(vibr - 0.3) * strain +
        0.041 * cos(3.83 * t + drift)
      let tone = amp * env * (undulation * wav + (0.128 + rough * 0.27) * hiss * (0.88 - 0.54 * env))
      const a = PI * 0.25 * (1 + pan + 0.11 * sin(u * 4 + drift))
      dry[i] += tone
      stereo[0][i] += tone * cos(a) * 0.73
      stereo[1][i] += tone * sin(a) * 0.73
    }
  }
  const [lead, fall, low] = phrases[index % 3]
  sing(0.04, [2.68, 3.14, 2.24][index], lead, 0.455, -0.21, 0)
  sing([4.02, 4.46, 3.64][index], 1.91 + 0.18 * index, fall, 0.295, 0.38, 1)
  sing([7.98, 8.43, 8.09][index], 2.71, low, 0.278, -0.27, 2)
  if (index === 2) sing(11.24, 1.12, [651, 528, 486, 464, 477, 506, 487, 408], 0.148, 0.48, 1)
  // Non-periodic early reflections and a diffuse, stereo decay in the water.
  for (let k = 0; k < 2; k++) {
    const out = stereo[k],
      wet = new Float32Array(length)
    for (let n = 0; n < 33; n++) {
      let delay = 0.027 + Math.pow(n / 32, 1.36) * 0.832 + 0.022 * rand(),
        lag = Math.floor(delay * rate)
      let gain = (rand() < 0 ? -1 : 1) * (0.067 + 0.038 * rand()) * exp(-1.28 * delay)
      for (let i = lag; i < length; i++) wet[i] += gain * dry[i - lag]
    }
    for (let delay of [0.187, 0.327, 0.497, 0.691]) {
      let lag = Math.round((delay + rand() * 0.028) * rate),
        v = 0
      for (let i = lag; i < length; i++) {
        v += (wet[i - lag] - v) * (7900 / rate)
        wet[i] += v * 0.346
      }
    }
    for (let i = 0; i < length; i++) out[i] = (out[i] + wet[i] * 1.08) * soft((length - i) / rate)
  }
  return stereo
}
export function deepNoise(rate) {
  const r = seed(79),
    n = Math.round(16 * rate)
  return [0, 1].map((k) => {
    const out = new Float32Array(n)
    let p = 0,
      b = 0,
      sub = 0
    for (let i = 0; i < n; i++) {
      p += (r() - p) * (1100 / rate)
      b += (p - b) * (3200 / rate)
      sub += (b - sub) * (154 / rate)
      out[i] = (b - sub) * 1.94 * (0.91 + 0.08 * cos(((i * TAU) / n) * 3 + k))
    }
    // Overlap the final second with the head to remove the splice.
    for (let i = 0; i < rate; i++) {
      let f = (0.5 * PI * i) / rate
      out[n - rate + i] = out[n - rate + i] * cos(f) + out[i] * sin(f)
    }
    return out.slice(rate)
  })
}
