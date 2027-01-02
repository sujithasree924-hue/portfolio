import { useEffect, useState, type ComponentProps, type MouseEvent } from 'react'
import { Footer, Header, Image as PortfolioImage, Reveal } from './Portfolio'
import { Carousel, Track, CaptionTrack, SlideArrow, SlideDot, Counter, CaseSectionMenu } from './CaseControls'

const imgComponent4 = '/assets/8238bca6173fd852.svg'
const imgComponent5 = '/assets/360cd5a3d4a8c45a.svg'
const imgPrevArrow = '/assets/9291bee105067d40.svg'
const imgNextArrow = '/assets/11e80faa80a1074b.svg'

const imgRocoLaunch = '/assets/roco-launch.png'
const imgRocoTask1 = '/assets/roco-task1.png'
const imgRocoTask2 = '/assets/roco-task2.png'
const imgRocoTask3 = '/assets/roco-task3.png'
const imgRocoFinished = '/assets/roco-finished.png'
const imgRocoHomeMenu = '/assets/roco-home-menu.png'
const imgRocoTest1 = '/assets/roco-test-1.png'
const imgRocoTest2 = '/assets/roco-test-2.png'
const imgRocoTest3 = '/assets/roco-test-3.png'
const imgRocoTest4 = '/assets/roco-test-4.png'
const imgRocoTest5 = '/assets/roco-test-5.png'
const imgRocoTest6 = '/assets/roco-test-6.png'

const sections = [
  ['overview', 'Overview'],
  ['where-i-began', 'Where I Began'],
  ['challenge', 'the Challenge'],
  ['problem', 'Problem Statement'],
  ['insight', 'what i found (the insight)'],
  ['direction', 'THE DESIGN DIRECTION'],
  ['solution', 'THE SOLUTION'],
  ['validation', 'Validation'],
  ['working-with-ai', 'Working with AI'],
  ['whats-next', 'What’s next?'],
  ['reflection', 'Reflection'],
] as const

const rocoHmwColumns = [
  {
    color: 'bg-[#f7c8dc]',
    title: 'Comfort & Pacing',
    notes: [
      'How might we help VR beginners adapt to virtual motion without triggering nausea or disorientation?',
      'How might we pace exposure from calm seated calibration into active spatial movement?',
      'How might we keep panels within a comfortable viewing angle so users never strain their necks?',
    ],
  },
  {
    color: 'bg-[#cde6ff]',
    title: 'Intuitive Interaction',
    notes: [
      'How might we support both controllers and bare hands without forcing users to memorize button maps?',
      'How might we make every target self-evident before the user ever tries to touch it?',
      'How might we give gentle visual, audio, and haptic confirmation without punishing mistakes?',
    ],
  },
  {
    color: 'bg-[#d8f3dc]',
    title: 'Safe Recovery',
    notes: [
      'How might we give users an instant way out the moment discomfort starts?',
      'How might we design an emergency Safe Zone gesture that never accidentally pushes the player forward?',
      'How might we build skills that transfer naturally into every other VR app they open next?',
    ],
  },
]

function Image({ alt = '', className, ...props }: ComponentProps<'img'>) {
  return <PortfolioImage {...props} alt={alt} className={className} />
}

function CornerHandles() {
  return (
    <>
      <div className="absolute bg-white left-[-5px] size-[8px] top-[-5px] pointer-events-none"><div className="border border-solid border-white size-full" /></div>
      <div className="absolute bg-white right-[-5px] size-[8px] top-[-5px] pointer-events-none"><div className="border border-solid border-white size-full" /></div>
      <div className="absolute bg-white bottom-[-5px] left-[-5px] size-[8px] pointer-events-none"><div className="border border-solid border-white size-full" /></div>
      <div className="absolute bg-white bottom-[-5px] right-[-5px] size-[8px] pointer-events-none"><div className="border border-solid border-white size-full" /></div>
    </>
  )
}

function SectionLabel({ lines }: { lines: string[] }) {
  return (
    <div className="shrink-0 lg:w-[128px]">
      <div className="font-['Space_Mono:Regular'] text-[11px] lg:text-[12px] tracking-[0.08em] uppercase text-[#dbdbdb] leading-[16px] lg:leading-[17px]">
        {lines.map((line, i) => (
          <p key={i} className="m-0 inline lg:block">{line}{i < lines.length - 1 ? ' ' : ''}</p>
        ))}
      </div>
    </div>
  )
}

