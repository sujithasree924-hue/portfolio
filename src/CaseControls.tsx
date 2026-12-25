import { Children, createContext, useContext, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Image } from './Portfolio'

type CarouselState = { index: number; count: number; zoom: number; reset: number; move: (to: number) => void; magnify: (to: number) => void }
const CarouselContext = createContext<CarouselState>(null!)
const useCarousel = () => useContext(CarouselContext)
const hit = "after:absolute after:inset-[-3px] after:content-['']"

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [])
  return reduced
}

export function useInView<T extends HTMLElement>(threshold = 0) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= threshold), { threshold })
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible] as const
}

export function Carousel({ count = 1, children }: { count?: number; children: ReactNode }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [reset, setReset] = useState(0)
  const [manual, setManual] = useState(false)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)
  const [foreground, setForeground] = useState(() => !document.hidden)
  const [ref, visible] = useInView<HTMLDivElement>(0.15)
  const reduced = useReducedMotion()
  useEffect(() => {
    const update = () => setForeground(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  useEffect(() => {
    if (!visible) {
      setManual(false)
      setFocused(false)
    }
  }, [visible])
  useEffect(() => {
    if (count < 2 || !visible || paused || manual || focused || !foreground || zoom !== 1 || reduced) return
    const timer = window.setTimeout(() => setIndex((index + 1) % count), 4000)
    return () => window.clearTimeout(timer)
  }, [count, visible, paused, manual, focused, foreground, zoom, reduced, index])

  return <CarouselContext.Provider value={{
    index, count, zoom, reset,
    move: to => { setManual(true); setIndex((to + count) % count); setZoom(1); setReset(value => value + 1) },
    magnify: to => {
      if (count > 1) setManual(true)
      if (to <= 1) setReset(value => value + 1)
      setZoom(Math.min(2, Math.max(1, to)))
    },
  }}>{count > 1 ? (
    <div ref={ref} className="relative shrink-0" role="region" aria-label="Case study slideshow"
      onFocus={event => setFocused(event.target.matches(':focus-visible'))}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
      {children}
      {!reduced && <button type="button" aria-label={paused || manual ? 'Resume autoplay' : 'Pause autoplay'} onClick={() => {
        if (paused || manual) { setPaused(false); setManual(false); setFocused(false) } else setPaused(true)
      }} className="absolute right-0 bottom-0 z-10 grid size-11 cursor-pointer place-items-center font-['Space_Mono:Regular'] text-[14px] text-white">
        <span aria-hidden="true">{paused || manual ? '▶' : 'Ⅱ'}</span>
      </button>}
    </div>
  ) : children}</CarouselContext.Provider>
}

export function Track({ className, children }: { className: string; children: ReactNode }) {
  const { index, zoom, reset } = useCarousel()
  return <div className={`${className} transition-transform duration-300`} style={{ transform: `translateX(${-1215 * index}px)` }}>
    {Children.map(children, (child, i) => <div className="relative h-full w-[1215px] shrink-0" inert={i !== index} aria-hidden={i !== index}>
      <PanArtwork key={reset} zoom={i === index ? zoom : 1}>{child}</PanArtwork>
    </div>)}
  </div>
}

export function CaptionTrack({ className, children }: { className: string; children: ReactNode }) {
  const { index } = useCarousel()
  return <div className={className}>
    <div className="relative h-full transition-transform duration-300" style={{ transform: `translateX(${-1215 * index}px)` }}>
      {Children.map(children, (child, i) => <div inert={i !== index} aria-hidden={i !== index}>{child}</div>)}
    </div>
  </div>
}

export function Counter({ className }: { className: string }) {
  const { index, count } = useCarousel()
  return <p className={className}>{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</p>
}

export function SlideArrow({ className, previous = false, children }: { className: string; previous?: boolean; children: ReactNode }) {
  const { index, move } = useCarousel()
  return <button type="button" className={`${className} ${hit} cursor-pointer`} aria-label={previous ? 'Previous slide' : 'Next slide'} onClick={() => move(index + (previous ? -1 : 1))}>{children}</button>
}

export function SinglePrevious({ icon }: { icon: string }) {
  const { index } = useCarousel()
  if (!index) return null
  return <SlideArrow className="-translate-y-1/2 absolute left-[21px] top-1/2 grid h-[38px] w-[37px] place-items-center rounded-[24px] bg-[#0000003d]" previous><Image src={icon} /></SlideArrow>
}

export function SlideDot({ number, className }: { number: number; className: string }) {
  const { index, move } = useCarousel()
  return <button type="button" className={`${className} cursor-pointer`} aria-label={`Go to slide ${number + 1}`} aria-pressed={index === number} onClick={() => move(number)}>
    <span className={`size-2 rounded-full bg-[#00000094] ${index === number ? '' : 'opacity-20'}`} />
  </button>
}

export function ZoomButton({ className, kind, children }: { className: string; kind: 'reset' | 'in' | 'out'; children: ReactNode }) {
  const { zoom, magnify } = useCarousel()
  return <button type="button" className={`${className.replace(/opacity-(35|50)/g, '')} ${hit} cursor-pointer disabled:cursor-default disabled:opacity-50`} aria-label={{ reset: 'Reset image zoom', in: 'Zoom in', out: 'Zoom out' }[kind]} disabled={kind === 'in' ? zoom === 2 : zoom === 1} onClick={() => magnify(kind === 'reset' ? 1 : zoom + (kind === 'in' ? .25 : -.25))}>{children}</button>
}

export function ZoomValue({ className }: { className: string }) {
  const { zoom } = useCarousel()
  return <p className={className} aria-live="polite">{Math.round(zoom * 100)}%</p>
}

export function ZoomArtwork({ children }: { children: ReactNode }) {
  const { zoom, reset } = useCarousel()
  return <PanArtwork key={reset} zoom={zoom}>{children}</PanArtwork>
}

function PanArtwork({ zoom, children }: { zoom: number; children: ReactNode }) {
  const [point, setPoint] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const start = useRef<{ x: number; y: number; pointer: number; atX: number; atY: number; scale: number } | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const clamp = (value: number, size: number) => Math.max(-size * (zoom - 1) / 2, Math.min(size * (zoom - 1) / 2, value))
  const x = clamp(point.x, ref.current?.offsetWidth ?? 0)
  const y = clamp(point.y, ref.current?.offsetHeight ?? 0)
  function stop(event: PointerEvent<HTMLDivElement>) {
    if (start.current?.pointer !== event.pointerId) return
    start.current = null
    setDragging(false)
  }
  return <div ref={ref} tabIndex={zoom > 1 ? 0 : undefined} aria-label={zoom > 1 ? 'Zoomed artwork. Drag or use arrow keys to pan.' : undefined}
    className={`absolute inset-0 outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-[#267344] ${zoom > 1 ? (dragging ? 'touch-none cursor-grabbing select-none' : 'touch-none cursor-grab') : ''}`}
    onPointerDown={event => {
      if (zoom === 1 || !event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest('a,button,input')) return
      const node = event.currentTarget
      start.current = { x, y, pointer: event.pointerId, atX: event.clientX, atY: event.clientY, scale: node.getBoundingClientRect().width / node.offsetWidth || 1 }
      node.setPointerCapture(event.pointerId)
      setDragging(true)
    }}
    onPointerMove={event => {
      const drag = start.current
      if (!drag || drag.pointer !== event.pointerId) return
      setPoint({ x: clamp(drag.x + (event.clientX - drag.atX) / drag.scale, event.currentTarget.offsetWidth), y: clamp(drag.y + (event.clientY - drag.atY) / drag.scale, event.currentTarget.offsetHeight) })
    }}
    onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onDragStart={event => event.preventDefault()}
    onKeyDown={event => {
      if (zoom === 1 || event.target !== event.currentTarget) return
      const directions: Record<string, [number, number]> = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }
      const step = directions[event.key]
      if (!step) return
      event.preventDefault()
      setPoint({ x: clamp(x + step[0], event.currentTarget.offsetWidth), y: clamp(y + step[1], event.currentTarget.offsetHeight) })
    }}>
    <div className={`absolute inset-0 origin-center ${dragging ? '' : 'transition-transform duration-300'}`}
      style={{ transform: zoom === 1 ? undefined : `translate(${x}px, ${y}px) scale(${zoom})` }}>{children}</div>
  </div>
}
