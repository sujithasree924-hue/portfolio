import { Children, createContext, useContext, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Image } from './Portfolio'

type CarouselState = { index: number; count: number; zoom: number; reset: number; move: (to: number) => void; magnify: (to: number) => void }
const CarouselContext = createContext<CarouselState>(null!)
export const useCarousel = () => useContext(CarouselContext)

export function PauseIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  )
}

export function PlayIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}
const hit = "after:absolute after:inset-[-4px] after:content-['']"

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
        <span aria-hidden="true">{paused || manual ? <PlayIcon /> : <PauseIcon />}</span>
      </button>}
    </div>
  ) : children}</CarouselContext.Provider>
}

export function Track({ className, fluid = false, children }: { className: string; fluid?: boolean; children: ReactNode }) {
  const { index, zoom, reset } = useCarousel()
  if (fluid) {
    return <div className={`${className} flex transition-transform duration-300`} style={{ transform: `translateX(-${index * 100}%)` }}>
      {Children.map(children, (child, i) => <div className="relative h-full w-full shrink-0" inert={i !== index} aria-hidden={i !== index}>
        <PanArtwork key={reset} zoom={i === index ? zoom : 1}>{child}</PanArtwork>
      </div>)}
    </div>
  }
  return <div className={`${className} transition-transform duration-300`} style={{ transform: `translateX(${-1215 * index}px)` }}>
    {Children.map(children, (child, i) => <div className="relative h-full w-[1215px] shrink-0" inert={i !== index} aria-hidden={i !== index}>
      <PanArtwork key={reset} zoom={i === index ? zoom : 1}>{child}</PanArtwork>
    </div>)}
  </div>
}

export function CaptionTrack({ className, fluid = false, children }: { className: string; fluid?: boolean; children: ReactNode }) {
  const { index } = useCarousel()
  if (fluid) {
    return <div className={className}>
      <div className="flex w-full transition-transform duration-300" style={{ transform: `translateX(-${index * 100}%)` }}>
        {Children.map(children, (child, i) => <div className="w-full shrink-0" inert={i !== index} aria-hidden={i !== index}>{child}</div>)}
      </div>
    </div>
  }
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
  return <SlideArrow className="-translate-y-1/2 absolute left-[21px] top-1/2 grid size-11 place-items-center rounded-[24px] bg-[#0000003d]" previous><Image src={icon} /></SlideArrow>
}

