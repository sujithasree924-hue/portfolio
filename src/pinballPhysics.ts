export const TABLE_W = 640
export const TABLE_H = 785
export const BALL_R = 10.5
export const BALL_REST_X = 510.5
export const BALL_REST_Y = 569
export const MAX_BALLS = 3
export const MAX_MULTIPLIER = 5
export const GRAVITY = 690
export const MAX_SPEED = 1180
export const SUBSTEPS = 8

export type GameMode = 'idle' | 'ready' | 'playing' | 'gameover'

export type Vec = { x: number; y: number }

export type Segment = {
  a: Vec
  b: Vec
  restitution?: number
  kick?: number
  kickDir?: Vec
  id?: string
  oneWayGate?: boolean
}

export type Bumper = {
  id: string
  x: number
  y: number
  r: number
  kick: number
  points: number
  kind: 'pop' | 'saturn'
}

export type Rollover = {
  id: string
  x: number
  y: number
  r: number
}

export type FlipperState = {
  side: 0 | 1
  pivot: Vec
  length: number
  baseR: number
  tipR: number
  restAngle: number
  activeAngle: number
  angle: number
  prevAngle: number
  angularVelocity: number
  pressed: boolean
}

export type GameEvent =
  | { type: 'bumper'; id: string; points: number; x: number; y: number; kind: 'pop' | 'saturn' }
  | { type: 'slingshot'; id: string; points: number; x: number; y: number }
  | { type: 'rollover'; index: number; points: number; x: number; y: number; clearedAll: boolean }
  | { type: 'orbit'; points: number; x: number; y: number }
  | { type: 'flipper'; side: 0 | 1 }
  | { type: 'launch'; charge: number }
  | { type: 'ballSave'; x: number; y: number }
  | { type: 'drain' }
  | { type: 'gameover' }
  | { type: 'coin' }
  | { type: 'wallHit'; speed: number }

export type PinballWorld = {
  mode: GameMode
  score: number
  highScore: number
  ballNumber: number
  multiplier: number
  combo: number
  comboTimer: number
  ball: { x: number; y: number; vx: number; vy: number; inPlayfield: boolean; visible: boolean }
  flippers: [FlipperState, FlipperState]
  rolloversLit: [boolean, boolean, boolean]
  rolloverCooldown: [number, number, number]
  bumperFlash: Record<string, number>
  slingshotFlash: { left: number; right: number }
  orbitFlash: number
  orbitCooldown: number
  plungerCharge: number
  charging: boolean
  ballSaveTimer: number
  ballSaveUsed: boolean
  stuckTimer: number
  drainDelay: number
  shake: number
  events: GameEvent[]
  /** Extra transient ticks for deterministic headless tests */
  time: number
}

export const BUMPERS: Bumper[] = [
  { id: 'pop-left', x: 228.7, y: 250.9, r: 23, kick: 540, points: 100, kind: 'pop' },
  { id: 'pop-right', x: 339.8, y: 242.9, r: 23, kick: 540, points: 100, kind: 'pop' },
  { id: 'pop-bottom', x: 280.7, y: 305.9, r: 23, kick: 540, points: 100, kind: 'pop' },
  { id: 'saturn', x: 300, y: 417, r: 37, kick: 520, points: 250, kind: 'saturn' },
]

export const ROLLOVERS: Rollover[] = [
  { id: 'roll-0', x: 252, y: 184, r: 16 },
  { id: 'roll-1', x: 295, y: 184, r: 16 },
  { id: 'roll-2', x: 338, y: 184, r: 16 },
]

export const LEFT_FLIPPER_REST_DEG = 21.2
export const RIGHT_FLIPPER_REST_DEG = 158.8

const degToRad = (d: number) => (d * Math.PI) / 180

function arcPolyline(points: Array<[number, number]>, restitution = 0.52): Segment[] {
  const segs: Segment[] = []
  for (let i = 0; i < points.length - 1; i++) {
    segs.push({
      a: { x: points[i][0], y: points[i][1] },
      b: { x: points[i + 1][0], y: points[i + 1][1] },
      restitution,
    })
  }
  return segs
}

