import * as T from 'three'
import { frame, gates, length, width, tunnel } from './track'
import { skyVertex, skyFragment, roadVertex, roadFragment } from './shaders'

export function glowMap() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [t, a] of [
    [0, 1],
    [0.07, 0.87],
    [0.14, 0.48],
    [0.25, 0.26],
    [0.5, 0.08],
    [1, 0],
  ])
    g.addColorStop(t, 'rgba(255,255,255,' + a + ')')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(c)
}
function billboard(n) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 160
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#081723'
  ctx.fillRect(0, 0, 1024, 160)
  ctx.fillStyle = '#7beefa'
  ctx.fillRect(0, 153, 1024, 7)
  ctx.font = '94px Russo'
  ctx.textAlign = 'center'
  ctx.fillText(n ? 'SECTOR   0' + (n + 1) : 'FINISH', 512, 116)
  for (let i = 0; i < 4; i++) {
    for (const side of [-1, 1]) {
      ctx.save()
      ctx.translate(512 + side * (314 + 42 * i), 80)
      ctx.scale(-side, 1)
      ctx.fillStyle = i < 2 ? '#7beefa' : '#eefaff'
      ctx.beginPath()
      ctx.moveTo(-29, -42)
      ctx.lineTo(-7, -42)
      ctx.lineTo(25, 0)
      ctx.lineTo(-7, 42)
      ctx.lineTo(-29, 42)
      ctx.lineTo(2, 0)
      ctx.fill()
      ctx.restore()
    }
  }
  return new T.CanvasTexture(c)
}

function tunnelTile() {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 512
  const ctx = tile.getContext('2d')
  const wash = ctx.createLinearGradient(0, 0, 0, 512)
  for (const [position, color] of [
    [0, '#162136'],
    [0.12, '#49556a'],
    [0.34, '#172235'],
    [0.43, '#a24418'],
    [0.55, '#1e2230'],
    [0.82, '#131928'],
    [1, '#04070f'],
  ])
    wash.addColorStop(position, color)
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, 512, 512)
  ctx.fillStyle = '#00071394'
  for (let i = 0; i < 512; i += 64) ctx.fillRect(0, i, 512, 2)
  for (let i = 0; i < 512; i += 128) ctx.fillRect(i, 0, 2, 512)
  return new T.CanvasTexture(tile)
}

