import { T, V, sin, PI, sat, ease, mix, decay } from './math.js'

const deg = PI / 180
export const bubbleRelease = 0.36

// A periodic window with a quiet interval between strokes. The two hands
// share the breaststroke clock but recover half a cycle apart in crawl.
function pulse(phase, centre, width) {
  const d = phase - centre
  return ease(1 - Math.abs(d - Math.round(d)) / width)
}

// Change from glide to scoop to a loose recovery hand. Columns are
// index through little finger. Angles are relative to the model's A pose.
const glide = [-5, -4, -2, 1]
const catchBend = [11, 14, 17, 19]
const relaxed = [16, 19, 22, 25]
const parallel = [0, 3.8, 5.4, 4.2]
const fan = [9.5, 4.7, -0.4, -9]
const arch = [1.1, 0, 5, 11]

export function createHand(rig, wrist, sign, along, palm) {
  const rotation = new T.Quaternion()
  const base = wrist + 4
  const fingers = arch.map((_, i) => {
    const joint = base + 3 * i
    const direction = rig[joint + 1].position.clone().normalize()
    return {
      joint,
      rest: rig[joint].position.clone(),
      // The flexion axis is perpendicular to this finger, not the wrist.
      hinge: direction.cross(palm).normalize(),
      root: 0,
      middle: 0,
      tip: 0,
      spread: 0,
    }
  })
  const thumb = rig[wrist + 2].position.clone().normalize()
  const across = V().crossVectors(palm, along)
  const thumbHinge = V().crossVectors(thumb, palm.clone().addScaledVector(across, -0.84)).normalize()
  // 'along' is the common X axis of the two wrist frames. Point it
  // toward the fingertips again before computing the thumb's flexion.
  const palmHinge = V().crossVectors(along, palm).multiplyScalar(sign)
  let ready = false,
    archAngle = 0,
    thumbFlex = 0,
    thumbTurn = 0,
    thumbTip = 0
  const offset = { bend: 0, roll: 0, drift: 0 }
  function follow(x, target, response, dt) {
    return ready ? mix(x, target, decay(response, dt)) : target
  }

  return function hand(S, t, dt, side, pressure) {
    const sw = S.swim,
      alt = S.cycle + (sign < 0 ? 0.5 : 0)
    const sweep = mix(pulse(S.cycle, 0.18, 0.2), pulse(alt, 0.1, 0.16), S.cross)
    const recovery = mix(pulse(S.cycle, 0.63, 0.21), pulse(alt, 0.65, 0.24), S.cross)
    const reach = mix(pulse(S.cycle, 0.86, 0.2), pulse(alt, 0.9, 0.19), S.cross)
    const load = sw * ease((pressure - 0.1) / 0.77)
    const floating = 1 - sw
    const rest = floating * (0.48 + 0.27 * sin(side - 0.6) + 0.14 * sin(t * 1.17 + sign))

    // Cup the leading hand, then unfold from index to little finger. All
    // cues use simulation time, so pausing also freezes the gesture.
    const age = sign > 0 ? t - (S.bubbleAt ?? -10) : 10
    const gather = ease(age / 0.18) * ease((bubbleRelease - age) / 0.15)
    const open = ease((age - 0.21) / 0.18) * ease((1.13 - age) / 0.54)
    const answer = pulseOnce(t - (S.callStart ?? -10) - (sign < 0 ? 0.13 : 0), 0.48, 1.75)
    // During the in-sweep the two hands pass each other. Give the stroke
    // priority near the centreline, even when a call and a burst coincide.
    const together = sw * (1 - S.cross) * pulse(S.cycle, 0.79, 0.29)
    const bloom = Math.max(open, 0.76 * answer) * (1 - 0.84 * together)
    const soft = sw * recovery + rest
    const cup = sat(0.87 * load + 0.55 * soft + gather) * (1 - bloom)
    const fanOut = sat(
      sw * (0.87 * sweep + 0.47 * recovery + 0.24 * reach) +
        floating * 0.88 -
        0.72 * rest +
        bloom -
        0.42 * load -
        gather,
    )
    const rate = 1 + 0.47 * sat((S.pace - 2.85) / 3.6)
    archAngle = follow(archAngle, cup, 19 * rate, dt)
    for (let i = 0; i < 4; i++) {
      const f = fingers[i]
      // The ring and little metacarpals rotate into the hollow of the hand.
      // Put their pivots back in bind space every frame to avoid drift.
      const cupping = -arch[i] * archAngle * deg
      const archQ = rotation.setFromAxisAngle(along, cupping)
      rig[f.joint].position.copy(f.rest).applyQuaternion(archQ)
      const trailing = (0.72 + 0.065 * i) * soft
      const wave = floating * sin(side - i * 0.53 + 0.75) * (2 + i * 0.57)
      const bend = glide[i] + load * catchBend[i] + relaxed[i] * trailing + wave - 3.4 * sw * reach
      const fold = 2 + i + (11 + 1.6 * i) * load + (24 + 2.1 * i) * trailing + wave
      const speed = (rate * (1 + 0.5 * (gather + open))) / (0.032 + i * 0.015)
      f.root = follow(f.root, mix(mix(bend, 20 + 4.8 * i, gather), -11 + 1.6 * i, bloom), speed, dt)
      f.middle = follow(f.middle, Math.max(0, mix(fold, 39 + 3 * i, gather)) * (1 - bloom), speed * 0.75, dt)
      f.tip = follow(f.tip, 0.52 * f.middle + 1.8 * cup, 27 * rate, dt)
      f.spread = follow(f.spread, mix(parallel[i], fan[i], fanOut), speed, dt)
      rig[f.joint].quaternion
        .copy(archQ)
        .multiply(rotation.setFromAxisAngle(palm, sign * deg * f.spread))
        .multiply(rotation.setFromAxisAngle(f.hinge, deg * f.root))
      rig[f.joint + 1].quaternion.setFromAxisAngle(f.hinge, deg * f.middle)
      rig[f.joint + 2].quaternion.setFromAxisAngle(f.hinge, deg * f.tip)
    }
    // Opposition combines a roll at the saddle joint with flexion on the
    // thumb's own oblique axis. Keep the web open as the fingertips extend.
    thumbTurn = follow(thumbTurn, 20 + 6 * cup - 16 * fanOut - 6 * bloom, 17 * rate, dt)
    thumbFlex = follow(thumbFlex, mix(2 + 9 * cup + 10 * soft, 18, gather) - 6 * bloom, 14 * rate, dt)
    thumbTip = follow(thumbTip, 0.65 * thumbFlex + 3 * cup, 13 * rate, dt)
    rig[wrist + 1].quaternion
      .setFromAxisAngle(palm, -sign * deg * thumbTurn)
      .multiply(rotation.setFromAxisAngle(palmHinge, deg * (thumbFlex * 0.54 - 3)))
      .multiply(rotation.setFromAxisAngle(thumb, sign * deg * (5 + 13 * cup)))
    rig[wrist + 2].quaternion.setFromAxisAngle(thumbHinge, deg * thumbFlex)
    rig[wrist + 3].quaternion.setFromAxisAngle(thumbHinge, deg * thumbTip)

    offset.bend = follow(offset.bend, deg * (4 * rest + 3 * recovery * sw + 7 * gather - 9 * bloom), 14, dt)
    offset.roll = follow(offset.roll, deg * (6 * rest + 5 * sw * (sweep - reach) - 11 * bloom), 12, dt)
    offset.drift = follow(offset.drift, deg * (2 * sw * (reach - sweep) + 4 * bloom), 15, dt)
    ready = true
    return offset
  }
}

function pulseOnce(age, peak, end) {
  return ease(age / peak) * ease((end - age) / (end - peak))
}
