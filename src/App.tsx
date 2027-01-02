import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Footer, Header, Image, Reveal, asset, useViewport } from './Portfolio'
import About from './About'

const CaseStudy = lazy(() => import('./Mimo'))
const RocoCaseStudy = lazy(() => import('./Roco'))
const BooksCoCaseStudy = lazy(() => import('./BooksCo'))
const categories = [
  ['All', 60], ['UX', 60], ['Branding', 89], ['VR/AR', 70],
] as const

const mimo = {
  name: 'Mimo',
  category: 'UX Design',
  overview: 'Mimo is an emotional support companion concept designed to help autistic children express their feelings and help caregivers better understand their needs. It explores how conversational interaction could support children during moments of distress, while giving parents more context to respond with understanding.',
  approach: 'I designed a two-sided experience that brings child-led emotional expression and caregiver insights together. By connecting guided conversations, emotional patterns, and parent support, Mimo offers families a more approachable way to navigate difficult moments.',
  details: [
    ['Product Design', 'Experience Strategy, Interaction Design,  Inclusive Design'],
    ['Research', 'User Research, Behavioural Insights, Concept Exploration'],
    ['Concept', 'Emotional Expression, Caregiver Support, Conversational AI'],
  ],
}

const placeholder = {
  name: 'Project Name',
  category: 'Category',
  overview: 'Frequency is a personalization concept created for the Amazon Music × Pratt Product Design Challenge. It explores how Amazon Music could recommend music based not only on listening history, but also on a listener’s current mood, intent, and openness to discovery.',
  approach: 'I designed an experience that uses these signals to balance familiar favorites with new Music. By connecting identity, discovery, and recommendations, Frequency offers listeners a more personal and expressive way to navigate Amazon Music.',
  details: [
    ['Product Design', 'Experience Strategy, Interaction Design, Personalization'],
    ['Research', 'Concept Testing, Behavioral Signals, System Mapping'],
    ['Concept', 'Identity, Discovery, Recommendation Systems'],
  ],
}

const roco = {
  name: 'Roco',
  category: 'VR/AR',
  overview: 'Roco is a WebXR spatial onboarding and cybersickness relief experience designed for first-time and motion-sensitive VR users. It explores how graduated environments and gentle physical interactions could help people acclimate to virtual reality with greater comfort and confidence.',
  approach: 'I designed a progressive experience that brings together playful calibration, comfort-first games, and instant recovery. By connecting escalating movement levels, multimodal hand interactions, and a gesture-triggered Safe Zone, Roco offers users a calmer way to navigate immersive spaces.',
  details: [
    ['Product Design', 'Spatial UX, Interaction Design, VR Onboarding'],
    ['Research', 'Secondary Research, Formative Testing, Sensory Ergonomics'],
    ['Concept', 'Cybersickness Relief, Graduated Immersion, Beginner Accessibility'],
  ],
}

const booksco = {
  name: 'booksCo',
  category: 'UX',
  overview: 'This document presents the existing flow for renting a book on booksCo, reviews the UX writing across the selected screens, and suggests improvements, including error and edge case scenarios.',
  approach: 'A platform to rent pre-loved books and read at your own pace with easy extensions.',
  details: [
    ['Audit', 'UX Writing, Microcopy'],
    ['User Flow', 'Book Rental, Checkout'],
    ['Scenarios', 'Errors, Edge Cases'],
  ],
}

const projects = [mimo, roco, booksco, placeholder, placeholder]
const pill = "inline-flex h-[26px] items-center justify-center rounded-[20px] px-3 font-['Fustat:Regular'] text-[16px] whitespace-nowrap shadow-[0_1px_1.3px_#00000014]"
const hit = "relative after:absolute after:inset-y-[-9px] after:inset-x-0 after:content-['']"

function Arrow({ file, label, next, onClick }: { file: string; label: string; next?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="relative grid h-11 w-[33px] shrink-0 cursor-pointer place-items-center">
      <Image src={asset(file)} className={next ? '-rotate-90' : 'rotate-90'} />
    </button>
  )
}

