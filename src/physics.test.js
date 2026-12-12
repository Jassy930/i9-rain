import { test, expect } from 'bun:test'
import { cars, drive, spawn, weather, step } from './physics'
import { frame, length, angle, clamp } from './track'

const neutral = { gas: 0, brake: 0, steer: 0, hand: false }
for (const car of Object.values(cars)) {
  test(car.name + ' 从 100 km/h 湿地刹停，暴雨距离更长', () => {
    const distances = weather.map((r) => {
      const p = spawn()
      p.v = 100 / 3.6
      for (let i = 0; i < 8 / step && p.v > 0.05; i++) drive(p, car, r, { ...neutral, brake: 1 })
      expect(Math.abs(p.v)).toBeLessThan(0.1)
      expect(p.penalty).toBe(0)
      return p.s
    })
    console.log(
      car.name,
      distances.map((x) => x.toFixed(1) + ' m')
    )
    expect(distances[0]).toBeGreaterThan(distances[1])
    expect(distances[1]).toBeGreaterThan(distances[2])
    expect(distances[2]).toBeGreaterThan(35)
  })
  test(car.name + ' 暴雨全圈，转向、过弯和终点', () => {
    const p = spawn()
    for (let i = 0; i < 360 / step && !p.finished; i++) {
      const target = frame(p.s + 15),
        now = frame(p.s, p.d)
      const alpha = angle(Math.atan2(target.x - now.x, now.z - target.z) - p.yaw)
      const steer = clamp(
        (2 * car.wheelbase * Math.sin(alpha)) / 15 / (0.53 / (1 + p.v * p.v * 0.0125) + 0.009),
        -1,
        1
      )
      drive(p, car, weather[0], { ...neutral, gas: +(p.v < 16), steer })
    }
    expect(p.s).toBe(length)
    expect(p.finished).toBe(true)
    expect(p.penalty).toBe(0)
  })
  for (const rain of weather) {
    test(car.name + ' ' + rain.name + ' NOA 自动起步、减速过弯并连续巡航两圈', () => {
      const p = spawn(0, true)
      let laps = 0,
        offset = 0,
        maxSpeed = 0,
        minSpeed = Infinity
      for (let i = 0; i < 450 / step && laps < 2; i++) {
        const previous = p.s
        drive(p, car, rain)
        if (previous > length - 1 && p.s < 1) laps++
        offset = Math.max(offset, Math.abs(p.d))
        maxSpeed = Math.max(maxSpeed, p.v)
        if (p.elapsed > 20) minSpeed = Math.min(minSpeed, p.v)
      }
      expect(laps).toBe(2)
      expect(p.finished).toBe(false)
      expect(p.penalty).toBe(0)
      expect(offset).toBeLessThan(1)
      expect(minSpeed).toBeGreaterThan(10)
      expect(maxSpeed - minSpeed).toBeGreaterThan(5)
    })
  }
}
test('碰撞后回到护栏内并罚时，手刹能停车', () => {
  const p = spawn(100)
  p.v = 22
  for (let i = 0; i < 2 / step; i++) drive(p, cars.i9, weather[0], { ...neutral, steer: 1 })
  expect(p.penalty).toBeGreaterThan(0)
  expect(Math.abs(p.d)).toBeLessThan(6.4)
  for (let i = 0; i < 20 / step; i++) drive(p, cars.i9, weather[0], { ...neutral, hand: true })
  expect(Math.abs(p.v)).toBeLessThan(0.1)
})
test('隧道内湿地制动短于同一雨量的露天路段', () => {
  const stops = [0, 2320].map((s) => {
    const p = spawn(s)
    p.v = 16
    for (let i = 0; i < 5 / step && p.v > 0.08; i++) drive(p, cars.i9, weather[0], { ...neutral, brake: 1 })
    return p.s - s
  })
  expect(stops[1]).toBeLessThan(stops[0] - 3)
})