export function SlideDot({ number, className, dotClassName = 'bg-[#00000094]' }: { number: number; className: string; dotClassName?: string }) {
  const { index, move } = useCarousel()
  return <button type="button" className={`${className} relative min-w-[36px] min-h-[44px] cursor-pointer`} aria-label={`Go to slide ${number + 1}`} aria-pressed={index === number} onClick={() => move(number)}>
    <span className={`size-3 rounded-full ${dotClassName} ${index === number ? 'opacity-100' : 'opacity-45'}`} />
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


export function MobileZoomControls({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-end gap-2.5 ${className}`}>
      <ZoomButton kind="reset" className="relative flex min-h-12 items-center justify-center rounded-full border border-[#565656] bg-[#191919] px-5 font-['Space_Mono:Regular'] text-[12px] uppercase tracking-[0.4px] text-white">
        Reset
      </ZoomButton>
      <ZoomButton kind="out" className="relative flex size-12 items-center justify-center rounded-full border border-[#565656] bg-[#191919] font-['Fragment_Mono:Regular'] text-[22px] text-white">
        -
      </ZoomButton>
      <ZoomValue className="min-w-[48px] text-center font-['Space_Mono:Regular'] text-[13px] text-white tabular-nums" />
      <ZoomButton kind="in" className="relative flex size-12 items-center justify-center rounded-full border border-[#565656] bg-[#191919] font-['Fragment_Mono:Regular'] text-[22px] text-white">
        +
      </ZoomButton>
    </div>
  )
}

export function MobileCarouselBar({ showZoom = false, className = '' }: { showZoom?: boolean; className?: string }) {
  const { count } = useCarousel()
  return (
    <div className={`flex flex-wrap items-center justify-between gap-4 pt-4 ${className}`}>
      {count > 1 ? (
        <div className="flex flex-wrap items-center gap-2.5">
          <SlideArrow previous className="relative grid size-12 place-items-center rounded-full border border-[#565656] bg-[#191919] text-white">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
          </SlideArrow>
          <Counter className="min-w-[58px] text-center font-['Space_Mono:Regular'] text-[13px] text-white tracking-[0.4px] tabular-nums" />
          <SlideArrow className="relative grid size-12 place-items-center rounded-full border border-[#565656] bg-[#191919] text-white">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
          </SlideArrow>
          <div className="flex items-center gap-1 pl-1">
            {Array.from({ length: count }).map((_, i) => (
              <SlideDot key={i} number={i} dotClassName="bg-white" className="flex items-center justify-center" />
            ))}
          </div>
        </div>
      ) : <div />}
      {showZoom && <MobileZoomControls />}
    </div>
  )
}

export function ScaledBox({ width, children, className = '' }: { width: number; children: ReactNode; className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const update = () => setScale(Math.min(1, el.clientWidth / width))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width])
  return (
    <div ref={boxRef} className={`w-full min-w-0 overflow-hidden ${className}`}>
      <div style={{ width, zoom: scale }}>{children}</div>
    </div>
  )
}

export function CaseSectionMenu({
  prefix,
  sections,
  accentClass = 'text-[#92f9c8]',
}: {
  prefix: string
  sections: ReadonlyArray<ReadonlyArray<string>>
  accentClass?: string
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = () => {
      const y = window.scrollY + window.innerHeight * 0.35
      let current = 0
      sections.forEach(([id], i) => {
        const element = document.getElementById(`${prefix}/${id}`)
        if (element && element.getBoundingClientRect().top + window.scrollY <= y) current = i
      })
      setActive(current)
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [prefix, sections])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const currentLabel = sections[active]?.[1] ?? sections[0]?.[1] ?? 'Sections'

  return (
    <div ref={wrapRef} className="fixed right-4 bottom-5 z-40 lg:hidden">
      {open && (
        <div
          role="menu"
          aria-label="Case study sections"
          className="absolute right-0 bottom-full mb-2.5 w-[240px] max-h-[62vh] overflow-y-auto rounded-2xl border border-[#565656] bg-[#161616]/95 p-2 shadow-[0_14px_36px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          {sections.map(([id, label], i) => {
            const isCurrent = i === active
            return (
              <a
                key={id}
                role="menuitem"
                href={`#${prefix}/${id}`}
                onClick={event => {
                  const target = document.getElementById(`${prefix}/${id}`)
                  if (target) {
                    event.preventDefault()
                    history.pushState(null, '', `#${prefix}/${id}`)
                    target.scrollIntoView({
                      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                      block: 'start',
                    })
                  }
                  setOpen(false)
                }}
                className={`flex min-h-10 items-center justify-between rounded-xl px-3 py-2 font-['Space_Mono:Regular'] text-[11px] tracking-[0.8px] uppercase transition-colors ${isCurrent ? `bg-white/10 ${accentClass}` : 'text-[#dbdbdb] hover:bg-white/5 hover:text-white'}`}
              >
                <span className="truncate">{label}</span>
                {isCurrent && <span aria-hidden="true" className="ml-2 text-[10px]">●</span>}
              </a>
            )
          })}
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Jump to case study section"
        onClick={() => setOpen(v => !v)}
        className="flex min-h-11 items-center gap-2.5 rounded-full border border-[#565656] bg-[#161616]/92 px-4 py-2.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.9px] text-white uppercase shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform active:scale-95"
      >
        <span className={`max-w-[165px] truncate ${accentClass}`}>{currentLabel}</span>
        <span aria-hidden="true" className="text-[10px] text-[#dbdbdb]">{open ? '▼' : '▲'}</span>
      </button>
    </div>
  )
}
