import { afterAll, expect, spyOn, test } from 'bun:test'
import { Box3, Group, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { loadCar } from './car'
import { spawn } from './physics'

const loader = spyOn(GLTFLoader.prototype, 'loadAsync')
afterAll(() => loader.mockRestore())

for (const [id, front, mirrors, rear] of [
  ['i9', 2, 2, 1],
  ['l7', 4, 0, 2],
  ['l9', 4, 0, 1],
]) {
  test(id + ' 的 NOA 灯位正确，制动时保持常亮，退出后熄灭', async () => {
    loader.mockResolvedValueOnce({ scene: new Group() })
    const { rig, update } = await loadCar(id, { bloom: { value: null } })
    function lit(noa, braking) {
      update({ ...spawn(0, noa), braking })
      const count = { front: 0, mirrors: 0, rear: 0 }
      rig.traverseVisible((part) => {
        if (part.material?.name !== 'NOA') return
        const { x, z } = new Box3().setFromObject(part).getCenter(new Vector3())
        if (z > 0) count.rear++
        else if (Math.abs(x) > 1) count.mirrors++
        else count.front++
      })
      return count
    }
    expect(lit(true, false)).toEqual({ front, mirrors, rear })
    expect(lit(true, true)).toEqual({ front, mirrors, rear })
    expect(lit(false, true)).toEqual({ front: 0, mirrors: 0, rear: 0 })
  })
}