export function city(scene, textures, uniforms) {
  const sky = new T.Mesh(
    new T.SphereGeometry(700, 64, 32),
    new T.ShaderMaterial({
      uniforms,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: skyVertex,
      fragmentShader: skyFragment,
    })
  )
  sky.frustumCulled = false
  sky.renderOrder = -2
  scene.add(sky)
  const vertices = [],
    path = [],
    ids = []
  for (let i = 0; i <= length; i += 2) {
    for (let side of [-1, 1]) {
      const d = side * (width + 0.3),
        p = frame(i, d)
      vertices.push(p.x, 0, p.z)
      path.push(d, i)
    }
    if (i < length) ids.push(i, i + 1, i + 2, i + 1, i + 3, i + 2)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(path, 2))
  geo.setIndex(ids)
  const road = new T.Mesh(
    geo,
    new T.ShaderMaterial({ uniforms, vertexShader: roadVertex, fragmentShader: roadFragment })
  )
  scene.add(road)

  const sets = new Map(),
    dummy = new T.Object3D(),
    up = new T.Vector3(0, 1, 0)
  const concrete = new T.MeshStandardMaterial({ color: 0x636f7d, metalness: 0.13, roughness: 0.61 })
  const steel = new T.MeshStandardMaterial({ color: 0x7e8c99, metalness: 0.69, roughness: 0.34 })
  const black = new T.MeshStandardMaterial({ color: 0x212d37, metalness: 0.36, roughness: 0.65 })
  const light = (r, g, b) => new T.MeshBasicMaterial({ color: new T.Color(r, g, b) })
  const ice = light(0.1, 1.11, 1.84),
    white = light(1.7, 2.4, 3.42),
    warm = light(5, 2.6, 1.1),
    red = light(5, 0.04, 0.01),
    gold = light(3.8, 1.6, 0.22)
  const lamps = [],
    markers = []
  function point(s, d, y) {
    const p = frame(s, d)
    return new T.Vector3(p.x, y, p.z)
  }
  function bar(a, b, w, h, mat) {
    dummy.position.addVectors(a, b).multiplyScalar(0.5)
    dummy.scale.set(w, b.distanceTo(a), h)
    dummy.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize())
    dummy.updateMatrix()
    if (!sets.has(mat)) sets.set(mat, [])
    sets.get(mat).push(dummy.matrix.clone())
  }
  function block(s, d, y, w, h, l, mat) {
    const p = frame(s, d)
    dummy.position.set(p.x, y, p.z)
    dummy.rotation.set(0, -p.yaw, 0)
    dummy.scale.set(w, h, l)
    dummy.updateMatrix()
    if (!sets.has(mat)) sets.set(mat, [])
    sets.get(mat).push(dummy.matrix.clone())
  }
  for (let side of [-1, 1]) {
    for (let s = 0; s < length; s += 5) {
      const d = side * (width + 0.14),
        segment = 5 * (1 - d * frame(s + 2.5).k)
      block(s + 2.5, d, 0.32, 0.31, 0.68, segment + 0.05, concrete)
      block(s + 2.5, d, 0.57, 0.34, 0.16, segment + 0.05, black)
      block(s + 2.5, d, 0.78, 0.09, 0.32, 0.1, steel)
      block(s + 2.5, d, 0.925, 0.15, 0.09, segment + 0.06, steel)
      block(s + 2.5, side * (width - 0.021), 0.6, 0.022, 0.045, segment - 0.066, side > 0 ? warm : ice)
      block(s, side * (width - 0.04), 0.41, 0.07, 0.13, 0.24, side > 0 ? gold : red)
      if (s % 10 === 0) {
        block(s, side * 6.44, 0.017, 0.085, 0.035, 0.16, white)
        if (side === 1) for (let x of [-2.24, 2.24]) block(s, x, 0.014, 0.095, 0.027, 0.135, white)
      }
      const turn = frame(s).k
      if (s % 15 === 0 && turn * side < -0.0055) {
        const d = side * 7.48
        block(s, d, 1.27, 0.08, 1.36, 0.08, steel)
        const plate = point(s, d, 1.67),
          yaw = frame(s).yaw - side * 0.42
        dummy.position.copy(plate)
        dummy.rotation.set(0, -yaw, 0)
        dummy.scale.set(1.08, 1.07, 0.07)
        dummy.updateMatrix()
        sets.get(black).push(dummy.matrix.clone())
        const q = (x, y) =>
          plate
            .clone()
            .add(
              new T.Vector3(
                x * Math.cos(yaw) - 0.06 * Math.sin(yaw),
                y,
                x * Math.sin(yaw) + 0.06 * Math.cos(yaw)
              )
            )
        for (let j of [-1, 1]) bar(q(0.22 * side, 0.4 * j), q(-0.17 * side, 0), 0.18, 0.13, gold)
      }
    }
    for (let s = 9; s < length; s += 30) {
      if (s > tunnel[0] && s < tunnel[1]) continue
      const d = side * 7.9
      block(s, d, 4.25, 0.155, 8.5, 0.155, steel)
      block(s, d, 0.94, 0.3, 1.9, 0.29, black)
      bar(point(s, d, 8.42), point(s, side * 5.45, 9.08), 0.13, 0.14, steel)
      bar(point(s, d, 7.89), point(s, side * 6.1, 8.88), 0.075, 0.08, steel)
      block(s, side * 5.42, 9.04, 1.28, 0.15, 0.4, black)
      block(s, side * 5.42, 8.935, 1.17, 0.069, 0.38, warm)
      lamps.push(point(s, side * 5.42, 8.9))
    }
  }
  const panel = new T.MeshStandardMaterial({
    color: 0x444d60,
    metalness: 0.42,
    roughness: 0.36,
    emissive: 0xffffff,
    emissiveMap: tunnelTile(),
    emissiveIntensity: 0.28,
  })
  const wallLights = []
  const amber = light(2.65, 0.52, 0.055)
  for (let s = tunnel[0]; s < tunnel[1]; s += 5) {
    const mid = s + 2.5,
      k = frame(mid).k
    block(mid, 0, 8.36, 18, 0.8, 5.58, black)
    block(mid, 0, 7.97, 1.24, 0.42, 5.12, steel)
    for (const sign of [-1, 1]) {
      const d = sign * 7.89,
        len = 5.08 * (1 - d * k)
      block(mid, d, 4.16, 0.55, 8.32, len, concrete)
      block(mid, sign * 7.56, 3.18, 0.09, 4.44, len - 0.085, panel)
      block(mid, sign * 7.5, 3.52, 0.07, 0.49, len - 0.08, black)
      block(mid, sign * 7.46, 3.49, 0.04, 0.09, len - 0.09, amber)
      block(mid, sign * 7.6, 6.69, 0.9, 2.58, len, black)
      block(mid, sign * 6.85, 7.26, 0.66, 1.7, len, steel)
      block(mid, sign * 4.18, 7.82, 0.34, 0.41, 4.39, warm)
      block(mid, sign * 1.21, 7.86, 0.09, 0.15, 5.07, steel)
      if (s % 20 === 0) {
        block(mid, sign * 7.4, 4.55, 0.19, 0.23, 1.5, white)
        wallLights.push(point(mid, sign * 7.27, 4.55))
        block(mid, sign * 7.28, 1.81, 0.41, 1.5, 0.77, black)
        block(mid, sign * 7.04, 1.87, 0.1, 0.96, 0.49, red)
        block(mid, sign * 7.05, 6.28, 0.68, 2.8, 0.32, concrete)
        if (sign === 1) block(mid, 0, 7.32, 14.39, 0.27, 0.25, steel)
      }
    }
  }
  for (const end of tunnel) {
    block(end, 0, 8.89, 19.6, 2.6, 1.5, steel)
    block(end, 0, 7.54, 16.5, 0.18, 1.67, warm)
    for (const side of [-1, 1]) {
      block(end, side * 8.67, 4.74, 2.18, 9.48, 1.53, black)
      block(end - 0.82, side * 8, 3.8, 0.26, 7.6, 0.1, amber)
      block(end - 0.85, side * 3.8, 8.7, 5.4, 0.082, 0.17, white)
    }
  }
  for (const span of [68, 248, 840, 970, 1810, 2000, 2730, 3040, 3540]) {
    for (let side of [-1, 1]) {
      const p = point(span, side * 9.3, -0.65),
        top = point(span, side * 1.6, 42)
      bar(p, top, 1.33, 2.05, concrete)
      bar(point(span, side * 8.62, 0), point(span, side * 0.98, 42), 0.17, 2.13, ice)
      bar(point(span - 1.12, side * 9.35, 0), point(span - 1.12, side * 1.58, 42), 0.35, 0.14, white)
      for (let j of [-1, 1]) {
        for (let i = 0; i < 12; i++) {
          const base = point(
            span + j * (13 + i * 4),
            side * (8.3 + Math.abs(frame(span).k) * i * i * 7),
            0.46
          )
          const end = p.clone().lerp(top, 0.45 + 0.047 * i)
          bar(base, end, 0.074, 0.074, steel)
          bar(base, base.clone().lerp(end, 0.078), 0.105, 0.105, ice)
        }
      }
      block(span, side * 1.59, 42.25, 0.28, 0.42, 0.28, red)
      markers.push(point(span, side * 1.59, 42.3))
    }
    block(span, 0, 32, 6.82, 1.65, 1.53, concrete)
    block(span, 0, 31.1, 6.93, 0.14, 1.61, ice)
  }
  for (let n = 0; n < gates; n++) {
    const s = (length * n) / gates
    for (let side of [-1, 1]) {
      block(s, side * 7.72, 3.64, 0.59, 7.36, 0.69, black)
      block(s, side * 7.385, 3.48, 0.089, 6.42, 0.7, ice)
    }
    block(s, 0, 6.28, 15.44, 1.69, 0.61, black)
    block(s, 0, 5.42, 15.23, 0.056, 0.69, ice)
    const sign = new T.Mesh(
      new T.PlaneGeometry(10, 1.58),
      new T.MeshBasicMaterial({ map: billboard(n), color: new T.Color(1.5, 1.7, 1.8) })
    )
    sign.position.copy(point(s - 0.34, 0, 6.28))
    sign.rotation.y = -frame(s).yaw
    scene.add(sign)
  }
  const cube = new T.BoxGeometry()
  for (const [mat, transforms] of sets) {
    const pieces = new T.InstancedMesh(cube, mat, transforms.length)
    transforms.forEach((matrix, i) => pieces.setMatrixAt(i, matrix))
    scene.add(pieces)
  }
  function halos(points, size, color) {
    const g = new T.BufferGeometry().setFromPoints(points)
    const lights = new T.Points(
      g,
      new T.PointsMaterial({
        size,
        color,
        map: textures.bloom,
        blending: T.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.58,
      })
    )
    scene.add(lights)
  }
  halos(lamps, 7.4, 0xffb984)
  halos(lamps, 2.5, 0xffdcad)
  halos(wallLights, 6.4, 0x9ed7ff)
  halos(markers, 5, 0xff190d)
  return road
}
