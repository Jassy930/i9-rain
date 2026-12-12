import * as T from 'three'
import { city, glowMap } from './city'
import { loadCar } from './car'
import { frame, angle, clamp, cover, tunnel, length } from './track'
import { cars } from './physics'
import { screenVertex, postFragment, brightFragment } from './shaders'

const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
export async function createScene(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance', antialias: false })
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const target = (extra = {}) =>
    new T.WebGLRenderTarget(1, 1, { type: hdr ? T.HalfFloatType : T.UnsignedByteType, ...extra })
  const gl = renderer.getContext()
  const samples = gl.getInternalformatParameter(gl.RENDERBUFFER, hdr ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES)
  const depthSamples = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, gl.SAMPLES)
  const msaa = [4, 2].find((n) => samples.includes(n) && depthSamples.includes(n)) || 0
  const world = target({ samples: msaa, resolveDepthBuffer: false })
  const reflection = target(),
    bloom = target({ generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, depthBuffer: false })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(45, 1, 0.36, 610),
    flipped = new T.PerspectiveCamera()
  const loader = new T.TextureLoader()
  const [skyline, storms, asphalt, env] = await Promise.all(
    ['bund.webp', 'storm.webp', 'road.jpg', 'city.jpg'].map((path) => loader.loadAsync('./' + path))
  )
  for (const tex of [skyline, storms, asphalt]) tex.wrapS = T.RepeatWrapping
  asphalt.wrapT = T.RepeatWrapping
  asphalt.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  env.colorSpace = T.SRGBColorSpace
  env.mapping = T.EquirectangularReflectionMapping
  scene.environment = env
  scene.environmentIntensity = 0.72
  scene.fog = new T.FogExp2(0x415b76, 0.0068)
  const textures = { skyline, storms, asphalt, bloom: glowMap() }
  const values = {
    ...textures,
    time: 0,
    flash: 0,
    wet: 1,
    speed: 0,
    brake: 0,
    carLength: 5.225,
    shake: 0,
    image: world.texture,
    soft: bloom.texture,
    reflected: reflection.texture,
    resolution: new T.Vector2(),
    tunnel: new T.Vector2(...tunnel),
    guide: new T.Vector4(),
    roadLight: new T.Vector3(),
    screen: new T.Vector2(),
    carPos: new T.Vector2(),
    heading: new T.Vector2(),
  }
  const u = Object.fromEntries(Object.entries(values).map(([name, value]) => [name, { value }]))
  const road = city(scene, textures, u)
  const ambient = new T.HemisphereLight(0xc6e4ff, 0x34435c, 1.19)
  const main = new T.DirectionalLight(0xd2e9ff, 1.72),
    rim = new T.DirectionalLight(0x95cbff, 1.85)
  const street = new T.PointLight(0xffca8a, 55, 16)
  main.position.set(-4, 9, -6)
  rim.position.set(5, 3, 6)
  scene.add(ambient, main, rim, street)
  const library = {}
  let car,
    frozen = false,
    quality = 1
  async function select(id) {
    if (!library[id]) library[id] = await loadCar(id, u)
    if (car) scene.remove(car.rig)
    car = library[id]
    scene.add(car.rig)
    u.carLength.value = cars[id].size
  }
  const post = (frag) =>
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms: u,
        depthTest: false,
        depthWrite: false,
        vertexShader: screenVertex,
        fragmentShader: frag,
      })
    )
  const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const highlight = post(brightFragment),
    finish = post(postFragment)
  function resize() {
    frozen = false
    const width = innerWidth,
      height = innerHeight
    const px = Math.min(Math.max(devicePixelRatio, 1.4), 3, Math.sqrt(3200000 / (width * height))) * quality
    const w = Math.max(2, Math.round(width * px)),
      h = Math.max(2, Math.round(height * px))
    camera.aspect = width / height
    renderer.setSize(w, h, false)
    world.setSize(w, h)
    const reflected = Math.min(0.67, Math.sqrt(890000 / (w * h)))
    reflection.setSize(Math.round(w * reflected), Math.round(h * reflected))
    bloom.setSize(Math.round(w / 4), Math.round(h / 4))
    u.resolution.value.set(w, h)
    u.screen.value.set(w, h)
  }
  addEventListener('resize', resize)
  resize()

  const drops = 6200,
    streaks = new Float32Array(drops * 6),
    fall = new T.BufferGeometry()
  const seeds = Float32Array.from({ length: drops * 3 }, Math.random)
  const attr = new T.BufferAttribute(streaks, 3).setUsage(T.DynamicDrawUsage)
  fall.setAttribute('position', attr)
  const rain = new T.LineSegments(
    fall,
    new T.LineBasicMaterial({
      color: 0x9ec9e8,
      transparent: true,
      opacity: 0.18,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  rain.frustumCulled = false
  scene.add(rain)
  const dust = new T.BufferGeometry()
  const sprayCount = 520,
    dustPos = new T.BufferAttribute(new Float32Array(sprayCount * 3), 3)
  dust.setAttribute('position', dustPos)
  const spray = new T.Points(
    dust,
    new T.PointsMaterial({
      map: textures.bloom,
      size: 1.14,
      color: 0xadcfe1,
      opacity: 0.3,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  spray.frustumCulled = false
  scene.add(spray)
  function weather(p, t, amount, menu) {
    const count = Math.floor(drops * amount)
    fall.setDrawRange(0, count * 2)
    const { x, z } = camera.position
    const vx = Math.sin(p.yaw) * p.v * 0.012,
      vz = -Math.cos(p.yaw) * p.v * 0.012
    rain.material.opacity = menu ? 0.168 : 0.185
    for (let i = 0; i < count; i++) {
      const k = i * 3,
        j = k * 2
      const a = seeds[k],
        b = seeds[k + 1],
        c = seeds[k + 2]
      const rx = ((a * 27 + t * 1.6 - (x % 27) + 54) % 27) - 13.5 + x
      const rz = ((b * 27 - (z % 27) + 54) % 27) - 13.5 + z
      const ry = (((c * 13 - t * (10 + 2.3 * a)) % 13) + 13) % 13
      const len = 0.137 + b * 0.25
      streaks[j] = rx
      streaks[j + 1] = ry
      streaks[j + 2] = rz
      streaks[j + 3] = rx - 0.21 * len + vx
      streaks[j + 4] = ry + len
      streaks[j + 5] = rz + vz
    }
    attr.needsUpdate = true
    spray.visible = !menu && p.v > 2
    if (!spray.visible) return
    spray.position.copy(car.rig.position)
    spray.rotation.copy(car.rig.rotation)
    spray.material.opacity = Math.min(p.v / 127, 0.3) * amount
    for (let i = 0; i < sprayCount; i++) {
      const f = (seeds[i] + t * 1.88) % 1
      const side = i % 2 ? 1 : -1
      dustPos.setXYZ(
        i,
        side * (0.87 + f * (seeds[i + 900] - 0.25) * 2),
        0.06 + f * (1.18 - f) * seeds[i + 600] * Math.min(p.v / 11, 2.5),
        1.73 + f * p.v * 0.38
      )
    }
    dustPos.needsUpdate = true
  }
  const look = v(),
    offset = v(),
    goal = v()
  let yaw = 0,
    avg = 0,
    frames = 0,
    lastQuality = 0,
    previousCar
  function draw(p, mode, rainfall, view, t, dt, orbit) {
    if (!car) return
    const menu = mode === 'garage',
      action = mode === 'drive',
      portrait = camera.aspect <= 1
    if (frozen && !menu && !action) return
    frozen = !menu && !action
    const roof = cover(p.s),
      speed = Math.abs(p.v),
      place = frame(p.s, p.d)
    const pos = car.rig.position.set(place.x, 0, place.z)
    car.rig.rotation.y = -p.yaw
    car.update(p)
    const ahead = frame(p.s + 8, p.d),
      side = frame(Math.round((p.s - 9) / 30) * 30 + 9, p.d < 0 ? -5.48 : 5.48)
    street.position.set(side.x, 6.4, side.z)
    if (roof > 0) street.position.lerp(v(pos.x, 5.75, pos.z), roof)
    street.intensity = 55 + roof * (23 + 12 * Math.cos(p.s * 1.2566))
    ambient.intensity = 1.19 - roof * 0.53
    rim.intensity = 1.85 - roof * 1.33
    scene.environmentIntensity = 0.72 - 0.49 * roof
    scene.fog.color.setRGB(0.052 - 0.021 * roof, 0.103 - 0.069 * roof, 0.18 - 0.129 * roof)
    scene.fog.density = 0.0053 + rainfall * 0.0023
    u.time.value = t
    u.wet.value = rainfall * (1 - 0.93 * roof)
    u.brake.value = +p.braking
    u.speed.value = speed / 49
    u.shake.value = p.impact
    u.carPos.value.set(pos.x, pos.z)
    u.heading.value.set(Math.sin(p.yaw), -Math.cos(p.yaw))
    u.guide.value.set(p.noa ? p.s : -1, p.d, angle(p.yaw - place.yaw), length)
    u.roadLight.value.set(p.s, roof, p.d)
    const storm = t % 17.9
    const flash =
      rainfall > 0.8
        ? Math.exp(-Math.abs(storm - 9.3) * 13) + 0.48 * Math.exp(-Math.abs(storm - 9.6) * 21)
        : 0
    u.flash.value = flash * (1 - roof)
    main.intensity = (1.43 + flash * 3.2) * (1 - 0.84 * roof)
    const fov = portrait ? 55 : 43
    if (menu) {
      const theta = orbit - 0.66 + Math.sin(t * 0.16) * 0.052
      const range = portrait ? 6.15 / camera.aspect + 0.35 : Math.max(6.05, 11.68 / camera.aspect + 1.3)
      offset.set(Math.sin(theta) * range, 1.36 + 0.095 * Math.cos(t * 0.39), Math.cos(theta) * range)
      goal.copy(pos).add(offset)
      look.copy(pos).y = 0.86
      camera.fov = portrait ? 49 : 36
      camera.setViewOffset(
        innerWidth,
        innerHeight,
        menu && !portrait ? -innerWidth * 0.139 : innerWidth * 0.036,
        portrait ? innerHeight * 0.094 : -innerHeight * 0.048,
        innerWidth,
        innerHeight
      )
      camera.position.copy(goal)
      yaw = p.yaw
    } else if (view === 3) {
      camera.clearViewOffset()
      const pan = Math.cos(p.elapsed * 0.22) * (portrait ? 1.9 : 3.2)
      const distance = portrait ? 3 + 3.15 / camera.aspect : 7.15
      camera.position.set(pan, 1.27, -distance).applyQuaternion(car.rig.quaternion).add(pos)
      look.copy(pos).y = 0.92
      camera.fov = portrait ? 48 : 34
      yaw = p.yaw
    } else {
      camera.clearViewOffset()
      if (previousCar !== p) yaw = p.yaw
      previousCar = p
      yaw += angle(p.yaw - yaw) * (1 - Math.exp(-dt * 7))
      const hood = view === 2,
        low = view === 1
      const heading = hood ? p.yaw : yaw
      const dist = hood ? -1.17 : (low ? 6.42 : 8.9) + (portrait ? 2.28 : 0) + speed * 0.018 + (p.noa ? 1 : 0)
      const height = hood ? 1.68 : low ? 1.66 : p.noa ? 3.95 : 2.92
      offset.set(-Math.sin(heading) * dist, height, Math.cos(heading) * dist)
      if (p.noa && !hood) {
        const pan = low ? -3.5 : Math.sin(p.elapsed * 0.21) * 1.55
        offset.addScaledVector(v(Math.cos(heading), 0, Math.sin(heading)), pan * (portrait ? 0.72 : 1))
      }
      goal.copy(pos).add(offset)
      if (!hood) {
        // 甩尾时保持跟车镜头在护栏内。
        const behind = frame(p.s - dist * Math.cos(heading - place.yaw))
        const normal = v(Math.cos(behind.yaw), 0, Math.sin(behind.yaw))
        const drift = (goal.x - behind.x) * normal.x + (goal.z - behind.z) * normal.z
        goal.addScaledVector(normal, clamp(drift, -6.92, 6.92) - drift)
      }
      goal.y +=
        0.004 * Math.sin(t * 51) * Math.min(1, speed / 30) +
        Math.max(0, p.impact - 0.5) * 0.38 * Math.sin(t * 105)

      if (p.noa && !hood) {
        const target = frame(p.s + (low ? 3 : 9), p.d * 0.6)
        look.set(target.x, low ? 0.99 : 0.48, target.z)
      } else {
        look.set(
          pos.x + Math.sin(heading) * 10,
          hood ? 1.27 : low ? 0.95 : 0.34,
          pos.z - Math.cos(heading) * 10
        )
        if (!hood) look.lerp(v(ahead.x, 0.66, ahead.z), 0.18)
      }
      camera.fov = fov + (hood ? 21 : low ? 6 : 0) + Math.min(speed * 0.23, 11)
      camera.position.copy(goal)
    }
    camera.lookAt(look)
    camera.updateProjectionMatrix()
    weather(p, t, rainfall * (1 - roof), menu)
    // 在路面下方镜像相机，倒影取样时翻转纵坐标。
    flipped.copy(camera)
    flipped.position.y *= -1
    flipped.up.set(0, 1, 0)
    const dir = camera.getWorldDirection(v())
    dir.y *= -1
    flipped.lookAt(dir.add(flipped.position))
    flipped.projectionMatrix.elements[9] *= -1
    road.visible = rain.visible = spray.visible = false
    renderer.setRenderTarget(reflection)
    renderer.render(scene, flipped)
    road.visible = rain.visible = true
    spray.visible = !menu && p.v > 2
    renderer.setRenderTarget(world)
    renderer.render(scene, camera)
    renderer.setRenderTarget(bloom)
    renderer.render(highlight, flat)
    renderer.setRenderTarget(null)
    renderer.render(finish, flat)
    if (action && ++frames > 15) {
      avg = avg * 0.925 + dt * 0.075
      if (t - lastQuality > 3 && ((avg > 0.038 && quality > 0.7) || (avg < 0.022 && quality < 1))) {
        quality = clamp(quality + (avg > 0.038 ? -0.1 : 0.08), 0.7, 1)
        lastQuality = t
        resize()
      }
    }
  }
  return { select, draw }
}
