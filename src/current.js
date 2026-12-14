import { T, V, TAU, sin, cos, sat, ease, mix, decay, min, max, exp } from './math.js'

// Intersect the current leg, in pelvis coordinates, with a horizontal
// fabric ring. Measure along the panel's actual outward direction.
function legProjection({ h, k, a }, y, nx, nz) {
  const from = y >= k.y ? h : k,
    to = y >= k.y ? k : a
  const t = sat((from.y - y) / max(0.08, from.y - to.y))
  return nx * mix(from.x, to.x, t) + nz * mix(from.z, to.z, t)
}
export function clearance(legs, y, nx, nz) {
  const reach = max(legProjection(legs[0], y, nx, nz), legProjection(legs[1], y, nx, nz))
  return reach + mix(1.075, 0.735, ease((11.15 - y) / 5.4))
}

// Constraint lattice in pelvis space, in original PMX units. Particles coincide
// with the artist's skirt bones so their vertex weights retain all lace and seams.
export function clothSolver(rig, meta) {
  const particles = [],
    links = [],
    cols = 16,
    rows = 14,
    first = 445
  const at = (i, j) => particles[((i + cols) % cols) * rows + j]
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const id = first + i * rows + j,
        rest = V(...meta[id].pos),
        r = j / (rows - 1)
      const normal = V(rest.x, 0, rest.z + 0.29).normalize()
      particles.push({
        id,
        rest,
        normal,
        above: j ? at(i, j - 1) : null,
        // Only take in the back and adjacent side gores. Leave the waist,
        // apron and front ruffles in the original cut.
        back: ease((-normal.z + 0.05) / 0.93),
        fit: 0,
        p: rest.clone(),
        v: V(),
        goal: V(),
        prev: rest.clone(),
        r,
        w: j === 0 ? 0 : 0.4 + 0.6 * r,
        a: (i * TAU) / cols,
      })
    }
  function link(a, b, k) {
    if (!a.w && !b.w) return
    const f = k / (a.w + b.w)
    links.push({ a: a.p, b: b.p, r: a.rest.distanceTo(b.rest), wa: f * a.w, wb: f * b.w })
  }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      let p = at(i, j)
      if (j) link(p, at(i, j - 1), 0.81) // warp
      link(p, at(i + 1, j), 0.43) // weft
      if (j) {
        link(p, at(i + 1, j - 1), 0.087)
        link(p, at(i - 1, j - 1), 0.087)
      }
      if (j > 1) link(p, at(i, j - 2), 0.14)
      link(p, at(i + 2, j), 0.028)
    }
  const tmp = V(),
    force = V(),
    q = new T.Quaternion(),
    legs = [67, 76].map((i) => ({ i, h: V(...meta[i].pos), k: V(), a: V() }))
  const apron = Array.from({ length: 40 }, (_, i) => {
    const p = V(...meta[364 + i].pos)
    return { p, moved: p.clone() }
  })
  const sampleCloth = (i, j) => at(i, j).drape || at(i, j).p
  const result = { cloth: sampleCloth, legs }
  let acc = 0
  function solve(h, t, wake) {
    const { fast, drift, lift, drag } = wake
    const dragRate = exp(-(4.15 + fast * 3.4) * h)
    for (let m of particles) {
      if (!m.w) continue
      const { p, v, rest, r, a, normal, goal, prev } = m
      prev.copy(p)
      let trailing = r * r,
        phase = t * 1.34 - r * 4.6
      let flap = sin(phase + 2.5 * normal.x + 1.7 * normal.z + drag) * 0.35 + 0.23 * cos(a * 3 + phase * 1.41)
      let fold =
        0.37 * sin(5 * a + phase + drag) + 0.17 * cos(a * 3 - r * 4 - t * 2.6) + 0.11 * sin(7 * a + 2 * phase)
      let radial = 0.22 * (1 - fast) + 0.11 + trailing * (fold * (1.52 + 0.56 * fast) + flap * 0.97)
      goal.copy(rest).addScaledVector(normal, radial * r)
      goal.x += trailing * (drift * 2.44 + 0.73 * sin(phase + drag) + 0.21 * sin(a + phase * 0.72))
      goal.z +=
        trailing * (lift * 2.02 + 0.68 * cos(phase * 0.8 + normal.x * 1.2 + drag) + 0.27 * sin(a * 2 + phase))
      goal.y +=
        trailing *
        (0.34 * (1 - fast) - 0.93 * fast + 0.38 * cos(phase + 3 * a) + 0.27 * sin(phase * 2 - 5 * a))
      if (m.back > 0) {
        const pull = m.back * ease((r - 0.04) / 0.62)
        const depth = clearance(legs, rest.y, normal.x, normal.z) - rest.dot(normal)
        const slack = 0.39 + 0.14 * (1 - fast) + 0.32 * ease((r - 0.73) / 0.27)
        const gather = pull * min(1.45, max(0, -depth - slack))
        m.fit = mix(m.fit, gather, decay(10, h))
        goal.addScaledVector(normal, -m.fit)
        goal.y -= pull * (0.32 + 0.22 * fast)
      }
      v.addScaledVector(force.subVectors(goal, p), h * (48 + 31 * fast)).multiplyScalar(dragRate)
      p.addScaledVector(v, h)
    }
    for (let pass = 0; pass < 4; pass++) {
      for (const { a, b, r, wa, wb } of links) {
        tmp.subVectors(b, a)
        const d = tmp.length()
        if (d < 1e-5) continue
        const delta = 1 - r / d
        a.addScaledVector(tmp, wa * delta)
        b.addScaledVector(tmp, -wb * delta)
      }
      // Move cloth outside the envelope of both moving legs, even on the outsweep.
      for (let { p, rest, r, normal, w, above } of particles) {
        if (!w) continue
        // Keep the weft rows ordered as water catches the scalloped hem.
        p.y = min(p.y, above.p.y - 0.24, rest.y + r * r * (0.89 - 0.32 * fast))
        if (p.y > 11.3) continue
        const gap = clearance(legs, p.y, normal.x, normal.z) + 0.13 - p.dot(normal)
        if (gap > 0) p.addScaledVector(normal, min(0.83 * gap, 0.41))
      }
    }
    for (let m of particles)
      if (m.w)
        m.v
          .subVectors(m.p, m.prev)
          .multiplyScalar(1 / h)
          .clampLength(0, 14)
  }
  return (t, dt, wake) => {
    for (let leg of legs) {
      let { i, h, k, a } = leg
      q.copy(rig[i].quaternion)
      k.copy(rig[i + 1].position)
        .applyQuaternion(q)
        .add(h)
      a.copy(rig[i + 2].position)
        .applyQuaternion(q.multiply(rig[i + 1].quaternion))
        .add(k)
    }
    // Fixed steps preserve the fabric's response across different frame rates.
    const h = 1 / 90
    acc += dt
    while (acc >= h) {
      solve(h, t - acc, wake)
      acc -= h
    }
    for (let i = 0; i < cols; i++)
      for (let j = 1; j < rows; j++) {
        let m = at(i, j)
        const { r, a, normal } = m
        // Creases below the spacing of the simulation grid, carried down the skirt.
        const wave = t * 1.8 + wake.drag - r * 5.3
        let fold =
          r * r * (0.26 * sin(wave + 3 * a) + 0.16 * sin(wave * 1.6 - 5 * a) + 0.09 * cos(7 * a + wave))
        if (!m.drape) m.drape = V()
        m.drape.copy(m.p).addScaledVector(normal, fold)
        m.drape.y +=
          r * r * (0.22 * sin(wave + 4 * a) + 0.17 * cos(wave * 1.23 - 3 * a) + 0.26 * (1 - 2 * wake.fast))
        const upper = sampleCloth(i, j - 1)
        const gather = m.back * ease((r - 0.04) / 0.59)
        m.drape.y -= 0.26 * gather
        m.drape.y = min(m.drape.y, upper.y - 0.2, m.rest.y + r * r * (0.94 - 0.34 * wake.fast))
        // Slide the upper back along the moving thigh envelope. Preserve
        // some loose fabric for ripples and release it at the lace.
        if (m.drape.y < 11.3) {
          const kick = clearance(legs, m.drape.y, normal.x, normal.z)
          const allowance = 0.33 + 0.18 * (1 - wake.fast) + 0.28 * ease((r - 0.76) / 0.24)
          const surface = max(kick + allowance, m.rest.dot(normal) - 1.49)
          const excess = m.drape.dot(normal) - surface
          const takeIn = 0.5 * (excess + Math.sqrt(excess * excess + 0.014))
          const push = kick + 0.11 - m.drape.dot(normal)
          m.drape.addScaledVector(normal, max(push, -gather * takeIn * 0.85))
        }
        rig[m.id].position.subVectors(m.drape, upper)
      }
    // The apron rides on the front panels but remains free at its lower edge.
    for (let i = 0; i < 40; i++) {
      const { p, moved } = apron[i],
        row = i % 5
      if (!row) continue
      let c = (Math.atan2(p.x, p.z + 0.29) * cols) / TAU,
        f = Math.floor(c),
        w = c - f
      let j = max(0, Math.round((11.8 - p.y) / 0.57)),
        l = at(f, j),
        r = at(f + 1, j)
      moved
        .copy(p)
        .addScaledVector(tmp.subVectors(l.drape || l.p, l.rest), 1 - w)
        .addScaledVector(tmp.subVectors(r.drape || r.p, r.rest), w)
      moved.z += (0.09 * row) / 4 + (0.09 * sin(2.6 * t + 0.44 * i) * row * row) / 16
      rig[i + 364].position.subVectors(moved, apron[i - 1].moved)
    }
    return result
  }
}

