import { useEffect, useRef, useState, type ReactNode } from 'react'
import childInteractionFallback from '@/imports/new_child_interaction_gif-FINAL.gif'
import { Image } from './Portfolio'
import { PauseIcon, PlayIcon, useInView, useReducedMotion } from './CaseControls'

const screens = [
  'd6aa20954027144b', 'd85a9270ad07cbaf', '586559621f13e3ec',
  '3e1142a0d7542467', '442f396d0f26f326', '50c0f9e987fa7914',
  '9b026a616d419e21', 'd4ec6d211cb7e71c', 'd1e460b71aa5f020',
  'a3291ee10d45638f', '53cae2def8a0e19c', 'e87c229ee0cd5f28', '6604ffd7f1d96baa',
]

export function MainVisualLoop() {
  const [ref, visible] = useInView<HTMLDivElement>()
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  return (
    <div ref={ref} className="relative h-[860px] w-full shrink-0 overflow-clip" role="group" aria-label="Mimo prototype screen loop">
      <div className="absolute top-[125px] left-1/2 flex h-[565px] w-[1263px] -translate-x-1/2 items-center overflow-hidden" aria-hidden="true">
        <div className="flex h-[509px] w-max gap-6 motion-safe:animate-[mimo-screen-loop_28s_linear_infinite]"
          style={{ animationPlayState: visible && !paused && !reduced ? 'running' : 'paused' }}>
          {[...screens, ...screens].map((screen, index) => (
            <Image key={index} src={`/assets/${screen}.png`} alt="" decoding="async" draggable={false}
              className="h-[506px] w-[233px] shrink-0 object-cover" />
          ))}
        </div>
      </div>
      <Image src="/assets/3f36616534fe1117.png" alt="A hand holding the Mimo app" decoding="async"
        className="pointer-events-none absolute top-[36px] left-[calc(50%+116px)] h-[824px] w-[571px] -translate-x-1/2 object-cover" />
      {!reduced && <button type="button" className="absolute right-2 bottom-0 grid size-11 cursor-pointer place-items-center text-white"
        aria-label={paused ? 'Play prototype loop' : 'Pause prototype loop'} onClick={() => setPaused(value => !value)}>
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>}
    </div>
  )
}

export function LayerVideo({ layer, title, className }: { layer: 3 | 4; title: string; className: string }) {
  const [ref, visible] = useInView<HTMLVideoElement>(.15)
  const reduced = useReducedMotion()
  const manuallyPaused = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const asset = layer === 3 ? '/assets/mimo-child-interaction-flow' : `/assets/mimo-layer-${layer}`

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (visible && !reduced && !manuallyPaused.current) {
      void video.play().catch(() => {})
    } else {
      video.pause()
    }
    return () => video.pause()
  }, [ref, visible, reduced])

  const frame = 'absolute top-1/2 left-1/2 h-[464px] w-[246px] -translate-1/2 object-cover'
  return (
    <div className={`relative h-[728px] shrink-0 overflow-hidden bg-black ${className}`}>
      {failed && layer !== 3 ? (
        <>
          <Image src={`${asset}.webp`} alt={title} className={frame} />
          <p className="absolute inset-x-0 bottom-4 text-center text-[14px] text-white">Video unavailable</p>
        </>
      ) : (
        <>
          <video ref={ref} className={frame} aria-hidden={failed || undefined}
            src={layer === 4 ? '/assets/mimo-layer-3.mp4' : `${asset}.mp4`}
            poster={layer === 4 ? '/assets/mimo-layer-3.webp' : `${asset}.webp`}
            muted loop playsInline preload="metadata" aria-label={title}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
          {failed && (
            <>
              <Image src={childInteractionFallback} alt={title} className={frame} />
              <p role="status" className="absolute inset-x-0 bottom-20 text-center text-[14px] text-white" />
            </>
          )}
          <button type="button" className={`absolute right-4 bottom-4 grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-full border border-white/60 text-[14px] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92f9c8] ${failed ? 'px-4' : ''}`}
            aria-label={`${failed ? 'Retry' : playing ? 'Pause' : 'Play'} ${title}`}
            onClick={() => {
              const video = ref.current
              if (!video) return
              if (failed) {
                manuallyPaused.current = false
                setFailed(false)
                video.load()
                void video.play().catch(() => {})
                return
              }
              manuallyPaused.current = !video.paused
              if (video.paused) void video.play().catch(() => {})
              else video.pause()
            }}>
            {failed ? <span>Retry video</span> : playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </>
      )}
    </div>
  )
}

const fade = (start: number, end: number, opacity = 1): Keyframe[] => [
  { opacity: 0, offset: 0 }, { opacity: 0, offset: start, easing: 'ease-out' }, { opacity, offset: end },
]

const spring = 'cubic-bezier(.18,.72,.24,1)'
const shift = (axis: 'X' | 'Y', start: number, end: number, from: number, to = 0): Keyframe[] => [
  { transform: `translate${axis}(${from}px)`, offset: 0 },
  { transform: `translate${axis}(${from}px)`, offset: start, easing: spring },
  { transform: `translate${axis}(${to}px)`, offset: end },
]

const failureTracks: Record<string, Keyframe[][]> = {
  overload: [fade(0, .40789).slice(1), shift('Y', 0, .50969, 200).slice(1)],
  'input-back': [fade(.67684, .92684, .987), shift('X', .47689, 1, -200, -15.163)],
  'input-middle': [fade(.50006, .75006, .991), shift('X', .30011, 1, -200, -4.596)],
  'input-front': [fade(.32126, .57126), shift('X', .12131, 1, -200, -1.307)],
  'care-top': [shift('Y', .25, 1, -200, -.096)],
  'care-bottom': [shift('Y', .25, 1, 200, 6.761)],
  environment: [shift('Y', .57095, 1, -200, -40.321)],
}

export function FailureMotionRow({ children, className }: { children: ReactNode; className: string }) {
  const [ref, visible] = useInView<HTMLDivElement>(.15)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!visible || reduced) return
    const layers = ref.current?.querySelectorAll<HTMLElement>('[data-failure-motion]')
    const animations = Array.from(layers ?? []).flatMap(layer =>
      (failureTracks[layer.dataset.failureMotion ?? ''] ?? []).map(keyframes =>
        layer.animate(keyframes, { duration: 2000, fill: 'both' }),
      ),
    )
    return () => { for (const animation of animations) animation.cancel() }
  }, [ref, visible, reduced])
  return <div ref={ref} className={className}>{children}</div>
}
