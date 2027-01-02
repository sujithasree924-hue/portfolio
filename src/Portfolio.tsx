import { useEffect, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-on-scroll ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
import Pinball from './Pinball'

export const asset = (file: string) => `/assets/${file}`
const email = 'sujitha.s.achanta@gmail.com'

export function useViewport() {
  const [width, setWidth] = useState(() => document.documentElement.clientWidth)
  useEffect(() => {
    const readWidth = () => setWidth(document.documentElement.clientWidth)
    window.addEventListener('resize', readWidth)
    return () => window.removeEventListener('resize', readWidth)
  }, [])
  return width
}

export function Image({ alt = '', className, onError, ...props }: ComponentProps<'img'>) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [props.src])
  if (failed) return <span role="img" aria-label={alt || 'Image unavailable'} className={`${className ?? ''} inline-grid place-items-center bg-[#dbdbdb] p-1 text-center text-[12px] text-[#121212]`}>{alt || 'Image unavailable'}</span>
  return <img {...props} alt={alt} className={className} onError={event => { setFailed(true); onError?.(event) }} />
}

function cityFromTimezone(timeZone?: string): string {
  if (!timeZone) return 'Local'
  const part = timeZone.split('/').pop()
  if (!part || part.toUpperCase() === 'UTC' || part.toUpperCase() === 'GMT') return 'Local'
  return part.replace(/_/g, ' ')
}

function formatLocalTime(date: Date, timeZone?: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      ...(timeZone ? { timeZone } : {}),
    }).format(date)
  } catch {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
  }
}

