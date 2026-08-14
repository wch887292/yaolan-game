import { ref } from 'vue'

const SOUND_KEY = 'yaolan_sound_enabled'

let audioCtx: AudioContext | null = null

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

function loadPref(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY)
    return raw !== null ? raw === 'true' : true
  } catch {
    return true
  }
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.15) {
  try {
    const ctx = getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + duration)
  } catch { /* ignore audio errors */ }
}

function playNoise(duration: number, volume = 0.08) {
  try {
    const ctx = getCtx()
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2)
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start()
  } catch { /* ignore */ }
}

export function useSound() {
  const enabled = ref(loadPref())

  function toggle() {
    enabled.value = !enabled.value
    try {
      localStorage.setItem(SOUND_KEY, String(enabled.value))
    } catch { /* ignore */ }
  }

  function playCorrect() {
    if (!enabled.value) return
    playTone(523.25, 0.12, 'sine', 0.12)  // C5
    setTimeout(() => playTone(659.25, 0.18, 'sine', 0.12), 100) // E5
  }

  function playWrong() {
    if (!enabled.value) return
    playTone(200, 0.15, 'square', 0.06)
    setTimeout(() => playTone(120, 0.25, 'square', 0.06), 120)
  }

  function playTimer() {
    if (!enabled.value) return
    playTone(880, 0.08, 'sine', 0.08)
  }

  function playClick() {
    if (!enabled.value) return
    playNoise(0.04, 0.06)
  }

  function playCelebrate() {
    if (!enabled.value) return
    const notes = [523.25, 659.25, 783.99, 1046.5] // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.2, 'sine', 0.1), i * 90)
    })
  }

  function playComplete() {
    if (!enabled.value) return
    playTone(523.25, 0.2, 'triangle', 0.1)  // C5
    setTimeout(() => playTone(783.99, 0.3, 'triangle', 0.1), 180) // G5
  }

  return { enabled, toggle, playCorrect, playWrong, playTimer, playClick, playCelebrate, playComplete }
}