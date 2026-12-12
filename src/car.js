import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { cars } from './physics'

const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
export async function loadCar(id, bloom) {
  const spec = cars[id],
    rig = new T.Group(),
    body = new T.Group()
  const { scene: model } = await gltf.loadAsync('./cars/' + id + '.glb')
  rig.add(body)
  body.add(model)
  body.position.y = spec.height / 2
  model.rotation.y = -Math.PI / 2
  const parts = {},
    lamps = new Set(),
    wheels = [],
    materials = new Set()
  model.updateMatrixWorld(true)
  model.traverse((node) => {
    if (node.name.startsWith('Wheel')) (parts[node.name.slice(5, 7)] ??= []).push(node)
    if (!node.isMesh) return
    const mat = node.material
    if (materials.has(mat)) return
    materials.add(mat)
    if (mat.name === 'TailStrip') {
      mat.emissive.setRGB(1, 0.004, 0.01)
      mat.emissiveIntensity = 5
      mat.side = T.DoubleSide
      lamps.add(mat)
    } else if (mat.name === 'HeadStrip') {
      mat.emissiveIntensity = 5
      mat.side = T.DoubleSide
    } else if (mat.name === 'Pearl') {
      mat.envMapIntensity = 1.62
      mat.onBeforeCompile = (shader) => {
        shader.vertexShader =
          'varying vec3 localPos;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nlocalPos=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));'
          )
        shader.fragmentShader =
          'varying vec3 localPos;\n' +
          shader.fragmentShader.replace(
            '#include <normal_fragment_maps>',
            `
          #include <normal_fragment_maps>
          vec3 tile=localPos*vec3(81.,68.,81.);
          vec3 cell=floor(tile);
          float seed=fract(sin(dot(mod(cell,111.),vec3(11.1,97.2,46.)))*4523.4);
          vec3 offset=fract(tile)-.5+vec3(.5-seed,seed-.5,.1)*.45;
          float bead=(1.-smoothstep(.075,.24,length(offset)))*smoothstep(.38,1.,seed);
          normal=normalize(normal+normalize(offset)*bead*.43);
          roughnessFactor=mix(roughnessFactor,.06,bead);
        `
          )
      }
    } else if (mat.name === 'Tint') {
      mat.envMapIntensity = 1.4
      mat.color.setRGB(0.004, 0.012, 0.019)
    } else if (/轮胎|luntai/.test(mat.name)) {
      mat.color.multiplyScalar(0.26)
      mat.roughness = 0.61
      mat.metalness = 0.05
    }
  })
  for (const [code, nodes] of Object.entries(parts)) {
    const bounds = new T.Box3()
    for (const n of nodes) bounds.expandByObject(n)
    const hub = new T.Group(),
      rotor = new T.Group()
    bounds.getCenter(hub.position)
    rig.add(hub)
    hub.add(rotor)
    for (const node of nodes) rotor.attach(node)
    wheels.push({ hub, rotor, front: code[0] === 'F' })
  }
  // 各车型前灯带的高度及每隔 12 厘米的车头轮廓，单位为米。
  const profiles = {
    i9: [-0.086, 2.584, 2.581, 2.574, 2.562, 2.544, 2.494, 2.418],
    l7: [0.092, 2.467, 2.461, 2.45, 2.438, 2.405, 2.35, 2.238],
    l9: [0.091, 2.552, 2.548, 2.541, 2.52, 2.488, 2.441, 2.328],
  }
  const [h, ...depths] = profiles[id]
  const strip = []
  for (let i = -6; i <= 6; i++)
    strip.push(new T.Vector3(i * 0.12, h + 0.026 * (i / 6) ** 4, -depths[Math.abs(i)]))
  const led = new T.Mesh(
    new T.TubeGeometry(new T.CatmullRomCurve3(strip), 60, 0.014, 6),
    new T.MeshBasicMaterial({ color: new T.Color(2.7, 4.2, 5.5) })
  )
  body.add(led)
  const glow = []
  function flare(x, y, z, w, h, color, power) {
    const lamp = new T.Sprite(
      new T.SpriteMaterial({
        map: bloom,
        color,
        opacity: power,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    )
    lamp.position.set(x, y - spec.height / 2, z)
    lamp.scale.set(w, h, 1)
    body.add(lamp)
    return lamp
  }
  const rear = { i9: 2.588, l9: 2.61, l7: 2.49 }[id]
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.117
    glow.push(flare(x, spec.tail, rear - 0.26 * x * x, 0.84, 0.32, 0xff0816, 0.25))
  }
  for (const pt of strip) flare(pt.x, pt.y + spec.height / 2, pt.z - 0.021, 0.55, 0.24, 0xa4e3ff, 0.165)
  for (const side of [-1, 1]) {
    flare(0.78 * side, 0.69, -spec.size / 2 + 0.14, 1.7, 1.1, 0xbdeaff, 0.76)
  }
  function update(p) {
    for (const wheel of wheels) {
      if (wheel.front) wheel.hub.rotation.y = -p.steer
      wheel.rotor.rotation.x = -p.wheel
    }
    body.rotation.z = -p.roll
    body.rotation.x = -p.pitch
    for (const light of lamps) light.emissiveIntensity = p.braking ? 12 : 4.8
    for (const lamp of glow) lamp.material.opacity = p.braking ? 0.52 : 0.25
  }
  return { rig, update }
}
