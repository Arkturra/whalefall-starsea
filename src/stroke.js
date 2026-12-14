import { T, V, TAU, PI, sin, cos, sat, ease, mix, decay, min, max } from './math.js'

// One row per 1/16 cycle, in degrees. Elevation, forward reach, upper arm
// rotation, elbow bend, forearm roll, palm flexion, water pressure (0–1),
// radial deviation. Rotate the palm out for the catch, sweep inward,
// then lead with its edge on the return to reduce drag.
const breast = [
  [85, 17, -78, 12, 0, -6, 0.1, 0],
  [85, 16, -76, 11, 7, -4, 0.1, 2],
  [81, 15, -69, 10, 15, 2, 0.12, 5],
  [73, 15, -56, 13, 13, 10, 0.22, 7],
  [62, 16, -39, 22, 3, 15, 0.4, 5],
  [49, 19, -23, 36, -12, 14, 0.62, 1],
  [36, 24, -14, 55, -24, 10, 0.78, -4],
  [26, 31, -16, 68, -35, 7, 0.83, -8],
  [17, 42, -24, 80, -42, 4, 0.8, -9],
  [15, 49, -38, 83, -44, -3, 0.66, -4],
  [25, 53, -54, 75, -36, -10, 0.51, 3],
  [43, 49, -68, 62, -25, -12, 0.32, 7],
  [62, 40, -77, 47, -17, -8, 0.23, 8],
  [74, 30, -81, 32, -11, -6, 0.17, 5],
  [81, 22, -81, 21, -7, -6, 0.12, 2],
  [84, 18, -80, 15, -4, -6, 0.1, 0],
]
const crawl = [
  [83, 17, -64, 11, -12, -4, 0.1, 1],
  [81, 18, -50, 14, -14, 6, 0.14, 4],
  [74, 21, -33, 26, -24, 14, 0.41, 6],
  [60, 25, -12, 46, -33, 13, 0.71, 3],
  [38, 31, 11, 68, -35, 6, 0.85, -3],
  [9, 37, 27, 76, -26, 0, 0.88, -7],
  [-22, 36, 39, 64, -10, -8, 0.82, -9],
  [-49, 27, 45, 43, 4, -13, 0.65, -6],
  [-64, 15, 38, 26, 2, -11, 0.42, 1],
  [-58, 9, 20, 30, -18, -3, 0.27, 7],
  [-36, 13, 1, 46, -45, 8, 0.19, 9],
  [-7, 21, -19, 58, -59, 14, 0.18, 7],
  [23, 24, -38, 58, -53, 12, 0.15, 2],
  [49, 22, -56, 45, -38, 6, 0.19, -3],
  [68, 19, -66, 28, -23, 0, 0.16, -4],
  [80, 18, -69, 16, -15, -5, 0.13, -2],
]
const radians = PI / 180
// A periodic cubic B-spline keeps angular speed and acceleration continuous,
// including at the seam between two strokes.
function motion(track, phase, c) {
  const x = (phase - Math.floor(phase)) * track.length,
    i = Math.floor(x),
    u = x - i,
    v = 1 - u,
    n = track.length
  return (
    (track[(i + n - 1) % n][c] * v * v * v +
      track[i][c] * (4 - 6 * u * u + 3 * u * u * u) +
      track[(i + 1) % n][c] * (4 - 6 * v * v + 3 * v * v * v) +
      track[(i + 2) % n][c] * u * u * u) /
    6
  )
}

