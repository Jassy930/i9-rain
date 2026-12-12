import { CatmullRomCurve3, Vector3 } from 'three'

const route = [
  [0, 0],
  [0, -185],
  [61, -370],
  [270, -540],
  [320, -682],
  [256, -828],
  [299, -945],
  [499, -1000],
  [692, -883],
  [722, -710],
  [636, -550],
  [743, -372],
  [943, -272],
  [993, -99],
  [838, 52],
  [587, 151],
  [450, 300],
  [274, 385],
  [80, 302],
  [0, 152],
]
const curve = new CatmullRomCurve3(
  route.map(([x, z]) => new Vector3(x, 0, z)),
  true
)
curve.arcLengthDivisions = 5000
export const length = Math.round(curve.getLength())
export const width = 7.35
export const gates = 8
export const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export const clamp = (x, a, b) => Math.max(a, Math.min(x, b))
const samples = Array.from({ length }, (_, i) => {
  const p = curve.getPointAt(i / length)
  const t = curve.getTangentAt(i / length)
  return { x: p.x, z: p.z, yaw: Math.atan2(t.x, -t.z) }
})
for (let i = 0; i < length; i++) {
  samples[i].k = angle(samples[(i + 5) % length].yaw - samples[(i + length - 5) % length].yaw) / 10
}
export function frame(s, d = 0) {
  const n = ((s % length) + length) % length,
    i = Math.floor(n),
    f = n - i
  const a = samples[i],
    b = samples[(i + 1) % length]
  const yaw = a.yaw + f * angle(b.yaw - a.yaw)
  return {
    x: a.x + (b.x - a.x) * f + d * Math.cos(yaw),
    z: a.z + (b.z - a.z) * f + d * Math.sin(yaw),
    yaw,
    k: a.k + f * (b.k - a.k),
  }
}

export const tunnel = [2290, 2640]
export const cover = (s) => clamp(Math.min(s - tunnel[0], tunnel[1] - s) / 14, 0, 1)
