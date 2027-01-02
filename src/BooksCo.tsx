import { useEffect, useState, type ComponentProps, type MouseEvent } from 'react'
import { Footer, Header, Image as PortfolioImage, Reveal } from './Portfolio'
import { Carousel, Track, CaptionTrack, SlideArrow, SlideDot, Counter, CaseSectionMenu } from './CaseControls'

const imgPrevArrow = '/assets/9291bee105067d40.svg'
const imgNextArrow = '/assets/11e80faa80a1074b.svg'
const imgComponent4 = '/assets/8238bca6173fd852.svg'
const imgComponent5 = '/assets/360cd5a3d4a8c45a.svg'

const sections = [
  ['overview', 'Overview'],
  ['user-flow', 'User Flow'],
  ['comparisons', 'Screen Comparisons'],
  ['screen-home-page', '  — Home Page'],
  ['screen-search-page', '  — Search Page'],
  ['screen-book-detail-page', '  — Book Detail Page'],
  ['screen-rental-options', '  — Rental Options'],
  ['screen-cart-page', '  — Cart Page'],
  ['screen-checkout-page', '  — Checkout Page'],
  ['rationale', 'Rationale'],
] as const

const screenId = (name: string) => `booksco/screen-${name.toLowerCase().replace(/\s+/g, '-')}`

const userFlowSteps = [
  {
    step: '01 / Home Page',
    img: '/assets/booksco/a09a7cced9ab7200.png',
    caption: 'User opens BooksCo and enters the Home Page.',
  },
  {
    step: '02 / Search Page',
    img: '/assets/booksco/f797228a8dd22173.png',
    caption: 'User searches for a book.',
  },
  {
    step: '03 / Book Detail Page',
    img: '/assets/booksco/22fd1c4b505ef3f7.png',
    caption: 'Clicks to view the book detail page.',
  },
  {
    step: '04 / Rental Options',
    img: '/assets/booksco/2593b742d6497000.png',
    caption: 'Selects between various rental options.',
  },
  {
    step: '05 / Cart Page',
    img: '/assets/booksco/5eef146c2f4b0a27.png',
    caption: 'Adds the selected rental option to Cart.',
  },
  {
    step: '06 / Checkout Page',
    img: '/assets/booksco/eade229546fa3e82.png',
    caption: 'Proceeds to Checkout.',
  },
  {
    step: '07 / Confirmation',
    img: '/assets/booksco/7f52980ad717e045.png',
    caption: 'Completes the rental order flow.',
  },
]