function Project({ index, open, onToggle }: { index: number; open: boolean; onToggle: () => void }) {
  const project = projects[index]
  const [image, setImage] = useState(index === 0 ? 1 : 0)
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null)
  const caseHref = index === 0 ? '#mimo' : index === 1 ? '#roco' : index === 2 ? '#booksco' : null
  const openCaseStudy = () => {
    if (caseHref) window.location.hash = caseHref
  }
  return (
    <article id={`project-${index}`} className={`shrink-0 snap-start transition-[width] duration-[400ms] ease-[cubic-bezier(.25,0,.2,1)] ${open ? 'w-[90vw] md:w-[86vw] xl:w-[1412px]' : 'w-[84vw] sm:w-[420px] lg:w-[526px]'}`}>
      <header className="mb-3 flex items-start gap-4 font-['Fustat:Medium'] font-medium">
        <h2 className="text-[21px]">{project.name}</h2>
        <span className="flex h-[26px] items-center rounded-sm bg-[#2a2a2a] px-2 text-[16px] text-[#dbdbdb]">{project.category}</span>
      </header>
      <div className="flex flex-col overflow-hidden md:flex-row">
        <div
          onClick={(event) => {
            if (!caseHref || window.innerWidth >= 768) return
            if ((event.target as HTMLElement).closest('button, a')) return
            openCaseStudy()
          }}
          className={`relative h-[min(473px,80vw)] w-full shrink-0 overflow-hidden bg-[#dbdbdb] md:h-[440px] md:w-[420px] lg:h-[473px] lg:w-[526px] ${caseHref ? 'max-md:cursor-pointer' : ''}`}>
          <div className="absolute top-[14px] left-[15px] z-10 flex gap-3">
            <button type="button" className={`${pill} ${hit} ${open ? 'bg-[#272727] text-white' : 'bg-[#ebebeb] text-[#0a0a0a]'} cursor-pointer`} aria-expanded={open} aria-controls={`details-${index}`} onClick={onToggle}>Details {open ? '-' : '+'}</button>
            {caseHref ? <a href={caseHref} className={`${pill} ${hit} bg-[#ebebeb] text-[#0a0a0a]`}>Full Case Study →</a> : <span className={`${pill} bg-[#ebebeb] text-[#0a0a0a]`}>Full Case Study +</span>}
          </div>
          <div className="absolute top-[calc(50%+16.5px)] left-1/2 aspect-square w-[64.64%] -translate-1/2 overflow-hidden bg-white">
            {image === 0
              ? <Image src={asset(index === 0 ? 'mimo-card-screens.jpg' : index === 2 ? 'booksco/c0e15c2581063176.png' : '63f18b96556f4c69.png')} alt={index === 0 ? 'Mimo app screens' : index === 2 ? 'booksCo shown on a phone' : ''} className="absolute inset-0 size-full object-cover" />
              : <Image src={asset(index === 2 ? 'booksco/920ec4f991776d99.png' : '1bbfd76ef5adcfca.png')} className={index === 2 ? 'absolute inset-0 size-full object-cover' : 'absolute top-[0.1%] left-[-13.05%] h-full w-[144.28%] max-w-none'} />}
          </div>
          <div className="absolute right-[7px] bottom-[7px] flex">
            <Arrow file={index === 0 ? '7ea15223f37cf178.svg' : 'e06fd0be5ecf2cfa.svg'} label="Previous image" onClick={() => setImage(1 - image)} />
            <Arrow file={index === 0 ? '6d09cad927a573db.svg' : 'bda9f70b9b246195.svg'} label="Next image" next onClick={() => setImage(1 - image)} />
          </div>
        </div>
        {open && <div
          id={`details-${index}`}
          onPointerMove={(event) => {
            if (!caseHref || event.pointerType === 'touch') return
            if ((event.target as HTMLElement).closest('button, a')) {
              setCursor(null)
              return
            }
            const rect = event.currentTarget.getBoundingClientRect()
            setCursor({ x: event.clientX - rect.left, y: event.clientY - rect.top })
          }}
          onPointerLeave={() => setCursor(null)}
          onClick={(event) => {
            if (!caseHref) return
            if ((event.target as HTMLElement).closest('button, a')) return
            openCaseStudy()
          }}
          className={`relative flex min-w-0 flex-1 flex-col justify-between gap-8 bg-[#0a0a0a] px-6 pt-[49px] pb-10 font-['Fustat:Medium'] font-medium md:px-[39px] md:pb-[49px] ${caseHref ? (cursor ? 'cursor-none' : 'cursor-pointer') : ''}`}>
          <button type="button" aria-label="Minimise project details" onClick={(event) => {
            event.currentTarget.closest('article')?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus()
            onToggle()
          }} className="absolute top-2 right-0 z-30 grid size-11 cursor-pointer place-items-center"><Image src={asset('a653f08c1b0a8c71.svg')} /></button>
          <div className="flex max-w-[787px] flex-col gap-6 text-[19px]">
            <p className="max-w-[773px]">{project.overview}</p>
            <p>{project.approach}</p>
          </div>
          <dl className="grid max-w-[786px] gap-3 md:grid-cols-3 md:gap-[30px]">
            {project.details.map(([heading, text]) => <div key={heading}><dt className="mb-2 text-[16px]">{heading}</dt><dd className="text-[14px] whitespace-pre-wrap text-[#9a9a9a]">{text}</dd></div>)}
          </dl>
          {caseHref && cursor && (
            <span
              aria-hidden="true"
              style={{ left: cursor.x, top: cursor.y }}
              className="pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[20px] bg-[#ebebeb] px-3.5 py-1.5 font-['Fustat:Medium'] text-[14px] text-[#0a0a0a] whitespace-nowrap shadow-[0_6px_20px_rgba(0,0,0,0.45)] md:inline-flex"
            >
              Full Case Study →
            </span>
          )}
        </div>}
      </div>
    </article>
  )
}