function useVisitorPlaceTime() {
  const [state, setState] = useState<{ place: string; time: string; timeZone?: string }>(() => {
    let timeZone: string | undefined
    try {
      timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {}
    return {
      place: cityFromTimezone(timeZone),
      time: formatLocalTime(new Date(), timeZone),
      timeZone,
    }
  })

  useEffect(() => {
    const updateClock = () => {
      setState(prev => {
        const nextTime = formatLocalTime(new Date(), prev.timeZone)
        return nextTime === prev.time ? prev : { ...prev, time: nextTime }
      })
    }
    const timer = window.setInterval(updateClock, 10_000)

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 3500)
    fetch('https://get.geojs.io/v1/ip/geo.json', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then((data: { city?: string; timezone?: string } | null) => {
        if (!data) return
        const city = typeof data.city === 'string' && data.city.trim() ? data.city.trim() : undefined
        const tz = typeof data.timezone === 'string' && data.timezone.trim() ? data.timezone.trim() : undefined
        if (!city && !tz) return
        setState(prev => {
          const nextZone = tz ?? prev.timeZone
          return {
            place: city ?? prev.place,
            timeZone: nextZone,
            time: formatLocalTime(new Date(), nextZone),
          }
        })
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeout))

    return () => {
      window.clearInterval(timer)
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return state
}

export function Header({ caseStudy = false, hideDivider = false, aboutPage = false }: { caseStudy?: boolean; hideDivider?: boolean; aboutPage?: boolean }) {
  const { place, time } = useVisitorPlaceTime()
  return (
    <header className="mx-[2.95%] pt-[41px] pb-[31px] leading-[1.2] tracking-[-0.02em]">
      <div className="mb-[19px] flex w-full max-w-[1513px] flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="flex min-w-[136px] shrink-0 flex-col items-start gap-[14px]">
          <a href="/" className="font-['Libre_Caslon_Text',serif] text-[24px] italic">SujithaAchanta</a>
          <div className="flex flex-wrap items-center gap-x-[10px] gap-y-1 whitespace-nowrap font-['Space_Mono:Regular'] text-[16px] uppercase tabular-nums">
            <span>{place}</span>
            <span>{time}</span>
          </div>
        </div>
        <div className={`w-full max-w-[565px] font-['Fustat:Regular'] text-[18px] sm:text-[20px] ${aboutPage ? 'xl:whitespace-nowrap' : ''}`}>
          <p>I’m a UX Designer working where brands and design systems meet.</p>
          <p className="text-[#dbdbdb]">Currently studying Design, AI and IXD @ MIT-WPU, Pune.<br />Previously @ Wisdom Tech, Hyderabad</p>
        </div>
      </div>
      <nav aria-label="Main navigation" className="flex h-[55px] items-center gap-[21px] border-t border-[#565656] font-['Space_Mono:Regular'] text-[12px] text-[#dbdbdb] uppercase">
        <a href="/" className="inline-flex min-h-11 items-center">Home<Image src={asset('7319c5f66c00edde.svg')} /></a>
        <a href="/#about" aria-current={aboutPage ? 'page' : undefined} className="inline-flex min-h-11 items-center">About</a>
      </nav>
    </header>
  )
}

export function Footer({ caseStudy = false, aboutPage = false }: { caseStudy?: boolean; aboutPage?: boolean }) {
  const pinball = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [compose, setCompose] = useState('')
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | null>(null)
  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
  }, [])
  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        throw new Error('Clipboard API unavailable')
      }
    } catch {
      const area = document.createElement('textarea')
      area.value = email
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try { document.execCommand('copy') } catch {}
      document.body.removeChild(area)
    }
    setCopied(true)
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }
  useEffect(() => {
    const element = pinball.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / 640)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const senderName = String(data.get('name') ?? '').trim()
    const senderEmail = String(data.get('email') ?? '').trim()
    const subject = senderName ? `Portfolio message from ${senderName}` : 'Portfolio message'
    const fromLine = senderName ? `${senderName} (${senderEmail})` : senderEmail
    const link = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${data.get('message')}\n\nFrom: ${fromLine}`)}`
    setCompose(link)
    window.location.href = link
  }
  const field = "h-[31px] w-full border-[0.5px] border-[#757575] bg-transparent px-2 font-['Fustat:Medium'] text-[12px] placeholder:text-[#ccc]"
  return (
    <footer id="contact" className={`mx-[4.57%] mr-[2.78%] pb-[50px] ${caseStudy ? 'mt-0' : aboutPage ? 'mt-[110px] xl:mt-[190px]' : 'mt-[110px]'}`}>
      <Image src={asset('aaaa836fa3c98bb4.svg')} className="mb-[54px] block w-full" />
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-10 xl:grid-cols-[420fr_640fr_371fr] xl:gap-[64px] 2xl:gap-[85px]">
        <div className="flex flex-col gap-8 font-['Fustat:Medium'] leading-[1.2] font-medium tracking-[-0.02em] xl:gap-[96px]">
          <div className="flex flex-col gap-3">
            <h2 className="text-[18px]">Come say hi.</h2>
            <p className="text-[16px] text-[#dbdbdb]">Have a project, question, or just want to chat<br className="hidden xl:block" /> about design? I’d love to hear from you.</p>
            <div className="flex flex-wrap items-center gap-x-3 text-[16px] underline">
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Copied mail' : `Copy email ${email}`}
                className="relative inline-grid cursor-pointer items-center text-left underline"
              >
                <span
                  className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'pointer-events-none -translate-y-1.5 scale-95 opacity-0' : 'translate-y-0 scale-100 opacity-100'}`}
                >
                  {email}
                </span>
                <span
                  aria-hidden={!copied}
                  className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-1.5 scale-95 opacity-0'}`}
                >
                  ✓ copied mail
                </span>
                <span className="sr-only" aria-live="polite">{copied ? 'Copied email address' : ''}</span>
              </button>
              <a href="https://www.linkedin.com/in/sujitha-achanta/" target="_blank" rel="noopener noreferrer">Linkedin</a>
              <a href={asset('Sujitha_Sree_Achanta_Resume.pdf')} target="_blank" rel="noopener noreferrer">Résumé</a>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 text-[12px] text-[#dbdbdb]">
            <p>Made with Love and Bobaaa🧋</p>
            <p>© 2026 All rights reserved</p>
          </div>
        </div>
        <div ref={pinball} className="w-full min-w-0 max-w-[640px] mx-auto overflow-clip md:col-span-2 md:order-last xl:col-span-1 xl:order-none" style={{ minHeight: 888 * scale }}>
          <div className={`mx-auto w-[640px] ${aboutPage ? "[&_.pinball-letter]:font-['Libre_Caslon_Condensed:Italic']" : ''}`} style={{ zoom: scale }}><Pinball caseStudy={caseStudy} /></div>
        </div>
        <form className="flex flex-col gap-2 font-['Fustat:Medium'] leading-[1.2] font-medium tracking-[-0.02em] text-[12px]" onSubmit={submit}>
          <p>You can send me a message!</p>
          <input className={field} type="text" name="name" aria-label="Name" placeholder="Name" required />
          <input className={field} type="email" name="email" aria-label="Email" placeholder="Email" required />
          <textarea className="min-h-[120px] w-full resize-y border-[0.5px] border-[#757575] bg-transparent px-2 py-2 font-['Fustat:Medium'] text-[12px] leading-[1.4] placeholder:text-[#ccc]" name="message" aria-label="Message" placeholder="Type right here..." rows={5} required />
          <button type="submit" className="absolute -m-px size-px overflow-hidden whitespace-nowrap focus:static focus:m-0 focus:h-11 focus:w-auto focus:overflow-visible focus:border focus:border-[#757575]">Open email draft</button>
          {compose && <a href={compose} className="inline-flex min-h-11 items-center text-[14px] underline" role="status">Open the draft in your email app</a>}
        </form>
      </div>
    </footer>
  )
}