const screenComparisons = [
  {
    name: 'Home Page',
    originalImg: '/assets/booksco/a09a7cced9ab7200.png',
    improvedImg: '/assets/booksco/d31a05d61271eec6.png',
    notes: [
      '“Current Location” → “Deliver to:”: Makes it clear the book will be delivered here and avoids confusion if ordering for someone else.',
      '“Nearby Rentals” → “Trending Near You”: Uses familiar e-commerce phrasing instead of sounding like hotels or homestays.',
      '“Add” → “View”: Replaces a misleading cart-add CTA with “View” to match the actual flow (fixing the signifier vs referent mismatch).',
      'Added duration & pricing context so users don’t have to guess how the biweekly rental pricing works.',
    ],
    scenarios: [
      'Error Case 6: No internet connection — clear “No internet connection” recovery state.',
      'Error Case 7: Location not detected — “Please select exact delivery location” explains what’s missing without blaming the user.',
      'Edge Case 9 & 10: Missing cover image and no ratings yet — clear fallback states keep the layout intact.',
    ],
  },
  {
    name: 'Search Page',
    originalImg: '/assets/booksco/f797228a8dd22173.png',
    improvedImg: '/assets/booksco/6061d38b1e282bb7.png',
    notes: [
      '“Search Icon added”: Makes the input unmistakably look like a search field rather than a static title.',
      '“Barcode Scanner” → “Scan ISBN”: Adds a clear label so users immediately understand the icon.',
      '“Add” → “View”: Aligns CTA with navigating to the Book Detail page.',
      'Added price and condition-based ratings for each result to support faster comparison.',
    ],
    scenarios: [
      'Error Case 5: No search results — clear “No results found” illustration with retry/tab guidance.',
      'Edge Case 6: Typo in search — shows closest matching results while letting users switch back to their original query.',
    ],
  },
  {
    name: 'Book Detail Page',
    originalImg: '/assets/booksco/22fd1c4b505ef3f7.png',
    improvedImg: '/assets/booksco/4492b2781af39799.png',
    notes: [
      '“In the series” → “In the Hercule Poirot Series”: Styled clearly as a tappable link for discovering related books.',
      '“Add” → “Select Rental Option”: Tells the user they need to choose a rental option before proceeding.',
      '“Others” → “Other conditions available from ₹”: Explains pricing variability across book conditions.',
      '“Join Group”: Clearly communicates a secondary community action beyond renting.',
    ],
    scenarios: [
      'Error Case 8: Saving books while logged out — redirects cleanly to full-screen login.',
      'Edge Case 4 & 5: No ratings yet (“Be the first one to review”) and single condition available (disabled states with clear explanation).',
    ],
  },
  {
    name: 'Rental Options',
    originalImg: '/assets/booksco/2593b742d6497000.png',
    improvedImg: '/assets/booksco/6c45b2581a824624.png',
    notes: [
      'Softer, familiar condition labels make pre-loved book grades feel welcoming rather than negative.',
      'Extension fee placed on a separate line to match natural scanning patterns so users never miss ongoing costs.',
      'Arrow-based progression CTA clarifies moving to the next step rather than adding multiple items.',
    ],
    scenarios: [
      'Edge Case: Limited condition availability communicated through disabled options and clear helper copy.',
    ],
  },
  {
    name: 'Cart Page',
    originalImg: '/assets/booksco/5eef146c2f4b0a27.png',
    improvedImg: '/assets/booksco/2999d62294ece3b4.png',
    notes: [
      '“Added to Cart” → “Your Cart”: Establishes a persistent cart state rather than a temporary confirmation.',
      '“₹75 rental + ₹300 refundable deposit”: Breaks down pricing clearly so users know what is returned.',
      '“Customers also bought” → “You may also like”: Keeps language consistent with a rental model.',
      '“Proceed to Buy” → “Proceed to Payment”: Avoids implying ownership in a rental flow.',
    ],
    scenarios: [
      'Edge Case 5: Empty cart guides users back to browse or wishlist.',
      'Error Case 6: Book becomes unavailable — clear status message prevents checkout confusion.',
    ],
  },
  {
    name: 'Checkout Page',
    originalImg: '/assets/booksco/eade229546fa3e82.png',
    improvedImg: '/assets/booksco/f3130845396c37a6.png',
    notes: [
      '“My information” → “Delivery Address”: Clarifies the form’s purpose immediately.',
      '“UPI” → “Pay with UPI”: Turns a passive label into an actionable step.',
      '“Complete Purchase” → “Proceed to Payment”: Aligns checkout copy with the rental model.',
    ],
    scenarios: [
      'Error Case 5: Empty delivery field — highlights missing inputs with inline guidance under each field.',
    ],
  },
]

const rationaleItems = [
  {
    title: 'Home Page',
    body: 'The home page improvements focus on reducing ambiguity and aligning language with user intent. Replacing system-oriented terms like “Current Location” with “Deliver to” ensures the signifier reflects the actual outcome, making the interface more self-explanatory. Similarly, changing “Nearby Rentals” to “Trending near you” removes misinterpretation and uses familiar language, improving recognition and reducing cognitive load. Pricing was made specific by adding duration, ensuring users understand the rental model without inference. The change from “Add” to “View” resolves a mismatch between expectation and action, improving predictability. Error handling such as “No internet connection” and “Please select exact delivery location” improves visibility of system status, while edge cases like no ratings and missing images are handled with clear messaging.',
  },
  {
    title: 'Search Page',
    body: 'The search page improvements focus on making actions and results immediately understandable. Adding a visible search input and labeling the barcode scanner ensures that all actions are recognizable without prior knowledge. Including price and condition-based ratings makes the results more informative, supporting faster decision-making without additional navigation. Replacing “Add” with “View” aligns user expectations with actual behavior. Error handling for no search results provides clear feedback and next steps, while typo correction shows closest matches and preserves user control.',
  },
  {
    title: 'Book Detail Page',
    body: 'The book detail page improves clarity and navigation by making interactive elements more explicit and aligning actions with user expectations. Making the series label clearly tappable improves discoverability and supports exploration. Replacing “Add” with “Select Rental Option” ensures that the action is specific and accurately reflects the flow. Providing context such as “Other conditions from ₹” helps users understand pricing variability without confusion, while edge cases like no ratings or limited availability keep users informed.',
  },
  {
    title: 'Rental Options',
    body: 'The rental options screen improves decision-making by structuring information in a clear and scannable format. Presenting condition, price, extension fee, and deposit in separate lines follows natural reading patterns and ensures that important details are not missed. Using softer condition labels improves tone and makes the options feel more acceptable. The arrow-based CTA communicates progression rather than addition, aligning with selecting a single option.',
  },
  {
    title: 'Cart Page',
    body: 'The cart page improvements focus on clarity and alignment with the rental context. Changing “Added to Cart” to “Your Cart” establishes the screen as a persistent state rather than a temporary confirmation. Breaking down pricing into rental and refundable deposit components ensures users understand what they are paying and what will be returned, reducing confusion. Language is adjusted to avoid terms that imply ownership, and unavailable or empty states provide transparent guidance.',
  },
  {
    title: 'Checkout Page',
    body: 'The checkout page focuses on reducing friction and building trust before payment. Changing “My information” to “Delivery Address” clarifies the purpose of the form, making it easier to complete. Clearly separating rental cost and refundable deposit ensures transparency and reduces hesitation. Replacing “Complete Purchase” with “Proceed to Payment” aligns the language with the rental flow, and payment options are made actionable with inline validation for missing fields.',
  },
]