// Carefully matched to public/assets/*.svg in 640x785 cabinet coordinates.
export const WALL_SEGMENTS: Segment[] = [
  // Outer cabinet arch from launch lane exit around the top to the left wall
  ...arcPolyline(
    [
      [530, 603],
      [482, 200],
      [476, 174],
      [464, 155],
      [444, 144],
      [412, 139],
      [300, 137],
      [195, 139],
      [168, 146],
      [154, 162],
      [145, 190],
      [126, 360],
      [118, 465],
      [120, 526],
      [208.5, 558.9],
    ],
    0.46,
  ),
  // Shooter lane bottom floor (below ball rest)
  { a: { x: 493, y: 583 }, b: { x: 532, y: 583 }, restitution: 0.2 },
  // Shooter lane inner divider (nudged ~2.5px left for clean 29px channel width)
  { a: { x: 454, y: 222 }, b: { x: 496, y: 583 }, restitution: 0.48 },
  // Subtle right outer rail funneling ball tangentially onto the right flipper
  ...arcPolyline(
    [
      [476, 480],
      [477, 526],
      [391.5, 558.9],
    ],
    0.44,
  ),
  // Upper-right playfield shoulder connecting lane divider to inlane smoothly
  { a: { x: 454, y: 222 }, b: { x: 476, y: 480 }, restitution: 0.48 },
  // One-way gate at top of shooter lane: closes once ball enters the main playfield
  { a: { x: 454, y: 222 }, b: { x: 476, y: 162 }, restitution: 0.55, oneWayGate: true },

  // Rollover lane inner dividers (rounded capsules keep ball moving smoothly)
  { a: { x: 274, y: 165 }, b: { x: 273, y: 192 }, restitution: 0.45 },
  { a: { x: 316, y: 165 }, b: { x: 316, y: 192 }, restitution: 0.45 },

  // Left slingshot triangle — raised slightly in physics for generous inlane clearance onto flipper
  { a: { x: 163, y: 458 }, b: { x: 215, y: 522 }, restitution: 0.85, kick: 540, kickDir: { x: 0.82, y: -0.57 }, id: 'left' },
  { a: { x: 215, y: 522 }, b: { x: 151, y: 508 }, restitution: 0.52 },
  { a: { x: 151, y: 508 }, b: { x: 146, y: 499 }, restitution: 0.48 },
  { a: { x: 146, y: 499 }, b: { x: 155, y: 460 }, restitution: 0.48 },
  { a: { x: 155, y: 460 }, b: { x: 163, y: 458 }, restitution: 0.48 },

  // Right slingshot triangle — exact mirror around x = 300
  { a: { x: 437, y: 458 }, b: { x: 385, y: 522 }, restitution: 0.85, kick: 540, kickDir: { x: -0.82, y: -0.57 }, id: 'right' },
  { a: { x: 385, y: 522 }, b: { x: 449, y: 508 }, restitution: 0.52 },
  { a: { x: 449, y: 508 }, b: { x: 454, y: 499 }, restitution: 0.48 },
  { a: { x: 454, y: 499 }, b: { x: 445, y: 460 }, restitution: 0.48 },
  { a: { x: 445, y: 460 }, b: { x: 437, y: 458 }, restitution: 0.48 },
]

function createFlipper(side: 0 | 1): FlipperState {
  if (side === 0) {
    const restAngle = degToRad(LEFT_FLIPPER_REST_DEG)
    return {
      side: 0,
      pivot: { x: 210.3, y: 567.8 },
      length: 68,
      baseR: 9,
      tipR: 5.5,
      restAngle,
      activeAngle: degToRad(-30),
      angle: restAngle,
      prevAngle: restAngle,
      angularVelocity: 0,
      pressed: false,
    }
  }
  const restAngle = degToRad(RIGHT_FLIPPER_REST_DEG)
  return {
    side: 1,
    pivot: { x: 389.7, y: 567.8 },
    length: 68,
    baseR: 9,
    tipR: 5.5,
    restAngle,
    activeAngle: degToRad(210),
    angle: restAngle,
    prevAngle: restAngle,
    angularVelocity: 0,
    pressed: false,
  }
}

