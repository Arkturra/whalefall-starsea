import { T, V, TAU, sin, cos, sat, ease, mix, decay, min, max, exp, state as S } from './core.js'

// Map the curled model-space centreline to arc length. The original mesh,
// atlas and skeleton in asset.json are never overwritten.
export function fitRig(a, geometry) {
  const bones = a.bones
  const root = V(...bones[434].pos)
  const line = new T.CatmullRomCurve3(
    Array.from({ length: 7 }, (_, i) => V(...bones[434 + i].pos)).concat([
      V(0, 10.24, -7.84),
      V(0, 12.4, -7.99),
    ]),
  )
  const steps = 48,
    points = line.getPoints(steps * 8),
    arc = [0]
  for (let i = 1; i < points.length; i++) arc.push(arc[i - 1] + points[i].distanceTo(points[i - 1]))
  const stations = Array.from({ length: 7 }, (_, i) => arc[i * steps])
  // Signed coordinates in the normal plane of the original tail. The two
  // lobes share one terminal frame so the fluke opens symmetrically.
  const inward = V(),
    v = V(),
    run = V(),
    p = V(),
    offset = V()
  function unroll(point) {
    let best = Infinity,
      index = 0,
      f = 0
    for (let j = 0; j < points.length - 1; j++) {
      v.subVectors(points[j + 1], points[j])
      const fraction = sat(offset.subVectors(point, points[j]).dot(v) / v.lengthSq())
      let d = offset.addScaledVector(v, -fraction).lengthSq()
      if (d < best) {
        best = d
        index = j
        f = fraction
      }
    }
    let s = mix(arc[index], arc[index + 1], f)
    if (index === 0 && f === 0) s = point.clone().sub(root).dot(line.getTangent(0))
    line.getTangent((index + f) / (8 * steps), run)
    inward.set(0, run.z, -run.y)
    offset.copy(point).sub(v.copy(points[index]).lerp(points[index + 1], f))
    const z = offset.dot(inward)
    point.set(point.x, root.y - s, root.z + z)
    return s
  }
  for (let i = 434; i <= 444; i++) {
    p.fromArray(bones[i].pos)
    unroll(p)
    bones[i].pos = p.toArray()
  }
  bones[434].parent = 4
  if (!geometry) return
  const { position, normal, skinIndex: ids, skinWeight: wt } = geometry.attributes
  function blend(i, b0, b1, f) {
    ids.setXYZW(i, b0, b1, 0, 0)
    wt.setXYZW(i, 1 - f, f, 0, 0)
  }
  for (let i = 0; i < position.count; i++) {
    let b = ids.getX(i)
    if (wt.getY(i) > wt.getX(i)) b = ids.getY(i)
    if (b >= 434 && b <= 444) {
      p.fromBufferAttribute(position, i)
      let s = unroll(p)
      position.setXYZ(i, p.x, p.y, p.z)
      const y = normal.getY(i),
        z = normal.getZ(i)
      normal.setXYZ(i, normal.getX(i), -y * run.y - z * run.z, y * run.z - z * run.y)
      if (b <= 440) {
        let k = 0
        while (k < 5 && s > stations[k + 1]) k++
        let u = sat((s - stations[k]) / (stations[k + 1] - stations[k]))
        // Interpolate adjacent influences across each hinge, removing the
        // single-bone creases in the original set of rigidly weighted rings.
        let h = k + (u < 0.5 ? 0 : 1)
        if (h === 0) blend(i, 434, 435, 0)
        else blend(i, 433 + h, 434 + h, ease(0.5 + (s - stations[h]) / (h < 3 ? 1.48 : 1.32)))
        if (s > stations[6] + 0.68) blend(i, 440, 440, 0)
      }
    } else if ((b === 68 || b === 69 || b === 77 || b === 78) && position.getY(i) < 2.2) {
      // Share a continuous cuff weight between skin, stocking and shoe strap.
      let shank = b < 76 ? 68 : 77
      let h = position.getY(i),
        back = position.getZ(i)
      blend(i, shank, shank + 1, ease((1.85 - h + 0.14 * (back + 0.3)) / 1.32))
    }
  }
}

// Actual shoe pivot is below the ankle control in this model. Offset both
// ankle transforms about that pivot, while allowing a little metatarsal flex.
const ankleOffset = V(0, -0.59, -0.017),
  rotated = V()
