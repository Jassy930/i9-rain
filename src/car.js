import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { cars } from './physics'

const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
export async function loadCar(id, { bloom, skyline, wet, roadLight, carPos, heading }) {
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
  // 轮轴中心需要包含车身离地高度。
  rig.updateMatrixWorld(true)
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
    } else if (mat.name === 'Pearl' || mat.name === 'Tint') {
      if (mat.name === 'Tint') mat.color.setRGB(0.004, 0.012, 0.019)
      mat.envMapIntensity = mat.name === 'Tint' ? 0.86 : 1.42
      mat.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, { skyline, wet, roadLight, carPos, heading })
        shader.vertexShader =
          'varying vec3 localPos, surfacePos;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
            localPos=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
            surfacePos=(modelMatrix*vec4(position,1.)).xyz;`
          )
        shader.fragmentShader =
          'varying vec3 localPos, surfacePos; uniform sampler2D skyline; uniform float wet; uniform vec2 carPos, heading; uniform vec3 roadLight;\n' +
          shader.fragmentShader
            .replace(
              '#include <normal_fragment_maps>',
              `
          #include <normal_fragment_maps>
          vec3 tile=localPos*vec3(55.,48.,55.);
          vec3 cell=floor(tile);
          float seed=fract(sin(dot(mod(cell,111.),vec3(11.1,97.2,46.)))*4523.4);
          vec3 offset=fract(tile)-.5+vec3(.5-seed,seed-.5,.1)*.45;
          float bead=(1.-smoothstep(.075,.24,length(offset)))*smoothstep(.38,1.,seed);
          bead*=wet*(1.-smoothstep(.34,1.,length(fwidth(tile))));
          normal=normalize(normal+normalize(offset)*bead*.39);
          roughnessFactor=mix(roughnessFactor,.06,bead);
        `
            )
            .replace(
              '#include <opaque_fragment>',
              `
          vec3 eye=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
          float facing=1.-clamp(dot(eye,normal),0.,1.);
          float roof=roadLight.y;
          vec2 uvSky=vec2(atan(ray.x,-ray.z)/6.283185+.506,clamp(ray.y*.65+.044,.01,.48));
          vec3 city=texture2D(skyline,uvSky,roughness*8.).rgb;
          vec3 lights=pow(city,vec3(3.2))*vec3(.39,.61,1.)*(1.-roof);
          lights*=smoothstep(-.06,.04,ray.y);
          // 沿反射方向找灯具平面上的交点，让灯光随行驶划过车身。
          vec3 hit=surfacePos+ray*(mix(8.9,7.62,roof)-surfacePos.y)/max(.08,ray.y);
          float along=dot(hit.xz-carPos,heading)+roadLight.x;
          float across=abs(dot(hit.xz-carPos,vec2(-heading.y,heading.x))+roadLight.z);
          float lamp=abs(mod(along+6.,30.)-15.);
          vec2 delta=vec2(across-5.42,lamp)/vec2(1.22,.92);
          float strip=1.-smoothstep(.12,.47,abs(across-4.18));
          float overhead=mix(exp(-dot(delta,delta)),strip,roof);
          lights+=vec3(2.5,1.3,.58)*overhead*smoothstep(.15,.6,ray.y);
          outgoingLight+=lights*(.14+.46*facing*facing)*(1.3-roughness*3.);
          #include <opaque_fragment>
          `
            )
      }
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
  function flare(x, y, z, w, h, color, power, parent = body) {
    const lamp = new T.Sprite(
      new T.SpriteMaterial({
        map: bloom.value,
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
    parent.add(lamp)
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
  // 压缩车模没有导出隐藏的智驾灯，沿各车型的灯罩表面补齐。
  const signals = new T.Group()
  body.add(signals)
  const cyan = new T.MeshBasicMaterial({
    name: 'NOA',
    vertexColors: true,
    transparent: true,
    side: T.DoubleSide,
    forceSinglePass: true,
  })
  function signal(...points) {
    const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)))
    const lens = new T.PlaneGeometry(1, 0.03, 8, 2)
    const { position, uv } = lens.attributes
    const colors = []
    for (let i = 0; i < position.count; i++) {
      const { x, y, z } = path.getPoint(uv.getX(i))
      const dy = position.getY(i)
      position.setXYZ(i, x, y + dy, z)
      if (dy === 0) colors.push(0.065, 2.4, 5.1)
      else colors.push(0, 0.29, 2.8)
    }
    lens.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    const light = new T.Mesh(lens, cyan)
    // 先叠加刹车灯和近光灯的光晕，避免把相邻的青蓝灯芯冲成白色。
    light.renderOrder = 1
    signals.add(light)
    const { x, y, z } = path.getPoint(0.5)
    flare(x, y + spec.height / 2, z, 0.55, 0.28, 0x00deff, 1, signals)
  }
  if (id === 'i9') signal([-0.079, 0.173, 2.571], [0, 0.173, 2.573], [0.079, 0.173, 2.571])
  if (id === 'l9') signal([-0.123, 0.201, 2.58], [0, 0.201, 2.585], [0.123, 0.201, 2.58])
  for (const s of [-1, 1]) {
    if (id === 'i9') {
      signal([s * 0.719, -0.348, -2.477], [s * 0.789, -0.342, -2.433], [s * 0.85, -0.337, -2.383])
      signal(
        [s * 1.092, 0.279, -0.961],
        [s * 1.125, 0.284, -0.925],
        [s * 1.132, 0.288, -0.889],
        [s * 1.122, 0.294, -0.847]
      )
    } else if (id === 'l7') {
      signal([s * 0.037, 0.221, 2.47], [s * 0.13, 0.221, 2.467])
      signal([s * 0.75, -0.244, -2.333], [s * 0.811, -0.241, -2.295], [s * 0.872, -0.237, -2.256])
      signal([s * 0.842, 0.122, -2.073], [s * 0.868, 0.132, -2.005], [s * 0.889, 0.141, -1.928])
    } else {
      signal([s * 0.75, -0.236, -2.424], [s * 0.811, -0.232, -2.386], [s * 0.872, -0.229, -2.346])
      signal([s * 0.845, 0.118, -2.19], [s * 0.872, 0.128, -2.133], [s * 0.896, 0.137, -2.051])
    }
  }
  function update(p) {
    signals.visible = p.noa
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
