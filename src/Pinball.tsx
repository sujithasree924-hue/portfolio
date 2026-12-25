import { useCallback, useEffect, useRef, useState } from 'react'
import { Image } from './Portfolio'
import {
  BALL_R,
  BALL_REST_X,
  BALL_REST_Y,
  LEFT_FLIPPER_REST_DEG,
  MAX_BALLS,
  RIGHT_FLIPPER_REST_DEG,
  ROLLOVERS,
  createWorld,
  drainEvents,
  releasePlunger,
  setFlipperInput,
  startGame,
  stepWorld,
  type GameMode,
  type PinballWorld,
} from './pinballPhysics'
import { isAudioMuted, pinballSfx, setAudioMuted } from './pinballAudio'

const imgCabinet = '/assets/e5483e62bfdf013c.svg'
const imgVector = '/assets/5c1d70b3c575d739.svg'
const imgVector1 = '/assets/db30c1f8b853b84f.svg'
const imgVector2 = '/assets/e1f3fd9a332b320b.svg'
const imgVector3 = '/assets/67173e7be768f570.svg'
const imgVector4 = '/assets/d5eaeaf465f77f8a.svg'
const imgVector5 = '/assets/4b31aaccfb2ce5e3.svg'
const imgGroup = '/assets/f31382da83420491.svg'
const imgVector6 = '/assets/f4e0b782c17b585c.svg'
const imgVector7 = '/assets/34ccc283ddb7d84a.svg'
const imgVector8 = '/assets/1dd280c23ebb95a4.svg'
const imgVector9 = '/assets/17d67e3ad68ca029.svg'
const imgVector10 = '/assets/997c6c0aa2bc94e8.svg'
const imgVector11 = '/assets/001530ab4919aae9.svg'
const imgVector12 = '/assets/485a50cf1f3c0307.svg'
const imgVector13 = '/assets/24fd7d28699bf8c0.svg'
const imgRollovers = '/assets/3b047c8ca9186599.svg'
const imgConstellations = '/assets/7fbb070c607d6202.svg'
const imgOrbitRamp = '/assets/c905d2bfb4aa8d93.svg'
const imgPop = '/assets/363fc7c5f9a80abd.svg'
const imgSaturn = '/assets/dae3208cf027416f.svg'
const imgLaunchLane = '/assets/af92a8356bad4b8d.svg'
const imgBall = '/assets/d5ae68d77e0081d2.svg'
const imgSlingshots = '/assets/905e1931944eb36b.svg'
const imgDrain = '/assets/31a395aab7de5639.svg'
const imgLeftFlipper = '/assets/3e98b718e9ea92c9.svg'
const imgRightFlipper = '/assets/f7589f852d865b4c.svg'
const imgVector14 = '/assets/015d9fdd5b802085.svg'
const imgVector15 = '/assets/721ea17d17c8a029.svg'
const imgVector16 = '/assets/2d7ed2d3efe05fa6.svg'
const imgVector17 = '/assets/849b866b7b9cd008.svg'
const imgVector18 = '/assets/389028f01c853eb3.svg'
const imgVector19 = '/assets/39c027739c873755.svg'
const imgVector20 = '/assets/2cf83ec651deb276.svg'
const imgVector21 = '/assets/f9d5afdb969237af.svg'
const imgPlunger = '/assets/697145e77e4b92d5.svg'
const imgCoinSlot = '/assets/1461525b9db4dbea.svg'
const imgPlunger1 = '/assets/c4f48f8f448b84eb.svg'

const HIGH_SCORE_KEY = 'sujitha_pinball_high_score_v1'
const RAD_TO_DEG = 180 / Math.PI
const BALL_VISUAL_SIZE = 24
const BALL_VISUAL_HALF = BALL_VISUAL_SIZE / 2
const TRAIL_COUNT = 5

type Popup = { id: number; text: string; x: number; y: number; color: string }

type HudSnapshot = {
  score: number
  highScore: number
  ballNumber: number
  multiplier: number
  mode: GameMode
  rolloversLit: [boolean, boolean, boolean]
  ballSaveActive: boolean
}

function readHighScore(): number {
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY)
    const parsed = raw ? Number(raw) : 0
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0
  } catch {
    return 0
  }
}

function writeHighScore(value: number) {
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(Math.floor(value)))
  } catch {}
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

