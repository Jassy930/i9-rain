import { test, expect } from 'bun:test'
import { inclination, steering } from './tilt'

test('体感在竖屏和两个横屏方向都向屏幕下沉的一侧转弯', () => {
  expect(inclination(0, 17, 0)).toBeCloseTo(17)
  expect(inclination(17, -60, 90)).toBeCloseTo(17)
  expect(inclination(-17, 60, -90)).toBeCloseTo(17)
  expect(inclination(17, 60, 270)).toBeCloseTo(-17)
  expect(inclination(0, 17, 180)).toBeCloseTo(-17)
})

test('体感以握持角为中心，过滤手抖并限制最大转向', () => {
  const center = inclination(6, 45, 90)
  expect(steering(inclination(5, 45, 90) - center)).toBeCloseTo(0)
  expect(steering(15)).toBeCloseTo(0.5)
  expect(steering(-38)).toBe(-1)
  expect(steering(38)).toBe(1)
})