function Home() {
  const [filter, setFilter] = useState<(typeof categories)[number][0]>('All')
  const [open, setOpen] = useState<number | null>(0)
  const rail = useRef<HTMLDivElement>(null)
  const shown = filter === 'All' ? [0, 1, 2, 3, 4] : filter === 'UX' ? [0, 2] : filter === 'VR/AR' ? [1] : []

  function move(direction: number) {
    const track = rail.current
    if (!track) return
    const cards = Array.from(track.querySelectorAll('article'))
    if (!cards.length) return
    const base = cards[0].offsetLeft
    const closest = cards.reduce((best, card, i) => Math.abs(card.offsetLeft - base - track.scrollLeft) < Math.abs(cards[best].offsetLeft - base - track.scrollLeft) ? i : best, 0)
    const target = cards[(closest + direction + cards.length) % cards.length]
    track.scrollTo({ left: target.offsetLeft - base, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    const syncHash = () => {
      if (location.hash === '#work' || location.hash === '#playground') {
        const section = document.getElementById(location.hash.slice(1))
        if (section) {
          requestAnimationFrame(() => section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }))
        }
        return
      }
      const target = location.hash === '#project-1' || location.hash === '#project-2' ? document.querySelector<HTMLElement>(location.hash) : null
      if (target && rail.current) {
        rail.current.scrollLeft = target.offsetLeft - (rail.current.querySelector('article')?.offsetLeft ?? 0)
        setOpen(Number(target.id.slice(-1)))
      }
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <>
      <Header />
      <main className="pt-[34px] leading-[1.2] tracking-[-0.02em]">
        <h1 className="sr-only">Sujitha Sree Achanta — UX Designer Portfolio</h1>
        <section id="work" aria-label="Featured Projects" className="scroll-mt-14">
          <div className="mx-[2.95%] flex items-end justify-between gap-2">
            <p className="font-['Fustat:Regular'] text-[21px]"><strong className="font-['Fustat:Medium'] font-medium text-[#dbdbdb]">Featured Projects:</strong> Selected work across digital<br className="hidden sm:block" /> products, brand systems and creative tools.</p>
            <div className="flex shrink-0">
              <Arrow file="673f3ea6c2de6508.svg" label="Previous featured project" onClick={() => move(-1)} />
              <Arrow file="2e01f22822151cea.svg" label="Next featured project" next onClick={() => move(1)} />
            </div>
          </div>
          <div className="mx-[2.95%] mt-[57px] flex flex-wrap gap-[14px]" aria-label="Project category">
            {categories.map(([category, width]) => <button key={category} type="button" style={{ width }} className={`${pill} ${hit} cursor-pointer border-[0.5px] ${filter === category ? 'border-[#0a0a0a] bg-white text-[#0a0a0a]' : 'border-[#dbdbdb] text-[#dbdbdb]'}`} aria-pressed={filter === category} onClick={() => { setFilter(category); rail.current?.scrollTo(0, 0) }}>{category}</button>)}
          </div>
          <div ref={rail} className="relative mt-10 flex min-h-[min(511px,82vw)] snap-x gap-6 overflow-x-auto overscroll-x-contain px-[2.95%] [scroll-padding-inline:2.95%] [scrollbar-width:none] md:min-h-[511px]">
            {shown.map(index => <Project key={index} index={index} open={open === index} onToggle={() => setOpen(open === index ? null : index)} />)}
            {!shown.length && <p className="font-['Fustat:Regular'] text-[16px] text-[#dbdbdb]" role="status">No projects in this category yet.</p>}
          </div>
        </section>
        <Reveal>
        <section id="playground" aria-label="Playground" className="mx-[2.95%] mt-[55px] scroll-mt-14">
          <Image src={asset('464dc2fccd153449.svg')} className="block w-full" />
          <p className="mt-[79px] max-w-[514px] font-['Fustat:Regular'] text-[21px]"><strong className="font-['Fustat:Medium'] font-medium text-[#dbdbdb]">Playground:</strong> A collection of experiments and explorations. Some come from old habits, some from things I’ve always loved, and some from occasional “what if?”</p>
          <div className="mt-[48px] grid gap-[14px] md:mt-[64px] md:grid-cols-2 lg:grid-cols-[455fr_455fr_688fr]">
            {[0, 1, 2].map(index => (
              <article key={index} className={`flex flex-col gap-5 bg-[#191919] px-[27px] py-[42px] font-['Fustat:Regular'] text-[14px] text-[#dbdbdb] md:min-h-[600px] lg:min-h-[673px] ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                <p className="font-['Space_Mono:Regular'] text-[12px]">01</p>
                <h2 className="text-[20px] text-white">Project Name</h2>
                <p>Drag the letters, reshape the box, or hold to pop.</p>
                <div className="h-[min(366px,65vw)] bg-[#dbdbdb] md:h-[366px]" />
                <p>My name, with a few things tucked inside.</p>
                <p>Move around and little pieces of me start to show up: where I’m based, things I like, and a few things that probably wouldn’t make it onto a résumé.</p>
              </article>
            ))}
          </div>
        </section>
        </Reveal>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  const width = useViewport()
  const [hash, setHash] = useState(location.hash)
  const isMimo = /^#mimo(?:\/|$)/.test(hash) || /\/mimo\/?$/.test(location.pathname)
  const isRoco = /^#roco(?:\/|$)/.test(hash) || /\/roco\/?$/.test(location.pathname)
  const isBooksCo = /^#booksco(?:\/|$)/.test(hash) || /\/booksco\/?$/.test(location.pathname)
  const isAbout = hash === '#about' || /\/about\/?$/.test(location.pathname)
  useEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    document.title = 'Sujitha Sree Achanta Portfolio'
    if (isAbout || !location.hash || location.hash === '#mimo' || location.hash === '#roco' || location.hash === '#booksco') window.scrollTo(0, 0)
  }, [isMimo, isRoco, isBooksCo, isAbout])
  return <div className="mx-auto max-w-[1728px]">
    {isMimo ? <Suspense fallback={<Header caseStudy />}><CaseStudy width={width} /></Suspense> : isRoco ? <Suspense fallback={<Header caseStudy />}><RocoCaseStudy /></Suspense> : isBooksCo ? <Suspense fallback={<Header caseStudy />}><BooksCoCaseStudy /></Suspense> : isAbout ? <About /> : <Home />}
  </div>
}