export default function Pinball({ caseStudy }: { caseStudy: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const cabinetRef = useRef<HTMLDivElement>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<Array<HTMLDivElement | null>>([])
  const leftFlipperRef = useRef<HTMLDivElement>(null)
  const rightFlipperRef = useRef<HTMLDivElement>(null)
  const popLeftRef = useRef<HTMLDivElement>(null)
  const popRightRef = useRef<HTMLDivElement>(null)
  const popBottomRef = useRef<HTMLDivElement>(null)
  const saturnRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const slingLeftGlowRef = useRef<HTMLDivElement>(null)
  const slingRightGlowRef = useRef<HTMLDivElement>(null)
  const chargeBarRef = useRef<HTMLDivElement>(null)
  const plungerKnobRef = useRef<HTMLDivElement>(null)

  const worldRef = useRef<PinballWorld | null>(null)
  if (!worldRef.current) {
    worldRef.current = createWorld(0)
  }

  const trailHistoryRef = useRef<Array<{ x: number; y: number }>>([])
  const popupIdRef = useRef(0)
  const focusedRef = useRef(false)
  const reducedRef = useRef(false)
  const pointerChargingRef = useRef(false)
  const hudCacheRef = useRef('')

  const [hud, setHud] = useState<HudSnapshot>({
    score: 0,
    highScore: 0,
    ballNumber: 1,
    multiplier: 1,
    mode: 'idle',
    rolloversLit: [false, false, false],
    ballSaveActive: false,
  })
  const [pressedLeft, setPressedLeft] = useState(false)
  const [pressedRight, setPressedRight] = useState(false)
  const [chargingUI, setChargingUI] = useState(false)
  const [muted, setMuted] = useState(() => isAudioMuted())
  const [popups, setPopups] = useState<Popup[]>([])
  const [coinPulse, setCoinPulse] = useState(false)

  const spawnPopup = useCallback((text: string, x: number, y: number, color = '#ffc266') => {
    const id = ++popupIdRef.current
    const clampedX = Math.max(150, Math.min(450, x))
    const clampedY = Math.max(158, Math.min(540, y))
    setPopups(prev => [...prev.slice(-5), { id, text, x: clampedX, y: clampedY, color }])
    window.setTimeout(() => {
      setPopups(prev => prev.filter(p => p.id !== id))
    }, 820)
  }, [])

  const syncHud = useCallback((w: PinballWorld) => {
    const ballSaveActive = w.mode === 'playing' && w.ball.inPlayfield && w.ballSaveTimer > 0 && !w.ballSaveUsed
    const key = `${w.score}|${w.highScore}|${w.ballNumber}|${w.multiplier}|${w.mode}|${w.rolloversLit.join('')}|${ballSaveActive ? 1 : 0}`
    if (key === hudCacheRef.current) return
    hudCacheRef.current = key
    setHud({
      score: w.score,
      highScore: w.highScore,
      ballNumber: w.ballNumber,
      multiplier: w.multiplier,
      mode: w.mode,
      rolloversLit: [...w.rolloversLit] as [boolean, boolean, boolean],
      ballSaveActive,
    })
  }, [])

  const setFlipper = useCallback((side: 0 | 1, down: boolean) => {
    const w = worldRef.current
    if (!w) return
    setFlipperInput(w, side, down)
    if (side === 0) setPressedLeft(down)
    else setPressedRight(down)
  }, [])

  const handleInsertCoin = useCallback(() => {
    const w = worldRef.current
    if (!w) return
    startGame(w)
    trailHistoryRef.current = []
    setCoinPulse(true)
    window.setTimeout(() => setCoinPulse(false), 320)
    syncHud(w)
  }, [syncHud])

  const handlePlungerDown = useCallback(() => {
    const w = worldRef.current
    if (!w) return
    if (w.mode === 'idle' || w.mode === 'gameover') {
      startGame(w)
      trailHistoryRef.current = []
    }
    if (!w.ball.inPlayfield && w.ball.y > 500) {
      w.charging = true
      pointerChargingRef.current = true
      setChargingUI(true)
    }
    syncHud(w)
  }, [syncHud])

  const handlePlungerUp = useCallback(() => {
    const w = worldRef.current
    if (!w) return
    if (!pointerChargingRef.current && !w.charging) return
    pointerChargingRef.current = false
    setChargingUI(false)
    releasePlunger(w, 0.84)
    syncHud(w)
  }, [syncHud])

  const toggleMute = useCallback(() => {
    setMuted(prev => {
      const next = !prev
      setAudioMuted(next)
      return next
    })
  }, [])

  // Load persisted high score on mount
  useEffect(() => {
    const saved = readHighScore()
    const w = worldRef.current
    if (w && saved > w.highScore) {
      w.highScore = saved
      syncHud(w)
    }
  }, [syncHud])

  // Track reduced motion preference
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      reducedRef.current = preference.matches
    }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  // Main 60fps simulation + direct DOM visual loop
  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    let prevHigh = worldRef.current?.highScore ?? 0

    const applyVisuals = (w: PinballWorld) => {
      // Ball
      if (ballRef.current) {
        const bx = w.ball.x - BALL_VISUAL_HALF
        const by = w.ball.y - BALL_VISUAL_HALF
        ballRef.current.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0)`
        ballRef.current.style.opacity = w.ball.visible ? '1' : '0'
      }

      // Subtle speed trail
      const speed = Math.hypot(w.ball.vx, w.ball.vy)
      const trail = trailHistoryRef.current
      if (!reducedRef.current && w.mode === 'playing' && w.ball.visible && speed > 220) {
        trail.unshift({ x: w.ball.x, y: w.ball.y })
        if (trail.length > TRAIL_COUNT) trail.length = TRAIL_COUNT
      } else if (trail.length > 0) {
        trail.pop()
      }
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const el = trailRefs.current[i]
        if (!el) continue
        const p = trail[i]
        if (!p || reducedRef.current) {
          el.style.opacity = '0'
        } else {
          const factor = 1 - i / TRAIL_COUNT
          const size = (BALL_R * 2) * (0.45 + factor * 0.4)
          el.style.transform = `translate3d(${(p.x - size / 2).toFixed(1)}px, ${(p.y - size / 2).toFixed(1)}px, 0)`
          el.style.width = `${size.toFixed(1)}px`
          el.style.height = `${size.toFixed(1)}px`
          el.style.opacity = (factor * 0.28).toFixed(2)
        }
      }

      // Flippers pinned precisely to SVG pivot dots
      if (leftFlipperRef.current) {
        const delta = w.flippers[0].angle * RAD_TO_DEG - LEFT_FLIPPER_REST_DEG
        leftFlipperRef.current.style.transform = `rotate(${delta.toFixed(2)}deg)`
      }
      if (rightFlipperRef.current) {
        const delta = w.flippers[1].angle * RAD_TO_DEG - RIGHT_FLIPPER_REST_DEG
        rightFlipperRef.current.style.transform = `rotate(${delta.toFixed(2)}deg)`
      }

      // Bumpers & Saturn spring glow
      const popPairs: Array<[HTMLDivElement | null, string]> = [
        [popLeftRef.current, 'pop-left'],
        [popRightRef.current, 'pop-right'],
        [popBottomRef.current, 'pop-bottom'],
      ]
      for (const [el, id] of popPairs) {
        if (!el) continue
        const f = w.bumperFlash[id] ?? 0
        const scale = reducedRef.current ? 1 : 1 + f * 0.16
        el.style.transform = `scale(${scale.toFixed(3)})`
        el.style.filter = f > 0.04 ? `drop-shadow(0 0 ${(f * 14).toFixed(1)}px rgba(255, 167, 0, ${(f * 0.95).toFixed(2)})) brightness(${(1 + f * 0.35).toFixed(2)})` : ''
      }
      if (saturnRef.current) {
        const f = w.bumperFlash.saturn ?? 0
        const scale = reducedRef.current ? 1 : 1 + f * 0.09
        saturnRef.current.style.transform = `scale(${scale.toFixed(3)})`
        saturnRef.current.style.filter = f > 0.04 ? `drop-shadow(0 0 ${(f * 16).toFixed(1)}px rgba(234, 86, 160, ${(f * 0.95).toFixed(2)})) brightness(${(1 + f * 0.3).toFixed(2)})` : ''
      }

      // Orbit ramp highlight
      if (orbitRef.current) {
        orbitRef.current.style.filter =
          w.orbitFlash > 0.04
            ? `drop-shadow(0 0 ${(w.orbitFlash * 12).toFixed(1)}px rgba(255, 167, 0, ${w.orbitFlash.toFixed(2)})) brightness(${(1 + w.orbitFlash * 0.35).toFixed(2)})`
            : ''
      }

      // Slingshot rubber glow pulses
      if (slingLeftGlowRef.current) {
        slingLeftGlowRef.current.style.opacity = w.slingshotFlash.left.toFixed(2)
      }
      if (slingRightGlowRef.current) {
        slingRightGlowRef.current.style.opacity = w.slingshotFlash.right.toFixed(2)
      }

      // Plunger charge meter & tactile compression
      if (chargeBarRef.current) {
        chargeBarRef.current.style.transform = `scaleY(${w.plungerCharge.toFixed(3)})`
        chargeBarRef.current.style.opacity = w.plungerCharge > 0.02 ? '1' : '0'
      }
      if (plungerKnobRef.current) {
        const scale = 1 - w.plungerCharge * 0.14
        plungerKnobRef.current.style.transform = `translateY(${(w.plungerCharge * 3).toFixed(1)}px) scale(${scale.toFixed(3)})`
      }

      // Subtle micro cabinet shake on big hits
      if (cabinetRef.current) {
        if (!reducedRef.current && w.shake > 0.03) {
          const mag = w.shake * 2.2
          const sx = Math.sin(w.time * 95) * mag
          const sy = Math.cos(w.time * 118) * mag
          cabinetRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`
        } else {
          cabinetRef.current.style.transform = ''
        }
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000))
      lastTime = now
      const w = worldRef.current
      if (w) {
        stepWorld(w, dt)
        const events = drainEvents(w)
        for (const ev of events) {
          switch (ev.type) {
            case 'coin':
              pinballSfx.coin()
              spawnPopup('PLAY!', 300, 485, '#ffc266')
              break
            case 'launch':
              pinballSfx.launch(ev.charge)
              break
            case 'flipper':
              pinballSfx.flipper()
              break
            case 'bumper':
              pinballSfx.bumper(ev.kind === 'saturn')
              spawnPopup(`+${ev.points}`, ev.x, ev.y - 12, ev.kind === 'saturn' ? '#ff9ad0' : '#ffc266')
              break
            case 'slingshot':
              pinballSfx.slingshot()
              spawnPopup(`+${ev.points}`, ev.x, ev.y - 10, '#edc6ff')
              break
            case 'rollover':
              pinballSfx.rollover(ev.clearedAll)
              spawnPopup(
                ev.clearedAll ? `BONUS +${ev.points}!` : `+${ev.points}`,
                ev.x,
                ev.y - 6,
                ev.clearedAll ? '#fdf3d7' : '#ffc266',
              )
              break
            case 'orbit':
              pinballSfx.orbit()
              spawnPopup(`ORBIT +${ev.points}`, ev.x, ev.y - 12, '#fdf3d7')
              break
            case 'ballSave':
              pinballSfx.ballSave()
              spawnPopup('BALL SAVED!', ev.x, ev.y - 24, '#ffc266')
              break
            case 'drain':
              pinballSfx.drain()
              break
            case 'gameover':
              pinballSfx.gameover()
              break
            case 'wallHit':
              pinballSfx.wall(ev.speed)
              break
          }
        }

        if (w.highScore > prevHigh) {
          prevHigh = w.highScore
          writeHighScore(w.highScore)
        }

        applyVisuals(w)
        syncHud(w)
      }
      rafId = window.requestAnimationFrame(tick)
    }

    if (worldRef.current) applyVisuals(worldRef.current)
    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [spawnPopup, syncHud])

  // Scoped keyboard listeners (never interfere with footer contact form)
  useEffect(() => {
    const canCapture = () => {
      const w = worldRef.current
      if (!w) return false
      return focusedRef.current || w.mode === 'playing' || w.mode === 'ready'
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (isEditableElement(event.target)) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key.toLowerCase()

      if (key === 'l' || key === 'arrowleft' || key === 'a' || key === 'z') {
        if (!canCapture() && event.key === 'ArrowLeft') return
        if (event.key === 'ArrowLeft') event.preventDefault()
        if (!event.repeat) setFlipper(0, true)
      } else if (key === 'r' || key === 'arrowright' || key === 'd' || key === '/') {
        if (!canCapture() && event.key === 'ArrowRight') return
        if (event.key === 'ArrowRight') event.preventDefault()
        if (!event.repeat) setFlipper(1, true)
      } else if (event.code === 'Space' || key === 'arrowdown') {
        if (!canCapture()) return
        event.preventDefault()
        if (!event.repeat) {
          const w = worldRef.current
          if (!w) return
          if (w.mode === 'idle' || w.mode === 'gameover') {
            startGame(w)
            trailHistoryRef.current = []
          }
          if (!w.ball.inPlayfield && w.ball.y > 500) {
            w.charging = true
            setChargingUI(true)
          }
          syncHud(w)
        }
      }
    }

    const onKeyUp = (event: KeyboardEvent) => {
      if (isEditableElement(event.target)) return
      const key = event.key.toLowerCase()

      if (key === 'l' || key === 'arrowleft' || key === 'a' || key === 'z') {
        setFlipper(0, false)
      } else if (key === 'r' || key === 'arrowright' || key === 'd' || key === '/') {
        setFlipper(1, false)
      } else if (event.code === 'Space' || key === 'arrowdown') {
        const w = worldRef.current
        if (!w || !w.charging) return
        event.preventDefault()
        setChargingUI(false)
        releasePlunger(w, 0.84)
        syncHud(w)
      }
    }

    const onBlur = () => {
      setFlipper(0, false)
      setFlipper(1, false)
      const w = worldRef.current
      if (w) {
        w.charging = false
        w.plungerCharge = 0
      }
      pointerChargingRef.current = false
      setChargingUI(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [setFlipper, syncHud])

  const statusText =
    hud.mode === 'playing'
      ? hud.ballSaveActive
        ? 'BALL SAVE'
        : 'IN PLAY'
      : hud.mode === 'ready'
        ? chargingUI
          ? 'CHARGING…'
          : 'LAUNCH!'
        : hud.mode === 'gameover'
          ? 'GAME OVER'
          : 'INSERT COIN'

  const statusColor =
    hud.mode === 'gameover'
      ? 'text-[#ea56a0]'
      : hud.ballSaveActive
        ? 'text-[#fdf3d7]'
        : 'text-[#ffc266e0]'

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      onPointerEnter={() => { focusedRef.current = true }}
      onPointerLeave={() => { focusedRef.current = false }}
      onFocus={() => { focusedRef.current = true }}
      onBlur={event => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
          focusedRef.current = false
        }
      }}
      className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 outline-none select-none"
    >
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-[640px]">
        <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#d3bdff] text-[16px] tracking-[-0.02em] uppercase whitespace-nowrap">
          give into nostalgia, and play some pinball
        </p>
      </div>

      <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0">
        <div className="h-[785px] relative shrink-0 w-[640px]">
          <div ref={cabinetRef} className="absolute h-[785px] left-0 overflow-clip top-0 w-[640px] will-change-transform">
            {/* Cabinet body */}
            <div className="absolute inset-[14.14%_12.19%_1.15%_12.19%]">
              <div className="absolute inset-[-0.53%_-0.72%_-0.45%_-0.72%]">
                <Image className="block max-w-none size-full" alt="" src={imgCabinet} />
              </div>
            </div>

            {/* Backbox marquee */}
            <div className="absolute contents inset-[1.02%_21.88%_83.82%_21.88%]">
              <div className="absolute inset-[1.02%_21.88%_83.82%_21.88%]">
                <div className="absolute inset-[-2.52%_-0.83%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector} />
                </div>
              </div>
              <div className="absolute inset-[1.78%_23.44%_86.11%_23.44%]">
                <div className="absolute inset-[-2.11%_-0.59%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector1} />
                </div>
              </div>
              <div className="absolute inset-[3.18%_25.47%_87.77%_25.47%]">
                <div className="absolute inset-[-2.11%_-0.48%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector2} />
                </div>
              </div>
              <div className="absolute inset-[3.95%_30.31%_88.79%_30.31%]">
                <div className="absolute inset-[-2.63%_-0.6%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector3} />
                </div>
              </div>
              <div className="absolute inset-[4.71%_31.41%_89.55%_31.41%]">
                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgVector4} />
              </div>
              <div className="absolute inset-[5.1%_32.03%_89.94%_32.03%]">
                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgVector5} />
              </div>
              <div className="absolute contents inset-[5.22%_32.19%_90.06%_32.19%]">
                <div className="absolute inset-[5.22%_32.19%_90.06%_32.19%]">
                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup} />
                </div>
              </div>
              <div className="absolute inset-[4.97%_26.56%_93.25%_26.56%]">
                <div className="absolute inset-[-7.14%_-0.33%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector6} />
                </div>
              </div>
              <div className="absolute inset-[7.9%_26.72%_90.32%_26.72%]">
                <div className="absolute inset-[-10.71%_0]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector7} />
                </div>
              </div>
              <div className="absolute inset-[12.87%_33.59%_86.37%_33.59%]">
                <div className="absolute inset-[-16.67%_-0.48%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector8} />
                </div>
              </div>
            </div>

            {/* Playfield */}
            <div className="absolute contents inset-[15.54%_12.66%_18.98%_12.66%]">
              <div className="absolute inset-[15.54%_12.66%_18.98%_12.66%]">
                <div className="absolute inset-[-0.49%_-0.52%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector9} />
                </div>
              </div>
              <div className="absolute inset-[17.2%_15.16%_20.89%_15.16%]">
                <div className="absolute inset-[-0.51%_-0.56%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector10} />
                </div>
              </div>
              <div className="absolute inset-[18.47%_14.38%_22.42%_14.37%]">
                <div className="absolute inset-[0_-0.33%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector11} />
                </div>
              </div>
              <div className="absolute inset-[27.64%_22.03%_24.97%_17.19%]">
                <div className="absolute inset-[-0.12%_-0.17%_0_-0.25%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector12} />
                </div>
              </div>
              <div className="absolute bottom-[73.38%] left-1/4 right-[26.56%] top-[18.22%]">
                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgVector13} />
              </div>

              {/* Rollovers + active golden lamp overlays */}
              <div className="absolute inset-[20.25%_44.38%_73.89%_36.24%]">
                <div className="absolute inset-[-3.26%_-1.21%]">
                  <Image className="block max-w-none size-full" alt="" src={imgRollovers} />
                </div>
              </div>
              {ROLLOVERS.map((r, i) => (
                <div
                  key={r.id}
                  aria-hidden
                  className="pointer-events-none absolute rounded-full transition-opacity duration-150"
                  style={{
                    left: r.x - 8,
                    top: r.y - 7,
                    width: 16,
                    height: 14,
                    background: 'radial-gradient(circle, #fdf3d7 18%, #ffa700 62%, transparent 100%)',
                    boxShadow: hud.rolloversLit[i] ? '0 0 14px 4px rgba(255, 167, 0, 0.9)' : 'none',
                    opacity: hud.rolloversLit[i] ? 1 : 0,
                  }}
                />
              ))}

              {/* Constellations & orbit ramp */}
              <div className="absolute inset-[27.39%_35.47%_34.29%_26.09%]">
                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={caseStudy ? '/assets/bd3746efa49499d4.svg' : imgConstellations} />
              </div>
              <div ref={orbitRef} className="absolute inset-[21.27%_31.5%_42.29%_21.41%]">
                <div className="absolute inset-[-4.55%_-4.32%_-4.55%_-4.31%]">
                  <Image className="block max-w-none size-full" alt="" src={imgOrbitRamp} />
                </div>
              </div>

              {/* 3 Pop bumpers with spring flash */}
              <div className="absolute contents inset-[27.9%_41.56%_56.43%_30.47%]">
                <div ref={popLeftRef} className="absolute inset-[28.92%_58.91%_63.44%_30.47%] origin-center will-change-transform">
                  <div className="absolute inset-[-2.5%_0_0_-2.21%]">
                    <Image className="block max-w-none size-full" alt="" src={imgPop} />
                  </div>
                </div>
                <div ref={popRightRef} className="absolute inset-[27.9%_41.56%_64.46%_47.81%] origin-center will-change-transform">
                  <div className="absolute inset-[-2.5%_0_0_-2.21%]">
                    <Image className="block max-w-none size-full" alt="" src={imgPop} />
                  </div>
                </div>
                <div ref={popBottomRef} className="absolute inset-[35.92%_50.78%_56.43%_38.59%] origin-center will-change-transform">
                  <div className="absolute inset-[-2.5%_0_0_-2.21%]">
                    <Image className="block max-w-none size-full" alt="" src={imgPop} />
                  </div>
                </div>
              </div>

              {/* Saturn centerpiece bumper */}
              <div ref={saturnRef} className="absolute flex inset-[43.72%_36.65%_37.48%_30.4%] items-center justify-center origin-center will-change-transform" style={{ containerType: 'size' }}>
                <div className="-rotate-19 flex-none h-[hypot(13.8973cqw,57.6513cqh)] w-[hypot(86.1027cqw,-42.3487cqh)]">
                  <div className="relative size-full">
                    <div className="absolute inset-[-2.22%_-0.39%]">
                      <Image className="block max-w-none size-full" alt="" src={caseStudy ? '/assets/59b10d2d3d5b76e2.svg' : imgSaturn} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Launch lane + spring charge meter */}
              <div className="absolute inset-[22.42%_17.17%_21.91%_71.36%]">
                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgLaunchLane} />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute left-[506px] top-[585px] w-[18px] h-[22px] rounded-[3px] overflow-hidden bg-[#0d1526]/70"
              >
                <div
                  ref={chargeBarRef}
                  className="size-full origin-top"
                  style={{
                    background: 'linear-gradient(180deg, #ffa700 0%, #ea56a0 100%)',
                    transform: 'scaleY(0)',
                    opacity: 0,
                  }}
                />
              </div>

              {/* Slingshots + reactive flash lines */}
              <div className="absolute inset-[58.4%_23.72%_26.37%_17.63%]">
                <div className="absolute inset-[-1.25%_-0.4%]">
                  <Image className="block max-w-none size-full" alt="" src={caseStudy ? '/assets/44e03358ba59f79a.svg' : imgSlingshots} />
                </div>
              </div>
              <div
                ref={slingLeftGlowRef}
                aria-hidden
                className="pointer-events-none absolute left-[162px] top-[462px] w-[4px] h-[88px] rounded-full bg-[#fdf3d7]"
                style={{
                  transform: 'rotate(-36deg)',
                  transformOrigin: 'top center',
                  boxShadow: '0 0 12px 3px rgba(234, 86, 160, 0.95)',
                  opacity: 0,
                }}
              />
              <div
                ref={slingRightGlowRef}
                aria-hidden
                className="pointer-events-none absolute left-[435px] top-[462px] w-[4px] h-[88px] rounded-full bg-[#fdf3d7]"
                style={{
                  transform: 'rotate(36deg)',
                  transformOrigin: 'top center',
                  boxShadow: '0 0 12px 3px rgba(234, 86, 160, 0.95)',
                  opacity: 0,
                }}
              />

              {/* Drain */}
              <div className="absolute inset-[62.17%_21.88%_21.15%_15.94%]">
                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgDrain} />
              </div>

              {/* Ball trail */}
              {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
                <div
                  key={i}
                  ref={el => {
                    trailRefs.current[i] = el
                  }}
                  aria-hidden
                  className="pointer-events-none absolute left-0 top-0 rounded-full will-change-transform"
                  style={{
                    background: 'radial-gradient(circle, #fdf3d7 0%, #edc6ff 55%, transparent 100%)',
                    opacity: 0,
                  }}
                />
              ))}

              {/* Pinball driven at 60fps by physics engine */}
              <div
                ref={ballRef}
                className="pointer-events-none absolute left-0 top-0 will-change-transform"
                style={{
                  width: BALL_VISUAL_SIZE,
                  height: BALL_VISUAL_SIZE,
                  transform: `translate3d(${BALL_REST_X - BALL_VISUAL_HALF}px, ${BALL_REST_Y - BALL_VISUAL_HALF}px, 0)`,
                }}
              >
                <div className="absolute inset-[-5.21%]">
                  <Image className="block max-w-none size-full" alt="" src={imgBall} />
                </div>
              </div>

              {/* Flippers pinned accurately to their pivot circles */}
              <div
                ref={leftFlipperRef}
                className="pointer-events-none absolute inset-[70.56%_55.87%_23.32%_30.64%] will-change-transform"
                style={{ transformOrigin: '14.2px 13.9px' }}
              >
                <div className="absolute inset-[-4.17%_-2.32%]">
                  <Image className="block max-w-none size-full" alt="" src={imgLeftFlipper} />
                </div>
              </div>
              <div
                ref={rightFlipperRef}
                className="pointer-events-none absolute inset-[70.56%_36.89%_23.32%_49.63%] will-change-transform"
                style={{ transformOrigin: '72.1px 13.9px' }}
              >
                <div className="absolute inset-[-4.17%_-2.32%]">
                  <Image className="block max-w-none size-full" alt="" src={imgRightFlipper} />
                </div>
              </div>

              {/* Floating score popups */}
              {popups.map(p => (
                <span
                  key={p.id}
                  aria-hidden
                  className="pointer-events-none absolute font-['IBM_Plex_Mono:Bold'] text-[13px] tracking-[0.06em] whitespace-nowrap drop-shadow-[0_2px_4px_rgba(13,21,38,0.95)]"
                  style={{
                    left: p.x,
                    top: p.y,
                    color: p.color,
                    transform: 'translate(-50%, -50%)',
                    animation: 'pinball-popup 820ms ease-out forwards',
                  }}
                >
                  {p.text}
                </span>
              ))}

              {/* Subtle playfield prompt on idle / game over */}
              {(hud.mode === 'idle' || hud.mode === 'gameover') && (
                <button
                  type="button"
                  onClick={handleInsertCoin}
                  className="absolute left-[300px] top-[417px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-[#edc6ff]/70 bg-[#0d1526]/88 px-4 py-1.5 font-['IBM_Plex_Mono:Bold'] text-[11px] tracking-[1.5px] text-[#ffc266] uppercase backdrop-blur-[2px] transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                  {hud.mode === 'gameover' ? 'GAME OVER · PLAY AGAIN' : 'CLICK TO PLAY'}
                </button>
              )}
            </div>

            {/* Lower front apron & interactive cabinet buttons */}
            <div className="absolute contents inset-[79.24%_12.81%_7.39%_12.81%]">
              <div className="absolute inset-[80.89%_12.97%_7.39%_12.97%]">
                <div className="absolute inset-[-2.17%_-0.42%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector14} />
                </div>
              </div>
              <div className="absolute inset-[82.42%_15.16%_8.92%_15.16%]">
                <div className="absolute inset-[-2.21%_-0.34%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector15} />
                </div>
              </div>
              <div className="absolute inset-[79.24%_12.81%_18.34%_12.81%]">
                <div className="absolute inset-[-7.89%_-0.32%]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector16} />
                </div>
              </div>
              <div className="absolute inset-[79.75%_14.69%_20.25%_14.69%]">
                <div className="absolute inset-[-1px_0]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector17} />
                </div>
              </div>
              <div className="absolute inset-[85.73%_36.72%_12.23%_17.81%]">
                <div className="absolute inset-[-12.5%_0]">
                  <Image className="block max-w-none size-full" alt="" src={imgVector18} />
                </div>
              </div>

              {/* On-cabinet Left button */}
              <button
                type="button"
                aria-label="Left flipper button"
                onContextMenu={event => event.preventDefault()}
                onPointerDown={event => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setFlipper(0, true)
                }}
                onPointerUp={() => setFlipper(0, false)}
                onPointerCancel={() => setFlipper(0, false)}
                onLostPointerCapture={() => setFlipper(0, false)}
                className={`absolute inset-[83.31%_65.63%_9.81%_25.94%] cursor-pointer touch-none [-webkit-touch-callout:none] before:content-[''] before:absolute before:-inset-3 transition-transform ${pressedLeft ? 'scale-92 translate-y-[1px]' : ''}`}
              >
                <div className="absolute inset-0">
                  <div className="absolute inset-[-1.85%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector19} />
                  </div>
                </div>
                <div className="absolute inset-[7.4%_11.1%_14.8%_11.1%]">
                  <div className="absolute inset-[-4.76%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector20} />
                  </div>
                </div>
                <div className="absolute inset-[20.4%_50%_59.3%_24%]">
                  <div className="absolute inset-[-13.64%_-12.5%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector21} />
                  </div>
                </div>
                <span className="pinball-letter [word-break:break-word] pointer-events-none absolute font-['Libre_Caslon_Text'] leading-[normal] left-[20px] italic text-[#ffffffe0] text-[24px] top-[10px] tracking-[1.2px] whitespace-nowrap">
                  L
                </span>
              </button>

              {/* On-cabinet Right button */}
              <button
                type="button"
                aria-label="Right flipper button"
                onContextMenu={event => event.preventDefault()}
                onPointerDown={event => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setFlipper(1, true)
                }}
                onPointerUp={() => setFlipper(1, false)}
                onPointerCancel={() => setFlipper(1, false)}
                onLostPointerCapture={() => setFlipper(1, false)}
                className={`absolute inset-[83.31%_27.03%_9.81%_64.53%] cursor-pointer touch-none [-webkit-touch-callout:none] before:content-[''] before:absolute before:-inset-3 transition-transform ${pressedRight ? 'scale-92 translate-y-[1px]' : ''}`}
              >
                <div className="absolute inset-0">
                  <div className="absolute inset-[-1.85%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector19} />
                  </div>
                </div>
                <div className="absolute inset-[7.4%_11.1%_14.8%_11.1%]">
                  <div className="absolute inset-[-4.76%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector20} />
                  </div>
                </div>
                <div className="absolute inset-[20.4%_53.7%_59.3%_24%]">
                  <div className="absolute inset-[-13.64%_-12.5%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector21} />
                  </div>
                </div>
                <span className="pinball-letter [word-break:break-word] pointer-events-none absolute font-['Libre_Caslon_Text'] leading-[normal] left-[19px] italic text-[#ffffffe0] text-[24px] top-[9px] tracking-[1.2px] whitespace-nowrap">
                  R
                </span>
              </button>

              {/* On-cabinet Plunger knob */}
              <button
                type="button"
                aria-label="Cabinet launcher"
                onContextMenu={event => event.preventDefault()}
                onPointerDown={event => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  handlePlungerDown()
                }}
                onPointerUp={handlePlungerUp}
                onPointerCancel={handlePlungerUp}
                onLostPointerCapture={handlePlungerUp}
                className="absolute inset-[84.08%_17.19%_10.83%_76.56%] cursor-pointer touch-none [-webkit-touch-callout:none] before:content-[''] before:absolute before:-inset-3"
              >
                <div ref={plungerKnobRef} className="absolute inset-[-2.5%] will-change-transform">
                  <Image className="block max-w-none size-full" alt="" src={imgPlunger} />
                </div>
              </button>
            </div>

            {/* Coin slot button */}
            <button
              className={`absolute inset-[82.29%_43.59%_8.41%_43.59%] cursor-pointer transition-transform active:scale-95 ${coinPulse ? 'scale-95 brightness-125' : ''}`}
              type="button"
              aria-label="Insert coin to start new game"
              title="Insert coin / New game"
              onClick={handleInsertCoin}
            >
              <div className="absolute inset-[-1.37%_-1.22%]">
                <Image className="block max-w-none size-full" alt="" src={imgCoinSlot} />
              </div>
            </button>

            {/* Backbox LED score & status readout */}
            <p
              aria-live="polite"
              className="[word-break:break-word] pointer-events-none absolute font-['IBM_Plex_Mono:Medium'] leading-[normal] left-[220px] not-italic text-[#ffc266] text-[19px] top-[41px] tracking-[3.5px] whitespace-nowrap tabular-nums"
            >
              {String(hud.score).padStart(6, '0')}
            </p>
            <p
              className={`[word-break:break-word] pointer-events-none absolute font-['IBM_Plex_Mono:Bold'] leading-[normal] left-[334px] not-italic text-[11px] top-[46px] tracking-[1px] whitespace-nowrap ${statusColor}`}
            >
              {statusText}
            </p>
            <p className="[word-break:break-word] pointer-events-none absolute font-['IBM_Plex_Mono:Medium'] leading-[normal] left-[222px] not-italic text-[#edc6ffc4] text-[9px] top-[65px] tracking-[1.2px] uppercase whitespace-nowrap tabular-nums">
              {`BALL ${hud.ballNumber}/${MAX_BALLS} · ${hud.multiplier}X · HI ${String(hud.highScore).padStart(6, '0')}`}
            </p>
          </div>
        </div>

        {/* Control bar below cabinet */}
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-[489px]">
          <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
            <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#edc6ff] text-[16px] tracking-[-1px] whitespace-pre">
              {`Left `}
              <br aria-hidden />
              Flipper
            </p>
            <div className="content-stretch flex gap-[16px] items-center leading-[0] relative shrink-0">
              <button
                className={`grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 cursor-pointer touch-none [-webkit-touch-callout:none] transition-transform ${pressedLeft ? 'scale-92 translate-y-[1px]' : ''}`}
                type="button"
                aria-label="Left flipper"
                onContextMenu={event => event.preventDefault()}
                onPointerDown={event => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setFlipper(0, true)
                }}
                onPointerUp={() => setFlipper(0, false)}
                onPointerCancel={() => setFlipper(0, false)}
                onLostPointerCapture={() => setFlipper(0, false)}
              >
                <div className="col-1 ml-0 mt-0 relative row-1 size-[54px]">
                  <div className="absolute inset-[-1.85%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector19} />
                  </div>
                </div>
                <div className="col-1 ml-[6px] mt-[4px] relative row-1 size-[42px]">
                  <div className="absolute inset-[-4.76%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector20} />
                  </div>
                </div>
                <div className="col-1 h-[11px] ml-[13px] mt-[11px] relative row-1 w-[12px]">
                  <div className="absolute inset-[-13.64%_-12.5%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector21} />
                  </div>
                </div>
                <p className="pinball-letter [word-break:break-word] col-1 font-['Libre_Caslon_Text'] leading-[normal] ml-[20px] mt-[10px] italic relative row-1 text-[#ffffffe0] text-[24px] tracking-[1.2px] whitespace-nowrap">
                  L
                </p>
              </button>
              <button
                className={`grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 cursor-pointer touch-none [-webkit-touch-callout:none] transition-transform ${pressedRight ? 'scale-92 translate-y-[1px]' : ''}`}
                type="button"
                aria-label="Right flipper"
                onContextMenu={event => event.preventDefault()}
                onPointerDown={event => {
                  event.preventDefault()
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setFlipper(1, true)
                }}
                onPointerUp={() => setFlipper(1, false)}
                onPointerCancel={() => setFlipper(1, false)}
                onLostPointerCapture={() => setFlipper(1, false)}
              >
                <div className="col-1 ml-0 mt-0 relative row-1 size-[54px]">
                  <div className="absolute inset-[-1.85%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector19} />
                  </div>
                </div>
                <div className="col-1 ml-[6px] mt-[4px] relative row-1 size-[42px]">
                  <div className="absolute inset-[-4.76%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector20} />
                  </div>
                </div>
                <div className="col-1 h-[11px] ml-[13px] mt-[11px] relative row-1 w-[12px]">
                  <div className="absolute inset-[-13.64%_-12.5%]">
                    <Image className="block max-w-none size-full" alt="" src={imgVector21} />
                  </div>
                </div>
                <p className="pinball-letter [word-break:break-word] col-1 font-['Libre_Caslon_Text'] leading-[normal] ml-[19px] mt-[9px] italic relative row-1 text-[#ffffffe0] text-[24px] tracking-[1.2px] whitespace-nowrap">
                  R
                </p>
              </button>
            </div>
            <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#edc6ff] text-[16px] tracking-[-1px] whitespace-pre">
              {`Right `}
              <br aria-hidden />
              Flipper
            </p>
          </div>
          <button
            className={`content-stretch flex gap-[14px] items-center relative shrink-0 cursor-pointer touch-none [-webkit-touch-callout:none] transition-transform ${chargingUI ? 'scale-95 translate-y-[1px]' : ''}`}
            type="button"
            aria-label="Hold and release to launch ball"
            onContextMenu={event => event.preventDefault()}
            onPointerDown={event => {
              event.preventDefault()
              event.currentTarget.setPointerCapture(event.pointerId)
              handlePlungerDown()
            }}
            onPointerUp={handlePlungerUp}
            onPointerCancel={handlePlungerUp}
            onLostPointerCapture={handlePlungerUp}
          >
            <div className="relative shrink-0 size-[40px]">
              <div className="absolute inset-[-2.5%]">
                <Image className="block max-w-none size-full" alt="" src={imgPlunger1} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#edc6ff] text-[16px] tracking-[-1px] whitespace-nowrap">{`Launcher `}</p>
          </button>
        </div>

        {/* Minimal keyboard hint & sound toggle */}
        <div className="flex w-[489px] items-center justify-between font-['IBM_Plex_Mono:Medium'] text-[10px] tracking-[0.08em] text-[#d3bdff]/75 uppercase">
          <span>KEYS: L · R · HOLD SPACE</span>
          <button
            type="button"
            onClick={toggleMute}
            className="cursor-pointer rounded border border-[#edc6ff]/30 px-2 py-0.5 text-[#edc6ff]/90 transition-colors hover:border-[#edc6ff]/70 hover:text-white"
            aria-pressed={!muted}
          >
            {muted ? 'SFX OFF' : 'SFX ON'}
          </button>
        </div>
      </div>
    </div>
  )
}