function followCaseSection(event: MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  const target = document.getElementById(href.slice(1))
  if (!target) return
  event.preventDefault()
  history.pushState(null, '', href)
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

function RocoSidebar() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const sync = () => {
      const y = scrollY + innerHeight * 0.35
      let current = 0
      sections.forEach(([id], i) => {
        const element = document.getElementById(`roco/${id}`)
        if (element && element.getBoundingClientRect().top + scrollY <= y) current = i
      })
      setActive(current)
    }
    sync()
    addEventListener('scroll', sync, { passive: true })
    addEventListener('resize', sync)
    return () => {
      removeEventListener('scroll', sync)
      removeEventListener('resize', sync)
    }
  }, [])
  return (
    <nav aria-label="Case study sections" className="sticky top-[31px] hidden lg:flex flex-col gap-[8px] items-start pl-[22px] pr-[24px] xl:pr-[36px] py-[40px] shrink-0 w-[205px] xl:w-[235px] z-[2]">
      <div className="flex flex-col items-start relative shrink-0 w-full">
        {sections.map(([id, label], i) => {
          const on = i === active
          return (
            <a key={id} href={`#roco/${id}`} onClick={followCaseSection} aria-current={on ? 'location' : undefined} className="flex flex-col items-start py-[4px] relative shrink-0 w-full cursor-pointer">
              <div className={`flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] relative shrink-0 text-[12px] tracking-[0.96px] uppercase whitespace-nowrap ${on ? 'text-white' : 'text-[#dbdbdb]'}`}>
                <p className="leading-[16.8px]">{on ? `-> ${label}` : label}</p>
              </div>
            </a>
          )
        })}
      </div>
    </nav>
  )
}

function RocoSlideControls({ count, captions }: { count: number; captions: string[] }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between w-full pt-4 px-1 pr-12">
      <div className="min-w-0 flex-1 overflow-hidden sm:pr-6">
        <CaptionTrack fluid className="relative min-h-[24px] overflow-hidden">
          {captions.map((caption, i) => (
            <p key={i} className="font-['Fustat:Regular'] text-[14px] md:text-[15px] leading-[21px] text-[#dbdbdb]">{caption}</p>
          ))}
        </CaptionTrack>
      </div>
      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
        <Counter className="font-['Space_Mono:Regular'] text-[12px] text-[#dbdbdb] tracking-[0.8px]" />
        <div className="flex items-center gap-1">
          {Array.from({ length: count }).map((_, i) => (
            <SlideDot key={i} number={i} dotClassName="bg-white" className="flex items-center justify-center px-[3px] py-[6px]" />
          ))}
        </div>
        <div className="flex items-center gap-1">
          <SlideArrow previous className="relative grid size-11 place-items-center rounded-full border border-[#565656] bg-[#191919]">
            <Image src={imgPrevArrow} className="size-3.5" alt="" />
          </SlideArrow>
          <SlideArrow className="relative grid size-11 place-items-center rounded-full border border-[#565656] bg-[#191919]">
            <Image src={imgNextArrow} className="size-3.5" alt="" />
          </SlideArrow>
        </div>
      </div>
    </div>
  )
}