// Resolve the relative current in the moving character's coordinates. Acceleration
// and turning enter as inertial deflections with a separate lag for the ends.
export function currentSolver(doll, S) {
  const inverse = new T.Quaternion(),
    water = V()
  let wake = { drift: 0, lift: 0, fast: 0, drag: 0, tipX: 0, tipZ: 0 },
    last = 0
  return (t, dt) => {
    let v = S.pace
    water.set(
      0.38 * sin(0.82 * t + S.travel.z * 0.16),
      0.22 + 0.23 * cos(0.89 * t + S.travel.x * 0.17),
      0.16 * sin(0.73 * t),
    )
    water.addScaledVector(S.forward, -v)
    water.y -= v * sin(S.pitch)
    water.applyQuaternion(inverse.copy(doll.quaternion).invert())
    const k = decay(4.71, dt),
      speed = sat(v / 5.54)
    const x = water.x * 0.38 - 0.64 * S.bank + 0.129 * cos(t * 1.48)
    const z = water.z * 0.293 + 0.08 * cos(t * 1.76) + 0.14 * (last - v)
    wake.drift = mix(wake.drift, max(-1.28, min(1.28, x)), k)
    wake.lift = mix(wake.lift, max(-0.92, min(0.67, z)), k)
    wake.fast = mix(wake.fast, speed, k)
    wake.drag += dt * (0.28 + 0.36 * v)
    wake.tipX = mix(wake.tipX, wake.drift, decay(2.85, dt))
    wake.tipZ = mix(wake.tipZ, wake.lift, decay(2.33, dt))
    last = mix(last, v, decay(2.32, dt))
    return wake
  }
}