function Image({ alt = '', className, ...props }: ComponentProps<'img'>) {
  return <PortfolioImage {...props} alt={alt} className={className} />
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

function BooksCoSidebar() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const sync = () => {
      const y = scrollY + innerHeight * 0.35
      let current = 0
      sections.forEach(([id], i) => {
        const element = document.getElementById(`booksco/${id}`)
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
    <nav aria-label="Case study sections" className="hidden lg:block sticky top-0 z-[2] shrink-0 w-[240px] pr-[24px] py-[72px]">
      <div className="flex flex-col gap-[2px] items-start w-full">
        {sections.map(([id, label], i) => {
          const on = i === active
          const isSub = label.startsWith('  — ')
          return (
            <a
              key={id}
              href={`#booksco/${id}`}
              aria-current={on ? 'location' : undefined}
              onClick={followCaseSection}
              className={`flex h-[28px] items-center relative shrink-0 w-full cursor-pointer ${isSub ? 'pl-3' : ''}`}
            >
              <div className={`flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] relative shrink-0 tracking-[0.96px] uppercase whitespace-nowrap ${isSub ? 'text-[11px]' : 'text-[12px]'} ${on ? 'text-white' : 'text-[#dbdbdb]'}`}>
                <p className="leading-[15.6px]">{isSub ? label.trim() : label}</p>
              </div>
            </a>
          )
        })}
      </div>
    </nav>
  )
}

function BooksCoSlideControls({ count, captions }: { count: number; captions: string[] }) {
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

export default function BooksCo() {
  useEffect(() => {
    const syncLocation = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    }
    syncLocation()
    window.addEventListener('hashchange', syncLocation)
    return () => window.removeEventListener('hashchange', syncLocation)
  }, [])

  return (
    <div className="overflow-x-clip">
      <Header caseStudy hideDivider />
      <CaseSectionMenu prefix="booksco" sections={sections} accentClass="text-[#cbf730]" />

      <main className="relative mx-auto flex w-full max-w-[1728px] items-start lg:pl-[30px]">
        <BooksCoSidebar />
        <div className="min-w-0 flex-1 border-[#565656] lg:border-l border-solid flex flex-col gap-[24px] items-center">
          <div className="flex flex-col items-center justify-center overflow-clip relative shrink-0 w-full" id="booksco/overview" aria-label="booksCo">
            <div className="aspect-[16/10] max-h-[760px] w-full overflow-clip relative bg-[#191919]">
              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/assets/booksco/c0e15c2581063176.png" alt="A hand holding a phone displaying the booksCo app" />
            </div>
          </div>

          <div className="flex flex-col gap-[140px] md:gap-[156px] xl:gap-[176px] items-center pb-[80px] md:pb-[132px] pt-[48px] md:pt-[95px] px-[5%] lg:px-[48px] w-full max-w-[1311px]">
            <section className="flex flex-col items-start pb-[24px] md:pb-[32px] pt-[40px] md:pt-[70px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                <SectionLabel lines={['Overview']} />
                <div className="min-w-0 flex-1 flex flex-col gap-[16px] items-start">
                  <span className="inline-block border border-[#cbf730] bg-[#191919] px-2.5 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#cbf730]">UX COPYWRITING AUDIT</span>
                  <h1 className="font-['Fustat:Regular'] text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-white">
                    <span className="text-[#cbf730]">booksCo</span> — Rent. Read. Connect.
                  </h1>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    A platform to rent pre-loved books and read at your own pace with easy extensions. Connect with fellow book lovers who share your interests and discover new stories together.
                  </p>
                  <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                    This document presents the existing flow for renting a book on booksCo, reviews the UX writing across the selected screens, and suggests improvements, including error and edge case scenarios.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-[48px] gap-y-[20px] pt-[12px] w-full">
                    <div>
                      <p className="font-['Fustat:Regular'] text-[13px] text-[#dbdbdb] mb-1">Audit</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] text-white">UX Writing, Microcopy</p>
                    </div>
                    <div>
                      <p className="font-['Fustat:Regular'] text-[13px] text-[#dbdbdb] mb-1">User Flow</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] text-white">Book Rental, Checkout</p>
                    </div>
                    <div>
                      <p className="font-['Fustat:Regular'] text-[13px] text-[#dbdbdb] mb-1">Scenarios</p>
                      <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] text-white">Errors, Edge Cases</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Reveal className="w-full">
              <section id="booksco/user-flow" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[24px] md:pt-[32px] lg:pt-[40px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
                <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                  <SectionLabel lines={['User', 'Flow']} />
                  <div className="min-w-0 flex-1 flex flex-col gap-[14px]">
                    <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                      Renting a book till checkout.
                    </h2>
                    <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                      The task chosen is to rent a book till checkout page on the app: Home Page → Search Page → Book Detail Page → Rental Options → Cart Page → Checkout Page.
                    </p>
                  </div>
                </div>
                <div className="w-full">
                  <Carousel count={userFlowSteps.length}>
                    <div className="w-full overflow-hidden rounded-[8px] border border-[#2e2e2e] bg-[#191919]">
                      <Track fluid className="aspect-[16/10]">
                        {userFlowSteps.map(item => (
                          <div key={item.step} className="flex size-full items-center justify-center p-4 sm:p-8">
                            <Image src={item.img} alt={item.step} className="max-h-full w-auto object-contain rounded-[12px]" />
                          </div>
                        ))}
                      </Track>
                    </div>
                    <BooksCoSlideControls
                      count={userFlowSteps.length}
                      captions={userFlowSteps.map(item => `${item.step} — ${item.caption}`)}
                    />
                  </Carousel>
                  <div className="mt-6 flex flex-col gap-3 rounded-[8px] border border-[#2e2e2e] bg-[#191919] p-5 sm:flex-row sm:items-center">
                    <Image src="/assets/booksco/ef7c65a1169b68a0.png" alt="Saussure signifier vs referent triangle" className="w-full max-w-[260px] rounded bg-white p-2" />
                    <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] leading-[22px] text-[#dbdbdb]">
                      <strong className="font-['Fustat:Bold'] text-white">Signifier vs. Referent (Saussure Triangle): </strong>
                      Replacing “Add” with “View” and “Select Rental Option” fixes the mismatch between what the button signifies and where it actually navigates in the rental flow.
                    </p>
                  </div>
                </div>
                <span className="inline-block self-start border border-[#cbf730] bg-[#191919] px-2.5 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#cbf730]">UX COPYWRITING AUDIT</span>
              </section>
            </Reveal>

            <Reveal className="w-full">
              <section id="booksco/comparisons" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[24px] md:pt-[32px] lg:pt-[40px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
                <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                  <SectionLabel lines={['Screen', 'Audit']} />
                  <div className="min-w-0 flex-1 flex flex-col gap-[14px]">
                    <h2 className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                      Original vs. Improved screens across the rental flow.
                    </h2>
                    <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[20px] lg:leading-[22px] tracking-[0.01em] text-[#dbdbdb]">
                      Each screen was audited for signifier clarity, rental-specific terminology, scannability, and error/edge case coverage.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-10 w-full">
                  {screenComparisons.map(screen => (
                    <div key={screen.name} id={screenId(screen.name)} className="border border-[#e3e3e3] p-5 sm:p-7 flex flex-col gap-6 scroll-mt-14">
                      <h3 className="font-['Fustat:Regular'] text-[18px] md:text-[20px] text-white">{screen.name}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-3 bg-[#191919] p-4 rounded-[8px]">
                          <span className="font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.66px] text-[#dbdbdb]">Original Screen</span>
                          <Image src={screen.originalImg} alt={`${screen.name} original screen`} className="mx-auto max-h-[440px] w-auto object-contain rounded-[10px]" />
                        </div>
                        <div className="flex flex-col gap-3 bg-[#191919] p-4 rounded-[8px] border border-[#cbf730]/40">
                          <span className="font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.66px] text-[#cbf730]">Improved Screen</span>
                          <Image src={screen.improvedImg} alt={`${screen.name} improved screen`} className="mx-auto max-h-[440px] w-auto object-contain rounded-[10px]" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border-t border-[#2e2e2e] pt-5">
                        <div className="flex flex-col gap-2">
                          <span className="font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.66px] text-[#cbf730]">Copywriting Audit</span>
                          <ul className="flex flex-col gap-2 font-['Fustat:Regular'] text-[14px] md:text-[15px] leading-[22px] text-[#dbdbdb]">
                            {screen.notes.map(note => <li key={note}>• {note}</li>)}
                          </ul>
                        </div>
                        <div className="flex flex-col gap-2">
                          <span className="font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.66px] text-white">Error &amp; Edge Cases</span>
                          <ul className="flex flex-col gap-2 font-['Fustat:Regular'] text-[14px] md:text-[15px] leading-[22px] text-[#dbdbdb]">
                            {screen.scenarios.map(sc => <li key={sc}>• {sc}</li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <span className="inline-block self-start border border-[#cbf730] bg-[#191919] px-2.5 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#cbf730]">UX COPYWRITING AUDIT</span>
              </section>
            </Reveal>

            <Reveal className="w-full">
              <section id="booksco/rationale" className="flex flex-col gap-[32px] items-start pb-[24px] md:pb-[32px] pt-[24px] md:pt-[32px] lg:pt-[40px] relative w-full scroll-mt-8 border-t border-[#e3e3e3]">
                <div className="flex flex-col gap-4 lg:flex-row lg:gap-[48px] items-start w-full">
                  <SectionLabel lines={['Rationale']} />
                  <div className="min-w-0 flex-1 flex flex-col gap-6">
                    <h2 id="booksco-rationale-title" className="font-['Fustat:Regular'] text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] lg:leading-[26px] tracking-[-0.01em] text-white">
                      RATIONALE
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {rationaleItems.map(item => (
                        <div key={item.title} className="border border-[#2e2e2e] bg-[#191919] p-5 flex flex-col gap-2.5">
                          <h3 className="font-['Fustat:Medium'] text-[16px] md:text-[18px] text-white">{item.title}</h3>
                          <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] leading-[22px] text-[#dbdbdb]">{item.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="inline-block self-start border border-[#cbf730] bg-[#191919] px-2.5 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#cbf730]">UX COPYWRITING AUDIT</span>
              </section>
            </Reveal>
          </div>

          <nav aria-label="More case studies" className="flex flex-col items-center pb-[64px] md:pb-[100px] pt-[28px] px-[5%] lg:px-[48px] relative w-full max-w-[1311px] border-t border-[#e3e3e3]">
            <div className="flex items-center justify-between w-full gap-4">
              <a className="flex gap-[8px] items-center min-h-11" href="#mimo">
                <Image className="size-[14px] shrink-0" alt="" src={imgComponent4} />
                <span className="font-['Space_Mono:Regular'] text-[12px] text-white tracking-[0.4px] uppercase whitespace-nowrap">
                  Previously: Mimo
                </span>
              </a>
              <a className="flex gap-[8px] items-center min-h-11" href="/#project-3">
                <span className="font-['Space_Mono:Regular'] text-[12px] text-right text-white tracking-[0.4px] uppercase whitespace-nowrap">
                  Next: Project 3
                </span>
                <Image className="size-[14px] shrink-0" alt="" src={imgComponent5} />
              </a>
            </div>
          </nav>
        </div>
      </main>
      <Footer caseStudy />
    </div>
  )
}
