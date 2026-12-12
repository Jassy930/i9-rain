import { createScene } from './scene'
import { cars, drive, spawn, step, weather } from './physics'
import { angle, clamp, frame, gates, length, cover } from './track'
import { sound, noise } from './sound'
import { inclination, steering } from './tilt'

const $ = (id) => document.getElementById(id)
const canvas = $('world'),
  panel = $('panel'),
  buttons = document.querySelectorAll('[data-car]')
const keys = new Set(),
  controls = { gas: 0, brake: 0, steer: 0, hand: false }
let mode = 'garage',
  id = 'i9',
  level = 0,
  p = spawn(),
  view = 0,
  scene,
  orbit = 0,
  enabled = false
let last = 0,
  acc = 0,
  t = 0,
  until = 0,
  ready = false,
  failed = false
const format = (t) =>
  [Math.floor(t / 60), Math.floor(t % 60)].map((x) => String(x).padStart(2, '0')).join(':') +
  '.' +
  String(Math.floor(t * 1000) % 1000).padStart(3, '0')
const scoreKey = () => ['rainline', id, level].join('-')
function best() {
  try {
    return Number(localStorage.getItem(scoreKey())) || 0
  } catch {
    return 0
  }
}
function choices() {
  for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.car === id)
  for (const b of document.querySelectorAll('[data-rain]'))
    b.setAttribute('aria-pressed', +b.dataset.rain === level)
  $('best').textContent = best() ? format(best()) : '--:--.---'
  $('variant').textContent = '理想 ' + cars[id].name
  $('driver').textContent = cars[id].name + ' · ' + weather[level].name
}
function message(msg, duration = 1.6) {
  $('notice').textContent = msg
  until = t + duration
}
const tilt = $('tilt')
let tiltEnabled = false,
  tiltSteer = 0,
  rotation,
  center,
  sensorTimeout
function orient({ beta, gamma }) {
  if (!Number.isFinite(beta) || !Number.isFinite(gamma)) return
  const screenAngle = screen.orientation?.angle ?? window.orientation ?? 0
  const roll = inclination(beta, gamma, screenAngle)
  if (screenAngle !== rotation) {
    clearTimeout(sensorTimeout)
    rotation = screenAngle
    center = roll
    message('体感已校准 · 左右倾斜转向', 2.4)
  }
  tiltSteer = steering(roll - center)
  tilt.querySelector('svg').style.transform = 'rotate(' + tiltSteer * 30 + 'deg)'
}
function setTilt(on) {
  tiltEnabled = on
  tilt.setAttribute('aria-pressed', on)
  tiltSteer = 0
  rotation = undefined
  tilt.querySelector('svg').style.transform = ''
  clearTimeout(sensorTimeout)
  removeEventListener('deviceorientation', orient)
  if (!on || mode !== 'drive') return
  addEventListener('deviceorientation', orient)
  sensorTimeout = setTimeout(() => {
    setTilt(false)
    message('未收到体感数据，请用方向键', 3)
  }, 3000)
}
tilt.onclick = async () => {
  if (tiltEnabled) {
    setTilt(false)
    message('已关闭体感转向')
    return
  }
  const sensor = window.DeviceOrientationEvent
  if (!sensor) return message('当前浏览器不支持体感转向', 3)
  tilt.disabled = true
  try {
    if (sensor.requestPermission && (await sensor.requestPermission()) !== 'granted') {
      message('未授权体感，请用方向键', 3)
    } else if (mode === 'drive' && !p.noa) {
      message('请保持手机居中')
      setTilt(true)
    }
  } catch {
    message('无法开启体感，请用方向键', 3)
  } finally {
    tilt.disabled = false
  }
}
function release() {
  keys.clear()
  document.querySelectorAll('.hold').forEach((button) => button.classList.remove('hold'))
}
function setMode(next) {
  mode = next
  document.body.dataset.mode = mode
  document.body.toggleAttribute('data-noa', p.noa)
  if (tiltEnabled) setTilt(!p.noa && (mode === 'drive' || mode === 'pause'))
  release()
  acc = 0
  if (panel.open) panel.close()
  document.activeElement?.blur()
}
function start(noa = false) {
  if (failed) {
    location.reload()
    return
  }
  if (!ready) return
  p = spawn(0, noa)
  setMode('drive')
  if (noa) view = 0
  else message(matchMedia('(pointer:coarse)').matches ? '按住加速起步' : '按 W 或 ↑ 起步', Infinity)
  choices()
}
function buttonIcon(name, symbol, label) {
  const button = $(name)
  button.querySelector('use').setAttribute('href', '#' + symbol)
  button.title = label
  button.setAttribute('aria-label', label)
}
function openPanel(status) {
  const help = status === 'help',
    pause = status === 'pause'
  if (!help) setMode(status)
  $('heading').textContent = help ? '操作说明' : pause ? '暂停' : '计时完成'
  $('state').textContent = help ? 'CONTROLS' : pause ? 'PAUSED' : 'FINISH'
  $('how').hidden = !help
  $('summary').hidden = help || p.noa
  $('again').hidden = !pause || p.noa
  $('back').hidden = help
  $('resume').textContent = help ? '知道了' : p.noa ? '继续观景' : pause ? '继续驾驶' : '再跑一圈'
  if (!help && !p.noa) {
    const result = p.elapsed + p.penalty
    const record = !pause && (!best() || result < best())
    if (record) {
      $('state').textContent = 'PERSONAL BEST'
      try {
        localStorage.setItem(scoreKey(), result)
      } catch {}
    }
    $('summary').textContent =
      '理想 ' +
      cars[id].name +
      ' · ' +
      weather[level].name +
      ' · ' +
      (p.s / 1000).toFixed(2) +
      ' km\n' +
      '总用时 ' +
      format(result) +
      '　罚时 ' +
      p.penalty +
      ' 秒' +
      (!pause && best() ? '\n个人最佳 ' + format(best()) : '')
  }
  panel.showModal()
}
function closePanel() {
  if (mode === 'pause') setMode('drive')
  else if (mode === 'finish') start()
  else panel.close()
}
function garage() {
  p = spawn()
  if (view === 3) view = 0
  setMode('garage')
  orbit = 0
  choices()
}
function recover() {
  const { elapsed, penalty, s } = p
  if (p.noa || !elapsed) return
  p = spawn(s)
  p.elapsed = elapsed
  p.penalty = penalty + 3
  message('重置车身  +3 秒')
}
function camera() {
  view = (view + 1) % (p.noa ? 4 : 3)
  if (!p.noa) message(['跟车视角', '低机位', '引擎盖视角'][view])
}
async function select(next) {
  ready = false
  $('noa').disabled = $('start').disabled = true
  $('startText').textContent = '正在加载'
  for (const button of buttons) button.disabled = true
  try {
    await scene.select(next)
    id = next
    choices()
    $('startText').textContent = '开始驾驶'
    $('noa').disabled = false
    ready = true
  } catch (error) {
    console.error(error)
    $('startText').textContent = '点击重试'
    failed = true
  } finally {
    $('start').disabled = false
    for (const button of buttons) button.disabled = false
  }
}
for (const button of buttons)
  button.onclick = () => {
    if (ready && button.dataset.car !== id) select(button.dataset.car)
  }