export function createWorld(highScore = 0): PinballWorld {
  return {
    mode: 'idle',
    score: 0,
    highScore,
    ballNumber: 1,
    multiplier: 1,
    combo: 0,
    comboTimer: 0,
    ball: { x: BALL_REST_X, y: BALL_REST_Y, vx: 0, vy: 0, inPlayfield: false, visible: true },
    flippers: [createFlipper(0), createFlipper(1)],
    rolloversLit: [false, false, false],
    rolloverCooldown: [0, 0, 0],
    bumperFlash: {},
    slingshotFlash: { left: 0, right: 0 },
    orbitFlash: 0,
    orbitCooldown: 0,
    plungerCharge: 0,
    charging: false,
    ballSaveTimer: 0,
    ballSaveUsed: false,
    stuckTimer: 0,
    drainDelay: 0,
    shake: 0,
    events: [],
    time: 0,
  }
}

export function startGame(world: PinballWorld) {
  world.mode = 'ready'
  world.score = 0
  world.ballNumber = 1
  world.multiplier = 1
  world.combo = 0
  world.comboTimer = 0
  world.rolloversLit = [false, false, false]
  world.rolloverCooldown = [0, 0, 0]
  world.bumperFlash = {}
  world.slingshotFlash = { left: 0, right: 0 }
  world.orbitFlash = 0
  world.orbitCooldown = 0
  world.plungerCharge = 0
  world.charging = false
  world.ballSaveTimer = 0
  world.ballSaveUsed = false
  world.drainDelay = 0
  world.stuckTimer = 0
  world.shake = 0
  resetBallToLane(world)
  world.events.push({ type: 'coin' })
}

export function resetBallToLane(world: PinballWorld) {
  world.ball.x = BALL_REST_X
  world.ball.y = BALL_REST_Y
  world.ball.vx = 0
  world.ball.vy = 0
  world.ball.inPlayfield = false
  world.ball.visible = true
  world.stuckTimer = 0
  world.plungerCharge = 0
  world.charging = false
  world.ballSaveTimer = 0
}

export function setFlipperInput(world: PinballWorld, side: 0 | 1, down: boolean) {
  const f = world.flippers[side]
  if (down && !f.pressed) {
    world.events.push({ type: 'flipper', side })
  }
  f.pressed = down
}

export function releasePlunger(world: PinballWorld, fallbackCharge = 0.82) {
  if (world.mode === 'idle' || world.mode === 'gameover') {
    startGame(world)
  }
  const charge = Math.max(world.plungerCharge, world.charging ? 0.55 : fallbackCharge)
  world.charging = false
  world.plungerCharge = 0
  // Only launch when ball is resting in the launch lane
  if (!world.ball.inPlayfield && world.ball.y > 500 && world.ball.x > 480) {
    const clamped = Math.min(1, Math.max(0.48, charge))
    // Slight arcade variance so every game opens with a lively bounce
    const jitter = (Math.sin(world.time * 97.3) * 0.5) * 45
    const speed = 770 + clamped * 330 + jitter
    // Tilted launch vector aligned to the shooter lane (~ -7 deg)
    world.ball.vx = -0.118 * speed
    world.ball.vy = -0.993 * speed
    world.mode = 'playing'
    world.ballSaveTimer = 4.5
    world.ballSaveUsed = false
    world.events.push({ type: 'launch', charge: clamped })
  }
}

function addScore(world: PinballWorld, base: number) {
  world.combo = world.comboTimer > 0 ? Math.min(world.combo + 1, 9) : 1
  world.comboTimer = 2.6
  const gained = base * world.multiplier
  world.score += gained
  if (world.score > world.highScore) world.highScore = world.score
  return gained
}

function closestPointOnSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const abx = bx - ax
  const aby = by - ay
  const lenSq = abx * abx + aby * aby
  if (lenSq < 1e-6) return { x: ax, y: ay, t: 0 }
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / lenSq))
  return { x: ax + abx * t, y: ay + aby * t, t }
}

