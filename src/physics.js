import { angle, clamp, frame, length, width, cover } from './track'

export const cars = {
  i9: {
    name: 'i9',
    mass: 2740,
    power: 395000,
    force: 15400,
    wheelbase: 3.15,
    height: 1.757,
    size: 5.225,
    radius: 0.384,
    tail: 1.08,
  },
  l7: {
    name: 'L7',
    mass: 2460,
    power: 330000,
    force: 12600,
    wheelbase: 3,
    height: 1.761,
    size: 5.05,
    radius: 0.38,
    tail: 1.13,
  },
  l9: {
    name: 'L9',
    mass: 2570,
    power: 330000,
    force: 13400,
    wheelbase: 3.105,
    height: 1.821,
    size: 5.22,
    radius: 0.38,
    tail: 1.13,
  },
}
export const weather = [
  { name: '暴雨', rain: 1, mu: 0.67 },
  { name: '中雨', rain: 0.57, mu: 0.76 },
  { name: '小雨', rain: 0.21, mu: 0.85 },
]
export const step = 1 / 120
export function spawn(s = 0, noa = false) {
  return {
    noa,
    s,
    d: 0,
    v: 0,
    side: 0,
    yaw: frame(s).yaw,
    spin: 0,
    steer: 0,
    ax: 0,
    ay: 0,
    roll: 0,
    pitch: 0,
    wheel: 0,
    impact: 0,
    penalty: 0,
    elapsed: 0,
    braking: false,
    slip: 0,
    finished: false,
  }
}

const steeringLimit = (speed) => 0.53 / (1 + speed * speed * 0.0125) + 0.009

function cruise(p, car, rain) {
  const distance = 6 + p.v * 0.3
  const here = frame(p.s, p.d),
    aim = frame(p.s + distance)
  const heading = angle(Math.atan2(aim.x - here.x, here.z - aim.z) - p.yaw)
  const steer = Math.atan((2 * car.wheelbase * Math.sin(heading)) / distance) / steeringLimit(p.v)

  // 按前方弯道的横向加速度和可用减速距离规划入弯速度。
  let limit = 25 - 3 * rain.rain
  for (let ahead = 0; ahead <= 120; ahead += 6) {
    const curvature = Math.abs(frame(p.s + ahead).k)
    const curveSpeed2 = (4.2 * rain.mu) / Math.max(curvature, 0.0001)
    limit = Math.min(limit, Math.sqrt(curveSpeed2 + 3.4 * Math.max(0, ahead - 15)))
  }
  const error = limit - p.v
  return {
    steer: clamp(steer, -1, 1),
    gas: clamp(error * 0.24 + 0.045, 0, 0.58),
    brake: clamp(-error * 0.16, 0, 0.29),
    hand: false,
  }
}

