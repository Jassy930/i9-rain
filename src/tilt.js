import { clamp } from './track'

const rad = Math.PI / 180
export function inclination(beta, gamma, rotation) {
  // 把重力投影到当前屏幕的左右轴，横屏两个方向的符号相反。
  const x = Math.cos(beta * rad) * Math.sin(gamma * rad)
  const y = Math.sin(beta * rad)
  return Math.asin(clamp(x * Math.cos(rotation * rad) + y * Math.sin(rotation * rad), -1, 1)) / rad
}

export function steering(degrees) {
  return Math.sign(degrees) * clamp((Math.abs(degrees) - 2) / 26, 0, 1)
}