function resolveSegment(world: PinballWorld, seg: Segment) {
  if (seg.oneWayGate && !world.ball.inPlayfield) return
  const b = world.ball
  const cp = closestPointOnSegment(b.x, b.y, seg.a.x, seg.a.y, seg.b.x, seg.b.y)
  const dx = b.x - cp.x
  const dy = b.y - cp.y
  const distSq = dx * dx + dy * dy
  if (distSq >= BALL_R * BALL_R || distSq < 1e-8) return

  const dist = Math.sqrt(distSq)
  const nx = dx / dist
  const ny = dy / dist
  const overlap = BALL_R - dist
  b.x += nx * overlap
  b.y += ny * overlap

  const vn = b.vx * nx + b.vy * ny
  if (vn >= 0) return

  const rest = seg.restitution ?? 0.5
  b.vx -= (1 + rest) * vn * nx
  b.vy -= (1 + rest) * vn * ny

  if (seg.kick && seg.kickDir) {
    // Only trigger slingshot kick when struck from the active inner face
    const dot = nx * seg.kickDir.x + ny * seg.kickDir.y
    if (dot > 0.3 && Math.abs(vn) > 35) {
      b.vx = seg.kickDir.x * seg.kick
      b.vy = seg.kickDir.y * seg.kick
      const pts = addScore(world, 50)
      if (seg.id === 'left') world.slingshotFlash.left = 1
      if (seg.id === 'right') world.slingshotFlash.right = 1
      world.shake = Math.min(1, world.shake + 0.35)
      world.events.push({ type: 'slingshot', id: seg.id ?? 'sling', points: pts, x: cp.x, y: cp.y })
    }
  } else if (Math.abs(vn) > 180) {
    world.events.push({ type: 'wallHit', speed: Math.abs(vn) })
  }
}

function resolveFlipper(world: PinballWorld, f: FlipperState) {
  const b = world.ball
  const cos = Math.cos(f.angle)
  const sin = Math.sin(f.angle)
  const tipX = f.pivot.x + cos * f.length
  const tipY = f.pivot.y + sin * f.length
  const cp = closestPointOnSegment(b.x, b.y, f.pivot.x, f.pivot.y, tipX, tipY)
  const localR = f.baseR + (f.tipR - f.baseR) * cp.t
  const minDist = BALL_R + localR

  const dx = b.x - cp.x
  const dy = b.y - cp.y
  const distSq = dx * dx + dy * dy
  if (distSq >= minDist * minDist || distSq < 1e-8) return

  const dist = Math.sqrt(distSq)
  const nx = dx / dist
  const ny = dy / dist
  const overlap = minDist - dist
  b.x += nx * overlap
  b.y += ny * overlap

  // Surface velocity at contact point due to angular rotation: v = omega x r
  const rx = cp.x - f.pivot.x
  const ry = cp.y - f.pivot.y
  const surfVx = -f.angularVelocity * ry
  const surfVy = f.angularVelocity * rx

  const rvx = b.vx - surfVx
  const rvy = b.vy - surfVy
  const rvn = rvx * nx + rvy * ny
  if (rvn >= 0) return

  const movingUp = f.side === 0 ? f.angularVelocity < -1 : f.angularVelocity > 1
  const restitution = movingUp ? 0.62 : 0.34
  const impulse = -(1 + restitution) * rvn
  b.vx += impulse * nx
  b.vy += impulse * ny

  if (movingUp) {
    // Extra crisp arcade flipper boost scaled by lever arm so tip shots soar
    const boost = 135 + cp.t * 215
    b.vx += nx * boost * 0.6
    b.vy += ny * boost
    world.shake = Math.min(1, world.shake + 0.16)
  }
}

function resolveBumper(world: PinballWorld, bumper: Bumper) {
  const b = world.ball
  const dx = b.x - bumper.x
  const dy = b.y - bumper.y
  const minDist = BALL_R + bumper.r
  const distSq = dx * dx + dy * dy
  if (distSq >= minDist * minDist || distSq < 1e-8) return

  const dist = Math.sqrt(distSq)
  const nx = dx / dist
  const ny = dy / dist
  b.x = bumper.x + nx * minDist
  b.y = bumper.y + ny * minDist

  const vn = b.vx * nx + b.vy * ny
  const speedOut = Math.max(bumper.kick, Math.abs(vn) * 1.08)
  b.vx = nx * speedOut + (b.vx - vn * nx) * 0.25
  b.vy = ny * speedOut + (b.vy - vn * ny) * 0.25

  // Only award points if not already flashing from this exact frame
  if ((world.bumperFlash[bumper.id] ?? 0) < 0.72) {
    world.bumperFlash[bumper.id] = 1
    const pts = addScore(world, bumper.points)
    world.shake = Math.min(1, world.shake + (bumper.kind === 'saturn' ? 0.45 : 0.3))
    world.events.push({
      type: 'bumper',
      id: bumper.id,
      points: pts,
      x: bumper.x + nx * bumper.r,
      y: bumper.y + ny * bumper.r,
      kind: bumper.kind,
    })
  }
}