export function foot(rig, meta, hip, sign, point, out, flutter, side) {
  const sw = S.swim
  const ankle = rig[hip + 2]
  const roll = sign * mix(0.017 * sin(side), -0.02 - 0.044 * out, sw)
  const rotation = sign * mix(0.03, 0.018 + 0.166 * out, sw)
  const flex = mix(0.267 + 0.112 * sin(side - 0.36), 0.052 + 0.595 * point, sw)
  ankle.rotation.set(flex, rotation, roll, 'YXZ')
  ankle.position
    .fromArray(meta[hip + 2].pos)
    .sub(rotated.fromArray(meta[hip + 1].pos))
    .add(ankleOffset)
    .sub(rotated.copy(ankleOffset).applyQuaternion(ankle.quaternion))
  const toe = mix(
    0.038 * cos(side - 0.32),
    0.078 * (point - 0.55) + 0.038 * S.cross * cos(flutter - 2.35),
    sw,
  )
  rig[hip + 5].rotation.x = toe
  rig[hip + 7].rotation.x = toe
}

// Independent knuckle timing. The palm cups during the catch and opens
// during recovery. The pinky trails the index finger by a fraction of a beat.
const knuckle = new T.Quaternion(),
  palm = V(),
  bendAxis = V()
export function articulateHand(rig, wrist, sign, phase, pressure, t, side) {
  const sw = S.swim
  const u = phase
  const pulse = mix(0.5 + 0.5 * cos(side), 0.5 + 0.5 * cos(u - 3.2), sw)
  const load = sat(0.85 * pressure + 0.15 * pulse)
  const fan = sat(0.39 + 0.42 * sin(u - 1.4) + 0.18 * cos(t * 2.3 + sign) - 0.18 * load)
  palm.set(-sign * 0.68, -0.733, 0).normalize()
  for (let l = 0; l < 4; l++) {
    let delay = l * 0.43
    let wave = mix(side * 1.16, u, sw) - delay
    const flex = sat(
      0.46 * load +
        0.11 +
        0.129 * cos(wave - 3.38) +
        0.059 * sin(2 * wave - 1.22) +
        0.048 * sin(t * 2.61 - l * 0.4),
    )
    const spread = sign * [0.083, 0.019, -0.041, -0.117][l] * (0.33 + fan * 0.72)
    const base = wrist + 4 + l * 3
    bendAxis.set(-0.03 * sign, 0.033, -sign).normalize()
    const knuckles = [
      -0.035 + 0.352 * flex + 0.034 * l + 0.072 * sin(wave - 0.19),
      0.036 + (0.467 + 0.029 * l) * flex + 0.048 * sin(wave - 0.58),
      0.019 + 0.295 * flex + 0.038 * sin(wave - 0.95),
    ]
    for (let r = 0; r < 3; r++) rig[base + r].quaternion.setFromAxisAngle(bendAxis, knuckles[r])
    rig[base].quaternion.premultiply(knuckle.setFromAxisAngle(palm, spread))
  }
  const grip = sat(0.15 + 0.55 * load + 0.13 * sin(u - 1) + 0.12 * (1 - fan))
  rig[wrist + 1].rotation.set(
    -0.084 - 0.12 * grip,
    sign * (0.046 + 0.306 * grip - 0.12 * fan),
    -sign * (0.012 + 0.19 * grip),
  )
  rig[wrist + 2].rotation.set(-0.041, sign * (0.015 + 0.18 * grip), -sign * (0.024 + 0.19 * grip))
  rig[wrist + 3].rotation.set(-0.018, sign * 0.073, -sign * (0.02 + 0.26 * grip))
}

