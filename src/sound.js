let audio, rain, tyres, motor, whine, wind, mix
export function sound(on) {
  if (!audio) {
    audio = new AudioContext()
    mix = audio.createGain()
    mix.gain.value = 0
    mix.connect(audio.destination)
    const buffer = audio.createBuffer(2, audio.sampleRate * 3, audio.sampleRate)
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    }
    function layer(type, freq) {
      const src = audio.createBufferSource(),
        filter = audio.createBiquadFilter(),
        level = audio.createGain()
      src.buffer = buffer
      src.loop = true
      filter.type = type
      filter.frequency.value = freq
      level.gain.value = 0
      src.connect(filter).connect(level).connect(mix)
      src.start()
      return level.gain
    }
    rain = layer('bandpass', 2850)
    wind = layer('lowpass', 450)
    tyres = layer('bandpass', 960)
    motor = audio.createOscillator()
    const level = audio.createGain()
    whine = level.gain
    whine.value = 0
    motor.connect(level).connect(mix)
    motor.start()
  }
  if (on) audio.resume()
  mix.gain.setTargetAtTime(on ? 0.72 : 0, audio.currentTime, 0.05)
}
export function noise(wet, p, active, gas) {
  if (!audio) return
  const t = audio.currentTime,
    speed = active ? Math.abs(p.v) / 50 : 0
  rain.setTargetAtTime((0.035 + 0.11 * wet) * (active ? 1 : 0.66), t, 0.12)
  wind.setTargetAtTime(0.032 + 0.51 * speed, t, 0.15)
  tyres.setTargetAtTime(speed * (0.19 + 0.17 * wet + 0.24 * p.slip), t, 0.07)
  whine.setTargetAtTime(speed * (gas ? 0.047 : 0.018), t, 0.09)
  motor.frequency.setTargetAtTime(60 + speed * 490, t, 0.042)
}