function stepFlipper(f: FlipperState, dt: number) {
  f.prevAngle = f.angle
  const target = f.pressed ? f.activeAngle : f.restAngle
  const speed = f.pressed ? 21 : 12
  const diff = target - f.angle
  const maxStep = speed * dt
  if (Math.abs(diff) <= maxStep) {
    f.angle = target
  } else {
    f.angle += Math.sign(diff) * maxStep
  }
  f.angularVelocity = dt > 0 ? (f.angle - f.prevAngle) / dt : 0
}

export function stepWorld(world: PinballWorld, rawDt: number) {
  const dt = Math.min(0.05, Math.max(0, rawDt))
  if (dt <= 0) return
  world.time += dt

  // Decay visual timers
  world.shake = Math.max(0, world.shake - dt * 4.5)
  world.slingshotFlash.left = Math.max(0, world.slingshotFlash.left - dt * 5.2)
  world.slingshotFlash.right = Math.max(0, world.slingshotFlash.right - dt * 5.2)
  world.orbitFlash = Math.max(0, world.orbitFlash - dt * 2.2)
  world.orbitCooldown = Math.max(0, world.orbitCooldown - dt)
  world.comboTimer = Math.max(0, world.comboTimer - dt)
  if (world.comboTimer === 0) world.combo = 0
  for (const key of Object.keys(world.bumperFlash)) {
    world.bumperFlash[key] = Math.max(0, world.bumperFlash[key] - dt * 4.8)
  }
  for (let i = 0; i < 3; i++) {
    world.rolloverCooldown[i] = Math.max(0, world.rolloverCooldown[i] - dt)
  }

  // Charge spring plunger while held
  if (world.charging && !world.ball.inPlayfield && world.ball.y > 500) {
    world.plungerCharge = Math.min(1, world.plungerCharge + dt * 1.18)
  }

  // Handle brief pause between drained ball and next ball
  if (world.drainDelay > 0) {
    world.drainDelay = Math.max(0, world.drainDelay - dt)
    for (const f of world.flippers) stepFlipper(f, dt)
    if (world.drainDelay === 0) {
      if (world.ballNumber < MAX_BALLS) {
        world.ballNumber += 1
        resetBallToLane(world)
        world.mode = 'ready'
      } else {
        world.mode = 'gameover'
        world.ball.visible = false
        world.events.push({ type: 'gameover' })
      }
    }
    return
  }

  if (world.mode !== 'playing') {
    for (const f of world.flippers) stepFlipper(f, dt)
    return
  }

  if (world.ball.inPlayfield && world.ballSaveTimer > 0) {
    world.ballSaveTimer = Math.max(0, world.ballSaveTimer - dt)
  }

  const subDt = dt / SUBSTEPS
  for (let s = 0; s < SUBSTEPS; s++) {
    for (const f of world.flippers) stepFlipper(f, subDt)

    // Integrate ball
    world.ball.vy += GRAVITY * subDt
    // Gentle air drag keeps motion authentic and controlled
    const drag = Math.pow(0.992, subDt * 60)
    world.ball.vx *= drag
    world.ball.vy *= drag

    // Clamp top speed to guarantee stability
    const speedSq = world.ball.vx * world.ball.vx + world.ball.vy * world.ball.vy
    if (speedSq > MAX_SPEED * MAX_SPEED) {
      const k = MAX_SPEED / Math.sqrt(speedSq)
      world.ball.vx *= k
      world.ball.vy *= k
    }

    world.ball.x += world.ball.vx * subDt
    world.ball.y += world.ball.vy * subDt

    // Track once ball has left the shooter lane into the main playfield
    if (!world.ball.inPlayfield && world.ball.x < 445 && world.ball.y < 235) {
      world.ball.inPlayfield = true
    }

    for (const seg of WALL_SEGMENTS) resolveSegment(world, seg)
    for (const bumper of BUMPERS) resolveBumper(world, bumper)
    for (const f of world.flippers) resolveFlipper(world, f)

    // Soft guard so ball can never escape cabinet bounds horizontally/top
    if (world.ball.y < 137 + BALL_R) {
      world.ball.y = 137 + BALL_R
      if (world.ball.vy < 0) world.ball.vy *= -0.45
    }
    if (world.ball.x < 106 + BALL_R) {
      world.ball.x = 106 + BALL_R
      if (world.ball.vx < 0) world.ball.vx *= -0.45
    }
    if (world.ball.x > 532 - BALL_R) {
      world.ball.x = 532 - BALL_R
      if (world.ball.vx > 0) world.ball.vx *= -0.45
    }
  }

  // If a soft launch rolled right back to the plunger head, park cleanly in ready state
  if (
    !world.ball.inPlayfield &&
    world.ball.x > 490 &&
    world.ball.y >= BALL_REST_Y - 2 &&
    Math.abs(world.ball.vy) < 40
  ) {
    world.ball.x = BALL_REST_X
    world.ball.y = BALL_REST_Y
    world.ball.vx = 0
    world.ball.vy = 0
    world.mode = 'ready'
    return
  }

  // Rollover lane sensors
  for (let i = 0; i < ROLLOVERS.length; i++) {
    const r = ROLLOVERS[i]
    const dx = world.ball.x - r.x
    const dy = world.ball.y - r.y
    if (dx * dx + dy * dy < r.r * r.r && world.rolloverCooldown[i] <= 0) {
      world.rolloverCooldown[i] = 0.75
      world.rolloversLit[i] = true
      const clearedAll = world.rolloversLit.every(Boolean)
      let pts = addScore(world, 75)
      if (clearedAll) {
        world.multiplier = Math.min(MAX_MULTIPLIER, world.multiplier + 1)
        pts += addScore(world, 500)
        world.rolloversLit = [false, false, false]
      }
      world.events.push({ type: 'rollover', index: i, points: pts, x: r.x, y: r.y, clearedAll })
    }
  }

  // Orbit ramp fast-shot sensor (upper-left to right diagonal arc)
  if (world.ball.inPlayfield && world.orbitCooldown <= 0) {
    const ox = world.ball.x - 365
    const oy = world.ball.y - 295
    const speed = Math.hypot(world.ball.vx, world.ball.vy)
    if (ox * ox + oy * oy < 28 * 28 && world.ball.vy < -180 && speed > 280) {
      world.orbitCooldown = 2.0
      world.orbitFlash = 1
      const pts = addScore(world, 300)
      world.events.push({ type: 'orbit', points: pts, x: world.ball.x, y: world.ball.y })
    }
  }

  // Anti-stuck safeguard in main playfield (e.g. perched squarely on a divider tip or flipper cradle)
  if (world.ball.inPlayfield && !world.flippers[0].pressed && !world.flippers[1].pressed) {
    const speed = Math.hypot(world.ball.vx, world.ball.vy)
    if (speed < 28 && world.ball.y < 590) {
      world.stuckTimer += dt
      if (world.stuckTimer > 1.0) {
        world.ball.vx += (world.ball.x < 300 ? 1 : -1) * 165
        world.ball.vy -= 90
        world.stuckTimer = 0
      }
    } else {
      world.stuckTimer = 0
    }
  } else {
    world.stuckTimer = 0
  }

  // Drain check
  if (world.ball.y > 636) {
    if (world.ball.inPlayfield && world.ballSaveTimer > 0 && !world.ballSaveUsed) {
      world.ballSaveUsed = true
      resetBallToLane(world)
      releasePlunger(world, 0.88)
      world.ballSaveTimer = 0
      world.events.push({ type: 'ballSave', x: 300, y: 555 })
      return
    }
    world.ball.visible = false
    world.drainDelay = 0.78
    world.events.push({ type: 'drain' })
  }
}

export function drainEvents(world: PinballWorld): GameEvent[] {
  if (world.events.length === 0) return []
  const out = world.events
  world.events = []
  return out
}