export default function Roco() {
  useEffect(() => {
    const syncLocation = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    const frame = requestAnimationFrame(syncLocation)
    window.addEventListener('hashchange', syncLocation)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', syncLocation)
    }
  }, [])

  return (
    <div className="overflow-x-clip">
      <Header caseStudy hideDivider />
      <CaseSectionMenu prefix="roco" sections={sections} accentClass="text-[#f7c8dc]" />

      <main className="relative mx-auto flex w-full max-w-[1728px] items-start lg:pl-[30px]">
        <RocoSidebar />
        <div className="min-w-0 flex-1 border-[#565656] lg:border-l border-solid flex flex-col gap-[24px] items-center">
          {/* Hero Cover */}
          <div className="flex flex-col items-center justify-center overflow-clip relative shrink-0 w-full" id="roco/overview" aria-label="Roco">
            <div className="aspect-[16/10] max-h-[820px] w-full overflow-clip relative bg-[#1a161b]">
              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRocoTest1} alt="Roco WebXR apartment environment with floating pink calibration orbs and VR controllers" />
            </div>
          </div>

          <div className="flex flex-col gap-[140px] md:gap-[156px] xl:gap-[176px] items-center pb-[80px] md:pb-[132px] pt-[48px] md:pt-[95px] px-[5%] lg:px-[48px] w-full max-w-[1311px]">
            {/* Overview */}
            <section className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[40px] md:pt-[70px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Overview']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[16px] items-start">
                  <p className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    <span className="font-['Fustat:Medium'] font-medium text-[#f7c8dc]">Roco:</span>
                    {' A WebXR spatial onboarding and cybersickness relief experience designed for first-time and motion-sensitive VR users.'}
                  </p>
                  <div className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    <p className="mb-0">Many first-time VR users feel overwhelmed or motion sick within minutes of putting on a headset, before they ever learn how to look, point, grab, or move comfortably.</p>
                    <p>Roco eases beginners into virtual reality through short calibration tasks, gentle 3-level mini-games, and an instant gesture-triggered Safe Zone.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[48px] gap-y-[24px] md:gap-y-[32px] pt-[16px] md:pt-[20px] w-full">
                    <div>
                      <p className="font-['Fustat:Regular'] text-[15px] md:text-[16px] leading-[19.2px] text-[#dbdbdb] mb-2">Role</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-white">UX Researcher &amp; Spatial UX/UI Designer</p>
                    </div>
                    <div>
                      <p className="font-['Fustat:Regular'] text-[15px] md:text-[16px] leading-[19.2px] text-[#dbdbdb] mb-2">Project Type</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-white">Individual Project</p>
                    </div>
                    <div>
                      <p className="font-['Fustat:Regular'] text-[15px] md:text-[16px] leading-[19.2px] text-[#dbdbdb] mb-2">Domain</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-white">Spatial UX, WebXR, Cybersickness Relief</p>
                    </div>
                    <div>
                      <p className="font-['Fustat:Regular'] text-[15px] md:text-[16px] leading-[19.2px] text-[#dbdbdb] mb-2">Timeline</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-white">2026</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CONTEXT.TXT */}
            <section className="flex flex-col gap-[28px] md:gap-[35.2px] items-start pb-[16px] md:pb-[24px] relative w-full scroll-mt-8">
              <div className="flex flex-col gap-[10px] items-start p-[20px] sm:p-[32px] relative w-full border-2 border-dashed border-[#e3e3e3]">
                <div className="absolute bg-[#f7c8dc] flex h-[22px] items-center justify-center left-[18px] px-[8px] top-[-11px]">
                  <span className="font-['Space_Mono:Regular'] text-[#0a0a0a] text-[11px] tracking-[0.66px]">CONTEXT.TXT</span>
                </div>
                <CornerHandles />
                <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                  VR isn’t always easy to step into, especially when your eyes and inner ear disagree.
                </p>
                <p className="font-['Fustat:Regular'] text-[16px] md:text-[18px] leading-[23px] md:leading-[24.4px] text-white">
                  For beginners and motion-sensitive users, sudden artificial locomotion, head-locked interfaces, and unfamiliar controller layouts can trigger cybersickness before any real learning happens. A flat screen cannot recreate that sensory mismatch, so it cannot train people through it.
                </p>
                <p className="font-['Fustat:Regular'] text-[16px] md:text-[18px] leading-[23px] md:leading-[24.4px] text-white">
                  Roco explores how graduated VR environments, gentle physical interactions, and always-accessible recovery could help people acclimate with comfort and confidence.
                </p>
              </div>

              <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb] pt-[8px] md:pt-[20px]">
                The result was Roco, a progressive WebXR onboarding concept built for room-scale spaces—seated or standing, with controllers or bare hands. By combining short calibration tasks with playful mini-games and a single-gesture Safe Zone, Roco turns intimidating first steps into calm, transferable VR skills.
              </p>

              <div className="w-full overflow-hidden rounded-[8px] border border-[#2a2a2a] bg-[#191919]">
                <Image src={imgRocoLaunch} alt="Welcome to Roco launch screen showing the three ways to interact: Point and Trigger, Point and Press (Poke), and Pinch and Select" className="block w-full h-auto" />
              </div>
            </section>

            {/* Where I Began */}
            <Reveal className="w-full"><section id="roco/where-i-began" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Where I', 'Began']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[20px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    What research says about VR, motion sickness, and vestibular rehab.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    Before designing any screens, I looked into vestibular rehabilitation and cybersickness literature. Across studies from <em>Frontiers in VR</em>, <em>NeuroRehab VR</em>, <em>Research in Vestibular Science</em>, and the Vestibular Disorders Association, one pattern stood out: motion sickness is not inevitable. Gentle starts, repeated short exposure, and playful mechanics help people adapt—whereas sterile drills cause people to quit early.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[20px] pt-[12px]">
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#f7c8dc] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-[#0a0a0a] tracking-[0.66px]">FRONTIERS IN VR · 2026</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-2">Play keeps people practising.</p>
                      <p className="font-['Fustat:Regular'] text-[16px] md:text-[17px] leading-[25.6px] md:leading-[26px] text-[#dbdbdb]">Games make vestibular adaptation enjoyable, so beginners keep coming back instead of abandoning the headset after one uncomfortable session.</p>
                    </div>
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#2c1623] border border-[#f7c8dc] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-[#f7c8dc] tracking-[0.66px]">NEUROREHAB VR · VESTIBULAR SCIENCE</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-2">Gentle starts beat intensity.</p>
                      <p className="font-['Fustat:Regular'] text-[16px] md:text-[17px] leading-[25.6px] md:leading-[26px] text-[#dbdbdb]">Graduated exposure helps the brain reconcile visual and inner-ear signals—nausea and disorientation scores dropped across a 4-week adaptation trial.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section></Reveal>

            {/* The Challenge */}
            <Reveal className="w-full"><section id="roco/challenge" className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['The', 'Challenge']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[24px] md:gap-[28px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    When immersion outpaces comfort.
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] md:gap-[20px]">
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#121212] border border-[#f7c8dc] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-[#f7c8dc] tracking-[0.66px]">THE BEGINNER</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-3">
                        Sickness happens inside the headset, not on a flat screen.
                      </p>
                      <p className="font-['Fustat:Regular'] text-[16px] md:text-[17px] leading-[25.6px] md:leading-[26px] text-[#dbdbdb]">
                        Few tools exist specifically for people who get cybersick. First-time users are expected to look, point, pinch, and move all at once while their eyes and inner ear are still adjusting.
                      </p>
                    </div>
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#2c1623] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-white tracking-[0.66px]">THE ENVIRONMENT</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-3">
                        Most VR tutorials throw intensity at users too early.
                      </p>
                      <p className="font-['Fustat:Regular'] text-[16px] md:text-[17px] leading-[25.6px] md:leading-[26px] text-[#dbdbdb]">
                        Continuous thumbstick movement slides the floor under your feet, overhead targets cause gorilla arm, and head-locked UI turns every glance into fatigue—leaving no calm way to pause.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section></Reveal>

            {/* Problem Statement */}
            <Reveal className="w-full"><section id="roco/problem" className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Problem', 'Statement']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[20px] md:gap-[24px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    How might we help first-time VR users build comfort and spatial confidence without triggering cybersickness?
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] tracking-[0.16px] text-[#dbdbdb]">
                    Beginners lack structured, low-pressure onboarding{' '}
                    <strong className="font-['Fustat:Bold'] font-bold text-white">
                      during their earliest moments inside a VR headset, before spatial controls become second nature.
                    </strong>{' '}
                    This commonly happens{' '}
                    <strong className="font-['Fustat:Bold'] font-bold text-white">
                      when artificial movement, awkward panel placement, and unintuitive controller mappings collide
                    </strong>{' '}
                    in small living-room spaces. When discomfort begins,{' '}
                    <strong className="font-['Fustat:Bold'] font-bold text-white">
                      users either push through nausea or take the headset off entirely, missing out on the experience.
                    </strong>{' '}
                    By pacing exposure gently, teaching one core move at a time, and keeping an instant Safe Zone one gesture away, Roco helps beginners acclimate safely and carry those skills into every VR app they open next.
                  </p>
                </div>
              </div>
            </section></Reveal>

            {/* What I Found (The Insight) */}
            <Reveal className="w-full"><section id="roco/insight" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['what i found', '(The Insight)']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[16px] md:gap-[19px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    Comfort unfolds across pacing, placement, and agency—not just lowering frame rate.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    In VR, discomfort rarely comes from a single moment. It builds quietly when panels sit too close, when users twist their necks repeatedly, or when they reach overhead to hit a button.
                  </p>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    Mapping ergonomic constraints alongside beginner flows led to{' '}
                    <strong className="font-['Fustat:Bold'] font-bold text-white">
                      strict spatial placement rules: 1.8m viewing distance, a 35° curved arc, eye-level height, and yaw-only rotation.
                    </strong>
                  </p>
                  <p className="font-['Fustat:Bold'] font-bold text-[16px] md:text-[17px] leading-[25.6px] md:leading-[26px] tracking-[0.16px] text-white">
                    When the space respects your body, learning feels effortless—and recovery is always within reach.
                  </p>
                </div>
              </div>

              {/* Spatial Ergonomics Visual Card */}
              <div className="w-full bg-[#fdf7f8] text-[#2c1623] p-[20px] sm:p-[32px] xl:p-[40px] rounded-[4px]">
                <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-[24px] xl:gap-[32px] items-center">
                  <div className="flex flex-col items-center justify-center rounded-[12px] bg-white p-[20px] sm:p-[32px] border border-[#f0dce4]">
                    <p className="font-['Space_Mono:Regular'] text-[11px] sm:text-[12px] text-center tracking-[0.96px] uppercase text-[#6e4b5e] mb-4">
                      Panels curve within 35° · 1.8 m comfort arc
                    </p>
                    <svg viewBox="0 0 420 260" className="w-full max-w-[380px]" role="img" aria-label="Diagram showing user at 1.8 meters from curved panels spanning 35 degrees">
                      <path d="M 70 86 Q 210 38 350 86" fill="none" stroke="#e49ab9" strokeWidth="10" strokeLinecap="round" />
                      <line x1="210" y1="212" x2="88" y2="86" stroke="#e49ab9" strokeWidth="2" strokeDasharray="5 5" />
                      <line x1="210" y1="212" x2="210" y2="62" stroke="#e49ab9" strokeWidth="2" strokeDasharray="5 5" />
                      <line x1="210" y1="212" x2="332" y2="86" stroke="#e49ab9" strokeWidth="2" strokeDasharray="5 5" />
                      <text x="220" y="142" fill="#2c1623" fontSize="13" fontFamily="Space Mono, monospace">1.8 m</text>
                      <circle cx="210" cy="218" r="14" fill="#fbe4ee" stroke="#2c1623" strokeWidth="2.5" />
                      <text x="197" y="250" fill="#2c1623" fontSize="13" fontFamily="Fustat, sans-serif" fontWeight="600">You</text>
                    </svg>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                    <div className="rounded-[12px] bg-[#fbe4ee] p-[20px] sm:p-[24px] flex flex-col justify-between min-h-[130px] sm:min-h-[150px]">
                      <p className="font-['Fustat:Regular'] text-[36px] sm:text-[40px] leading-none text-[#2c1623]">1.8 m</p>
                      <p className="font-['Fustat:Regular'] text-[15px] text-[#4d2c3f]">Distance to panels</p>
                    </div>
                    <div className="rounded-[12px] bg-white p-[20px] sm:p-[24px] border border-[#f0dce4] flex flex-col justify-between min-h-[130px] sm:min-h-[150px]">
                      <span className="self-start rounded-full border border-[#2c1623]/40 px-3 py-0.5 font-['Space_Mono:Regular'] text-[10px] uppercase">Height</span>
                      <p className="font-['Fustat:Regular'] text-[15px] text-[#2c1623]">Eye level, slightly below. Targets in front, no gorilla arm.</p>
                    </div>
                    <div className="rounded-[12px] bg-white p-[20px] sm:p-[24px] border border-[#f0dce4] flex flex-col justify-between min-h-[130px] sm:min-h-[150px]">
                      <span className="self-start rounded-full border border-[#2c1623]/40 px-3 py-0.5 font-['Space_Mono:Regular'] text-[10px] uppercase">Rotation</span>
                      <p className="font-['Fustat:Regular'] text-[15px] text-[#2c1623]">Yaw only—panels never tilt with your head.</p>
                    </div>
                    <div className="rounded-[12px] bg-[#2c1623] p-[20px] sm:p-[24px] text-white flex flex-col justify-between min-h-[130px] sm:min-h-[150px]">
                      <span className="self-start rounded-full border border-white/40 px-3 py-0.5 font-['Space_Mono:Regular'] text-[10px] uppercase">Readable</span>
                      <ul className="font-['Fustat:Regular'] text-[15px] space-y-1">
                        <li>• Large text and targets</li>
                        <li>• No head-locked UI</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* HMW Sticky Note Grid */}
              <div className="w-full bg-[#191919] border border-[#2e2e2e] p-[20px] sm:p-[36px] grid grid-cols-1 md:grid-cols-3 gap-[24px]">
                {rocoHmwColumns.map(col => (
                  <div key={col.title} className="flex flex-col gap-[12px]">
                    <p className="font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.8px] text-[#dbdbdb]">{col.title}</p>
                    {col.notes.map((note, idx) => (
                      <div key={idx} className={`${col.color} text-[#121212] p-[16px] shadow-sm`}>
                        <p className="font-['Fustat:Medium'] text-[14px] leading-[19.5px]">{note}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section></Reveal>

            {/* The Design Direction */}
            <Reveal className="w-full"><section id="roco/direction" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['THE DESIGN', 'DIRECTION']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[24px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    Three principles shaped every interaction in Roco.
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[20px] pt-2">
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#f7c8dc] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-[#0a0a0a]">01 · BASICS FIRST</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-2">Real moves, one at a time.</p>
                      <p className="font-['Fustat:Regular'] text-[15px] leading-[21px] text-[#dbdbdb]">Look, point, grab, and teleport—the exact moves every VR app asks for, isolated into calm single-action tasks.</p>
                    </div>
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#cde6ff] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-[#0a0a0a]">02 · PLAY OVER DRILLS</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-2">Graduated mini-games.</p>
                      <p className="font-['Fustat:Regular'] text-[15px] leading-[21px] text-[#dbdbdb]">Dojo, Lantern Garden, and Broom Flying each offer 3 escalating levels so comfort builds naturally through play.</p>
                    </div>
                    <div className="relative border-2 border-dashed border-[#e3e3e3] p-[20px] sm:p-[24px]">
                      <div className="absolute bg-[#d8f3dc] px-[8px] py-[3px] left-[18px] top-[-11px]">
                        <span className="font-['Space_Mono:Regular'] text-[11px] text-[#0a0a0a]">03 · SAFE ZONE</span>
                      </div>
                      <CornerHandles />
                      <p className="font-['Fustat:Regular'] text-[17px] md:text-[18px] leading-[24px] text-white mb-2">One thing we changed.</p>
                      <p className="font-['Fustat:Regular'] text-[15px] leading-[21px] text-[#dbdbdb]">We replaced thumbstick-click &amp; arm-cross exits (which can push users forward) with bringing both hands together—with or without controllers.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section></Reveal>

            {/* The Solution */}
            <Reveal className="w-full"><section id="roco/solution" className="flex flex-col gap-[40px] md:gap-[48px] items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['THE', 'SOLUTION']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[16px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    A progressive 6-step onboarding flow, three calm worlds, and instant sensory feedback.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    Roco welcomes beginners with three natural ways to select—Point &amp; Trigger, Point &amp; Poke, and Pinch &amp; Select—so users use whichever feels intuitive. Glowing pink orbs, basketball hoops, and blue teleport rings sit right at eye height before opening up into three 3-level therapy games and a Breathing Bubble Safe Zone.
                  </p>
                </div>
              </div>

              {/* Carousel 1: Spatial UI & 6-Step Onboarding */}
              <div className="w-full flex flex-col gap-[16px]">
                <p className="font-['Space_Mono:Regular'] text-[12px] tracking-[0.96px] uppercase text-[#f7c8dc]">
                  01 · Calibration &amp; Spatial UI Flow (6 Screens)
                </p>
                <Carousel count={6}>
                  <div className="w-full overflow-hidden rounded-[8px] border border-[#2e2e2e] bg-[#191919]">
                    <Track fluid className="aspect-[2042/1074]">
                      <Image src={imgRocoLaunch} alt="Welcome to Roco launch panel" className="size-full object-contain" />
                      <Image src={imgRocoTask1} alt="Task 1: Look Around and Pop the Pink Orbs" className="size-full object-contain" />
                      <Image src={imgRocoTask2} alt="Task 2: Pick the Ball and Drop it in the Hoop" className="size-full object-contain" />
                      <Image src={imgRocoTask3} alt="Task 3: Teleport within the Apartment" className="size-full object-contain" />
                      <Image src={imgRocoFinished} alt="Calibration completion confirmation modal" className="size-full object-contain" />
                      <Image src={imgRocoHomeMenu} alt="Practice games menu: Dojo, Lantern Garden, and Broom Flying" className="size-full object-contain" />
                    </Track>
                  </div>
                  <RocoSlideControls
                    count={6}
                    captions={[
                      '1/6 — Welcome screen pictures Point & Trigger, Point & Poke, and Pinch & Select before you start.',
                      '2/6 — Task 1: Look around gently to pop 3 glowing pink orbs placed at eye level around the room.',
                      '3/6 — Task 2: Reach out, grab the resting ball with trigger or pinch, and drop it into the glowing hoop.',
                      '4/6 — Task 3: Aim at blue floor rings to teleport smoothly—nothing ever slides under your feet.',
                      '5/6 — Completion card confirms calibration with one clear next button into practice games.',
                      '6/6 — Practice menu lets beginners progress left to right across Dojo, Lantern Garden, and Broom Flying (3 levels each), with Safe Zone pinned top-right.',
                    ]}
                  />
                </Carousel>
              </div>

              {/* Carousel 2: Practice Worlds & Safe Zone */}
              <div className="w-full flex flex-col gap-[16px]">
                <p className="font-['Space_Mono:Regular'] text-[12px] tracking-[0.96px] uppercase text-[#f7c8dc]">
                  02 · Graduated Practice Games &amp; Safe Zone Recovery
                </p>
                <Carousel count={4}>
                  <div className="w-full overflow-hidden rounded-[8px] border border-[#2e2e2e] bg-[#191919]">
                    <Track fluid className="aspect-[16/9]">
                      <Image src={imgRocoTest4} alt="Dojo Tatami Courtyard VR fruit-slicing game" className="size-full object-contain" />
                      <Image src={imgRocoTest5} alt="Zen Lantern Garden teleportation stepping stones" className="size-full object-contain" />
                      <Image src={imgRocoTest6} alt="Broom Flying graduated flight level" className="size-full object-contain" />
                      <Image src={imgRocoTest3} alt="Safe Zone Sanctuary with Breathing Bubble and 15% Brown Noise" className="size-full object-contain" />
                    </Track>
                  </div>
                  <RocoSlideControls
                    count={4}
                    captions={[
                      'Game 1 — Dojo Tatami Courtyard: stationary hand-eye slicing with zero artificial locomotion.',
                      'Game 2 — Zen Lantern Garden: gentle stepping-stone teleportation across a calm night courtyard.',
                      'Game 3 — Broom Flying: progressive forward-motion exposure with Safe Zone always one gesture away.',
                      'Safe Zone — Sanctuary & Breathing Bubble: guided exhale pacing and 15% brown noise triggered by bringing both hands together.',
                    ]}
                  />
                </Carousel>
              </div>

              {/* Every Action Answers Back */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
                {[
                  { tag: 'HOVER', bg: 'bg-white text-[#2c1623]', items: ['Soft glow', 'Small lift', 'Light tick sound'] },
                  { tag: 'CLICK', bg: 'bg-[#fbe4ee] text-[#2c1623]', items: ['Orb pops', 'Gentle chime', 'Soft haptic pulse'] },
                  { tag: 'TELEPORT', bg: 'bg-[#d8f3dc] text-[#17301c]', items: ['Blue ring flashes green', 'Quick fade', 'You arrive instantly'] },
                  { tag: 'MISTAKE', bg: 'bg-[#2c1623] text-white', items: ['Nothing breaks', 'No score, no fail', 'Try again, no rush'] },
                ].map(card => (
                  <div key={card.tag} className={`${card.bg} rounded-[8px] p-[20px] sm:p-[24px] flex flex-col justify-between min-h-[160px] lg:min-h-[190px]`}>
                    <span className="self-start rounded-full border border-current/40 px-3 py-0.5 font-['Space_Mono:Regular'] text-[10px] tracking-[0.8px]">{card.tag}</span>
                    <ul className="font-['Fustat:Regular'] text-[15px] leading-[22px] space-y-1 pt-6">
                      {card.items.map(item => <li key={item}>• {item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section></Reveal>

            {/* Validation */}
            <Reveal className="w-full"><section id="roco/validation" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Validation']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[19px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    Testing early WebXR builds with VR beginners.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    Early prototype testing inside the live WebXR apartment confirmed that curved, eye-level panels and glow-coded targets let beginners complete all three calibration tasks without verbal coaching. It also uncovered a critical safety flaw: asking users to click both thumbsticks or cross their arms in an X to trigger the Safe Zone could accidentally nudge the player forward—worsening the exact nausea they were trying to escape. Switching the trigger to bringing both hands together made recovery effortless with controllers or bare hands.
                  </p>
                </div>
              </div>
              <Reveal className="w-full">
                <div className="relative border border-[#e3e3e3] pt-4">
                  <span className="absolute -top-[11px] left-[18px] bg-white border border-[#f7c8dc] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#0a0a0a]">RESULT.LOG</span>
                  <CornerHandles />
                  <div className="px-4 pb-4">
                <Carousel count={2}>
                  <div className="w-full overflow-hidden rounded-[8px] border border-[#2e2e2e] bg-[#191919]">
                    <Track fluid className="aspect-[2058/1089]">
                      <Image src={imgRocoTest1} alt="Live WebXR living room test showing floating horizon orbs and controller axes" className="size-full object-contain" />
                      <Image src={imgRocoTest2} alt="In-room calibration suite checklist during live headset testing" className="size-full object-contain" />
                    </Track>
                  </div>
                  <RocoSlideControls
                    count={2}
                    captions={[
                      'Live WebXR apartment test: glowing pink horizon orbs and dual-controller raycasts.',
                      'In-Room Calibration Suite verifying Visual Horizon, Pinch & Trigger, and the Comfy Sanctuary hands-together gesture.',
                    ]}
                  />
                </Carousel>
                  </div>
                  <div className="border-t border-[#e3e3e3] p-6">
                    <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                      <strong className="font-['Fustat:Bold'] text-white">What was observed.</strong> Beginners completed all three calibration tasks without verbal coaching, and switching the Safe Zone trigger to bringing both hands together eliminated accidental thumbstick forward nudges.
                    </p>
                  </div>
                </div>
              </Reveal>
            </section></Reveal>

            {/* Working with AI */}
            <Reveal className="w-full"><section id="roco/working-with-ai" className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Working', 'with AI']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[19px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    Shortening the distance between spatial concept and headset prototype.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    I built the playable WebXR prototype with Antigravity, used Claude to refine spatial copy and deck structure, and designed the glassmorphic room panels and layout systems in Figma. These tools helped turn ergonomics research into something people could actually put on and test inside a headset—while the research, comfort thresholds, and interaction decisions remained my own.
                  </p>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    The real value was testing real comfort in a live headset instead of guessing on flat slides.
                  </p>
                </div>
              </div>
            </section></Reveal>

            {/* What's Next */}
            <Reveal className="w-full"><section id="roco/whats-next" className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['what’s next', 'for roco?']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[19px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    Validate, expand and scale.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    The next step is evaluating Roco across larger cohorts of motion-sensitive and first-time VR users over multi-week sessions—tracking Simulator Sickness Questionnaire (SSQ) scores from Dojo through Broom Flying. Further iterations would refine bare-hand pinch precision, expand adaptive comfort presets, and explore guided vestibular rehab routines alongside clinicians.
                  </p>
                </div>
              </div>
            </section></Reveal>

            {/* Reflection */}
            <Reveal className="w-full"><section id="roco/reflection" className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[28px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Reflection']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[19px]">
                  <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                    The hardest part was designing for comfort before spectacle.
                  </h2>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    It is tempting in VR to fill every direction with motion and wow-factor. Designing Roco forced me to strip away anything that competed with a beginner’s balance—limiting panels to a 35° arc, locking rotation to yaw only, and replacing clever controller chords with a human gesture as simple as bringing your hands together.
                  </p>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    That lesson carries directly beyond XR: good onboarding doesn’t ask people to brave discomfort to belong—it meets their body and confidence right where they are.
                  </p>
                </div>
              </div>
            </section></Reveal>
          </div>

          {/* Prev / Next Project Footer Nav */}
          <div className="flex flex-col items-center pb-[64px] md:pb-[100px] pt-[28px] px-[5%] lg:px-[48px] relative w-full max-w-[1311px] border-t border-[#e3e3e3]">
            <div className="flex items-center justify-between w-full gap-4">
              <a className="flex gap-[8px] items-center min-h-11" href="#mimo">
                <div className="overflow-clip relative shrink-0 size-[14px]">
                  <Image className="block size-full" alt="" src={imgComponent4} />
                </div>
                <span className="font-['Space_Mono:Regular'] text-[12px] text-white tracking-[0.4px] uppercase whitespace-nowrap">
                  Previously: Mimo
                </span>
              </a>
              <a className="flex gap-[8px] items-center min-h-11" href="/#project-2">
                <span className="font-['Space_Mono:Regular'] text-[12px] text-right text-white tracking-[0.4px] uppercase whitespace-nowrap">
                  Next: Project 3
                </span>
                <div className="overflow-clip relative shrink-0 size-[14px]">
                  <Image className="block size-full" alt="" src={imgComponent5} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer caseStudy />
    </div>
  )
}