for (const button of document.querySelectorAll('[data-rain]'))
  button.onclick = () => {
    level = +button.dataset.rain
    choices()
  }
$('start').onclick = $('again').onclick = () => start()
$('noa').onclick = () => start(true)
$('assist').onclick = () => openPanel('help')
$('pauseGame').onclick = () => openPanel('pause')
$('resume').onclick = closePanel
$('recover').onclick = recover
$('changeView').onclick = camera
$('back').onclick = garage
panel.oncancel = (e) => {
  e.preventDefault()
  if (mode === 'finish') garage()
  else closePanel()
}
$('sound').onclick = () => {
  enabled = !enabled
  sound(enabled)
  buttonIcon('sound', enabled ? 'speaker' : 'muted', enabled ? '静音' : '开启声音')
}
$('fullscreen').hidden = !document.fullscreenEnabled
$('fullscreen').onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.onfullscreenchange = () =>
  buttonIcon(
    'fullscreen',
    document.fullscreenElement ? 'shrink' : 'expand',
    document.fullscreenElement ? '退出全屏' : '全屏'
  )
const map = $('map').getContext('2d'),
  path = new Path2D()
const mapPoint = ({ x, z }) => [200 + (x - 492) * 0.255, 200 + (z + 310) * 0.255]
for (let i = 0; i < length; i += 8) path.lineTo(...mapPoint(frame(i)))
path.closePath()
function hud() {
  $('clock').textContent = format(p.elapsed + p.penalty)
  $('penalty').textContent = p.penalty ? '+' + p.penalty + ' 秒' : ''
  $('progress').textContent =
    '赛段 ' + (1 + Math.min(gates - 1, Math.floor((p.s * gates) / length))) + ' / ' + gates
  $('done').style.width = (p.s / length) * 100 + '%'
  $('remaining').textContent = '剩余 ' + ((length - p.s) / 1000).toFixed(2) + ' km'
  $('speed').textContent = Math.round(Math.abs(p.v) * 3.6)
  $('gear').textContent = p.v < -0.15 ? 'R' : 'D'
  $('power').style.width = clamp(Math.abs(p.v) / 0.55, 1, 100) + '%'
  $('traction').textContent = p.slip > 0.54 ? '轮胎打滑' : p.braking ? '制动' : ''
  $('hints').style.opacity = p.elapsed > 7 ? '0' : '1'
  const road = frame(p.s),
    turn = frame(p.s + clamp(p.v * 3.3, 68, 142))
  if (t >= until) {
    const delta = angle(turn.yaw - road.yaw)
    $('notice').textContent =
      Math.abs(angle(p.yaw - road.yaw)) > 1.75
        ? '逆向行驶'
        : Math.abs(delta) > 0.4 && p.v > 19
          ? (delta > 0 ? '前方右弯' : '前方左弯') + ' · 减速'
          : ''
  }
  map.clearRect(0, 0, 400, 400)
  map.strokeStyle = '#00152ed9'
  map.lineWidth = 19
  map.stroke(path)
  map.strokeStyle = '#eeffffd9'
  map.lineWidth = 9
  map.stroke(path)
  const [x, z] = mapPoint(road)
  map.save()
  map.translate(x, z)
  map.rotate(p.yaw)
  map.fillStyle = '#ccff44'
  map.strokeStyle = '#152419'
  map.lineWidth = 4
  map.beginPath()
  map.moveTo(0, -23)
  map.lineTo(16, 17)
  map.lineTo(0, 11)
  map.lineTo(-16, 17)
  map.closePath()
  map.fill()
  map.stroke()
  map.restore()
}
let drag
canvas.onpointerdown = (e) => {
  if (mode !== 'garage') return
  drag = { x: e.clientX, orbit }
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove = (e) => {
  if (drag && mode === 'garage') orbit = drag.orbit + ((e.clientX - drag.x) * 5) / innerWidth
}
canvas.onlostpointercapture = () => (drag = null)
const arrows = { ArrowUp: 'KeyW', ArrowDown: 'KeyS', ArrowLeft: 'KeyA', ArrowRight: 'KeyD' }
addEventListener('keydown', (e) => {
  if (panel.open || e.altKey || e.metaKey || e.ctrlKey) return
  if (mode === 'garage') {
    if (e.code === 'Enter' && (e.target === document.body || e.target.matches('[data-car],[data-rain]'))) {
      e.preventDefault()
      start()
    }
    return
  }
  if (mode !== 'drive') return
  const key = arrows[e.code] || e.code
  if (!p.noa && ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'Space'].includes(key)) {
    e.preventDefault()
    keys.add(key)
  }
  if (e.repeat) return
  if (key === 'KeyR') recover()
  if (key === 'KeyC') camera()
  if (key === 'Escape' || key === 'KeyP') {
    e.preventDefault()
    openPanel('pause')
  }
})
addEventListener('keyup', (e) => keys.delete(arrows[e.code] || e.code))
for (const button of document.querySelectorAll('[data-key]')) {
  const key = button.dataset.key
  button.onpointerdown = (e) => {
    e.preventDefault()
    button.setPointerCapture(e.pointerId)
    button.classList.add('hold')
    keys.add(key)
  }
  button.onpointerup =
    button.onpointercancel =
    button.onlostpointercapture =
      () => {
        keys.delete(key)
        button.classList.remove('hold')
      }
  button.oncontextmenu = (e) => e.preventDefault()
}
addEventListener('blur', () => {
  if (mode === 'drive') openPanel('pause')
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (mode === 'drive') openPanel('pause')
    if (enabled) sound(false)
  } else if (enabled) sound(true)
  last = 0
})
function render(now) {
  const dt = Math.min(0.25, (now - (last || now)) / 1000)
  last = now
  if (mode === 'garage' || mode === 'drive') t += dt
  if (mode === 'drive') {
    controls.gas = +keys.has('KeyW')
    controls.brake = +keys.has('KeyS')
    controls.steer = keys.has('KeyD') - keys.has('KeyA') || tiltSteer
    controls.hand = keys.has('Space')
    if (p.noa || p.elapsed || controls.gas) {
      if (!p.noa && !p.elapsed) message('计时开始', 1)
      acc += dt
      while (acc >= step) {
        const before = p.penalty
        drive(p, cars[id], weather[level], controls)
        if (p.penalty > before) message('碰撞护栏  +2 秒')
        acc -= step
      }
    }
    if (!p.noa) hud()
    if (p.finished) openPanel('finish')
  }
  const wet = weather[level].rain
  scene.draw(p, mode, wet, view, t, dt, orbit)
  noise(wet * (1 - cover(p.s)), p, mode === 'drive', p.noa ? p.ax > 0 : controls.gas)
  requestAnimationFrame(render)
}
try {
  await document.fonts.load('16px Russo')
  scene = await createScene(canvas)
  await select(id)
  requestAnimationFrame(render)
} catch (error) {
  console.error(error)
  $('startText').textContent = '请启用 WebGL 2'
  failed = true
  $('start').disabled = false
}