export function createStroke(rig, meta, S) {
  const euler = new T.Euler()
  const set = (i, x, y, z) => rig[i].rotation.set(x, y, z, 'XYZ')
  // Independent knuckle timing. The palm cups during the catch and opens
  // during recovery. The pinky trails the index finger by a fraction of a beat.
  const knuckle = new T.Quaternion()
  const fingerSpread = [0.074, 0.014, -0.034, -0.086]
  const fingertipBias = [-0.065, -0.012, 0.024, 0.045]
  function articulateHand(frame, wrist, sign, pressure, t, side, dt) {
    const { palm, bendAxis, loads, angles } = frame
    const sw = S.swim
    const curl = angles[5],
      deviation = angles[7]
    // Each digit trails the wrist. Keep the fingers together against the
    // water, then let them separate a little as the palm turns edge-on.
    const open = sat(0.55 - 0.53 * pressure + 1.15 * deviation - 0.68 * curl)
    for (let l = 0; l < 4; l++) {
      const base = wrist + 4 + l * 3
      const settle = decay(1 / (0.034 + l * 0.017), dt)
      loads[l] += (pressure - loads[l]) * settle
      const load = loads[l]
      const wave =
        0.029 * sin(t * 2.28 - l * 0.38 + sign) * (1 - 0.67 * sw) + 0.047 * (1 - sw) * sin(side - l * 0.3)
      const scoop = sat(0.083 + 0.426 * load + 0.45 * curl + 0.036 * l + wave)
      const tip = sat(scoop + 0.35 * (load - pressure))
      const spread = sign * (fingertipBias[l] + fingerSpread[l] * open)
      rig[base].quaternion
        .setFromAxisAngle(bendAxis, -0.045 + 0.34 * scoop + 0.025 * l)
        .premultiply(knuckle.setFromAxisAngle(palm, spread))
      rig[base + 1].quaternion.setFromAxisAngle(bendAxis, 0.019 + (0.44 + 0.019 * l) * tip)
      rig[base + 2].quaternion.setFromAxisAngle(bendAxis, 0.012 + 0.255 * tip)
    }
    const grip = sat(0.15 + 0.66 * loads[0] + 0.43 * curl - 0.12 * open)
    // Adduct the thumb in the measured palm plane instead of rotating
    // about the model's vertical axis, which can splay it during the glide.
    rig[wrist + 1].quaternion
      .setFromAxisAngle(palm, -sign * (0.375 + 0.22 * grip - 0.072 * open))
      .premultiply(knuckle.setFromAxisAngle(bendAxis, 0.037 + 0.117 * grip))
    rig[wrist + 2].quaternion
      .setFromAxisAngle(palm, -sign * (0.059 + 0.125 * grip))
      .premultiply(knuckle.setFromAxisAngle(bendAxis, 0.02 + 0.093 * grip))
    rig[wrist + 3].quaternion.setFromAxisAngle(bendAxis, 0.025 + 0.19 * grip)
  }

  const armFrames = []
  function armFrame(j) {
    const a = 13 + 27 * j,
      s = j ? -1 : 1
    const direction = (i, k) =>
      V(...meta[k].pos)
        .sub(V(...meta[i].pos))
        .normalize()
    const basis = (v) =>
      new T.Quaternion().setFromEuler(
        new T.Euler(0, -s * Math.asin(v.z), s * Math.atan2(v.y, s * v.x), 'ZYX'),
      )
    const upper = direction(a, a + 5),
      lower = direction(a + 5, a + 10)
    const U = basis(upper),
      L = basis(lower)
    // Infer each hand's anatomical plane from the actual MCP joints.
    // X follows the middle metacarpal, Z points from little finger to index.
    const along = direction(a + 10, a + 17).multiplyScalar(s)
    const back = direction(a + 23, a + 14)
      .cross(along)
      .normalize()
    const radial = V().crossVectors(along, back)
    const H = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(along, back, radial))
    return {
      angles: new Float64Array(8),
      loads: new Float64Array(4),
      palm: back.negate(),
      bendAxis: radial.multiplyScalar(-s),
      ready: false,
      upper,
      lower,
      U,
      L,
      ui: U.clone().invert(),
      li: L.clone().invert(),
      hi: H.invert(),
    }
  }
  const turnQ = new T.Quaternion(),
    armQ = new T.Quaternion(),
    localQ = new T.Quaternion()
  const timeConstants = [0.048, 0.048, 0.065, 0.052, 0.069, 0.075, 0.058, 0.084]
  function strokeArm(j, side, t, dt, home) {
    const sign = j ? -1 : 1,
      a = 13 + 27 * j,
      elbow = a + 5,
      wrist = a + 10
    const frame = armFrames[j] ?? (armFrames[j] = armFrame(j))
    const { upper, lower, U, L, ui, li, hi, angles: path } = frame
    const sw = S.swim,
      change = S.cross,
      cycle = S.cycle
    const alt = cycle + j * 0.5,
      reach = home * (j ? 0.24 + 0.12 * sin(t) : 0.54 + 0.42 * cos(0.92 * t))
    const wave = sin(side),
      flow = cos(side - 0.42)
    const idle = [
      mix(-42 + 24 * wave, 19, reach),
      mix(14 + 7 * flow, 18, reach),
      -13 - 21 * flow,
      mix(35 + 14 * flow, 14, reach),
      -18 + 12 * wave,
      4 + 5 * flow,
      0.22 + 0.105 * wave,
      3.2 * sin(side - 0.4),
    ]
    if (j === 0 && S.time < 3.3 && !S.nav) {
      const fade = ease((t - 0.74) / 2.56)
      idle[0] = mix(15, idle[0], fade)
      idle[1] = mix(13, idle[1], fade)
      idle[3] = mix(14, idle[3], fade)
      idle[2] = mix(-34, idle[2], fade)
    }
    for (let k = 0; k < path.length; k++) {
      const lag = k === 4 ? -0.009 : k === 5 ? 0.006 : k === 7 ? 0.014 : 0
      const target = mix(motion(breast, cycle - lag, k), motion(crawl, alt - lag, k), change)
      const desired = mix(idle[k], target, sw) * (k === 6 ? 1 : radians)
      // Proximal joints lead, with a longer settling time at the palm.
      // Limit the angular step during a reset or a sudden change of stroke.
      const limit =
        (k === 0 ? 5.25 : k === 4 ? 3.32 : k === 5 || k === 7 ? 1.88 : 5.9) *
        dt *
        (1 + 0.53 * sat((S.pace - 2.85) / 3.6))
      const move = (desired - path[k]) * decay(1 / timeConstants[k], dt)
      path[k] = frame.ready ? path[k] + max(-limit, min(limit, move)) : desired
    }
    if (!frame.ready) frame.loads.fill(path[6])
    frame.ready = true
    const [sweep, pitch, twist, flex, roll, curl, pressure, deviation] = path
    // The collarbone slides up and forward ahead of the hand. Compensate
    // in the shoulder so raising it doesn't pull the forearm across the face.
    const lead = mix(motion(breast, cycle + 0.014, 0), motion(crawl, alt + 0.014, 0), change)
    const lift = mix(ease((idle[0] + 65) / 138), ease((lead + 48) / 129), sw)
    const forward = mix(0.058 + 0.03 * flow, 0.015 + 0.181 * lift + 0.084 * sin(pitch), sw)
    set(a - 1, 0.031 * sw * sin(alt * TAU), -sign * forward, sign * (-0.053 + 0.317 * lift))
    const clav = rig[a - 1].quaternion
    // Use the measured bone axes in the imported pose. Only the shoulder
    // determines the bending plane. Spread long-axis rotation over the sleeve.
    const socket = twist * 0.47
    armQ.setFromEuler(euler.set(socket, -sign * pitch, sign * sweep, 'ZYX')).multiply(ui)
    rig[a].quaternion.copy(localQ.copy(clav).invert().multiply(armQ))
    for (let i = 0; i < 4; i++)
      rig[a + 1 + i].quaternion.setFromAxisAngle(upper, sign * (twist - socket) * (i === 0 ? 1 : i * 0.25))
    // One degree of freedom at the elbow. The wrist follows the forearm,
    // without a direction-vector flip at the end of a reach.
    turnQ.setFromAxisAngle(yAxis, -sign * flex)
    rig[elbow].quaternion.copy(U).multiply(turnQ).multiply(li)
    for (let i = 0; i < 4; i++)
      rig[elbow + 1 + i].quaternion.setFromAxisAngle(lower, sign * roll * (i === 0 ? 1 : i * 0.25))
    // Axial roll travels through the forearm twist bones. The carpus only
    // bends and deviates, with a little more compliance at low pressure.
    const relax = sw * (1 - pressure)
    const drift = deviation - 0.031 * relax * S.bank
    const bend = curl + 0.014 * relax * (1 - S.speed) * sin(t * 2.4 + j)
    rig[wrist].quaternion
      .copy(L)
      .multiply(turnQ.setFromEuler(euler.set(0, -sign * drift, -sign * bend, 'ZYX')))
      .multiply(hi)
    articulateHand(frame, wrist, sign, pressure, t, side, dt)
  }
  const yAxis = V(0, 1, 0)
  return strokeArm
}