export function drive(p, car, rain, keys) {
  if (p.finished) return
  const dt = step,
    { mass: m, wheelbase: L } = car,
    g = 9.81
  const road = frame(p.s),
    speed = Math.abs(p.v)
  if (p.noa) keys = cruise(p, car, rain)
  const steerTarget = keys.steer * steeringLimit(speed)
  p.steer += (steerTarget - p.steer) * (1 - Math.exp(-dt * (keys.steer ? 6.5 : 10)))
  const direction = keys.gas - keys.brake
  p.braking = direction * p.v < -0.12 || keys.hand
  const reverse = direction < 0 && p.v <= 0
  const driveForce = reverse
    ? 5000 * clamp(1 - speed / 6, 0, 1)
    : Math.min(car.force, car.power / Math.max(speed, 1)) * clamp((56 - speed) / 5, 0, 1)
  const request = direction * (direction * p.v < 0 ? m * g : driveForce)
  const resistance = 0.45 * p.v * speed + m * g * 0.015 * Math.tanh(p.v * 3)
  const roof = cover(p.s)
  const water = rain.rain * (1 - roof) * clamp((speed - 21) / 32, 0, 1)
  const mu = (rain.mu + (0.92 - rain.mu) * roof) * (1 - 0.2 * water - (Math.abs(p.d) > 5.8 ? 0.18 : 0))
  const a = L * 0.49,
    b = L - a
  const frontLoad = clamp(b / L - (p.ax * 0.59) / (L * g), 0.3, 0.72)
  const front = m * g * frontLoad * mu,
    rear = m * g * (1 - frontLoad) * mu
  const split = p.braking ? frontLoad : 0.47
  const limit = p.braking ? 0.965 : 0.945
  const fxF = clamp(request * split, -front * limit, front * limit)
  const fxR = keys.hand
    ? -rear * 0.96 * Math.tanh(2 * p.v)
    : clamp(request * (1 - split), -rear * limit, rear * limit)
  // 每根轴的纵向力和侧向力共享同一个摩擦圆。
  const slipF = Math.atan2(p.side + a * p.spin, Math.max(2, speed)) - p.steer * clamp(p.v / 2, -1, 1)
  const slipR = Math.atan2(p.side - b * p.spin, Math.max(2, speed))
  const fyF = -Math.sqrt(Math.max(0, front * front - fxF * fxF)) * Math.tanh(12 * slipF)
  const fyR = -Math.sqrt(Math.max(0, rear * rear - fxR * fxR)) * Math.tanh(14 * slipR)
  const steerForce = fyF * Math.cos(p.steer) + fxF * Math.sin(p.steer)
  const long = (fxF * Math.cos(p.steer) - fyF * Math.sin(p.steer) + fxR - resistance) / m
  const lateral = (steerForce + fyR) / m
  p.ax += (long - p.ax) * dt * 10
  p.ay += (lateral - p.ay) * dt * 10
  p.spin += ((steerForce * a - fyR * b) / (m * L * L * 0.265) - p.spin * 0.38) * dt
  p.v += (long + p.side * p.spin) * dt
  p.side += (lateral - p.v * p.spin) * dt
  if (speed < 2) {
    const low = dt * (2 - speed) * 13
    p.spin += ((p.v * Math.tan(p.steer)) / L - p.spin) * low
    p.side += (p.spin * b - p.side) * low
  }
  if (keys.hand && speed < 0.15) p.v = 0
  p.yaw = angle(p.yaw + p.spin * dt)
  const delta = angle(p.yaw - road.yaw)
  const c = Math.cos(delta),
    s = Math.sin(delta)
  const forward = p.v * c - p.side * s,
    across = p.v * s + p.side * c
  p.s += (dt * forward) / (1 - p.d * road.k)
  p.d += dt * across
  p.impact = Math.max(0, p.impact - dt)
  const edge = width - 1.0 * Math.abs(c) - car.size * 0.5 * Math.abs(s)
  if (Math.abs(p.d) > edge) {
    const sign = Math.sign(p.d)
    p.d = edge * sign
    if (sign * across > 0) {
      if (p.impact === 0 && Math.abs(across) > 1.25) {
        p.penalty += 2
        p.impact = 0.75
      }
      const tangential = forward * (1 - Math.min(0.65, 0.046 * Math.abs(across) + 0.82 * dt))
      p.v = tangential * c - 0.22 * across * s
      p.side = -tangential * s - 0.22 * across * c
      p.spin -= clamp(sign * Math.abs(across) * 0.085, -0.8, 0.8) * Math.sign(c)
      p.spin *= 0.57
    }
  }
  if (p.s < 0) {
    p.s = 0
    if (forward < 0) {
      p.v = 0
      p.side = 0
    }
  }
  p.wheel += (p.v * dt) / car.radius
  p.roll += (-p.ay * 0.009 - p.roll) * dt * 6
  p.pitch += (-p.ax * 0.005 - p.pitch) * dt * 7
  p.slip = Math.min(1, Math.max(Math.abs(slipF), Math.abs(slipR)) * 6)
  p.elapsed += dt
  if (p.s >= length) {
    if (p.noa) p.s -= length
    else {
      p.s = length
      p.finished = true
    }
  }
}