// Drive absolute tangents in pelvis space, not cumulative rotations. Test
// each segment against the three moving rear panels of the actual cloth.
export function makeTail(rig, meta) {
  const turns = [1.077, 0.752, 0.379, 0.228, 0.158, 0.095, 0.029],
    sizes = [0.86, 1.02, 0.96, 0.85, 0.59, 0.37, 0.29]
  const q0 = new T.Quaternion(),
    q1 = q0.clone(),
    euler = new T.Euler()
  const legs = [67, 76].map((i) => ({ i, k: V(), a: V(), heel: V() })),
    rot = new T.Quaternion(),
    pt = V(),
    step = V(),
    motion = turns.map((angle, i) => ({
      angle,
      yaw: 0,
      roll: 0,
      len: i < 6 ? rig[435 + i].position.length() : 1.5,
    }))
  function surface(p, cloth, radius) {
    // Evaluate a swept clearance around neighbouring strip samples. Include
    // the lower hem even when its free edge has folded towards the waist.
    if (p.y > 12.38 || p.y < 2.8) return -1
    let front = 0
    for (let slot = 6; slot <= 10; slot++)
      for (let j = 0; j < 14; j++) {
        const m = cloth(slot, j),
          dx = m.x - p.x,
          dy = m.y - p.y
        const rr = radius * radius - 0.63 * dx * dx - dy * dy
        if (rr > 0) front = max(front, -m.z + Math.sqrt(rr))
      }
    return front
  }
  return (t, dt, wake, cloth) => {
    const { fast, tipX, tipZ, drift, drag } = wake
    // Include the heel and shin of the rising leg in the tail's clearance.
    for (let { i, k, a, heel } of legs) {
      rot.copy(rig[i].quaternion)
      k.copy(rig[i + 1].position)
        .applyQuaternion(rot)
        .add(rig[i].parent.position)
        .add(rig[4].position)
        .add(V(...meta[3].pos))
      a.copy(rig[i + 2].position)
        .applyQuaternion(rot.multiply(rig[i + 1].quaternion))
        .add(k)
      heel
        .set(0, -1, -0.58)
        .applyQuaternion(rot.multiply(rig[i + 2].quaternion))
        .add(a)
    }
    q0.identity()
    pt.fromArray(meta[434].pos)
    const beat = S.cycle * TAU
    for (let i = 0; i <= 6; i++) {
      const m = motion[i],
        u = i / 6
      const wave = beat - 3.68 * u + 0.28
      const sweep =
        0.17 * sin(1.43 * t - u * 3.08) +
        0.058 * cos(2.07 * t - u * 3.2) +
        S.swim * ((0.24 + 0.13 * fast) * sin(wave) - 0.124 * sin(wave * 2 + 0.81))
      const want =
        turns[i] +
        (0.059 + 0.97 * u * u) * sweep -
        u * (0.24 * tipZ + 0.083 * fast) +
        0.04 * (1 - S.swim)
      const follow = decay(14 - 6 * u + fast * 5, dt)
      m.angle = mix(m.angle, want, follow)
      m.roll = mix(
        m.roll,
        u * (0.16 * sin(1.65 * t - 3 * u) + 0.23 * tipX + 0.18 * S.bank) + 0.04 * sin(beat - u * 4),
        follow,
      )
      m.yaw = mix(
        m.yaw,
        (0.06 + 0.94 * u) *
          (0.19 * sin(t * 1.53 + drag * 0.23 - 3 * u) + 0.415 * mix(drift, tipX, u) + 0.083 * sin(wave)),
        follow,
      )
      let pitch = m.angle
      for (let k = 0; k < 4; k++) {
        q1.setFromEuler(euler.set(pitch, m.roll, m.yaw, 'ZXY'))
        step.set(0, -m.len, 0).applyQuaternion(q1).add(pt)
        let behind = surface(step, cloth, sizes[i] + 0.48)
        if (i >= 4)
          for (let { k, a, heel } of legs) {
            const f = sat((k.y - step.y + (i === 4 ? 0.82 : 1.73)) / max(0.2, k.y - a.y))
            const edge = -mix(k.z, a.z, f) + 1.54 - 0.18 * max(0, Math.abs(step.x - a.x) - 1.3)
            behind = max(behind, edge, i === 4 ? 0 : -heel.z + 1.26)
          }
        const push = behind + step.z
        if (behind < 0 || push <= 0) break
        pitch = min(1.19, pitch + min(0.31, push / max(0.62, m.len * cos(pitch))))
      }
      m.angle = max(m.angle, pitch)
      rig[434 + i].quaternion.copy(q0.invert().multiply(q1))
      q0.copy(q1)
      pt.copy(step)
    }
    for (let j = 0; j < 2; j++) {
      const i = 441 + 2 * j,
        sign = j ? -1 : 1
      const lag = sin(beat - 4.04 - sign * 0.125)
      rig[i].rotation.set(
        0.139 * lag + 0.062 * sin(1.52 * t),
        sign * (0.042 + 0.116 * cos(beat - 3.7)),
        sign * (0.034 + 0.098 * lag),
      )
      rig[i + 1].rotation.set(
        0.115 * sin(beat - 4.62),
        sign * 0.1 * sin(beat - 4.18),
        sign * 0.065 * lag,
      )
    }
  }
}
