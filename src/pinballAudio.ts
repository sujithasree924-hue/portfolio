let ctx: AudioContext | null = null
let muted = false

function getContext(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  if (!ctx) {
    try {
      ctx = new AC()
    } catch {
      return null
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {})
  }
  return ctx
}

export function setAudioMuted(next: boolean) {
  muted = next
}

export function isAudioMuted() {
  return muted
}

function tone(
  freq: number,
  endFreq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.08,
  delay = 0,
) {
  const ac = getContext()
  if (!ac) return
  const now = ac.currentTime + delay
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, now)
  if (endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration)
  }
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(volume, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export const pinballSfx = {
  coin() {
    tone(988, 988, 0.08, 'square', 0.05, 0)
    tone(1319, 1319, 0.16, 'square', 0.05, 0.075)
  },
  launch(charge: number) {
    const start = 140 + charge * 80
    tone(start, start * 2.8, 0.18, 'sawtooth', 0.055)
    tone(260, 120, 0.12, 'triangle', 0.05, 0.04)
  },
  flipper() {
    tone(240, 95, 0.045, 'square', 0.03)
  },
  bumper(isSaturn: boolean) {
    if (isSaturn) {
      tone(523, 784, 0.12, 'triangle', 0.09)
      tone(1046, 1319, 0.16, 'sine', 0.06, 0.04)
    } else {
      tone(440 + Math.random() * 140, 880, 0.09, 'triangle', 0.075)
    }
  },
  slingshot() {
    tone(320, 620, 0.075, 'square', 0.045)
  },
  rollover(clearedAll: boolean) {
    if (clearedAll) {
      tone(523, 523, 0.09, 'triangle', 0.07, 0)
      tone(659, 659, 0.09, 'triangle', 0.07, 0.07)
      tone(784, 784, 0.09, 'triangle', 0.07, 0.14)
      tone(1047, 1047, 0.22, 'triangle', 0.08, 0.21)
    } else {
      tone(740, 980, 0.08, 'sine', 0.055)
    }
  },
  orbit() {
    tone(587, 1175, 0.22, 'sine', 0.065)
  },
  ballSave() {
    tone(660, 880, 0.1, 'triangle', 0.07, 0)
    tone(880, 1175, 0.14, 'triangle', 0.07, 0.09)
  },
  drain() {
    tone(330, 110, 0.28, 'sawtooth', 0.05)
  },
  gameover() {
    tone(392, 349, 0.15, 'triangle', 0.06, 0)
    tone(330, 294, 0.16, 'triangle', 0.06, 0.14)
    tone(262, 196, 0.34, 'triangle', 0.065, 0.28)
  },
  wall(speed: number) {
    const vol = Math.min(0.03, (speed / 1200) * 0.03)
    if (vol > 0.008) tone(170, 90, 0.03, 'triangle', vol)
  },
}
