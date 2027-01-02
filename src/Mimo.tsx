import { useEffect, useState, type ComponentProps, type MouseEvent } from 'react'
import { Footer, Header, Image as PortfolioImage, Reveal } from './Portfolio'
import { Carousel, Track, CaptionTrack, SlideArrow, SinglePrevious, SlideDot, Counter, ZoomButton, ZoomValue, ZoomArtwork, CaseSectionMenu, ScaledBox, MobileCarouselBar, MobileZoomControls } from './CaseControls'
import { FailureMotionRow, LayerVideo, MainVisualLoop } from './MimoMedia'

const imgIcon = "/assets/dca6af0df092fabf.svg";
const imgImage1 = "/assets/e8fff0a93aba8878.png";
const imgImageSs1 = "/assets/9f03f493f0a70c6d.png";
const imgImageSs2 = "/assets/6ad29fb433ff5fb5.png";
const imgImage14 = "/assets/f9c149a4e1ded7c2.png";
const imgImage27 = "/assets/6bf07622cc40d2b2.png";
const imgImage29 = "/assets/ce10224310f4950b.png";
const imgRectangle22 = "/assets/23cec3987ebee43c.png";
const imgImage57 = "/assets/ca555793974be614.png";
const imgImage56 = "/assets/015567a4a391a9f4.png";
const imgRectangle23 = "/assets/cd42c2b5082b7fba.png";
const imgImage58 = "/assets/721eb7886388f5a9.png";
const imgRectangle24 = "/assets/95e29e09ff4dae8f.png";
const imgImage59 = "/assets/d1c401e3b9d1c850.png";
const imgImage60 = "/assets/ed88f6d251863550.png";
const imgImage61 = "/assets/2172ef37fb41a33c.png";
const imgFrame1000011756 = "/assets/057dd0b102ca9035.png";
const imgRectangle38 = "/assets/a8c289e286b0f149.png";
const imgImage80 = "/assets/aa6f9c0bed13578b.png";
const imgImage64 = "/assets/b56174ae81cf517c.png";
const imgImage68 = "/assets/a493371229d3d0d1.png";
const imgImage69 = "/assets/9839c806ed8eeff8.png";
const imgImage70 = "/assets/ddc8662563383437.png";
const imgImage74 = "/assets/cfcacc525228d573.png";
const imgIPhone13142123 = "/assets/9811da59cdd7dd14.png";
const imgImage76 = "/assets/996b4e0f26771cc4.png";
const imgImage75 = "/assets/be3f0f8d9e226d2f.png";
const imgM7QBQluTcQoGkzDEghStKn36UPng = "/assets/9be449517f985ace.png";
const imgGroup1000011742 = "/assets/5dc234f1bf186701.png";
const imgImage81 = "/assets/2bb2437f19ed30d2.png";
const img4Mltqg7MsYq9AktH83SMzGzpr8EMp4 = "/assets/ec0399d062e6bf8a.png";
const imgImage82 = "/assets/6bd84f02b023c903.png";
const imgImage83 = "/assets/231576fde900df6a.png";
const imgImage84 = "/assets/e15b1f7358410ef4.png";
const imgImage85 = "/assets/793c6775fbc33d1b.png";
const imgImage89 = "/assets/a50cb56d3dd2a1c0.png";
const imgImage90 = "/assets/aa9fd247a4381cf7.png";
const imgNaturesSongPlayerReference = "/assets/5e58317ddcfd46b0.png";
const imgFrame1000011827 = "/assets/8800826c4fbc75a9.png";
const imgFrame1000011828 = "/assets/2aab72f95822b6d6.png";
const imgImage101 = "/assets/3f0ca2621356e8b9.png";
const imgImage103 = "/assets/1039d2d871107550.png";
const imgImage106 = "/assets/449424efb7c38ba5.png";
const imgImage107 = "/assets/7e72a4a4b27bde38.png";
const imgLine1 = "/assets/cf85341e85552b63.svg";
const imgLine4 = "/assets/d5491ab58f1c766e.svg";
const imgLine5 = "/assets/3837d4dc0d3a6d8e.svg";
const imgLine2 = "/assets/19e212e75802d10b.svg";
const imgLine3 = "/assets/a3e53c21d0cb7ae2.svg";
const imgLine6 = "/assets/07faa4c71453ab35.svg";
const imgLine7 = "/assets/e53d3310ab6e2dd8.svg";
const imgComponent1 = "/assets/9291bee105067d40.svg";
const imgComponent2 = "/assets/11e80faa80a1074b.svg";
const imgLine9 = "/assets/1a8339388817f065.svg";
const imgGroup1 = "/assets/c4d95bdc50516079.svg";
const imgEllipse1 = "/assets/047b992b293173c3.svg";
const imgLine13 = "/assets/af7d32f77abd9d1c.svg";
const imgFrame = "/assets/96a8a5f80420f4f5.svg";
const imgFrame1 = "/assets/ab21cbbc4d4c5079.svg";
const imgFrame2 = "/assets/442acb35a042d3f5.svg";
const imgFrame3 = "/assets/03d08b8193f9def3.svg";
const imgFrame4 = "/assets/3031f8293516d464.svg";
const imgSubtract = "/assets/823c45a08bc76cb4.svg";
const imgSubtract1 = "/assets/f6770e0b3eb756cf.svg";
const imgDog = "/assets/d38c433eb7a5b5b5.svg";
const imgHatPropeller = "/assets/982bcd09b6fca74a.svg";
const imgGroup2147203038 = "/assets/df1cf0efd83a5f1c.svg";
const imgGroup2147203028 = "/assets/c5cd859780f24533.svg";
const imgIcon1 = "/assets/88b9fa8ef3a6c36c.svg";
const imgIcon2 = "/assets/c6500a1e39a962cc.svg";
const imgFrame5 = "/assets/e6a6eed4bc090113.svg";
const imgVector = "/assets/c46b2be43c149cb7.svg";
const imgGroup14 = "/assets/fedda4e62f2f2b1f.svg";
const imgGroup15 = "/assets/b8cdddbd92e7ee23.svg";
const img35 = "/assets/73256182a7c30070.svg";
const imgGroup17 = "/assets/e8202cc2bc692292.svg";
const imgHomeIcon = "/assets/54f92a238de9043f.svg";
const imgVector1 = "/assets/89a1f320d77fe654.svg";
const imgVector2 = "/assets/e4258ca22ee7b30f.svg";
const imgVector3 = "/assets/73881db128761e66.svg";
const imgEmotionIcon = "/assets/169f0233dee2f216.svg";
const imgMicIcon = "/assets/34e7f4c1e6d9155c.svg";
const imgFrame6 = "/assets/12c49df55f87c535.svg";
const imgChatIcon = "/assets/1fa49c42baee168b.svg";
const imgThemeIcon = "/assets/9244ef68fbeb2fde.svg";
const imgFrame7 = "/assets/1e18aa7c5a770fdb.svg";
const imgVector4 = "/assets/e974891b57c0246a.svg";
const imgVector5 = "/assets/b272599446f4f515.svg";
const imgComponent3 = "/assets/6df49cb4e5cb3569.svg";
const imgComponent4 = "/assets/8238bca6173fd852.svg";
const imgComponent5 = "/assets/360cd5a3d4a8c45a.svg";

function MimoChatListeningFeedback({ className }: { className?: string }) { return (<div className={className || "bg-white content-stretch flex flex-col gap-[8px] h-[103px] items-center justify-center p-[8px] relative rounded-[14px] w-[109px]"}>
      <div className="h-[31.8px] relative shrink-0 w-[91.69px]">
        <div className="absolute bg-[#47672f52] h-[10.6px] left-0 rounded-[11855889px] top-[10.6px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[21.2px] left-[4.77px] rounded-[11855889px] top-[5.3px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[15.9px] left-[10.07px] rounded-[11855889px] top-[7.95px] w-[2.12px]" />
        <div className="absolute bg-[#47672f52] h-[26.5px] left-[14.84px] rounded-[11855889px] top-[2.65px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[21.2px] left-[19.61px] rounded-[11855889px] top-[5.3px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[10.6px] left-[24.91px] rounded-[11855889px] top-[10.6px] w-[2.12px]" />
        <div className="absolute bg-[#47672f52] h-[15.9px] left-[29.68px] rounded-[11855889px] top-[7.95px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[31.8px] left-[34.45px] rounded-[11855889px] top-0 w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[21.2px] left-[39.75px] rounded-[11855889px] top-[5.3px] w-[2.12px]" />
        <div className="absolute bg-[#47672f52] h-[15.9px] left-[44.52px] rounded-[11855889px] top-[7.95px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[26.5px] left-[49.82px] rounded-[11855889px] top-[2.65px] w-[2.12px]" />
        <div className="absolute bg-[#47672f52] h-[21.2px] left-[54.59px] rounded-[11855889px] top-[5.3px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[10.6px] left-[59.36px] rounded-[11855889px] top-[10.6px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[15.9px] left-[64.66px] rounded-[11855889px] top-[7.95px] w-[2.12px]" />
        <div className="absolute bg-[#47672f52] h-[21.2px] left-[69.43px] rounded-[11855889px] top-[5.3px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[26.5px] left-[74.2px] rounded-[11855889px] top-[2.65px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[15.9px] left-[79.5px] rounded-[11855889px] top-[7.95px] w-[2.12px]" />
        <div className="absolute bg-[#47672f52] h-[10.6px] left-[84.27px] rounded-[11855889px] top-[10.6px] w-[2.65px]" />
        <div className="absolute bg-[#47672f52] h-[21.2px] left-[89.04px] rounded-[11855889px] top-[5.3px] w-[2.65px]" />
      </div>
      <div className="bg-white border-[#64b12966] border-[0.42px] border-solid content-stretch flex items-center justify-center px-[7.14px] py-[0.42px] relative rounded-[9395232px] shrink-0 size-[37.8px]">
        <div className="relative shrink-0 size-[14.28px]">
          <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgIcon} />
        </div>
      </div>
    </div>) }

const sections = [["overview","Overview"],["where-i-began","Where I Began"],["challenge","the Challenge"],["problem","Problem Statement"],["insight","what i found (the insight)"],["direction","THE DESIGN DIRECTION"],["solution","THE SOLUTION"],["validation","Validation"],["working-with-ai","Working with AI"],["whats-next","What’s next?"],["reflection","Reflection"]]

const howMightWeNotes = [
  {
    position: 'left-[27px] top-[178px]',
    color: 'bg-[#b0edbf]',
    notes: [
      'How might we help autistic children express distress in ways that feel emotionally safe and comfortable?',
      'How might we support parents during moments where communication begins to break down?',
      'How might we mediate communication between parent and child without increasing cognitive overload?',
      'How might we support communication during meltdowns or shutdowns without forcing verbal interaction?',
    ],
  },
  {
    position: 'left-[305px] top-[266px]',
    color: 'bg-[#ffa5d7]',
    notes: [
      'How might we use familiar digital interaction patterns to support emotional communication?',
      'How might we use technology children already feel comfortable with?',
      'How might we create support that works outside therapy sessions?',
    ],
  },
  {
    position: 'left-[583px] top-[179px]',
    color: 'bg-[#aff1ee]',
    notes: [
      'How might we reduce pressure during emotionally overwhelming situations for autistic children?',
      'How might we create a predictable interaction medium that autistic children feel comfortable engaging with?',
      'How might we help parents respond with empathy instead of panic?',
    ],
  },
  {
    position: 'left-[858px] top-[267px]',
    color: 'bg-[#d0bafa]',
    notes: [
      'How might we help caregivers better understand emotional triggers and responses?',
      'How might we reduce uncertainty for parents during emotionally difficult interaction moments?',
      'How might we help parents efficiently respond during communication breakdowns?',
    ],
  },
]

function scrollToCaseSection(hash: string) {
  if (!hash.startsWith('#mimo/')) return
  const target = document.getElementById(hash.slice(1))
  if (!target) return
  // Measure in viewport pixels because the case study sits inside a zoomed wrapper.
  window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - 24, behavior: 'instant' })
}

function followCaseSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return
  event.preventDefault()
  const { hash } = event.currentTarget
  if (location.hash !== hash) history.pushState(null, '', hash)
  scrollToCaseSection(hash)
}

function sentenceCase(label: string) {
  return label.toLowerCase().replace(/\b(?:i|ai)\b/g, word => word.toUpperCase()).replace(/^./, letter => letter.toUpperCase())
}

function Image(props: ComponentProps<typeof PortfolioImage>) {
  const hero = props.src === imgImage1
  return <PortfolioImage loading={hero ? 'eager' : 'lazy'} decoding="async" {...props} />
}

function CaseStudySidebar() {
  const [current, setCurrent] = useState('overview')

  useEffect(() => {
    const targets = sections.map(([id]) => ({ id, element: document.getElementById(`mimo/${id}`) }))
    let frame: number | undefined

    function update() {
      frame = undefined
      const readingLine = Math.min(96, window.innerHeight * 0.2)
      let active = 'overview'
      for (const { id, element } of targets) {
        if (element && element.getBoundingClientRect().top <= readingLine) active = id
      }
      setCurrent(active)
    }

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    for (const { element } of targets) if (element) observer.observe(element)
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className="content-stretch flex flex-col items-start pr-[24px] py-[72px] shrink-0 sticky top-0 w-[240px] z-[2] max-md:hidden" aria-label="Case study sections">
      <div className="flex w-full flex-col gap-[2px]">
        {sections.map(([id, label]) => {
          const active = current === id
          return (
            <a
              key={id}
              href={`#mimo/${id}`}
              onClick={followCaseSection}
              aria-current={active ? 'location' : undefined}
              className={`flex min-h-[30px] w-full items-center py-[6px] ${active
                ? "gap-1 font-['Fragment_Mono:Regular'] text-[14px] leading-[18px] tracking-[-0.025em] text-[#b3efbd]"
                : "font-['Space_Mono:Regular'] text-[12px] leading-[18px] tracking-[0.96px] text-[#dbdbdb] uppercase hover:text-white"}`}
            >
              {active && id !== 'solution' && <span className="shrink-0" aria-hidden="true">→</span>}
              <span className="min-w-0">{active ? sentenceCase(label) : label}</span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}


function MimoResearchCarousel({ compact = false }: { compact?: boolean }) { return (
              <Carousel count={3}><div className="content-stretch flex flex-col items-start pt-[61px] relative shrink-0">
                <div className="content-stretch flex flex-col h-[938.44px] isolate items-start relative shrink-0 w-full">
                  <div className="h-[683.44px] overflow-clip relative shrink-0 w-[1215px] z-[2]">
                    <Track className="absolute content-stretch flex h-[683px] items-start left-[3px] top-0 w-[3561px]">
                      <div className="bg-[#f2f2f2] h-[683.44px] overflow-clip relative shrink-0 w-[1215px]">
                        <div className="absolute h-[612px] left-[35px] top-[27px] w-[1114px]">
                          <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-0 text-[14px] text-black top-0 whitespace-nowrap">
                            Understanding the landscape
                          </p>
                          <p className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal leading-[normal] left-0 text-[10px] text-black top-[25px] whitespace-nowrap">
                            A Link Chart based on excerpts from research papers (shortened)
                          </p>
                          <div className="absolute h-[554px] left-[32px] top-[58px] w-[1082px]">
                            <div className="absolute flex h-[117px] items-center justify-center left-[233px] top-[231px] w-[365px]">
                              <div className="flex-none rotate-[17.77deg]">
                                <div className="h-0 relative w-[383.294px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine1} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[114px] items-center justify-center left-[770px] top-[89px] w-[141px]">
                              <div className="flex-none rotate-[141.04deg]">
                                <div className="h-0 relative w-[181.32px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine4} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[271px] items-center justify-center left-[430px] top-[77px] w-[229px]">
                              <div className="flex-none rotate-[130.2deg]">
                                <div className="h-0 relative w-[354.799px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine5} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[45px] items-center justify-center left-[233px] top-[231px] w-[50px]">
                              <div className="flex-none rotate-[41.99deg]">
                                <div className="h-0 relative w-[67.268px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine2} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[32px] items-center justify-center left-[770px] top-[172px] w-[81px]">
                              <div className="flex-none rotate-[-21.56deg]">
                                <div className="h-0 relative w-[87.092px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine3} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[32px] items-center justify-center left-[148px] top-[326px] w-[81px]">
                              <div className="flex-none rotate-[-21.56deg]">
                                <div className="h-0 relative w-[87.092px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine3} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[29px] items-center justify-center left-[598px] top-[77px] w-[61px]">
                              <div className="flex-none rotate-[154.57deg]">
                                <div className="h-0 relative w-[67.543px]">
                                  <div className="absolute inset-[-1px_0_0_0]">
                                    <Image className="block max-w-none size-full" alt="" src={imgLine6} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute bg-[#fefcf5] h-[231px] left-0 top-0 w-[423px]">
                              <div className="absolute bg-[#fbf8e766] h-[231px] left-0 top-0 w-[423px]" />
                              <div className="absolute bg-[#e3f992] h-[9px] left-[10px] top-[60px] w-[404px]" />
                              <div className="absolute bg-[#e3f992] h-[9px] left-[10px] top-[72px] w-[263px]" />
                              <div className="absolute bg-[#e3f992] h-[9px] left-[252px] top-[186px] w-[155px]" />
                              <div className="absolute bg-[#e3f992] h-[9px] left-[10px] top-[198px] w-[224px]" />
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[11px] not-italic text-[8px] text-black top-[10px] w-[403px]">
                                Autistic States in Children is widely regarded as a vitally important work for understanding the causes of autism in young children. Vividly describing her clinical encounters with autistic children, Tustin argued that autistic states were above all self-protective ones. In her observational studies, she noted how autistic children’s interaction with physical objects, such as keys, toy cars, or other play items, had a rigid and ritualistic quality, far removed from the typical kind of fantasy play seen in other children. Such objects are not used by autistic children for their intended purpose, Tustin argued, but rather in sensation-dominated ways that interfere with mental development. She also drew a fundamental distinction between two autistic groups: an ‘encapsulated’ group, which is withdrawn and non-verbal, and an ‘entangled’ group, who are hyperactive and chaotic but have some language.
                              </p>
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[11px] not-italic text-[8px] text-black top-[160px] w-[403px]">
                                distressed if his object is lost or removed, he usually replaces it with another one quite quickly. This is very different from the normal child’s reaction to the loss of his treasured cuddly transitional object.Autistic children resist change, being upset if their usual routine is altered.Jimmy protested when I changed the pattern of his rows of coloured pegs.
                              </p>
                            </div>
                            <div className="absolute bg-[#f3e8f3] h-[206px] left-[91px] top-[348px] w-[423px]">
                              <div className="absolute bg-[#efe7fb66] h-[152px] left-0 top-0 w-[423px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[9px] top-[24px] w-[390px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[9px] top-[36px] w-[398px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[9px] top-[48px] w-[93px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[302px] top-[12px] w-[110px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[9px] top-[150px] w-[379px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[9px] top-[162px] w-[368px]" />
                              <div className="absolute bg-[#f7b8ad] h-[9px] left-[9px] top-[174px] w-[270px]" />
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[11px] not-italic text-[8px] text-black top-[10px] w-[403px]">{`Individual needs and abilities (Wainer & Ingersoll, 2011). Research suggests that autistic individuals often respond positively to visual or auditory stimuli in digital interventions and demonstrate strong motivation and enjoyment when using electronic devices (Glaser and Schmidt, 2020, Wainer and Ingersoll, 2011). This enjoyment could motivate them to use technology for learning more challenging skills, such as engaging in appropriate social interactions (Wainer & Ingersoll, 2011). Digital interventions provide consistent, immediate feedback, allowing autistic children and adolescents to adopt different roles, view multiple perspectives, and repeat tasks to reinforce behaviors, which can potentially increase their engagement in learning social communication skills (Glaser and Schmidt, 2020, Schmidt and Schmidt, 2008).`}</p>
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[11px] not-italic text-[8px] text-black top-[148px] w-[403px]">
                                The use of digital gaming in autism programs has generally received positive consensus, demonstrating improvements in adaptive social skills, emotional recognition, and anxiety management among participants (Fridenson-Hayo et al., 2017; Grossard et al., 2017; Hassan et al., 2021).
                              </p>
                              <div className="absolute flex h-[12px] items-center justify-center left-[423px] top-[110px] w-[38px]">
                                <div className="flex-none rotate-[-17.53deg]">
                                  <div className="h-0 relative w-[39.85px]">
                                    <div className="absolute inset-[-1px_0_0_0]">
                                      <Image className="block max-w-none size-full" alt="" src={imgLine7} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[452px] not-italic text-[12px] text-black top-[95px] whitespace-nowrap">
                                Game Based Environments
                              </p>
                            </div>
                            <div className="absolute bg-[#f4f9f8] h-[104px] left-[659px] top-[27px] w-[423px]">
                              <div className="absolute bg-[#e7f5fb66] h-[104px] left-0 top-0 w-[423px]" />
                              <div className="absolute bg-[#bbf2f8] h-[9px] left-[11px] top-[24px] w-[193px]" />
                              <div className="absolute bg-[#bbf2f8] h-[9px] left-[251px] top-[36px] w-[147px]" />
                              <div className="absolute bg-[#bbf2f8] h-[9px] left-[11px] top-[48px] w-[103px]" />
                              <div className="absolute bg-[#bbf2f8] h-[9px] left-[10px] top-[12px] w-[398px]" />
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[11px] not-italic text-[8px] text-black top-[10px] w-[403px]">
                                Due to communication difficulties, children with ASD are often unable to express themselves when stressed or frustrated. Combined with unique symptoms in every child and overlap in symptoms of co-morbidities, it is challenging to find the appropriate response. As a result, temper tantrums are common, which can be an important cause of parental stress [1]. Determining the correct diagnosis or finding appropriate treatment is difficult due to the challenges in communication and uniqueness in symptoms [7].
                              </p>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[259px] not-italic text-[12px] text-black top-[276px] whitespace-nowrap">
                              Routine
                            </p>
                            <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[842px] not-italic text-[#0a0a0a] text-[12px] top-[157px] whitespace-nowrap">
                              Social Communication
                            </p>
                            <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[220px] not-italic text-[12px] text-black top-[311px] whitespace-nowrap">
                              Digital Interactions
                            </p>
                            <div className="-translate-x-full [word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[0] left-[607px] not-italic text-[12px] text-black text-right top-[109px] w-[107px]">
                              <p className="leading-[12px] mb-0">Conversation</p>
                              <p className="leading-[12px]">{`& Interactions`}</p>
                            </div>
                            <div className="absolute bg-[#fdf3ec] h-[164px] left-[598px] top-[203px] w-[423px]">
                              <div className="absolute bg-[#fde7de66] h-[164px] left-0 top-0 w-[423px]" />
                              <div className="absolute bg-[#f5bce6] h-[9px] left-[44px] top-[36px] w-[359px]" />
                              <div className="absolute bg-[#f5bce6] h-[9px] left-[10px] top-[48px] w-[393px]" />
                              <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[11px] not-italic text-[8px] text-black top-[10px] w-[403px]">
                                Notably, the context of the interaction matters: where and with whom conversations occur influence autistic children’s engagement in social feedback loops. Certain structured contexts, like games, can enhance autistic children’s participation in social interactions compared with open-ended social activities [54]. Autistic children also engage in higher-quality conversations when interacting with friends compared with non-friend peers [55]. Autistic children initiated more conversations, responded more often, and were more synchronous in terms of the content of their utterances when interacting with friends than with non-friends. Interpersonal closeness and camaraderie likely facilitate social feedback loops among all children, but especially so for autistic children, perhaps reflecting roles of familiarity, social reward and coregulation in meaningful, successful social interaction [55].
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#f2f2f2] h-[683.44px] overflow-clip relative shrink-0 w-[1215px]">
                        <div className="absolute h-[544px] left-[50px] top-[53px] w-[1072px]">
                          <div className="[word-break:break-word] absolute h-[39px] leading-[normal] left-0 text-black top-0 w-[294px] whitespace-nowrap">
                            <p className="absolute font-['Fustat:Bold'] font-bold left-0 text-[14px] top-0">
                              Looking beyond the literature
                            </p>
                            <p className="absolute font-['Fustat:Regular'] font-normal left-0 text-[10px] top-[25px]">
                              Conversations with parents, caregivers and therapists, alongside contextual observations of play and interaction.
                            </p>
                          </div>
                          <div className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal h-[431px] left-0 top-[104px] w-[731px]">
                            <div className="absolute h-[54px] left-0 top-0 w-[546px]">
                              <p className="absolute leading-[0] left-[12px] text-[16px] text-black top-[8px] w-[533px]">
                                <span className="leading-[normal]">{`It's not always obvious what triggered the child’s meltdown in the moment. `}</span>
                                <span className="font-['Fustat:Light'] font-light leading-[normal] text-[#565656]">(Parent on understanding emotional distress)</span>
                              </p>
                              <p className="absolute leading-[normal] left-0 text-[#ff52d1] text-[24px] top-0 whitespace-nowrap">
                                “
                              </p>
                            </div>
                            <div className="absolute h-[77px] left-[245px] top-[79px] w-[432px]">
                              <p className="absolute leading-[0] left-[10px] text-[16px] text-black top-[8px] w-[466px]">
                                <span className="leading-[normal]">{` Sometimes, a child knows what they want to express but cannot find the words for it when they're overwhelmed. `}</span>
                                <span className="font-['Fustat:Light'] font-light leading-[normal] text-[#565656]">(Speech-Language Pathologist on communication difficulties)</span>
                              </p>
                              <p className="absolute leading-[normal] left-0 text-[#52e5ff] text-[24px] top-0 whitespace-nowrap">
                                “
                              </p>
                            </div>
                            <div className="absolute h-[77px] left-[51px] top-[189px] w-[544px]">
                              <p className="absolute leading-[0] left-[10px] text-[16px] text-black top-[8px] w-[534px]">
                                <span className="leading-[normal]">{` Children rely on “safe responses” (Eg: yes; known repeated words) as a strategy to maintain interaction when unsure how to respond. `}</span>
                                <span className="font-['Fustat:Light'] font-light leading-[normal] text-[#565656]">(Caregiver on interpreting cues)</span>
                              </p>
                              <p className="absolute leading-[normal] left-0 text-[#ffa852] text-[24px] top-0 whitespace-nowrap">
                                “
                              </p>
                            </div>
                            <div className="absolute h-[54px] left-[289px] top-[278px] w-[388px]">
                              <p className="absolute leading-[0] left-[10px] text-[16px] text-black top-[8px] w-[440px]">
                                <span className="leading-[normal]">{` Children need to feel safe before they can process and respond to what's happening. `}</span>
                                <span className="font-['Fustat:Light'] font-light leading-[normal] text-[#565656]">(Cognitive Behavioral Therapist on emotional regulation)</span>
                              </p>
                              <p className="absolute leading-[normal] left-0 text-[#05e32d] text-[24px] top-0 whitespace-nowrap">
                                “
                              </p>
                            </div>
                            <div className="absolute h-[54px] left-0 top-[377px] w-[629px]">
                              <p className="absolute leading-[0] left-[10px] text-[16px] text-black top-[8px] w-[619px]">
                                <span className="leading-[normal]">{` He really enjoys playing these games. You can see how involved and happy he gets when he's playing. `}</span>
                                <span className="font-['Fustat:Light'] font-light leading-[normal] text-[#565656]">(Parent on child’s enjoyment)</span>
                              </p>
                              <p className="absolute leading-[normal] left-0 text-[#b54dff] text-[24px] top-0 whitespace-nowrap">
                                “
                              </p>
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[9px] items-center left-[739px] top-[57px] w-[333px]">
                            <div className="[word-break:break-word] h-[52px] leading-[12px] relative shrink-0 text-[#045500] text-center w-[288px]">
                              <p className="-translate-x-1/2 absolute font-['Fustat:Bold'] font-bold h-[13px] left-[153px] text-[12px] top-0 w-[307px]">
                                Observing interaction through play
                              </p>
                              <p className="-translate-x-1/2 absolute font-['Fustat:Medium'] font-medium h-[25px] left-[153.5px] text-[10px] top-[27px] w-[306px]">
                                Contextual observation of a 12-year-old autistic child and their neurotypical sibling during a cooperative gameplay session.
                              </p>
                            </div>
                            <div className="h-[217px] relative shrink-0 w-full">
                              <div className="absolute bg-[#cbf730] content-stretch flex h-[23px] items-center justify-center left-0 p-[4px] top-0">
                                <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[12px] text-black text-right whitespace-nowrap">
                                  [01]
                                </p>
                              </div>
                              <div className="absolute h-[170px] left-[38px] top-0 w-[291px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImageSs1} />
                              </div>
                              <p className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal leading-[0] left-[38px] text-[10px] text-black top-[175px] w-[291px]">
                                <span className="leading-[normal] text-[#045500]">{`Helping through shared goals: `}</span>
                                <span className="leading-[normal]">The child actively participated in helping me and their sibling progress through the game (rescuing and helping in shared tasks).</span>
                              </p>
                            </div>
                            <div className="h-[200px] relative shrink-0 w-full">
                              <div className="absolute bg-[#cbf730] content-stretch flex h-[23px] items-center justify-center left-0 p-[4px] top-0">
                                <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[12px] text-black text-right whitespace-nowrap">
                                  [02]
                                </p>
                              </div>
                              <div className="absolute h-[153px] left-[38px] top-0 w-[290px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImageSs2} />
                              </div>
                              <p className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal leading-[0] left-[39px] text-[10px] text-black top-[158px] w-[289px]">
                                <span className="leading-[normal] text-[#045500]">More spontaneous verbal participation:</span>
                                <span className="leading-[normal]">{` Used longer, clearer sentences and communicated more frequently than typically observed.`}</span>
                              </p>
                            </div>
                          </div>
                          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[12px] left-[95px] text-[#045500] text-[12px] text-center top-[76px] whitespace-nowrap">
                            Quotes from Interview Transcripts
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#f2f2f2] h-[683.44px] overflow-clip relative shrink-0 w-[1215px]">
                        <div className="absolute h-[555.495px] left-[49px] top-[65px] w-[1081.541px]">
                          <div className="[word-break:break-word] absolute h-[39px] leading-[normal] left-0 text-black top-0 w-[512px] whitespace-nowrap">
                            <p className="absolute font-['Fustat:Bold'] font-bold left-0 text-[14px] top-0">
                              Connecting the dots
                            </p>
                            <p className="absolute font-['Fustat:Regular'] font-normal left-0 text-[10px] top-[25px]">
                              I have identified six recurring patterns emerged across communication, emotional regulation and caregiver support.
                            </p>
                          </div>
                          <div className="absolute bg-[#fefcf5] h-[163px] left-[634px] top-[126px] w-[179px]">
                            <div className="absolute bg-[#fbf8e766] h-[163px] left-0 top-0 w-[179px]" />
                            <div className="absolute flex h-[68.631px] items-center justify-center left-[51.77px] top-[-45.52px] w-[62.451px]">
                              <div className="flex-none rotate-[21.59deg]">
                                <div className="h-[56px] relative w-[45px]">
                                  <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage14} />
                                </div>
                              </div>
                            </div>
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 opacity-80 top-1/2 w-[157px]">
                              <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[#739300] text-[12px] w-full">
                                01
                              </p>
                              <div className="h-[108px] relative shrink-0 w-full">
                                <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[54.5px] w-[161px]">
                                  <div className="absolute bg-[#e3f992] h-[60px] left-0 top-0 w-[161px]" />
                                  <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-73.5px)] not-italic text-[8px] text-black top-[calc(50%-24px)] w-[148px]">{`Children may understand what they're experiencing but struggle to express it when overwhelmed.`}</p>
                                </div>
                                <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-80.5px)] not-italic text-[8px] text-black top-[-2.5px] w-[161px]">
                                  Emotional overload
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[165.175px] items-center justify-center left-[28px] top-[366.91px] w-[180.978px]">
                            <div className="flex-none rotate-[-0.7deg]">
                              <div className="bg-[#fefcf5] h-[163px] relative w-[179px]">
                                <div className="absolute bg-[#fbf8e766] h-[163px] left-0 top-0 w-[179px]" />
                                <div className="absolute flex h-[68.631px] items-center justify-center left-[51.77px] top-[-45.52px] w-[62.451px]">
                                  <div className="flex-none rotate-[21.59deg]">
                                    <div className="h-[56px] relative w-[45px]">
                                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage14} />
                                    </div>
                                  </div>
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 opacity-80 top-1/2 w-[157px]">
                                  <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[#739300] text-[12px] w-full">
                                    03
                                  </p>
                                  <div className="h-[108px] relative shrink-0 w-full">
                                    <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[54.5px] w-[161px]">
                                      <div className="absolute bg-[#e3f992] h-[60px] left-0 top-0 w-[161px]" />
                                      <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-73.5px)] not-italic text-[8px] text-black top-[calc(50%-24px)] w-[148px]">
                                        Parents often struggle to identify what triggered a meltdown or change in behaviour.
                                      </p>
                                    </div>
                                    <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-80.5px)] not-italic text-[8px] text-black top-[-2.5px] w-[161px]">
                                      Unclear triggers
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[190.125px] items-center justify-center left-[851px] top-[6px] w-[203.287px]">
                            <div className="flex-none rotate-[-9.43deg]">
                              <div className="bg-[#fefcf5] h-[163px] relative w-[179px]">
                                <div className="absolute bg-[#fbf8e766] h-[163px] left-0 top-0 w-[179px]" />
                                <div className="absolute flex h-[68.631px] items-center justify-center left-[51.77px] top-[-45.52px] w-[62.451px]">
                                  <div className="flex-none rotate-[21.59deg]">
                                    <div className="h-[56px] relative w-[45px]">
                                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage14} />
                                    </div>
                                  </div>
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 opacity-80 top-1/2 w-[157px]">
                                  <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[#739300] text-[12px] w-full">
                                    02
                                  </p>
                                  <div className="h-[108px] relative shrink-0 w-full">
                                    <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[54.5px] w-[161px]">
                                      <div className="absolute bg-[#e3f992] h-[60px] left-0 top-0 w-[161px]" />
                                      <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-73.5px)] not-italic text-[8px] text-black top-[calc(50%-24px)] w-[148px]">
                                        Emotional distress can make verbal communication and expressing needs more difficult.
                                      </p>
                                    </div>
                                    <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-80.5px)] not-italic text-[8px] text-black top-[-2.5px] w-[161px]">
                                      Communication shutdowns
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[190.125px] items-center justify-center left-[295px] top-[277px] w-[203.287px]">
                            <div className="flex-none rotate-[-9.43deg]">
                              <div className="bg-[#fefcf5] h-[163px] relative w-[179px]">
                                <div className="absolute bg-[#fbf8e766] h-[163px] left-0 top-0 w-[179px]" />
                                <div className="absolute flex h-[68.631px] items-center justify-center left-[51.77px] top-[-45.52px] w-[62.451px]">
                                  <div className="flex-none rotate-[21.59deg]">
                                    <div className="h-[56px] relative w-[45px]">
                                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage14} />
                                    </div>
                                  </div>
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 opacity-80 top-1/2 w-[157px]">
                                  <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[#739300] text-[12px] w-full">
                                    04
                                  </p>
                                  <div className="h-[108px] relative shrink-0 w-full">
                                    <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[54.5px] w-[161px]">
                                      <div className="absolute bg-[#e3f992] h-[60px] left-0 top-0 w-[161px]" />
                                      <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-73.5px)] not-italic text-[8px] text-black top-[calc(50%-24px)] w-[148px]">
                                        Parents can be unsure when to intervene, when to wait and how best to respond.
                                      </p>
                                    </div>
                                    <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-80.5px)] not-italic text-[8px] text-black top-[-2.5px] w-[161px]">
                                      Caregiver uncertainty
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[178.495px] items-center justify-center left-[592px] top-[377px] w-[192.985px]">
                            <div className="flex-none rotate-[-5.18deg]">
                              <div className="bg-[#fefcf5] h-[163px] relative w-[179px]">
                                <div className="absolute bg-[#fbf8e766] h-[163px] left-0 top-0 w-[179px]" />
                                <div className="absolute flex h-[68.631px] items-center justify-center left-[51.77px] top-[-45.52px] w-[62.451px]">
                                  <div className="flex-none rotate-[21.59deg]">
                                    <div className="h-[56px] relative w-[45px]">
                                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage14} />
                                    </div>
                                  </div>
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 opacity-80 top-1/2 w-[157px]">
                                  <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[#739300] text-[12px] w-full">
                                    05
                                  </p>
                                  <div className="h-[108px] relative shrink-0 w-full">
                                    <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[54.5px] w-[161px]">
                                      <div className="absolute bg-[#e3f992] h-[60px] left-0 top-0 w-[161px]" />
                                      <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-73.5px)] not-italic text-[8px] text-black top-[calc(50%-24px)] w-[148px]">
                                        Crowded spaces, transitions and unfamiliar situations can make regulation and communication harder.
                                      </p>
                                    </div>
                                    <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-80.5px)] not-italic text-[8px] text-black top-[-2.5px] w-[161px]">
                                      Unpredictable environments
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[174.651px] items-center justify-center left-[892px] top-[306px] w-[189.541px]">
                            <div className="flex-none rotate-[-3.85deg]">
                              <div className="bg-[#fefcf5] h-[163px] relative w-[179px]">
                                <div className="absolute bg-[#fbf8e766] h-[163px] left-0 top-0 w-[179px]" />
                                <div className="absolute flex h-[68.631px] items-center justify-center left-[51.77px] top-[-45.52px] w-[62.451px]">
                                  <div className="flex-none rotate-[21.59deg]">
                                    <div className="h-[56px] relative w-[45px]">
                                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage14} />
                                    </div>
                                  </div>
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 opacity-80 top-1/2 w-[157px]">
                                  <p className="[word-break:break-word] font-['Fragment_Mono:Regular'] leading-[12px] not-italic relative shrink-0 text-[#739300] text-[12px] w-full">
                                    06
                                  </p>
                                  <div className="h-[108px] relative shrink-0 w-full">
                                    <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[54.5px] w-[161px]">
                                      <div className="absolute bg-[#e3f992] h-[60px] left-0 top-0 w-[161px]" />
                                      <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-73.5px)] not-italic text-[8px] text-black top-[calc(50%-24px)] w-[148px]">
                                        Caregivers need practical guidance that extends into everyday situations, beyond therapy sessions.
                                      </p>
                                    </div>
                                    <p className="[word-break:break-word] absolute font-['Fragment_Mono:Regular'] leading-[12px] left-[calc(50%-80.5px)] not-italic text-[8px] text-black top-[-2.5px] w-[161px]">
                                      Support beyond therapy
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Fustat:Light'] font-light leading-[normal] left-0 text-[15px] text-black top-[79px] w-[546px]">{`These challenges rarely exist in isolation. A child's environment can influence their emotional state, which in turn affects how they communicate. When expression becomes difficult, caregivers are left interpreting behaviour and navigating the situation without always knowing what their child needs.`}</p>
                          <p className="[word-break:break-word] absolute font-['Fustat:Light'] font-light leading-[normal] left-0 text-[15px] text-black top-[187px] w-[550px]">
                            Looking across these patterns shifted my focus towards supporting both sides of this interaction.
                          </p>
                        </div>
                      </div>
                    </Track>
                    <div className="-translate-y-1/2 absolute cursor-pointer h-[38px] left-0 right-0 top-1/2">
                      <SlideArrow className="-translate-y-1/2 absolute bg-[#0000003d] content-stretch flex h-[38px] items-center justify-center left-[21px] rounded-[24px] top-1/2 w-[37px]" previous>
                        <div className="relative shrink-0 size-[16px]">
                          <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent1} />
                        </div>
                      </SlideArrow>
                      <SlideArrow className="-translate-y-1/2 absolute bg-[#0000003d] content-stretch flex size-11 items-center justify-center right-[21px] rounded-[24px] top-1/2">
                        <div className="relative shrink-0 size-[16px]">
                          <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent2} />
                        </div>
                      </SlideArrow>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[16px] h-[255px] items-start pt-[16px] relative shrink-0 w-[1215px] z-[1]">
                    <CaptionTrack className="[word-break:break-word] border border-[#e3e3e380] border-dashed font-['Fustat:Regular'] font-normal h-[185px] leading-[0] overflow-clip relative shrink-0 text-[13px] text-white tracking-[0.4px] w-[1215px]">
                      <div className="absolute content-stretch flex flex-col gap-[16.7px] items-start left-[18px] min-h-[118.30000305175781px] top-[15.45px] w-[1177px] whitespace-nowrap">
                        <div className="flex flex-col justify-center relative shrink-0">
                          <p className="leading-[16.9px] mb-0">01/ Secondary Research</p>
                          <p className="leading-[16.9px]">I reviewed 25+ academic papers, journals and case studies to understand how autistic children experience communication, social interaction, emotional regulation and digital interventions.</p>
                        </div>
                        <div className="flex flex-col justify-center relative shrink-0">
                          <p className="leading-[16.9px] mb-0">The research was organised into the following themes:</p>
                          <ul className="list-disc">
                            <li className="mb-0 ms-[19.5px]">
                              <span className="leading-[16.9px]">Social communication</span>
                            </li>
                            <li className="mb-0 ms-[19.5px]">
                              <span className="leading-[16.9px]">Conversation and reciprocity</span>
                            </li>
                            <li className="mb-0 ms-[19.5px]">
                              <span className="leading-[16.9px]">Routine and predictability</span>
                            </li>
                            <li className="mb-0 ms-[19.5px]">
                              <span className="leading-[16.9px]">Digital interaction</span>
                            </li>
                            <li className="ms-[19.5px]">
                              <span className="leading-[16.9px]">Game-based interaction</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[12px] h-[148px] items-start left-[1233px] min-h-[118.30000305175781px] pb-[34.125px] top-[15.56px] w-[1177px]">
                        <div className="flex flex-col justify-center relative shrink-0 whitespace-nowrap">
                          <p className="leading-[16.9px] mb-0">02/ Primary Research</p>
                          <p className="leading-[16.9px]">{`I explored everyday experiences through conversations with parents, caregivers and therapists, alongside contextual observations of autistic children's interactions.`}</p>
                        </div>
                        <div className="flex flex-col justify-center relative shrink-0 w-[1172px]">
                          <p className="leading-[16.9px]">{`Conversations with parents and professionals highlighted how much caregivers rely on interpreting their child's behaviour, often without knowing what triggered a breakdown or how best to respond. I also found that children could fall back on familiar or repeated responses when unsure how to communicate, particularly when interaction became difficult.`}</p>
                        </div>
                        <div className="flex flex-col justify-center relative shrink-0 w-[1172px]">
                          <p className="leading-[16.9px]">Research on autistic children’s digital familiarity, interest in toys and robots, and the use of games to explore social communication inspired me to investigate this through observation, as direct interviews with children were not feasible. Thus I conducted an exploratory observation involved a 12-year-old autistic child playing a cooperative Roblox game with their neurotypical sibling and me. The session offered an opportunity to observe how shared goals and familiar digital environments shaped their interaction.</p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[16.67px] h-[168px] items-start left-[2448px] min-h-[118.30000305175781px] pb-[101.795px] top-[15.56px] w-[1177px]">
                        <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]">
                          <p className="leading-[16.9px] mb-0">03 / Synthesis</p>
                          <p className="leading-[16.9px]">I brought together recurring themes from interviews, professional conversations and contextual observations to understand the relationship between communication, emotional regulation and caregiver responses.</p>
                        </div>
                        <div className="flex flex-col justify-center relative shrink-0 w-[1175px]">
                          <p className="leading-[16.9px]">This helped me move beyond the initial focus on peer-to-peer reciprocity and examine a more immediate question: what happens when a child struggles to communicate their needs, and the caregiver is left trying to interpret them?</p>
                        </div>
                      </div>
                    </CaptionTrack>
                    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-[1215px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0">
                        <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[0.4px] whitespace-nowrap">
                          <Counter className="leading-[12px]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-[274.65px] z-[3] content-stretch flex gap-[8px] items-center right-[15.73px]">
                  <ZoomButton className="content-stretch flex h-[38px] items-center justify-center pb-[13.5px] pt-[12.5px] px-[2px] relative shrink-0 bg-[#121212]/80 rounded px-2" kind="reset">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-white text-[12px] text-center tracking-[0.4px] uppercase whitespace-nowrap">
                      <p className="[text-underline-position:from-font] decoration-[1px] decoration-solid leading-[12px] underline">Reset</p>
                    </div>
                  </ZoomButton>
                  <ZoomButton className="bg-white content-stretch flex items-center justify-center opacity-35 relative shrink-0 size-[38px]" kind="out">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                      <p className="leading-[24px]">-</p>
                    </div>
                  </ZoomButton>
                  <div className="bg-[#f2f2f2eb] border border-[#0a0a0a29] border-dashed content-stretch flex h-[38px] items-center justify-center pb-[12.5px] pt-[11.5px] relative shrink-0 w-[58px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center tracking-[0.4px] whitespace-nowrap">
                      <ZoomValue className="leading-[12px]" />
                    </div>
                  </div>
                  <ZoomButton className="bg-white content-stretch flex items-center justify-center relative shrink-0 size-[38px]" kind="in">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                      <p className="leading-[24px]">+</p>
                    </div>
                  </ZoomButton>
                </div>
                <div className="-translate-x-1/2 absolute z-[3] backdrop-blur-[4px] bg-[#fafafa96] bottom-[261.94px] content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[50px] w-[90px]">
                  <SlideDot className="content-stretch flex items-center justify-center overflow-clip pl-[6px] pr-[3px] py-[6px] relative shrink-0" number={0} />
                  <SlideDot className="content-stretch flex items-center justify-center overflow-clip px-[3px] py-[6px] relative shrink-0" number={1} />
                  <SlideDot className="content-stretch flex items-center justify-center overflow-clip px-[3px] py-[6px] relative shrink-0" number={2} />
                </div>
              </div></Carousel>
) }

function MimoInsightDiagram({ compact = false }: { compact?: boolean }) { return (
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[1215px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="aspect-[1215/724.5] relative shrink-0 w-full">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[648px] left-1/2 top-[calc(50%-0.25px)] w-[1129px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+5.5px)] top-[calc(50%-221.5px)]">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-[calc(50%-106.5px)] top-[calc(50%-238px)] w-[14px]">
                            <div className="absolute inset-[-5.52px_-5.36%]">
                              <Image className="block max-w-none size-full" alt="" src={imgLine9} />
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-[calc(50%-331.5px)] top-[calc(50%-238px)] w-[14px]">
                            <div className="absolute inset-[-5.52px_-5.36%]">
                              <Image className="block max-w-none size-full" alt="" src={imgLine9} />
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-[calc(50%+122.5px)] top-[calc(50%-238px)] w-[14px]">
                            <div className="absolute inset-[-5.52px_-5.36%]">
                              <Image className="block max-w-none size-full" alt="" src={imgLine9} />
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-[calc(50%+351.5px)] top-[calc(50%-238px)] w-[14px]">
                            <div className="absolute inset-[-5.52px_-5.36%]">
                              <Image className="block max-w-none size-full" alt="" src={imgLine9} />
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+5.5px)] top-[calc(50%-221.5px)]">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[172px] left-[calc(50%+5.5px)] top-[calc(50%-238px)] w-[1118px]">
                              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage27} />
                            </div>
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+1.5px)] top-[calc(50%-128px)]">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-439.5px)] top-[calc(50%-128px)]">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-502.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-418.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-460.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-376.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-103.5px)] top-[calc(50%-128px)]">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-166.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-82.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-124.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-40.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+232.5px)] top-[calc(50%-128px)]">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+169.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+253.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+211.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+295.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-271.5px)] top-[calc(50%-128px)]">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-334.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-250.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-292.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%-208.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+64.5px)] top-[calc(50%-128px)]">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+1.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+85.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+43.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+127.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+421.5px)] top-[calc(50%-128px)]">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+337.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+421.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+505.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+379.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-[calc(50%+463.5px)] top-[calc(50%-128px)] w-[42px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup1} />
                                </div>
                              </div>
                            </div>
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[205px] items-center leading-[0] left-[calc(50%-73px)] top-[calc(50%-305.5px)]">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[25px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgEllipse1} />
                                </div>
                                <div className="[word-break:break-word] col-1 flex flex-col font-['Fragment_Mono:Regular'] justify-center ml-[8px] mt-[6px] not-italic relative row-1 text-[#3b53a4] text-[16px] tracking-[0.66px] whitespace-nowrap">
                                  <p className="leading-[13.2px]">1</p>
                                </div>
                              </div>
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[25px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgEllipse1} />
                                </div>
                                <div className="[word-break:break-word] col-1 flex flex-col font-['Fragment_Mono:Regular'] justify-center ml-[8px] mt-[6px] not-italic relative row-1 text-[#3b53a4] text-[16px] tracking-[0.66px] whitespace-nowrap">
                                  <p className="leading-[13.2px]">2</p>
                                </div>
                              </div>
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[25px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgEllipse1} />
                                </div>
                                <div className="[word-break:break-word] col-1 flex flex-col font-['Fragment_Mono:Regular'] justify-center ml-[8px] mt-[6px] not-italic relative row-1 text-[#3b53a4] text-[16px] tracking-[0.66px] whitespace-nowrap">
                                  <p className="leading-[13.2px]">3</p>
                                </div>
                              </div>
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[25px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgEllipse1} />
                                </div>
                                <div className="[word-break:break-word] col-1 flex flex-col font-['Fragment_Mono:Regular'] justify-center ml-[8px] mt-[6px] not-italic relative row-1 text-[#3b53a4] text-[16px] tracking-[0.66px] whitespace-nowrap">
                                  <p className="leading-[13.2px]">4</p>
                                </div>
                              </div>
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[25px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgEllipse1} />
                                </div>
                                <div className="[word-break:break-word] col-1 flex flex-col font-['Fragment_Mono:Regular'] justify-center ml-[8px] mt-[6px] not-italic relative row-1 text-[#3b53a4] text-[16px] tracking-[0.66px] whitespace-nowrap">
                                  <p className="leading-[13.2px]">5</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute h-[426px] left-0 top-[222px] w-[1124px]">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#fe0] content-stretch flex items-center justify-center left-[calc(50%-462.5px)] p-[10px] top-[calc(50%-195.5px)] w-[111px]">
                            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#3b53a4] text-[12px] whitespace-nowrap">
                              Before Stress
                            </p>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#fe0] content-stretch flex items-center justify-center left-[calc(50%-231.5px)] p-[10px] top-[calc(50%-195.5px)] w-[111px]">
                            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#3b53a4] text-[12px] whitespace-nowrap">
                              Stress Begins
                            </p>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#fe0] content-stretch flex items-center justify-center left-1/2 p-[10px] top-[calc(50%-195.5px)] w-[90px]">
                            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#3b53a4] text-[12px] whitespace-nowrap">
                              Escalation
                            </p>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#fe0] content-stretch flex items-center justify-center left-[calc(50%+231px)] p-[10px] top-[calc(50%-195.5px)] w-[140px]">
                            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#3b53a4] text-[12px] whitespace-nowrap">
                              Recovery Attempt
                            </p>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#fe0] content-stretch flex items-center justify-center left-[calc(50%+461.5px)] p-[10px] top-[calc(50%-195.5px)] w-[113px]">
                            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#3b53a4] text-[12px] whitespace-nowrap">
                              Post Situation
                            </p>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[415px] items-center justify-center left-[calc(50%-347px)] top-[calc(50%-5.5px)] w-0">
                            <div className="-rotate-90 flex-none">
                              <div className="h-0 relative w-[415px]">
                                <div className="absolute inset-[-2.89px_0]">
                                  <Image className="block max-w-none size-full" alt="" src={imgLine13} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[415px] items-center justify-center left-[calc(50%-116px)] top-[calc(50%-5.5px)] w-0">
                            <div className="-rotate-90 flex-none">
                              <div className="h-0 relative w-[415px]">
                                <div className="absolute inset-[-2.89px_0]">
                                  <Image className="block max-w-none size-full" alt="" src={imgLine13} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[415px] items-center justify-center left-[calc(50%+115px)] top-[calc(50%-5.5px)] w-0">
                            <div className="-rotate-90 flex-none">
                              <div className="h-0 relative w-[415px]">
                                <div className="absolute inset-[-2.89px_0]">
                                  <Image className="block max-w-none size-full" alt="" src={imgLine13} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[415px] items-center justify-center left-[calc(50%+346px)] top-[calc(50%-5.5px)] w-0">
                            <div className="-rotate-90 flex-none">
                              <div className="h-0 relative w-[415px]">
                                <div className="absolute inset-[-2.89px_0]">
                                  <Image className="block max-w-none size-full" alt="" src={imgLine13} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-[calc(50%-462.5px)] top-[calc(50%+27px)] w-[199px]">
                            <div className="bg-[#fffaba] h-[68px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[56px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[149px]">
                                <span className="leading-[16px] text-[13px]">{`Child's behaviour:`}</span>
                                <span className="leading-[16px] text-[13px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Going about their daily routine.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame} />
                              </div>
                            </div>
                            <div className="bg-[#dcf8ff] h-[70px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[70px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[calc(50%-55.5px)] text-[#3b53a4] text-[0px] top-[calc(50%-17px)] whitespace-nowrap">
                                <span className="leading-[16px] text-[13px]">
                                  {`Parent's response:`}
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Maintains routine.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[23px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame1} />
                              </div>
                            </div>
                            <div className="bg-[#eeffde] h-[57px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-18.5px)] whitespace-nowrap">
                                <span className="leading-[18px] text-[13px]">{`Child's emotional state:`}</span>
                                <span className="leading-[18px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[18px] text-[12px]">Neutral, possibly uneasy.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame2} />
                              </div>
                            </div>
                            <div className="bg-[#e2e9ff] h-[66px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[66px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[40px] text-[#3b53a4] text-[0px] top-[calc(50%-16px)] w-[150px]">
                                <span className="leading-[16px] text-[13px]">{`Parent's emotional state:`}</span>
                                <span className="leading-[16px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Uncertain.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[16px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame3} />
                              </div>
                            </div>
                            <div className="bg-[#fde1e0] h-[77px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[42px] text-[#3b53a4] text-[0px] top-[12px] w-[146px]">
                                <span className="leading-[20px] text-[13px]">Pain Point:</span>
                                <span className="leading-[20px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[17px] text-[12px]">Difficulty early signs or anticipating triggers.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame4} />
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-[calc(50%-231.5px)] top-[calc(50%+27px)] w-[199px]">
                            <div className="bg-[#fffaba] h-[68px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[56px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[140px]">
                                <span className="leading-[16px] text-[13px]">{`Child's behaviour:`}</span>
                                <span className="leading-[16px] text-[13px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Quieter, repetitive speech.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame} />
                              </div>
                            </div>
                            <div className="bg-[#dcf8ff] h-[70px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[70px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[calc(50%-55.5px)] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[141px]">
                                <span className="leading-[16px] text-[13px]">
                                  {`Parent's response:`}
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Asks questions to find out what is wrong.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[23px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame1} />
                              </div>
                            </div>
                            <div className="bg-[#eeffde] h-[57px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-18.5px)] whitespace-nowrap">
                                <span className="leading-[18px] text-[13px]">{`Child's emotional state:`}</span>
                                <span className="leading-[18px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[18px] text-[12px]">Rising distress.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame2} />
                              </div>
                            </div>
                            <div className="bg-[#e2e9ff] h-[66px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[66px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[40px] text-[#3b53a4] text-[0px] top-[calc(50%-18px)] w-[150px]">
                                <span className="leading-[18px] text-[13px]">{`Parent's emotional state:`}</span>
                                <span className="leading-[18px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[18px] text-[12px]">Concern.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[16px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame3} />
                              </div>
                            </div>
                            <div className="bg-[#fde1e0] h-[77px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[40px] text-[#3b53a4] text-[0px] top-[12px] w-[157px]">
                                <span className="leading-[20px] text-[13px]">Pain Point:</span>
                                <span className="leading-[20px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[17px] text-[12px]">Child struggles to communicate what is wrong.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame4} />
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-[calc(50%-0.5px)] top-[calc(50%+27px)] w-[199px]">
                            <div className="bg-[#fffaba] h-[68px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[56px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[119px]">
                                <span className="leading-[16px] text-[13px]">{`Child's behaviour:`}</span>
                                <span className="leading-[16px] text-[13px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Shutdown or meltdown.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame} />
                              </div>
                            </div>
                            <div className="bg-[#dcf8ff] h-[70px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[70px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[calc(50%-55.5px)] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[145px]">
                                <span className="leading-[16px] text-[13px]">
                                  {`Parent's response:`}
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Attempts rapid intervention.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[23px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame1} />
                              </div>
                            </div>
                            <div className="bg-[#eeffde] h-[57px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-16.5px)] whitespace-nowrap">
                                <span className="leading-[16px] text-[13px]">{`Child's emotional state:`}</span>
                                <span className="leading-[16px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Overwhelm.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame2} />
                              </div>
                            </div>
                            <div className="bg-[#e2e9ff] h-[66px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[66px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[40px] text-[#3b53a4] text-[0px] top-[calc(50%-18px)] w-[150px]">
                                <span className="leading-[18px] text-[13px]">{`Parent's emotional state:`}</span>
                                <span className="leading-[18px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[18px] text-[12px]">Panic and frustration.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[16px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame3} />
                              </div>
                            </div>
                            <div className="bg-[#fde1e0] h-[77px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[42px] text-[#3b53a4] text-[0px] top-[12px] w-[146px]">
                                <span className="leading-[20px] text-[13px]">Pain Point:</span>
                                <span className="leading-[20px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[17px] text-[12px]">Communication breakdown.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame4} />
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-[calc(50%+230.5px)] top-[calc(50%+27px)] w-[199px]">
                            <div className="bg-[#fffaba] h-[68px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[56px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[149px]">
                                <span className="leading-[16px] text-[13px]">
                                  {`Child's behaviour:`}
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Withdrawal.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame} />
                              </div>
                            </div>
                            <div className="bg-[#dcf8ff] h-[70px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[70px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[calc(50%-55.5px)] text-[#3b53a4] text-[0px] top-[calc(50%-17px)] whitespace-nowrap">
                                <span className="leading-[16px] text-[13px]">
                                  {`Parent's response:`}
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Trial-and-error calming.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[23px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame1} />
                              </div>
                            </div>
                            <div className="bg-[#eeffde] h-[57px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-16.5px)] whitespace-nowrap">
                                <span className="leading-[16px] text-[13px]">{`Child's emotional state:`}</span>
                                <span className="leading-[16px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Withdrawal and fatigue.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame2} />
                              </div>
                            </div>
                            <div className="bg-[#e2e9ff] h-[66px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[66px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[40px] text-[#3b53a4] text-[0px] top-[calc(50%-16px)] w-[150px]">
                                <span className="leading-[18px] text-[13px]">{`Parent's emotional state:`}</span>
                                <span className="leading-[18px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[18px] text-[12px]">Exhaustion and concern.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[16px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame3} />
                              </div>
                            </div>
                            <div className="bg-[#fde1e0] h-[77px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[42px] text-[#3b53a4] text-[0px] top-[calc(50%-26.5px)] w-[146px]">
                                <span className="leading-[20px] text-[13px]">Pain Point:</span>
                                <span className="leading-[20px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[17px] text-[12px]">Unsure which support helps the child regulate.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame4} />
                              </div>
                            </div>
                          </div>
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-[calc(50%+461.5px)] top-[calc(50%+27px)] w-[199px]">
                            <div className="bg-[#fffaba] h-[68px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[56px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-24px)] w-[149px] whitespace-pre-wrap">
                                <span className="leading-[16px] text-[13px]">{`Child's behaviour:`}</span>
                                <span className="leading-[16px] text-[13px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">
                                  {`Emotionally `}
                                  <br aria-hidden />
                                  drained.
                                </span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame} />
                              </div>
                            </div>
                            <div className="bg-[#dcf8ff] h-[70px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[70px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[calc(50%-55.5px)] text-[#3b53a4] text-[0px] top-[calc(50%-17px)] whitespace-nowrap">
                                <span className="leading-[16px] text-[13px]">
                                  {`Parent's response:`}
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Reflection and guilt.</span>
                              </p>
                              <div className="absolute left-[8px] size-[24px] top-[23px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame1} />
                              </div>
                            </div>
                            <div className="bg-[#eeffde] h-[57px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[43px] text-[#3b53a4] text-[0px] top-[calc(50%-18.5px)] whitespace-nowrap">
                                <span className="leading-[18px] text-[13px]">{`Child's emotional state:`}</span>
                                <span className="leading-[18px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[18px] text-[12px]">Emotional exhaustion.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame2} />
                              </div>
                            </div>
                            <div className="bg-[#e2e9ff] h-[66px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[66px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[40px] text-[#3b53a4] text-[0px] top-[calc(50%-16px)] w-[150px]">
                                <span className="leading-[16px] text-[13px]">{`Parent's emotional state:`}</span>
                                <span className="leading-[16px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[16px] text-[12px]">Helplessness.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[16px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame3} />
                              </div>
                            </div>
                            <div className="bg-[#fde1e0] h-[77px] relative rounded-[8px] shrink-0 w-full">
                              <div className="absolute h-[57px] left-0 rounded-[4px] top-0 w-[199px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[0] left-[42px] text-[#3b53a4] text-[0px] top-[9px] w-[147px]">
                                <span className="leading-[20px] text-[13px]">Pain Point:</span>
                                <span className="leading-[20px] text-[12px]">
                                  <br aria-hidden />
                                </span>
                                <span className="font-['Fustat:Regular'] font-normal leading-[14px] text-[10px]">Lack of understanding of what triggered the situation or what helped.</span>
                              </p>
                              <div className="absolute left-[8px] overflow-clip size-[24px] top-[14px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame4} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute border-2 border-[#e3e3e3] border-dashed inset-0 pointer-events-none" />
                  {!compact && <div className="absolute bg-[#fe0] content-stretch flex h-[22px] items-center justify-center left-[16px] px-[8px] py-[3px] top-[-11px] w-[297px]">
                    <div className="h-[14px] relative shrink-0 w-[255px]">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[calc(50%+4px)] top-1/2 w-[291px]">
                        <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#3b53a4] text-[11px] tracking-[0.66px] w-full">
                          <p className="leading-[13.2px]">ILLUSTRATED CHILD’S BREAKDOWN SCENARIO</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border border-[#3b53a4] border-solid h-[22px] left-0 top-0 w-[297px] pointer-events-none" />
                  </div>}
                  <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                </div>
              </div>
) }

function MimoHmwBoard({ compact = false }: { compact?: boolean }) { return (<>
              <Carousel count={1}><div className="h-[683.44px] overflow-clip relative shrink-0 w-[1215px]"><ZoomArtwork>
                <div aria-hidden="true" className="absolute inset-0 bg-[#f5f5f5] bg-[radial-gradient(circle,#cecece_0.65px,transparent_0.85px)] bg-[size:11.8px_11.8px]" />
                <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white h-[579px] left-1/2 overflow-clip rounded-[17px] top-[calc(50%-12.22px)] w-[1147px]">
                  <div className="[word-break:break-word] absolute h-[39px] leading-[normal] left-[50px] text-black top-[51px] w-[747px] whitespace-nowrap">
                    <p className="absolute font-['Fustat:Bold'] font-bold left-0 text-[20px] top-[-21px]">
                      How Might We...
                    </p>
                    <p className="absolute font-['Fustat:Light'] font-light left-0 text-[16px] top-[20px]">
                      I have identified four themes emerged across communication, emotional regulation and caregiver support.
                    </p>
                  </div>
                  <div className="absolute contents left-[27px] top-[145px]">
                    <div className="absolute contents left-[27px] top-[146px]">
                      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[59px] not-italic text-[#1e1e1e] text-[12px] top-[146px] tracking-[-1.1%] whitespace-nowrap">{`Safe Expression & Communication`}</p>
                    </div>
                    <div className="absolute contents left-[583px] top-[145px]">
                      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[607px] not-italic text-[#1e1e1e] text-[12px] top-[145px] tracking-[-1.1%] whitespace-nowrap">{`Creating Calm & Reducing Overwhelm`}</p>
                    </div>
                    <div className="absolute contents left-[858px] top-[231px]">
                      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[893px] not-italic text-[#1e1e1e] text-[12px] top-[231px] tracking-[-1.1%] whitespace-nowrap">{`Parent & Caregiver Empowerment`}</p>
                    </div>
                    <div className="absolute contents left-[305px] top-[234px]">
                      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[317px] not-italic text-[#1e1e1e] text-[12px] top-[234px] tracking-[-1.1%] whitespace-nowrap">{`Familiar Technology & Everyday Support`}</p>
                    </div>
                  </div>
                  {howMightWeNotes.map(({ position, color, notes }) => (
                    <ul key={position} className={`absolute grid grid-cols-[repeat(2,128px)] gap-x-2 gap-y-[6px] ${position}`}>
                      {notes.map(note => (
                        <li key={note} className={`size-[128px] px-[10px] py-[11px] font-['Inter:Regular'] text-[9px] leading-[13px] text-[#1e1e1e] shadow-[0_6px_9px_#00000021] ${color}`}>
                          {note}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </ZoomArtwork>{!compact && <div className="absolute bottom-[12.11px] content-stretch flex gap-[8px] items-center right-[15.73px]">
                  <ZoomButton className="content-stretch flex h-[38px] items-center justify-center pb-[13.5px] pt-[12.5px] px-[2px] relative shrink-0 bg-[#121212]/80 rounded px-2" kind="reset">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-white text-[12px] text-center tracking-[0.4px] uppercase whitespace-nowrap">
                      <p className="[text-underline-position:from-font] decoration-[1px] decoration-solid leading-[12px] underline">Reset</p>
                    </div>
                  </ZoomButton>
                  <ZoomButton className="bg-white content-stretch flex items-center justify-center opacity-35 relative shrink-0 size-[38px]" kind="out">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                      <p className="leading-[24px]">-</p>
                    </div>
                  </ZoomButton>
                  <div className="bg-[#f2f2f2eb] border border-[#0a0a0a29] border-dashed content-stretch flex h-[38px] items-center justify-center pb-[12.5px] pt-[11.5px] relative shrink-0 w-[58px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center tracking-[0.4px] whitespace-nowrap">
                      <ZoomValue className="leading-[12px]" />
                    </div>
                  </div>
                  <ZoomButton className="bg-white content-stretch flex items-center justify-center relative shrink-0 size-[38px]" kind="in">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                      <p className="leading-[24px]">+</p>
                    </div>
                  </ZoomButton>
                </div>}</div></Carousel>
{!compact && (              <div className="content-stretch flex gap-[20px] items-center justify-center p-[20px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-[1_0_0] h-[158px] items-center min-w-[220px] overflow-clip p-[24px] relative">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-center justify-center min-h-[56px] min-w-px pb-[4.2px] pt-[3.21px] relative">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#92f9c8] text-[14px] tracking-[0.14px] w-full">
                          <p className="leading-[19.6px]">Selected Question No. 1:</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                          <p className="leading-[24px]">“How might we create support that works outside therapy sessions?”</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute border-2 border-[#92f9c8] border-dashed inset-[0_0.5px_0_0] pointer-events-none" />
                </div>
                <div className="border border-[#92f9c8] border-solid content-stretch flex flex-[1_0_0] h-[158px] items-center min-w-[220px] overflow-clip p-[24px] relative">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-center justify-center min-h-[56px] min-w-px pb-[4.2px] pt-[3.21px] relative">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#92f9c8] text-[14px] tracking-[0.14px] w-full">
                          <p className="leading-[19.6px]">Selected Question No. 2:</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                          <p className="leading-[24px]">“How might we create a predictable interaction medium that autistic children feel comfortable engaging with?”</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute border-2 border-[#92f9c8] border-dashed inset-[-1px_-0.5px_-1px_-1px] pointer-events-none" />
                </div>
                <div className="border border-[#92f9c8] border-solid content-stretch flex flex-[1_0_0] items-center min-w-[220px] overflow-clip p-[24px] relative">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-center justify-center min-h-[56px] min-w-px pb-[4.2px] pt-[3.21px] relative">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#92f9c8] text-[14px] tracking-[0.14px] w-full">
                          <p className="leading-[19.6px]">Selected Question No. 3:</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                          <p className="leading-[24px]">“How might we help caregivers better understand emotional triggers and responses?”</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute border-2 border-[#92f9c8] border-dashed inset-[-1px_-0.5px_-1px_-1px] pointer-events-none" />
                </div>
              </div>
)}</>) }

function MimoDirectionCarousel({ compact = false }: { compact?: boolean }) { return (<>
              <Carousel count={3}><div className="content-stretch flex flex-col gap-[10px] h-[737.44px] items-end justify-end px-[16px] py-[71px] relative shrink-0 w-[1215px]">
                <div className="absolute content-stretch flex flex-col isolate items-start left-0 top-0 w-[1215px]">
                  <div className="h-[683.44px] overflow-clip relative shrink-0 w-[1215px] z-[2]">
                    <Track className="absolute content-stretch flex h-[684px] items-start left-0 top-[-0.44px] w-[3645px]">
                      <div className="h-[683.44px] overflow-clip relative shrink-0 w-[1215px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white h-[579px] left-1/2 overflow-clip rounded-[17px] top-[calc(50%-12.22px)] w-[1147px]">
                          <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-[50px] text-[16px] text-black top-[25px] w-[1052px]">
                            Crazy 8s (Rapid Ideation)
                          </p>
                          <div className="-translate-x-1/2 absolute h-[443px] left-[calc(50%+0.5px)] top-[64px] w-[872px]">
                            <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage29} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Fustat:Light'] font-light leading-[normal] left-[50px] text-[12px] text-black top-[523px] w-[1052px]">
                            I explored eight different concepts, ranging from physical and sensory interventions to digital interactions. Each offered a different way to support children through emotional overwhelm and communication difficulties.
                          </p>
                        </div>
                      </div>
                      <div className="h-[683.44px] overflow-clip relative shrink-0 w-[1215px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white h-[587px] left-1/2 overflow-clip rounded-[17px] top-[calc(50%-8.22px)] w-[1147px]">
                          <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-[24px] text-[16px] text-black top-[17px] w-[1052px]">
                            3 Directions Picked (Downselecting)
                          </p>
                          <p className="[word-break:break-word] absolute font-['Fustat:Light'] font-light leading-[normal] left-[24px] text-[12px] text-black top-[44px] w-[1052px]">
                            I selected these three because they explored fundamentally different approaches: wearable-led regulation, physical companionship and digital conversational support. The remaining concepts addressed narrower aspects of the problem, such as visual communication, sensory calming or parent guidance, which could also be incorporated into these broader directions.
                          </p>
                          <div className="absolute content-stretch flex gap-[27px] items-center left-[130px] top-[151px]">
                            <div className="h-[394px] relative shrink-0 w-[278px]">
                              <div className="absolute h-[394px] left-0 top-0 w-[278px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgSubtract} />
                              </div>
                              <div className="absolute bg-[#ffe8f5] h-[38px] left-[20px] rounded-[8px] top-[-26px] w-[141px]" />
                              <div className="-translate-x-1/2 absolute h-[166px] left-[calc(50%-59px)] rounded-[8px] top-[22px] w-[108px]">
                                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
                                  <Image className="absolute h-[104.82%] left-[-9.75%] max-w-none top-0 w-[128.76%]" alt="" src={imgRectangle22} />
                                </div>
                              </div>
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[1.5] left-[26px] text-[#6c0751] text-[13.823px] top-[208px] tracking-[-0.3041px] whitespace-nowrap">
                                Wearable Emotional Assistant
                              </p>
                              <p className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal leading-[1.8] left-[26px] text-[#6c0751] text-[8px] top-[237px] tracking-[-0.3041px] w-[226px]">
                                A wearable support device for autistic children that detects stress or emotional overwhelm and provides calming prompts, sensory regulation, or emotional guidance during difficult situations.
                              </p>
                              <ul className="[word-break:break-word] absolute block font-['Fustat:Regular'] font-normal leading-[0] left-[26px] list-disc text-[#6c0751] text-[8px] top-[287px] tracking-[-0.3041px] w-[226px]">
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Immediate support during stressful moments.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Portable and discreet.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Usable in public environments.</span>
                                </li>
                                <li className="ms-[12px]">
                                  <span className="leading-[1.8]">Reduces dependence on parent intervention.</span>
                                </li>
                              </ul>
                              <div className="absolute left-[161px] rounded-[21px] size-[103px] top-[85px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[21px] size-full" alt="" src={imgImage57} />
                              </div>
                              <div className="absolute left-[142px] rounded-[18px] size-[87px] top-[30px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[18px] size-full" alt="" src={imgImage56} />
                              </div>
                            </div>
                            <div className="h-[394px] relative shrink-0 w-[278px]">
                              <div className="absolute h-[394px] left-0 top-0 w-[278px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgSubtract} />
                              </div>
                              <div className="-translate-x-1/2 absolute h-[174px] left-[calc(50%-44.5px)] rounded-[8px] top-[23px] w-[137px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" alt="" src={imgRectangle23} />
                              </div>
                              <div className="absolute bg-[#ffe8f5] h-[38px] left-[20px] rounded-[8px] top-[-26px] w-[141px]" />
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[1.5] left-[26px] text-[#6c0751] text-[13.823px] top-[208px] tracking-[-0.3041px] w-[226px]">
                                Socially Assistive Physical Companion (Robot/Plush)
                              </p>
                              <p className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal leading-[1.8] left-[26px] text-[#6c0751] text-[8px] top-[258px] tracking-[-0.3041px] w-[226px]">
                                A socially assistive robot/plush companion acting as an emotionally safe communication bridge between parent and child.
                              </p>
                              <ul className="[word-break:break-word] absolute block font-['Fustat:Regular'] font-normal leading-[0] left-[26px] list-disc text-[#6c0751] text-[8px] top-[294px] tracking-[-0.3041px] w-[226px]">
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Autistic children often engage comfortably with non-human interaction.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Tactile comfort and emotional safety.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Could mediate communication during breakdowns.</span>
                                </li>
                                <li className="ms-[12px]">
                                  <span className="leading-[1.8]">Physically approachable and calming.</span>
                                </li>
                              </ul>
                              <div className="absolute left-[174px] rounded-[18px] size-[87px] top-[101px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[18px] size-full" alt="" src={imgImage58} />
                              </div>
                            </div>
                            <div className="h-[394px] relative shrink-0 w-[278px]">
                              <div className="absolute h-[394px] left-0 top-0 w-[278px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgSubtract1} />
                              </div>
                              <div className="absolute bg-[#e3f992] h-[38px] left-[20px] rounded-[8px] top-[-26px] w-[141px]" />
                              <div className="-translate-x-1/2 absolute h-[174px] left-[calc(50%-52px)] rounded-[8px] top-[23px] w-[122px]">
                                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
                                  <Image className="absolute h-full left-[0.2%] max-w-none top-0 w-[99.61%]" alt="" src={imgRectangle24} />
                                </div>
                              </div>
                              <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[1.5] left-[26px] text-[#045500] text-[13.823px] top-[208px] tracking-[-0.3041px] whitespace-nowrap">
                                Conversational Companion System
                              </p>
                              <p className="[word-break:break-word] absolute font-['Fustat:Regular'] font-normal leading-[1.8] left-[26px] text-[#045500] text-[8px] top-[237px] tracking-[-0.3041px] w-[226px]">
                                A conversational emotional-support companion that helps autistic children express distress, understand situations, and receive calming support while simultaneously helping caregivers respond appropriately.
                              </p>
                              <ul className="[word-break:break-word] absolute block font-['Fustat:Regular'] font-normal leading-[0] left-[26px] list-disc text-[#045500] text-[8px] top-[301px] tracking-[-0.3041px] w-[226px]">
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Combines communication support and emotional regulation.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Works in unpredictable real-world situations.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Supports both child and caregiver.</span>
                                </li>
                                <li className="mb-0 ms-[12px]">
                                  <span className="leading-[1.8]">Leverages children’s familiarity with digital interaction.</span>
                                </li>
                                <li className="ms-[12px]">
                                  <span className="leading-[1.8]">Scalable and adaptable.</span>
                                </li>
                              </ul>
                              <div className="absolute h-[164px] left-[158px] top-[33px] w-[99px]">
                                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage59} />
                              </div>
                            </div>
                          </div>
                          <div className="absolute h-[491px] left-[3px] top-[96px] w-[1144px]">
                            <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage60} />
                          </div>
                        </div>
                      </div>
                      <div className="h-[683.44px] overflow-clip relative shrink-0 w-[1215px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white h-[579px] left-1/2 overflow-clip rounded-[17px] top-[calc(50%-12.22px)] w-[1147px]">
                          <div className="-translate-x-1/2 [word-break:break-word] absolute contents leading-[normal] left-[calc(50%+0.5px)] text-black top-[33px]">
                            <p className="absolute font-['Fustat:Bold'] font-bold left-[calc(50%-525.5px)] text-[16px] top-[33px] w-[1052px]">
                              Concept Evaluation Matrix
                            </p>
                            <p className="absolute font-['Fustat:Light'] font-light left-[calc(50%-525.5px)] text-[12px] top-[60px] w-[1052px]">
                              Each direction offered something valuable, but also came with limitations. I compared them across feasibility, emotional comfort, usability during stressful moments and their potential to support both children and caregivers. Emotional Companion App (Mimo) emerged as the strongest direction, bringing communication support and emotional guidance together in a system designed for both children and their caregivers.
                            </p>
                          </div>
                        </div>
                        <div className="absolute h-[382px] left-[86px] top-[193px] w-[1043px]">
                          <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage61} />
                        </div>
                      </div>
                    </Track>
                    <div className="-translate-y-1/2 absolute cursor-pointer h-[38px] left-0 right-0 top-1/2">
                      <SlideArrow className="-translate-y-1/2 absolute bg-[#0000003d] content-stretch flex h-[38px] items-center justify-center left-[21px] rounded-[24px] top-1/2 w-[37px]" previous>
                        <div className="relative shrink-0 size-[16px]">
                          <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent1} />
                        </div>
                      </SlideArrow>
                      <SlideArrow className="-translate-y-1/2 absolute bg-[#0000003d] content-stretch flex size-11 items-center justify-center right-[21px] rounded-[24px] top-1/2">
                        <div className="relative shrink-0 size-[16px]">
                          <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent2} />
                        </div>
                      </SlideArrow>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-[1215px] z-[1]">
                    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-[1215px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0">
                        <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[0.4px] whitespace-nowrap">
                          <Counter className="leading-[12px]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                  <ZoomButton className="content-stretch flex h-[38px] items-center justify-center pb-[13.5px] pt-[12.5px] px-[2px] relative shrink-0 bg-[#121212]/80 rounded px-2" kind="reset">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-white text-[12px] text-center tracking-[0.4px] uppercase whitespace-nowrap">
                      <p className="[text-underline-position:from-font] decoration-[1px] decoration-solid leading-[12px] underline">Reset</p>
                    </div>
                  </ZoomButton>
                  <ZoomButton className="bg-white content-stretch flex items-center justify-center opacity-35 relative shrink-0 size-[38px]" kind="out">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                      <p className="leading-[24px]">-</p>
                    </div>
                  </ZoomButton>
                  <div className="bg-[#f2f2f2eb] border border-[#0a0a0a29] border-dashed content-stretch flex h-[38px] items-center justify-center pb-[12.5px] pt-[11.5px] relative shrink-0 w-[58px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center tracking-[0.4px] whitespace-nowrap">
                      <ZoomValue className="leading-[12px]" />
                    </div>
                  </div>
                  <ZoomButton className="bg-white content-stretch flex items-center justify-center relative shrink-0 size-[38px]" kind="in">
                    <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                      <p className="leading-[24px]">+</p>
                    </div>
                  </ZoomButton>
                </div>
                <div className="-translate-x-1/2 absolute z-[3] backdrop-blur-[4px] bg-[#fafafa96] bottom-[66.15px] content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[50px] w-[90px]">
                  <SlideDot className="content-stretch flex items-center justify-center overflow-clip pl-[6px] pr-[3px] py-[6px] relative shrink-0" number={0} />
                  <SlideDot className="content-stretch flex items-center justify-center overflow-clip px-[3px] py-[6px] relative shrink-0" number={1} />
                  <SlideDot className="content-stretch flex items-center justify-center overflow-clip px-[3px] py-[6px] relative shrink-0" number={2} />
                </div>
              </div></Carousel>
              <div className="h-[6px] relative shrink-0 w-[81px]" />
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <div className="h-[1109px] relative shrink-0 w-[1232px]">
                  <Carousel count={1}><div className="absolute bg-white h-[1091px] left-[9px] overflow-clip top-[9px] w-[1215px]"><ZoomArtwork>
                    
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[958px] left-[calc(50%+0.5px)] top-[calc(50%-2.5px)] w-[1074px]">
                      <div className="absolute h-[132px] left-[75px] top-[300px] w-[201px]" />
                      <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Medium'] font-medium leading-[normal] left-[-5px] text-[#045500] text-[24px] top-[-19px] underline whitespace-nowrap">
                        Design Scenario: Vicky’s First Flight
                      </p>
                      <div className="-translate-x-1/2 absolute h-[416px] left-[calc(50%+36px)] top-[54px] w-[996px]">
                        <div className="absolute h-[258px] left-0 overflow-clip rounded-[16px] top-0 w-[201px]">
                          <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" alt="" src={imgFrame1000011756} />
                          <div className="absolute h-[260px] left-[-78px] top-[-1px] w-[375px]" />
                          <div className="absolute h-[271px] left-[-6px] top-[-6px] w-[207px]">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <Image className="absolute h-full left-[-48.19%] max-w-none top-[-1.75%] w-[196.38%]" alt="" src={imgRectangle38} />
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-[#e3f992] h-[144px] left-0 overflow-clip rounded-[16px] top-[272px] w-[201px]">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] h-[126px] items-start left-[calc(50%+5px)] top-[calc(50%-10px)] w-[177px]">
                            <div className="content-stretch flex gap-[46px] h-[60px] items-center relative shrink-0 w-full">
                              <p className="[word-break:break-word] decoration-[#e035e3] decoration-[7.5%] decoration-dotted font-['Fustat:Medium'] font-medium h-[15px] leading-[normal] relative shrink-0 text-[#045500] text-[24px] underline underline-offset-[13%] w-[59px]">
                                Vicky
                              </p>
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
                                  <div className="col-1 h-[55px] ml-[9px] mt-0 relative row-1 w-[48px]">
                                    <div className="absolute bottom-px left-px top-[25.34px] w-[45px]">
                                      <div className="absolute inset-[0_-0.25%_-2.62%_-1.67%]">
                                        <Image className="block max-w-none size-full" alt="" src={imgDog} />
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-1 h-[55px] ml-0 mt-[14px] relative row-1 w-[48px]">
                                    <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgHatPropeller} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="[word-break:break-word] content-stretch flex font-['Fustat:Medium'] font-medium gap-[6px] items-center leading-[normal] relative shrink-0 text-[#045500] text-[12px] whitespace-nowrap">
                              <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline">
                                Age:
                              </p>
                              <p className="relative shrink-0">
                                10 years old
                              </p>
                            </div>
                            <div className="[word-break:break-word] content-stretch flex font-['Fustat:Medium'] font-medium gap-[5px] items-center leading-[normal] relative shrink-0 text-[#045500] text-[12px] whitespace-nowrap">
                              <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline">
                                City:
                              </p>
                              <p className="relative shrink-0">
                                Mumbai
                              </p>
                            </div>
                            <div className="[word-break:break-word] content-stretch flex font-['Fustat:Medium'] font-medium gap-[4px] items-center leading-[normal] relative shrink-0 text-[#045500] text-[12px] whitespace-nowrap">
                              <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline">
                                Diagnosis:
                              </p>
                              <p className="relative shrink-0">
                                Level 1 ASD
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-[#e3f992] h-[61px] left-[212px] overflow-clip rounded-[16px] top-[4px] w-[784px]">
                          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex font-['Fustat:Medium'] font-medium gap-[8px] items-start leading-[normal] left-[calc(50%+0.5px)] text-[#045500] text-[12px] top-[calc(50%-0.5px)]">
                            <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline whitespace-nowrap">
                              Scenario:
                            </p>
                            <p className="relative shrink-0 w-[697px]">
                              Vicky is travelling to Delhi for the first time by flight. The airport is loud, crowded, and unfamiliar. He becomes visibly distressed but refuses to explain what is wrong. His parents struggles to calm him or understand what is causing the overwhelm.
                            </p>
                          </div>
                        </div>
                        <div className="absolute bg-[#e3f992] h-[338px] left-[212px] overflow-clip rounded-[16px] top-[78px] w-[254px]">
                          <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Medium'] font-medium leading-[normal] left-[17px] text-[#045500] text-[12px] top-[12px] underline whitespace-nowrap">{`Vicky’s Interests & Communication level:`}</p>
                          <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Medium'] font-medium leading-[normal] left-[16px] text-[#045500] text-[12px] top-[162px] underline whitespace-nowrap">
                            Key Behaviours:
                          </p>
                          <ul className="[word-break:break-word] absolute block font-['Fustat:Regular'] font-normal leading-[0] left-[calc(50%-115px)] list-disc text-[#045500] text-[10px] top-[40px] w-[230px]">
                            <li className="mb-0 ms-[15px]">
                              <span className="leading-[16px]">Enjoys Roblox, YouTube Shorts, trains, and dinosaur games</span>
                            </li>
                            <li className="mb-0 ms-[15px]">
                              <span className="leading-[16px]">Communicates comfortably at home during calm situations</span>
                            </li>
                            <li className="ms-[15px]">
                              <span className="leading-[16px]">Struggles expressing emotions during stressful or unfamiliar experiences</span>
                            </li>
                          </ul>
                          <div className="absolute h-[62px] left-[17px] top-[193px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#045500] text-[10px] top-[7px] w-[89px]">
                              Becomes quiet during overwhelm.
                            </p>
                          </div>
                          <div className="absolute h-[62px] left-[132px] top-[193px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[8px] text-[#045500] text-[10px] top-[7px] w-[89px]">{`Repeats short responses like "okay" or "yes".`}</p>
                          </div>
                          <div className="absolute h-[62px] left-[17px] top-[262px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#045500] text-[10px] top-[7px] w-[89px]">
                              Dislikes crowded or noisy spaces.
                            </p>
                          </div>
                          <div className="absolute h-[62px] left-[132px] top-[262px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[8px] text-[#045500] text-[10px] top-[7px] w-[89px]">
                              Prefers interacting through screens or familiar routines.
                            </p>
                          </div>
                        </div>
                        <div className="absolute bg-[#e3f992] h-[338px] left-[477px] overflow-clip rounded-[16px] top-[78px] w-[254px]">
                          <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Bold'] font-bold leading-[normal] left-[16px] text-[#d4568d] text-[12px] top-[164px] underline whitespace-nowrap">
                            Parents’ Challenges:
                          </p>
                          <div className="absolute flex h-[63.687px] items-center justify-center left-[16.51px] top-[192.16px] w-[105.987px]">
                            <div className="flex-none rotate-[0.93deg]">
                              <div className="bg-[#ffeefb] h-[62px] relative rounded-[8px] w-[105px]">
                                <div className="absolute bg-[#e26fa1] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                                <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-[7px] text-[10px] text-white top-[7px] w-[89px]">
                                  Unsure whether to wait or intervene.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[64.819px] items-center justify-center left-[128.03px] top-[192px] w-[106.64px]">
                            <div className="flex-none rotate-[-1.55deg]">
                              <div className="bg-[#e26fa1] h-[62px] relative rounded-[8px] w-[105px]">
                                <div className="absolute bg-[#e26fa1] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                                <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-[8px] text-[10px] text-white top-[7px] w-[89px]">
                                  Struggles identifying triggers.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-[#e26fa1] h-[62px] left-[17px] rounded-[8px] top-[262.37px] w-[105px]">
                            <div className="absolute bg-[#e26fa1] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-[7px] text-[10px] text-white top-[7px] w-[89px]">
                              Feels helpless during shutdowns.
                            </p>
                          </div>
                          <div className="absolute flex h-[68.503px] items-center justify-center left-[127px] top-[259.16px] w-[108.704px]">
                            <div className="flex-none rotate-[3.62deg]">
                              <div className="bg-[#e26fa1] h-[62px] relative rounded-[8px] w-[105px]">
                                <div className="absolute bg-[#e26fa1] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                                <p className="[word-break:break-word] absolute font-['Fustat:Bold'] font-bold leading-[normal] left-[8px] text-[10px] text-white top-[7px] w-[89px]">
                                  Worried about escalating the situation further.
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Medium'] font-medium leading-[normal] left-[12px] text-[#045500] text-[12px] top-[12px] underline whitespace-nowrap">
                            Vicky’s Pain Points:
                          </p>
                          <ul className="[word-break:break-word] absolute block font-['Fustat:Regular'] font-normal leading-[0] left-[calc(50%-115px)] list-disc text-[#045500] text-[10px] top-[40px] w-[230px]">
                            <li className="mb-0 ms-[15px]">
                              <span className="leading-[18px]">Struggles identifying and expressing emotions</span>
                            </li>
                            <li className="mb-0 ms-[15px]">
                              <span className="leading-[18px]">Shuts down during stressful situations.</span>
                            </li>
                            <li className="mb-0 ms-[15px]">
                              <span className="leading-[18px]">Cannot explain what is bothering him.</span>
                            </li>
                            <li className="ms-[15px]">
                              <span className="leading-[18px]">Communication with parents breaks during emotional overload.</span>
                            </li>
                          </ul>
                        </div>
                        <div className="absolute bg-[#e3f992] h-[338px] left-[742px] overflow-clip rounded-[16px] top-[78px] w-[254px]">
                          <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Medium'] font-medium leading-[normal] left-[16px] text-[#045500] text-[12px] top-[12px] underline whitespace-nowrap">
                            Environmental Triggers:
                          </p>
                          <div className="absolute h-[62px] left-[17px] top-[43px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#045500] text-[10px] top-[7px] w-[89px]">
                              Loud airport announcements.
                            </p>
                          </div>
                          <div className="absolute h-[62px] left-[132px] top-[43px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[8px] text-[#045500] text-[10px] top-[7px] w-[89px]">
                              Crowded waiting areas.
                            </p>
                          </div>
                          <div className="absolute h-[62px] left-[17px] top-[112px] w-[105px]">
                            <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#045500] text-[10px] top-[7px] w-[89px]">
                              Unfamiliar security procedures.
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Fustat:Medium'] font-medium leading-[normal] left-[calc(50%-277px)] text-[#6c0751] text-[20px] top-[510px] underline whitespace-nowrap">
                        How might we support Vicky and his family during stressful situations?
                      </p>
                      <div className="absolute h-[374px] left-[66px] top-[567px] w-[1008px]">
                        <div className="absolute bg-[#ffd7f5] h-[157px] left-0 overflow-clip rounded-[16px] top-0 w-[421px]">
                          <div className="-translate-x-1/2 absolute content-stretch flex gap-[48px] items-center justify-center left-1/2 top-[13px]">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[17px] items-start relative shrink-0 text-[#6c0751] w-[214px]">
                              <p className="font-['Fustat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[16px] tracking-[0.02em] w-full">
                                Intervention Points:
                              </p>
                              <ul className="block font-['Fustat:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[10px] w-full">
                                <li className="mb-0 ms-[15px]">
                                  <span className="leading-[16px]">Pre-journey preparation tools.</span>
                                </li>
                                <li className="mb-0 ms-[15px]">
                                  <span className="leading-[16px]">In person emotional regulation support.</span>
                                </li>
                                <li className="mb-0 ms-[15px]">
                                  <span className="leading-[16px]">Parent guidance during crisis moments.</span>
                                </li>
                                <li className="ms-[15px]">
                                  <span className="leading-[16px]">Visual communication aids when verbal fails.</span>
                                </li>
                              </ul>
                            </div>
                            <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-[105px]">
                              <div className="h-[62px] relative shrink-0 w-full">
                                <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[89px] whitespace-pre-wrap">
                                  Familiarity with
                                  <br aria-hidden />
                                  {`Screen - based `}
                                  <br aria-hidden />
                                  interaction.
                                </p>
                              </div>
                              <div className="h-[62px] relative shrink-0 w-full">
                                <div className="absolute bg-[#fdfef9] h-[62px] left-0 rounded-[8px] top-0 w-[105px]" />
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[89px]">
                                  Need for predictable routines.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-[#ffd7f5] h-[251px] left-[433px] overflow-clip rounded-[16px] top-0 w-[575px]">
                          <p className="[word-break:break-word] absolute font-['Fustat:SemiBold'] font-semibold leading-[normal] left-[27px] text-[#6c0751] text-[16px] top-[23.5px] tracking-[0.02em] w-[214px]">
                            Solution should have:
                          </p>
                          <div className="absolute flex h-[33.696px] items-center justify-center left-[25.05px] top-[63.65px] w-[68.894px]">
                            <div className="flex-none rotate-[4.08deg]">
                              <div className="bg-white h-[29px] relative rounded-[8px] w-[67px]">
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[calc(50%-25.5px)] text-[#6c0751] text-[10px] top-[7px] w-[51px]">
                                  Child View.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-white h-[61px] left-[100px] rounded-[8px] top-[56px] w-[112px]">
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[89px]">
                              Being able to input child’s current feelings.
                            </p>
                          </div>
                          <div className="absolute flex h-[71.005px] items-center justify-center left-[215.44px] top-[108px] w-[117.118px]">
                            <div className="flex-none rotate-[-5.26deg]">
                              <div className="bg-white h-[61px] relative rounded-[8px] w-[112px]">
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[89px]">
                                  Ability to speak and show written responses.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-white h-[42px] left-[339px] rounded-[8px] top-[105px] w-[104px]">
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[89px]">
                              Deliberate Time Out feature.
                            </p>
                          </div>
                          <div className="absolute flex h-[68.464px] items-center justify-center left-[446.66px] top-[102.77px] w-[106.686px]">
                            <div className="flex-none rotate-[-2.49deg]">
                              <div className="bg-white h-[64px] relative rounded-[8px] w-[104px]">
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[97px]">
                                  Parent Dashboard to better understand the child.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-white h-[29px] left-[27px] rounded-[8px] top-[185px] w-[104px]">
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[97px]">
                              Parent View.
                            </p>
                          </div>
                          <div className="absolute flex h-[34.104px] items-center justify-center left-[141.83px] top-[185.45px] w-[408.331px]">
                            <div className="flex-none rotate-[0.72deg]">
                              <div className="bg-white h-[29px] relative rounded-[8px] w-[408px]">
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] whitespace-nowrap">
                                  Customization of the “friend” character based on child’s interest and needs.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex h-[44.968px] items-center justify-center left-[220.46px] top-[57.52px] w-[113.079px]">
                            <div className="flex-none rotate-[-1.53deg]">
                              <div className="bg-white h-[42px] relative rounded-[8px] w-[112px]">
                                <div className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[0] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[89px] whitespace-pre-wrap">
                                  <p className="leading-[normal] mb-0">{`Multiple inputs  `}</p>
                                  <p className="leading-[normal]">(speech, text, etc.)</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-white h-[42px] left-[27px] rounded-[8px] top-[134px] w-[185px]">
                            <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[169px]">
                              Ability to loop in the child’s daily schedule.
                            </p>
                          </div>
                          <div className="absolute flex h-[49.252px] items-center justify-center left-[341px] top-[50px] w-[162.738px]">
                            <div className="flex-none rotate-[2.6deg]">
                              <div className="bg-white h-[42px] relative rounded-[8px] w-[161px]">
                                <p className="[word-break:break-word] absolute font-['Fustat:Medium'] font-medium leading-[normal] left-[7px] text-[#6c0751] text-[10px] top-[7px] w-[147px]">
                                  Ability to interpret child’s needs based on conversation.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-[#ffd7f5] h-[205px] left-0 overflow-clip rounded-[16px] top-[169px] w-[421px]">
                          <div className="-translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col gap-[17px] items-start left-[27px] text-[#6c0751] top-1/2 w-[370px]">
                            <p className="font-['Fustat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[16px] tracking-[0.02em] w-[191px]">{`Design Constraints & Limitations:`}</p>
                            <ul className="block font-['Fustat:Regular'] font-normal leading-[0] list-disc min-w-full relative shrink-0 text-[10px] w-[min-content]">
                              <li className="leading-[16px] mb-0 ms-[15px] whitespace-pre-wrap">
                                <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold">Interaction Speed:</span>
                                {` Must work quickly during crisis moments      `}
                              </li>
                              <li className="leading-[16px] mb-0 ms-[15px]">
                                <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold">Child Autonomy:</span>
                                {` Cannot overload or pressure child to communicate`}
                              </li>
                              <li className="leading-[16px] mb-0 ms-[15px]">
                                <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold">Parent Stress:</span>
                                {` Parents may panic and ignore complex tools`}
                              </li>
                              <li className="leading-[16px] mb-0 ms-[15px] whitespace-pre-wrap">
                                <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold">Cultural Context:</span>
                                {` Scalability in Indian context, cultural stigma considerations    `}
                              </li>
                              <li className="leading-[16px] mb-0 ms-[15px]">
                                <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold">Age Range:</span>
                                {` Must be appropriate for 8-16 years with varying needs`}
                              </li>
                              <li className="leading-[16px] ms-[15px]">
                                <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold">Environment Flexibility:</span>
                                {` Works in unpredictable public environments`}
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="absolute bg-[#e3f992] h-[111px] left-[433px] overflow-clip rounded-[16px] top-[263px] w-[572px]">
                          <div className="-translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col gap-[8px] items-start left-[33px] text-[#045500] top-[calc(50%-0.15px)]">
                            <p className="font-['Fustat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[16px] tracking-[0.02em] w-full">
                              The Intervention Opportunities:
                            </p>
                            <ol className="block font-['Fustat:Bold'] font-bold leading-[0] list-decimal relative shrink-0 text-[10px] w-full" start={1}>
                              <li className="leading-[16px] mb-0 ms-[15px]">
                                {`Before the journey: `}
                                <span className="[word-break:break-word] font-['Fustat:Regular'] font-normal">Familiarising Vicky with the upcoming experience.</span>
                              </li>
                              <li className="leading-[16px] mb-0 ms-[15px]">
                                {`During overwhelm: `}
                                <span className="[word-break:break-word] font-['Fustat:Regular'] font-normal">Providing an alternative way to express discomfort.</span>
                              </li>
                              <li className="leading-[16px] ms-[15px]">
                                {`After the situation: `}
                                <span className="[word-break:break-word] font-['Fustat:Regular'] font-normal">Helping the caregiver reflect on possible triggers and responses.</span>
                              </li>
                            </ol>
                          </div>
                        </div>
                      </div>
                      <div className="absolute flex h-[64.499px] items-center justify-center left-[1031.5px] top-[795.85px] w-[59.28px]">
                        <div className="flex-none rotate-[13.18deg]">
                          <div className="h-[55px] relative w-[48px]">
                            <div className="absolute contents left-[1.67px] top-[19.29px]">
                              <div className="absolute inset-[19.29px_1.17px_1px_1.67px]">
                                <div className="absolute inset-[-2.01%_-1.55%]">
                                  <Image className="block max-w-none size-full" alt="" src={imgGroup2147203038} />
                                </div>
                              </div>
                              <div className="absolute bottom-[17.09px] right-[18.96px] top-[32.32px] w-[11.537px]">
                                <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup2147203028} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ZoomArtwork><div className="absolute bottom-[11.67px] content-stretch flex gap-[8px] items-center right-[15.73px]">
                      <ZoomButton className="content-stretch flex h-[38px] items-center justify-center pb-[13.5px] pt-[12.5px] px-[2px] relative shrink-0 bg-[#121212]/80 rounded px-2" kind="reset">
                        <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-white text-[12px] text-center tracking-[0.4px] uppercase whitespace-nowrap">
                          <p className="[text-underline-position:from-font] decoration-[1px] decoration-solid leading-[12px] underline">Reset</p>
                        </div>
                      </ZoomButton>
                      <ZoomButton className="bg-white content-stretch flex items-center justify-center opacity-35 relative shrink-0 size-[38px]" kind="out">
                        <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                          <p className="leading-[24px]">-</p>
                        </div>
                      </ZoomButton>
                      <div className="bg-[#f2f2f2eb] border border-[#0a0a0a29] border-dashed content-stretch flex h-[38px] items-center justify-center pb-[12.5px] pt-[11.5px] relative shrink-0 w-[58px]">
                        <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center tracking-[0.4px] whitespace-nowrap">
                          <ZoomValue className="leading-[12px]" />
                        </div>
                      </div>
                      <ZoomButton className="bg-white content-stretch flex items-center justify-center relative shrink-0 size-[38px]" kind="in">
                        <div className="[word-break:break-word] flex flex-col font-['Fragment_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                          <p className="leading-[24px]">+</p>
                        </div>
                      </ZoomButton>
                    </div></div></Carousel>
                  <div className="absolute bg-white left-[1218.5px] size-[12px] top-[0.85px]" />
                  <div className="absolute bg-white left-[1217.5px] size-[12px] top-[1094.85px]" />
                  <div className="absolute bg-white left-[1.5px] size-[12px] top-[-0.15px]" />
                  <div className="absolute bg-white left-[-0.5px] size-[12px] top-[1094.85px]" />
                </div>
              </div>
</>) }

function MimoSolutionShowcase({ compact = false }: { compact?: boolean } = {}) { return (
              <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1215px]">
                <div className="content-stretch flex flex-col gap-[94px] h-[941px] items-center relative shrink-0 w-full">
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Fustat:Regular'] font-normal gap-[17px] items-center justify-center leading-[0] relative shrink-0 text-center w-full">
                    <p className="min-w-full relative shrink-0 text-[0px] text-white w-[min-content]">
                      <span className="leading-[normal] text-[36px]">{`Introducing `}</span>
                      <span className="leading-[normal] text-[#92f9c8] text-[36px]">Mimo</span>
                    </p>
                    <p className="relative shrink-0 text-[#dbdbdb] text-[16px] w-[893px]">
                      <span className="leading-[normal]">{`Mimo is a `}</span>
                      <span className="leading-[normal] text-[#92f9c8]">conversational support companion</span>
                      <span className="leading-[normal]">{` designed to help autistic children `}</span>
                      <span className="leading-[normal] text-[#92f9c8]">express distress</span>
                      <span className="leading-[normal]">{` and caregivers better `}</span>
                      <span className="leading-[normal] text-[#92f9c8]">understand their needs</span>
                      <span className="leading-[normal]">{`. By combining safe expression, predictable interactions and shared understanding, it brings `}</span>
                      <span className="leading-[normal] text-[#92f9c8]">emotional support</span>
                      <span className="leading-[normal]">{` and `}</span>
                      <span className="leading-[normal] text-[#92f9c8]">guided communication</span>
                      <span className="leading-[normal]">{` into one accessible system, supporting both children and caregivers without the complexity of physical hardware.`}</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[690px] items-end relative shrink-0 w-[923px]">
                    <div className="h-[639px] relative shrink-0 w-[913px]">
                      <div className="absolute inset-0 pointer-events-none" aria-hidden>
                        <div className="absolute inset-0 overflow-hidden">
                          <Image className="absolute h-[129.9%] left-0 max-w-none top-0 w-full" alt="" src={imgImage80} />
                        </div>
                        <div className="absolute bg-gradient-to-b from-[#12121200] inset-0 to-[#12121266] to-[109.55%]" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[90px] items-center overflow-clip px-[37px] py-[80px] relative shrink-0 w-full">
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Fustat:Regular'] font-normal gap-[17px] items-center justify-center leading-[normal] relative shrink-0 text-center">
                    <p className="min-w-full relative shrink-0 text-[22px] text-white w-[min-content]">{`Design Constraints & Considerations`}</p>
                    <p className="relative shrink-0 text-[#dbdbdb] text-[16px] w-[980px]">
                      Designing for moments of distress meant considering not only what could help, but also what might unintentionally make the experience harder. These considerations shaped the boundaries of the interaction, keeping both the child’s experience and the caregiver’s needs in focus.
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[29px] items-center justify-center relative shrink-0">
                    <div className="h-[193px] relative shrink-0 w-[175px]">
                      <div className="absolute border border-[#d9d9d9] border-solid h-[193px] left-0 overflow-clip rounded-[10px] top-0 w-[175px]">
                        <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" alt="" src={imgFrame1000011756} />
                        <div className="absolute flex h-[150px] items-center justify-center left-[-11px] top-[-1px] w-[195px]">
                          <div className="-scale-y-100 flex-none rotate-180">
                            <div className="h-[150px] relative w-[195px]">
                              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage64} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-white border border-[#d9d9d9] border-solid h-[54px] left-0 overflow-clip rounded-bl-[10px] rounded-br-[10px] top-[139px] w-[175px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute contents font-['Fustat:Regular'] font-normal leading-[normal] left-[calc(50%-22.5px)] top-1/2 whitespace-nowrap">
                          <p className="absolute left-[calc(50%-72.5px)] text-[#0a0a0a] text-[12px] top-[calc(50%-17px)]">
                            Cognitive overload
                          </p>
                          <p className="absolute left-[calc(50%-72.5px)] text-[#9a9a9a] text-[10px] top-[calc(50%+3px)]">
                            01
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="h-[193px] relative shrink-0 w-[175px]">
                      <div className="absolute border border-[#d9d9d9] border-solid h-[193px] left-0 overflow-clip rounded-[10px] top-0 w-[175px]">
                        <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" alt="" src={imgFrame1000011756} />
                        <div className="absolute left-[-4px] size-[182px] top-[-24px]">
                          <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage68} />
                        </div>
                      </div>
                      <div className="absolute bg-white border border-[#d9d9d9] border-solid h-[54px] left-0 overflow-clip rounded-bl-[10px] rounded-br-[10px] top-[139px] w-[175px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute contents font-['Fustat:Regular'] font-normal leading-[normal] left-[calc(50%-4px)] top-1/2 whitespace-nowrap">
                          <p className="absolute left-[calc(50%-72.5px)] text-[#0a0a0a] text-[12px] top-[calc(50%-17px)]">
                            Communication pressure
                          </p>
                          <p className="absolute left-[calc(50%-72.5px)] text-[#9a9a9a] text-[10px] top-[calc(50%+3px)]">
                            02
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="h-[193px] relative shrink-0 w-[175px]">
                      <div className="absolute border border-[#d9d9d9] border-solid h-[193px] left-0 overflow-clip rounded-[10px] top-0 w-[175px]">
                        <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" alt="" src={imgFrame1000011756} />
                        <div className="-translate-x-1/2 absolute h-[152px] left-1/2 top-[-4px] w-[175px]">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <Image className="absolute h-full left-[-22.92%] max-w-none top-0 w-[154.41%]" alt="" src={imgImage69} />
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-white border border-[#d9d9d9] border-solid h-[54px] left-0 overflow-clip rounded-bl-[10px] rounded-br-[10px] top-[139px] w-[175px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute contents font-['Fustat:Regular'] font-normal leading-[normal] left-[calc(50%-33px)] top-1/2 whitespace-nowrap">
                          <p className="absolute left-[calc(50%-75.5px)] text-[#0a0a0a] text-[12px] top-[calc(50%-17px)]">
                            Caregiver stress
                          </p>
                          <p className="absolute left-[calc(50%-75.5px)] text-[#9a9a9a] text-[10px] top-[calc(50%+3px)]">
                            03
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="h-[193px] relative shrink-0 w-[175px]">
                      <div className="absolute border border-[#d9d9d9] border-solid h-[193px] left-0 overflow-clip rounded-[10px] top-0 w-[175px]">
                        <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" alt="" src={imgFrame1000011756} />
                        <div className="absolute h-[228px] left-[-4px] top-[-19px] w-[182px]">
                          <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage70} />
                        </div>
                      </div>
                      <div className="absolute bg-white border border-[#d9d9d9] border-solid h-[54px] left-0 overflow-clip rounded-bl-[10px] rounded-br-[10px] top-[139px] w-[175px]">
                        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute contents font-['Fustat:Regular'] font-normal leading-[normal] left-1/2 top-1/2 whitespace-nowrap">
                          <p className="absolute left-[calc(50%-76.5px)] text-[#0a0a0a] text-[12px] top-[calc(50%-17px)]">
                            Unpredictable environments
                          </p>
                          <p className="absolute left-[calc(50%-76.5px)] text-[#9a9a9a] text-[10px] top-[calc(50%+3px)]">
                            04
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-[49px] relative shrink-0 w-[81px]" />
                  <FailureMotionRow className="content-stretch flex gap-[24px] h-[468px] items-center justify-center relative shrink-0">
                    <div className="bg-[#f9f9f9] content-stretch flex flex-col h-[468px] items-start overflow-clip pb-[339.61px] pt-[37px] px-[38px] relative rounded-[16px] shrink-0 w-[467px]">
                      <div className="content-stretch flex flex-col gap-[11.295px] items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col h-[29px] items-start relative shrink-0 w-[86px]">
                          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                            <div className="content-stretch flex flex-col items-center pb-[0.66px] relative shrink-0 w-full">
                              <div className="[word-break:break-word] flex flex-col font-['DM_Sans:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#161515] text-[18px] text-center tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
                                <p className="leading-[27.66px]">Cognitive Overload</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Light'] font-light justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] w-full">
                              <p className="leading-[16.797px]">Children may struggle to process multiple questions during moments of distress. Interactions should remain simple and predictable, allowing children to engage without additional pressure.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border border-[#d9d9d9] border-solid inset-0 rounded-[16px] pointer-events-none" />
                      <div className="-translate-x-1/2 absolute bottom-[68.79px] h-[165.36px] left-1/2 opacity-100 w-[373px]">
                        <div data-failure-motion="overload" className="-translate-x-1/2 -translate-y-1/2 absolute h-[169px] left-1/2 top-[calc(50%-32.97px)] w-[383px]">
                          <div className="absolute inset-0 pointer-events-none" aria-hidden>
                            <div className="absolute inset-0 opacity-90 overflow-hidden">
                              <Image className="absolute h-[97.04%] left-[-0.06%] max-w-none top-[2.96%] w-[100.11%]" alt="" src={imgImage74} />
                            </div>
                            <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(179.87352622786327deg, rgba(249, 249, 249, 0) 0.24888%, rgba(249, 249, 249, 0.8) 133.61%)" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#f9f9f9] content-stretch flex flex-col h-[468px] items-start justify-end p-[38px] relative rounded-[16px] shrink-0 w-[649px]">
                      <div className="content-stretch flex flex-col gap-[11.295px] items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col h-[29px] items-start relative shrink-0 w-[86px]">
                          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                            <div className="content-stretch flex flex-col items-center pb-[0.66px] relative shrink-0 w-full">
                              <div className="[word-break:break-word] flex flex-col font-['Fustat:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#161515] text-[18px] text-center tracking-[-0.36px] whitespace-nowrap">
                                <p className="leading-[27.66px]">Communication Pressure</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Light'] font-light justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] w-full">
                              <p className="leading-[16.797px]">Verbal expression can become difficult during shutdowns or emotional overwhelm. Multiple input methods, including visuals, voice and text, can offer alternative ways to communicate.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border border-[#d9d9d9] border-solid inset-0 rounded-[16px] pointer-events-none" />
                      <div data-failure-motion="input-back" className="absolute h-[309.97px] left-[378px] opacity-99 top-[-33.67px] w-[145px]">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <Image className="absolute left-0 max-w-none size-full top-0" alt="" src={imgIPhone13142123} />
                        </div>
                      </div>
                      <div data-failure-motion="input-middle" className="absolute h-[361.72px] left-[271px] opacity-99 top-[-65px] w-[174px]">
                        <div className="absolute inset-[0_0_-7.28px_-3px] overflow-clip">
                          <div className="absolute h-[348px] left-[7px] top-[8px] w-[165px]">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <Image className="absolute h-full left-[-4.24%] max-w-none top-0 w-[105.45%]" alt="" src={imgImage76} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div data-failure-motion="input-front" className="absolute drop-shadow-[0px_4px_2px_#00000040] h-[428px] left-[122px] top-[-117px] w-[217px]">
                        <div className="absolute inset-[0_0_0.19px_0] overflow-clip">
                          <div className="absolute h-[415px] left-[11px] top-[6px] w-[191px]">
                            <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage75} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </FailureMotionRow>
                  <FailureMotionRow className="content-stretch flex gap-[20px] h-[468px] items-center justify-center overflow-clip relative shrink-0">
                    <div className="bg-[#f9f9f9] content-stretch flex flex-col h-[468px] items-start overflow-clip pb-[339.61px] pt-[37px] px-[38px] relative rounded-[16px] shrink-0 w-[649px]">
                      <div className="content-stretch flex flex-col gap-[11.295px] items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col h-[29px] items-start relative shrink-0 w-[86px]">
                          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                            <div className="content-stretch flex flex-col items-center pb-[0.66px] relative shrink-0 w-full">
                              <div className="[word-break:break-word] flex flex-col font-['Fustat:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#161515] text-[18px] text-center tracking-[-0.36px] whitespace-nowrap">
                                <p className="leading-[27.66px]">Caregiver Stress</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[311px]">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Light'] font-light justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] w-[318px]">
                              <p className="leading-[16.797px]">Parents may feel unsure how to respond when a child becomes distressed. Essential guidance should be easy to access, helping caregivers understand possible needs and consider appropriate responses.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border border-[#d9d9d9] border-solid inset-0 rounded-[16px] pointer-events-none" />
                      <div data-failure-motion="care-top" className="absolute h-[367px] left-[363px] top-px w-[248px]">
                        <div className="-translate-y-1/2 absolute aspect-[248/367] left-0 right-0 top-[calc(50%-3px)]">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <Image className="absolute h-[118.05%] left-[6.51%] max-w-none top-[-45.35%] w-[87.34%]" alt="" src={imgM7QBQluTcQoGkzDEghStKn36UPng} />
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-[-9.99px] h-[303.31px] left-[51px] w-[274px]">
                        <div data-failure-motion="care-bottom" className="absolute inset-0 overflow-hidden pointer-events-none">
                          <Image className="absolute left-0 max-w-none size-full top-0" alt="" src={imgGroup1000011742} />
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#f9f9f9] content-stretch flex flex-col h-[468px] items-start justify-end overflow-clip p-[38px] relative rounded-[16px] shrink-0 w-[467px]">
                      <div className="-translate-x-1/2 absolute h-[325.31px] left-1/2 top-0 w-[355px]">
                        <div className="-translate-x-1/2 absolute bottom-0 left-1/2 overflow-clip top-0 w-[355px]">
                          <div className="absolute inset-[-43px_0_-43.69px_0] overflow-clip">
                            <div data-failure-motion="environment" className="-translate-x-1/2 absolute h-[318px] left-[calc(50%+0.5px)] top-[42px] w-[270px]">
                              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                <Image className="absolute h-[170.13%] left-[-0.09%] max-w-none top-[-70.13%] w-[100.19%]" alt="" src={imgImage81} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[11.295px] items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col h-[29px] items-start relative shrink-0 w-[86px]">
                          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                            <div className="content-stretch flex flex-col items-center pb-[0.66px] relative shrink-0 w-full">
                              <div className="[word-break:break-word] flex flex-col font-['Fustat:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#161515] text-[18px] text-center tracking-[-0.36px] whitespace-nowrap">
                                <p className="leading-[27.66px]">Unpredictable Environments</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Light'] font-light justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] w-full">
                              <p className="leading-[16.797px]">Stressful situations can arise during travel, transitions or everyday activities outside the home. The solution should be portable, adaptable and practical across different environments.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </FailureMotionRow>
                </div>
                <div className="h-[12px] relative shrink-0 w-[81px]" />
{!compact && (<>                <p className="[word-break:break-word] font-['Fustat:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#dbdbdb] text-[24px] w-[min-content]">
                  Flows:
                </p>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1215px]">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
                    <div className="h-[865.97px] overflow-clip relative shrink-0 w-full">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <Image className="absolute left-0 max-w-none size-full top-0" alt="" src={img4Mltqg7MsYq9AktH83SMzGzpr8EMp4} />
                      </div>
                      <div className="absolute content-stretch flex flex-col items-start left-[-0.5px] max-h-[1088px] overflow-clip top-[14.34px] w-[1215px]">
                        <div className="bg-[#f2f2f2] content-stretch flex items-center min-h-[70px] px-[20px] py-[18px] relative shrink-0 w-full">
                          <div className="bg-[#f2f2f2db] border border-[#0a0a0a1f] border-dashed content-stretch flex flex-col items-start pb-[9.7px] pt-[9.5px] px-[12px] relative shrink-0">
                            <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#474d50] text-[12px] tracking-[0.4px] uppercase whitespace-nowrap">
                              <p className="leading-[19.2px]">use + / - to zoom, drag to pan</p>
                            </div>
                          </div>
                        </div>
                        <Carousel count={1}><div className="bg-[#f2f2f2] content-stretch flex flex-col h-[760px] items-start justify-center overflow-clip relative shrink-0 w-full">
                          <div className="flex-[1_0_0] min-h-px overflow-clip relative w-full min-h-full"><ZoomArtwork>
                            <div className="absolute h-[695px] left-[190px] top-[31.51px] w-[429px]">
                              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage82} />
                            </div>
                            <div className="absolute h-[296px] left-[44px] top-[75.51px] w-[129px]">
                              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage83} />
                            </div>
                            <div className="absolute h-[444px] left-[644px] top-[75.51px] w-[546px]">
                              <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage84} />
                            </div>
                          </ZoomArtwork></div>
                          <div className="absolute bottom-[16px] content-stretch flex gap-[8px] items-center right-[15.73px]">
                            <ZoomButton className="content-stretch flex h-[38px] items-center justify-center opacity-35 pb-[13.5px] pt-[12.5px] px-[2px] relative shrink-0" kind="reset">
                              <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center tracking-[0.4px] uppercase whitespace-nowrap">
                                <p className="[text-underline-position:from-font] decoration-[1px] decoration-solid leading-[12px] underline">Reset</p>
                              </div>
                            </ZoomButton>
                            <ZoomButton className="bg-white content-stretch flex items-center justify-center relative shrink-0 size-[38px]" kind="out">
                              <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                                <p className="leading-[24px]">-</p>
                              </div>
                            </ZoomButton>
                            <div className="bg-[#f2f2f2eb] border border-[#0a0a0a29] border-dashed content-stretch flex h-[38px] items-center justify-center pb-[12.5px] pt-[11.5px] relative shrink-0 w-[58px]">
                              <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center tracking-[0.4px] whitespace-nowrap">
                                <ZoomValue className="leading-[12px]" />
                              </div>
                            </div>
                            <ZoomButton className="bg-white content-stretch flex items-center justify-center relative shrink-0 size-[38px]" kind="in">
                              <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-center whitespace-nowrap">
                                <p className="leading-[24px]">+</p>
                              </div>
                            </ZoomButton>
                          </div>
                        </div></Carousel>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[24px] pt-[23.205px] px-[24px] relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] whitespace-nowrap">
                        <p className="font-['Fustat:Bold'] font-bold leading-[22.4px] mb-0 text-white whitespace-pre">Child Flow</p>
                        <p className="leading-[22.4px] mb-0 whitespace-pre">Maps how children check in, express distress and access support through interactions that adapt to their comfort and communication preferences.</p>
                        <p className="leading-[22.4px] mb-0 whitespace-pre">​</p>
                        <p className="font-['Fustat:Bold'] font-bold leading-[22.4px] mb-0 text-white whitespace-pre">Parent Flow</p>
                        <p className="leading-[22.4px] mb-0 whitespace-pre">Outlines how caregivers prepare for situations, access contextual insights and receive guidance to better understand and support their child.</p>
                        <p className="leading-[22.4px] mb-0 whitespace-pre">​</p>
                        <p className="font-['Fustat:Bold'] font-bold leading-[22.4px] mb-0 text-white whitespace-pre">Information Architecture</p>
                        <p className="leading-[22.4px] whitespace-pre">{`Organises Mimo's features and content into two connected experiences, keeping child interactions simple while making caregiver tools easier to navigate.`}</p>
                      </div>
                    </div>
                    <div className="absolute border-[#e3e3e3] border-solid border-t inset-0 pointer-events-none" />
                  </div>
                  <div className="absolute border border-[#e3e3e3] border-solid inset-0 pointer-events-none" />
                  <div className="absolute bg-white content-stretch flex h-[22px] items-center justify-center left-[18px] px-[8px] py-[3px] top-[-11px]">
                    <div className="h-[13.2px] relative shrink-0 w-[66.53px]">
                      <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]">
                        <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#25d1da] text-[11px] tracking-[0.66px] whitespace-nowrap">
                          <p className="leading-[13.2px]">FLOW.MAP</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border border-[#25d1da] border-solid h-[22px] left-0 top-0 w-[82.53px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                  <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                    <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                  </div>
                </div>
                <div className="h-[9px] relative shrink-0 w-[81px]" />
                <p className="[word-break:break-word] font-['Fustat:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#dbdbdb] text-[24px] w-[min-content]">
                  Wireframes:
                </p>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="aspect-[4096/1977] relative rounded-[34px] shrink-0 w-full">
                    <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[34px] size-full" alt="" src={imgImage85} />
                  </div>
                </div>
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none">
                    <div className="h-[46px] relative w-[81px]" />
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0 w-[1216px]">
                  <div className="h-[763px] relative shrink-0 w-[463px]">
                    <div className="absolute h-[732px] left-0 top-[31px] w-[463px]">
                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage89} />
                    </div>
                    <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] left-0 text-[24px] text-white top-[7px] tracking-[0.66px] whitespace-nowrap">
                      <p className="leading-[13.2px]">Moodboard:</p>
                    </div>
                  </div>
                  <div className="h-[763px] relative shrink-0 w-[463px]">
                    <div className="absolute h-[732px] left-0 top-[31px] w-[463px]">
                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage90} />
                    </div>
                    <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] left-0 text-[24px] text-white top-[7px] tracking-[0.66px] whitespace-nowrap">
                      <p className="leading-[13.2px]">Draftpad:</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none">
                    <div className="h-[46px] relative w-[81px]" />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Fustat:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#dbdbdb] text-[24px] w-[min-content]">
                  Visual Style:
                </p>
                <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[1215px]">
                  <div className="bg-white h-[876px] overflow-clip relative shrink-0 w-full">
                    <div className="[word-break:break-word] absolute bg-[#e3f992] content-stretch flex flex-col font-['Lexend:Light'] font-light gap-[14px] h-[546px] items-start leading-[0] left-[34px] pb-[28px] pl-[38px] pr-[77px] pt-[33px] rounded-[24px] text-[#47672f] top-[306px] tracking-[-0.32px] w-[534px]">
                      <div className="flex flex-col justify-center relative shrink-0 text-[24px] whitespace-nowrap">
                        <p className="leading-[19.2px]">Primary Typography</p>
                      </div>
                      <div className="flex flex-col h-[273px] justify-center relative shrink-0 text-[300px] w-[382px]">
                        <p className="leading-[19.2px]">Aa</p>
                      </div>
                      <div className="flex flex-col h-[40px] justify-center relative shrink-0 text-[40px] w-[134px]">
                        <p className="leading-[19.2px]">Lexend</p>
                      </div>
                      <div className="flex flex-col justify-center relative shrink-0 text-[24px] whitespace-nowrap">
                        <p className="leading-[30px] mb-0">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                        <p className="leading-[30px] mb-0">abcdefghijklmnopqrstuvwxyz</p>
                        <p className="leading-[30px]">{`1234567890!@#$%^&*()_+`}</p>
                      </div>
                    </div>
                    <div className="absolute bg-[#f5f6f2] gap-x-[16px] gap-y-[12px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(4,minmax(0,1fr))] h-[268px] left-[802px] p-[32px] rounded-[24px] top-[325px] w-[388px]">
                      <div className="bg-[#47672f] border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-dashed border-white content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap">
                            #47672F
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#f1f5e3] border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-[#47672f] border-dashed content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[#47672f] text-[12px] whitespace-nowrap">
                            #F1F5E3
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#e4f0c1] border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-[#47672f] border-dashed content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[#47672f] text-[12px] whitespace-nowrap">
                            #E4F0C1
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#4a5565] border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-dashed border-white content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap">
                            #4A5565
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#242424] border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-dashed border-white content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap">
                            #242424
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#bf1010] border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-dashed border-white content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap">
                            #BF1010
                          </p>
                        </div>
                      </div>
                      <div className="bg-white border border-[#d3d3d3] border-solid justify-self-stretch overflow-clip relative rounded-[12px] self-stretch shrink-0">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-[#242424] border-dashed content-stretch flex items-center justify-center left-1/2 px-[4px] py-[3px] rounded-[6px] top-[calc(50%-0.5px)]">
                          <p className="[word-break:break-word] font-['Lexend:ExtraLight'] font-extralight leading-[normal] relative shrink-0 text-[#242424] text-[12px] whitespace-nowrap">
                            #FFFFFF
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Light'] font-light justify-center justify-self-stretch leading-[0] not-italic relative self-stretch shrink-0 text-[#47672f] text-[16px] text-right tracking-[-0.32px]">
                        <p className="leading-[20px] mb-0">Green Teddy</p>
                        <p className="leading-[20px]">Theme</p>
                      </div>
                    </div>
                    <div className="absolute bg-[#f5f6f2] h-[244px] left-[577px] rounded-[24px] top-[608px] w-[613px]">
                      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute font-['Inter:Light'] font-light gap-y-[11px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[___minmax(0,1fr)_minmax(0,1fr)_minmax(0,3fr)] h-[192px] leading-[0] left-[calc(50%+0.5px)] not-italic text-[#47672f] text-right top-1/2 w-[568px]">
                        <div className="col-1 flex flex-col justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[16px] tracking-[-0.32px]">
                          <p className="leading-[20px]">Secondary Typography</p>
                        </div>
                        <div className="col-1 flex flex-col justify-center justify-self-stretch relative row-2 self-stretch shrink-0 text-[80px] tracking-[-0.32px]">
                          <p className="leading-[20px]">Aa</p>
                        </div>
                        <div className="col-1 flex flex-col justify-center justify-self-stretch relative row-3 self-stretch shrink-0 text-[16px] tracking-[1px]">
                          <p className="leading-[20px] mb-0">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                          <p className="leading-[20px] mb-0">abcdefghijklmnopqrstuvwxyz</p>
                          <p className="leading-[20px]">{`1234567890!@#$%^&*()_+`}</p>
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] absolute bg-[#f5f6f2] content-stretch flex flex-col gap-[25px] h-[226px] items-center justify-center left-[800px] px-[28px] rounded-[24px] text-[#47672f] text-right top-[88px] w-[390px] whitespace-pre-wrap">
                      <p className="font-['Lexend:Medium'] font-medium leading-[normal] relative shrink-0 text-[17px] w-full">{`Heading 1  ·  24 / 32   ·   Lexend Medium`}</p>
                      <p className="font-['Lexend:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] w-full">
                        <span className="leading-[normal]">{`Heading `}</span>
                        <span className="leading-[normal]">2</span>
                        <span className="leading-[normal]">{`  ·  `}</span>
                        <span className="leading-[normal]">{`20 / 30   ·   Lexend Regular`}</span>
                      </p>
                      <p className="font-['Lexend:Light'] font-light leading-[0] relative shrink-0 text-[15px] w-full">
                        <span className="leading-[normal]">Body</span>
                        <span className="leading-[normal]">{`  ·  `}</span>
                        <span className="leading-[normal]">{`14 / 20   ·   Lexend Light`}</span>
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[14px] w-full">
                        <span className="leading-[normal]">Label</span>
                        <span className="leading-[normal]">{`  ·  `}</span>
                        <span className="leading-[normal]">{`14 / 20   ·   Inter Medium`}</span>
                      </p>
                    </div>
                    <div className="absolute border-[#47672f] border-[0.169px] border-solid h-[226.127px] left-[583px] rounded-[15px] shadow-[1.348px_5.729px_8.425px_0px_#47672f33] top-[361px] w-[204.222px]">
                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" alt="" src={imgNaturesSongPlayerReference} />
                    </div>
                    <div className="absolute bg-[#f5f6f2] content-stretch flex flex-col gap-[9px] h-[109px] items-center justify-center left-[583px] rounded-[24px] top-[238px] w-[204px]">
                      <p className="[word-break:break-word] font-['Lexend:Light'] font-light leading-[normal] relative shrink-0 text-[#47672f] text-[13px] whitespace-nowrap">
                        Chat inputs
                      </p>
                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[164px]">
                        <div className="bg-white border-[#64b12966] border-[0.62px] border-solid content-stretch flex items-center justify-center px-[10.54px] py-[0.62px] relative rounded-[13869152px] shrink-0 size-[47.12px]">
                          <div className="relative shrink-0 size-[18.6px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgIcon1} />
                          </div>
                        </div>
                        <div className="bg-white border-[#64b12966] border-[0.62px] border-solid content-stretch flex items-center justify-center px-[10.54px] py-[0.62px] relative rounded-[13869152px] shrink-0 size-[55.8px]">
                          <div className="relative shrink-0 size-[21.08px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgIcon2} />
                          </div>
                        </div>
                        <div className="bg-white border-[#b0c49e] border-[0.7px] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 size-[47px]">
                          <div className="overflow-clip relative shrink-0 size-[21px]">
                            <div className="absolute left-0 size-[21px] top-0">
                              <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame5} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#f5f6f2] content-stretch flex flex-col gap-[7px] h-[152px] items-center justify-center left-[34px] px-[11px] rounded-[24px] top-[142px] w-[149px]">
                      <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#47672f] text-[13px] whitespace-nowrap">
                        Listening
                      </p>
                      <MimoChatListeningFeedback className="bg-white content-stretch flex flex-col gap-[8px] h-[103px] items-center justify-center p-[8px] relative rounded-[14px] shrink-0 w-full" />
                    </div>
                    <div className="absolute bg-[#f5f6f2] content-stretch flex flex-col h-[278px] items-center justify-center left-[197px] rounded-[24px] top-[16px] w-[317px]">
                      <div className="content-stretch flex flex-col gap-[6px] h-[259px] items-start relative shrink-0 w-[277px]">
                        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[normal] not-italic relative shrink-0 text-[#47672f] text-[13px] whitespace-nowrap">
                          Mood trend
                        </p>
                        <div className="bg-white content-stretch flex items-start p-[7px] relative rounded-[14px] shrink-0">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                            <div className="col-1 content-stretch flex flex-col h-[174.72px] items-start justify-between ml-0 mt-0 relative row-1 w-[21.426px]">
                              <div className="h-[21.84px] relative shrink-0 w-[21.426px]">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[21.84px] left-0 not-italic text-[#0a0a0a] text-[15.6px] top-[-1.04px] whitespace-nowrap">
                                    😃
                                  </p>
                                </div>
                              </div>
                              <div className="h-[21.84px] relative shrink-0 w-[21.426px]">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[21.84px] left-0 not-italic text-[#0a0a0a] text-[15.6px] top-[-1.04px] whitespace-nowrap">
                                    🙂
                                  </p>
                                </div>
                              </div>
                              <div className="h-[21.84px] relative shrink-0 w-[21.426px]">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[21.84px] left-0 not-italic text-[#0a0a0a] text-[15.6px] top-[-1.04px] whitespace-nowrap">
                                    😐
                                  </p>
                                </div>
                              </div>
                              <div className="h-[21.84px] relative shrink-0 w-[21.426px]">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[21.84px] left-0 not-italic text-[#0a0a0a] text-[15.6px] top-[-1.04px] whitespace-nowrap">
                                    😕
                                  </p>
                                </div>
                              </div>
                              <div className="h-[21.84px] relative shrink-0 w-[21.426px]">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[21.84px] left-0 not-italic text-[#0a0a0a] text-[15.6px] top-[-1.04px] whitespace-nowrap">
                                    ☹️
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="col-1 h-[218.4px] ml-[24.96px] mt-0 overflow-x-auto overflow-y-clip relative row-1 w-[236.34px]">
                              <div className="absolute h-[218.4px] left-0 top-0 w-[236.34px]">
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[6.3px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[29.78px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[53.25px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[76.73px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[100.2px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[144.76px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[189.32px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[123.68px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[168.24px] top-0 w-[0.78px]" />
                                <div className="absolute bg-[#e5e7eb] h-[199.68px] left-[212.79px] top-0 w-[0.78px]" />
                                <div className="absolute inset-[14.64%_10%_16.43%_3.03%]">
                                  <div className="absolute inset-[-0.4%_-0.17%_-0.47%_-0.18%]">
                                    <Image className="block max-w-none size-full" alt="" src={imgVector} />
                                  </div>
                                </div>
                                <div className="absolute h-[12.168px] left-[0.09%] right-[94.76%] top-[25.9px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup14} />
                                </div>
                                <div className="absolute h-[12.168px] left-[30.11%] right-[64.74%] top-[80.5px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup15} />
                                </div>
                                <div className="absolute h-[12.168px] left-[59.22%] right-[35.63%] top-[175.66px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={img35} />
                                </div>
                                <div className="absolute h-[12.168px] left-[87.61%] right-[7.25%] top-[114.82px]">
                                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgGroup17} />
                                </div>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[4.4px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  9am
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[26.26px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  10am
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[52.56px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  11am
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[78.15px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  12pm
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[103.15px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  1pm
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[123.08px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  2pm
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[144.65px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  3pm
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[167.37px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  4pm
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[190.59px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  5pm
                                </p>
                                <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[12.48px] left-[213.81px] text-[#4a5565] text-[8.2px] top-[203.4px] whitespace-nowrap">
                                  6pm
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#e3f992] h-[114px] left-[34px] rounded-[24px] top-[16px] w-[149px]" />
                    <div className="absolute bg-[#f5f6f2] h-[55px] left-[528px] overflow-clip rounded-[24px] top-[21px] w-[662px]">
                      <p className="[word-break:break-word] absolute font-['Lexend:Light'] font-light leading-[normal] left-[28px] text-[#47672f] text-[13px] top-[calc(50%-9.5px)] whitespace-nowrap">
                        Iconography
                      </p>
                    </div>
                    <div className="absolute bg-[#e3f992] h-[131px] left-[528px] rounded-[24px] top-[93px] w-[259px]" />
                    <div className="absolute content-stretch flex gap-[13px] h-[30px] items-center left-[670px] top-[33px] w-[488px]">
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="relative shrink-0 size-[26.4px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgHomeIcon} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="overflow-clip relative shrink-0 size-[26.4px]">
                            <div className="-translate-y-1/2 absolute aspect-[24/24] left-0 overflow-clip right-0 top-1/2">
                              <div className="absolute inset-[16.66%_54.17%_16.65%_8.33%]">
                                <div className="absolute inset-[-5%_-8.89%]">
                                  <Image className="block max-w-none size-full" alt="" src={imgVector1} />
                                </div>
                              </div>
                              <div className="absolute inset-[37.5%_8.33%_37.5%_66.67%]">
                                <div className="absolute inset-[-13.33%]">
                                  <Image className="block max-w-none size-full" alt="" src={imgVector2} />
                                </div>
                              </div>
                              <div className="absolute inset-[37.5%_8.33%_37.5%_66.67%]">
                                <div className="absolute inset-[-13.33%]">
                                  <Image className="block max-w-none size-full" alt="" src={imgVector3} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="relative shrink-0 size-[26.4px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgEmotionIcon} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="relative shrink-0 size-[29.92px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgMicIcon} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="overflow-clip relative shrink-0 size-[26.4px]">
                            <div className="absolute left-0 size-[26.4px] top-0">
                              <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame6} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="relative shrink-0 size-[28.16px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgChatIcon} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="content-stretch flex h-[37px] items-center justify-center relative shrink-0 w-[46px]">
                          <div className="relative shrink-0 size-[28.16px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgThemeIcon} />
                          </div>
                        </div>
                      </div>
                      <div className="h-[30px] relative shrink-0 w-[29px]">
                        <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgFrame7} />
                      </div>
                      <div className="h-full overflow-clip relative shrink-0 w-[30px]">
                        <div className="absolute inset-[8.33%_12.43%]">
                          <div className="absolute inset-[-3.76%_-4.17%]">
                            <Image className="block max-w-none size-full" alt="" src={imgVector4} />
                          </div>
                        </div>
                        <div className="absolute inset-[37.5%]">
                          <div className="absolute inset-[-12.53%]">
                            <Image className="block max-w-none size-full" alt="" src={imgVector5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Fustat:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#dbdbdb] text-[24px] w-[min-content]">
                  Final Screens:
                </p>
                <MainVisualLoop />
                <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-full">
                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[16px] items-center justify-center min-w-[320px] overflow-clip p-[28px] relative shrink-0 w-[579px]">
                      <div className="h-[59px] relative shrink-0 w-full" />
                      <div className="h-[504px] relative rounded-[16px] shrink-0 w-[231px]">
                        <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" alt="" src={imgFrame1000011827} />
                      </div>
                      <div className="content-stretch flex items-center justify-end relative shrink-0 w-full">
                        <a className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[10px] relative shrink-0 text-[#121212] [&_p]:text-[#121212]" href={imgFrame1000011827} target="_blank" rel="noreferrer">
                          <div className="h-[14.41px] relative shrink-0 w-[123.91px]">
                            <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]">
                              <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[0.4px] uppercase whitespace-nowrap">
                                <p className="leading-[14.4px]">Open full screen</p>
                              </div>
                            </div>
                          </div>
                          <div className="overflow-clip relative shrink-0 size-[14px]">
                            <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent3} />
                          </div>
                          <div className="absolute border border-[#e3e3e3] border-dashed inset-0 pointer-events-none" />
                        </a>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[17.205px] items-start justify-center min-w-px p-[28px] relative">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                            <p className="leading-[18px]">01/ Daily Overview</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">The parent dashboard brings together daily emotional summaries, potential concerns and upcoming events. It gives caregivers a clearer picture of how their child is doing and what may need attention.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border border-[#e3e3e3] border-solid inset-0 pointer-events-none" />
                    <div className="absolute bg-[#92f9c8] content-stretch flex h-[20px] items-center justify-center left-[18px] pb-[3.41px] pt-[2.39px] px-[8px] top-[-10px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                            <p className="leading-[13.2px]">LAYER 01</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                  </div>
                  <div className="content-stretch flex h-[761px] items-center relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col h-[752px] items-start justify-center overflow-clip relative shrink-0 w-[579px]">
                      <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[16px] h-[751px] items-center justify-center min-w-[320px] overflow-clip p-[28px] relative shrink-0 w-[579px]">
                        <div className="h-[41px] relative shrink-0 w-full" />
                        <div className="h-[504px] relative rounded-[16px] shrink-0 w-[231px]">
                          <Image className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" alt="" src={imgFrame1000011828} />
                        </div>
                        <div className="h-[34.41px] relative shrink-0 w-full" />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[17px] items-start justify-center p-[28px] relative shrink-0 w-[635.5px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                            <p className="leading-[18px]">02/ Event Preparation</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[579px]">
                            <p className="leading-[22.4px]">Caregivers can add upcoming events to give Mimo context about changes in routine. This allows the companion to introduce unfamiliar situations gradually and help children feel more prepared.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border border-[#e3e3e3] border-solid inset-[4.06px_-0.5px_4.94px_-0.5px] pointer-events-none" />
                    <div className="absolute bg-white content-stretch flex h-[22px] items-center justify-center left-[18px] px-[8px] py-[3px] top-[-11px]">
                      <div className="h-[13.2px] relative shrink-0 w-[59.14px]">
                        <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]">
                          <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                            <p className="leading-[13.2px]">LAYER 02</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border border-[#92f9c8] border-solid h-[22px] left-0 top-0 w-[75.14px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-1px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-1px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[1.5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[1.5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                  </div>
                  <div className="content-stretch flex h-[724px] items-center relative shrink-0 w-full">
                    <LayerVideo layer={3} title="Child Interaction Flow" className="w-[579.5px]" />
                    <div className="content-stretch flex flex-col gap-[17.205px] items-start justify-center p-[28px] relative shrink-0 w-[635.5px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                            <p className="leading-[18px]">03/ Child Interaction Flow</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">The child interacts with Mimo through guided conversations, emotional check-ins and calming activities. Multiple ways to communicate allow children to express themselves without relying entirely on speech.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border border-[#e3e3e3] border-solid inset-[0_0_0.5px_0] pointer-events-none" />
                    <div className="absolute bg-[#92f9c8] content-stretch flex h-[22px] items-center justify-center left-[18px] pb-[4.41px] pt-[3.39px] px-[8px] top-[-11px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                            <p className="leading-[13.2px]">LAYER 03</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[-4.5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[-4.5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                  </div>
                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                    <LayerVideo layer={4} title="Multiple Ways to Express" className="w-[575.5px]" />
                    <div className="content-stretch flex flex-col gap-[17px] items-start justify-center p-[32px] relative shrink-0 w-[639.5px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                            <p className="leading-[18px]">04/ Multiple Ways to Express</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">Children can choose between voice, text and emoji interactions to communicate with Mimo. This gives non-speaking children alternative ways to express themselves, making communication more accessible, flexible and comfortable.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border border-[#e3e3e3] border-solid inset-[0_0_0.5px_0] pointer-events-none" />
                    <div className="absolute bg-white content-stretch flex h-[22px] items-center justify-center left-[18px] px-[8px] py-[3px] top-[-11px]">
                      <div className="h-[13.2px] relative shrink-0 w-[59.14px]">
                        <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]">
                          <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                            <p className="leading-[13.2px]">LAYER 04</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border border-[#92f9c8] border-solid h-[22px] left-0 top-0 w-[75.14px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[-4.5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                    <div className="absolute bg-white bottom-[-4.5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                      <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                    </div>
                  </div>
                </div>
</>)}
              </div>
) }

function MimoRevisionCarousel() { return (
                <Carousel count={2}><div className="content-stretch flex flex-col isolate items-start relative shrink-0 w-[1215px]">
                  <div className="aspect-[1215/683.4400024414062] overflow-clip relative shrink-0 w-full z-[2]">
                    <Track className="absolute content-stretch flex h-[670px] items-start left-0 top-0 w-[2389px]">
                      <div className="h-[670px] relative shrink-0 w-[1215px]">
                        <div className="absolute content-stretch flex gap-px items-center left-0 overflow-clip top-0">
                          <div className="bg-[#f2f2f2] h-[670px] overflow-clip relative shrink-0 w-[607px]">
                            <div className="absolute content-stretch flex flex-col gap-[9px] items-start left-[28px] top-[42px] w-[518px]">
                              <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[0.16px] w-full">
                                <p className="leading-[22.4px]">Before</p>
                              </div>
                              <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#9a9a9a] text-[16px] tracking-[0.16px] w-full">
                                <p className="leading-[22.4px]">Same Copywriting for both the age groups.</p>
                              </div>
                              <div className="content-stretch flex items-center justify-center relative shrink-0 w-full">
                                <div className="h-[532px] relative shrink-0 w-[266px]">
                                  <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage103} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="bg-[#161515] h-[670px] overflow-clip relative shrink-0 w-[607px]">
                            <div className="absolute content-stretch flex items-center justify-between left-[67px] top-[183px] w-[474px]">
                              <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[213px]">
                                <div className="aspect-[1000/2000] relative shrink-0 w-full">
                                  <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage106} />
                                </div>
                                <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[12px] text-center tracking-[0.16px] w-full">
                                  <p className="leading-[16px]">Younger Children (ages 8-11)</p>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col h-[450px] items-center justify-between relative shrink-0 w-[213px]">
                                <div className="aspect-[1000/2000] relative shrink-0 w-full">
                                  <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage107} />
                                </div>
                                <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[12px] text-center tracking-[0.16px] w-full">
                                  <p className="leading-[16px]">Older Children (ages 12-16)</p>
                                </div>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal gap-[9px] items-start leading-[0] left-[27px] top-[42px] tracking-[0.16px] w-[555px]">
                              <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[24px] text-white w-[min-content]">
                                <p className="leading-[22.4px]">After</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#dbdbdb] text-[12px] w-[555px]">
                                <p className="leading-[16px]">{`Younger children (ages 8-11) or users experiencing high cognitive overload who benefit from an externalized, comforting, and friend presence. It uses gentle and simple language. `}</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#dbdbdb] text-[12px] w-[555px]">
                                <p className="leading-[16px]">Older children/teens (ages 12-16) or users who prefer clear, supportive, slightly more formal, full sentences. It treats the user as an active partner in managing their anxiety.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-[670px] relative shrink-0 w-[1215px]">
                        <div className="absolute content-stretch flex items-center left-0 overflow-clip top-0">
                          <div className="bg-[#f2f2f2] h-[670px] overflow-clip relative shrink-0 w-[1215px]">
                            <div className="absolute h-[23px] left-[39px] top-[42px] w-[157px]">
                              <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] left-0 text-[#0a0a0a] text-[24px] top-[11.5px] tracking-[0.16px] whitespace-nowrap">
                                <p>
                                  <span className="leading-[22.4px] text-[#878787]">Before</span>
                                  <span className="leading-[22.4px]">{` & After:`}</span>
                                </p>
                              </div>
                              <div className="absolute bg-[#92f9c8] h-[4px] left-px top-[22px] w-[154px]" />
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal items-start leading-[0] left-[48px] text-[20px] top-[146px] tracking-[0.16px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“Type your response here”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“You can type how you feel here”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal gap-[8px] items-start leading-[0] left-[105px] text-[20px] top-[277px] tracking-[0.16px] w-[442px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“You told me you’re feeling anxious, is that right?”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“You told me you’re feeling anxious, Did I get that right?”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal gap-[8px] items-start leading-[0] left-[732px] text-[20px] top-[482px] tracking-[0.16px] w-[442px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“Ok, let’s try a breathing exercise together. Press ‘Begin’ to listen to a guide...”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“Ok, let’s try a breathing exercise together. Press ‘Start’ whenever you are ready to follow along with my voice...”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal gap-[7px] items-start leading-[0] left-[584px] text-[20px] top-[83px] tracking-[0.16px] w-[558px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“I understand that travelling on a plane can be overwhelming, Vicky, especially if you’re worried about being in a busy place or around other people.”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“I hear you, Vicky. Flying on a big plane can feel really loud and crowded, especially with so many people around. It makes sense to feel this way.”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal items-start leading-[0] left-[834px] text-[20px] top-[324px] tracking-[0.16px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“Select an emotion”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“Select the emotion you’re feeling”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal items-start leading-[0] left-[395px] text-[20px] top-[482px] tracking-[0.16px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“No”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“No, Let’s try again”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal items-start leading-[0] left-[547px] text-[20px] top-[376px] tracking-[0.16px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“Yes”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“Yes, that’s right”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal items-start leading-[0] left-[326px] text-[20px] top-[50px] tracking-[0.16px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“Let’s chat”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“Let’s talk some more”</p>
                              </div>
                            </div>
                            <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Fustat:Regular'] font-normal items-start leading-[0] left-[72px] text-[20px] top-[538px] tracking-[0.16px]">
                              <div className="flex flex-col justify-center relative shrink-0 text-[#878787] w-full">
                                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[26px] line-through">“Here are some options”</p>
                              </div>
                              <div className="flex flex-col justify-center relative shrink-0 text-[#0a0a0a] w-full">
                                <p className="leading-[26px]">“Here are some things you can try”</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Track>
                    <div className="-translate-y-1/2 absolute h-[38px] left-0 right-0 top-[calc(50%-0.28px)]"><SinglePrevious icon={imgComponent1} />
                      <SlideArrow className="-translate-y-1/2 absolute bg-[#0000003d] content-stretch cursor-pointer flex size-11 items-center justify-center right-[21px] rounded-[24px] top-1/2">
                        <div className="relative shrink-0 size-[16px]">
                          <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent2} />
                        </div>
                      </SlideArrow>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-[1215px] z-[1]">
                    <div className="content-stretch flex h-[38px] items-center justify-between relative shrink-0 w-[1215px]">
                      <div className="content-stretch flex flex-col items-start px-[8px] relative shrink-0">
                        <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[0.4px] whitespace-nowrap">
                          <Counter className="leading-[12px]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div></Carousel>
) }

function MimoValidationShowcase() { return (<>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="h-[405px] mb-[-0.01px] relative shrink-0 w-[1215px]">
                  <div className="absolute bg-[#f2f2f2] h-[405px] left-[0.5px] overflow-clip right-[-0.5px] top-[-0.35px]">
                    <div className="absolute h-[416px] left-[-1px] top-0 w-[1217px]">
                      <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" alt="" src={imgImage101} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[24px] pt-[23.205px] px-[24px] relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full whitespace-pre-wrap">
                      <p className="leading-[22.4px] mb-0"><strong className="font-['Fustat:Bold'] font-bold text-white">What was observed. </strong>{`Both children were able to understand the app's purpose and engage with its interactions without step-by-step guidance. Mrudula responded positively to Mimo's expressions and found the overall flow easy to follow, while Avani connected with Mimo as a friendly presence and particularly enjoyed expressing herself through emojis. A separately demonstrated breathing exercise also helped her feel calmer and more at ease.`}</p>
                      <p className="leading-[22.4px] mb-0">​</p>
                      <p className="leading-[22.4px]">{`Parents saw potential in the experience beyond the child-facing interactions. Daily emotional reports and pattern visualisations stood out as useful ways to understand their child's experiences, while event preparation offered an opportunity to give Mimo more context before stressful situations.`}</p>
                    </div>
                  </div>
                  <div className="absolute border-[#e3e3e3] border-solid border-t inset-0 pointer-events-none" />
                </div>
                <div className="absolute border border-[#e3e3e3] border-solid inset-[0_0_-0.52px_0] pointer-events-none" />
                <div className="absolute bg-white content-stretch flex h-[22px] items-center justify-center left-[18px] px-[8px] py-[3px] top-[-11px]">
                  <div className="h-[13.2px] relative shrink-0 w-[73.92px]">
                    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]">
                      <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                        <p className="leading-[13.2px]">RESULT.LOG</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute border border-[#92f9c8] border-solid h-[22px] left-0 top-0 w-[89.92px] pointer-events-none" />
                </div>
                <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white bottom-[-5.52px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white bottom-[-5.52px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <MimoRevisionCarousel />
                <div className="content-stretch flex flex-col items-start pb-[24px] pt-[23.205px] px-[24px] relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full whitespace-pre-wrap">
                      <p className="mb-0">
                        <span className="leading-[22.4px]">{`What was refined. `}</span>
                        <span className="[word-break:break-word] font-['Fustat:Regular'] font-normal leading-[22.4px]">{`Feedback highlighted an opportunity to adapt the language, that is to make Mimo's conversational language adaptable to different age groups and communication needs. Younger children benefit from simple, reassuring language that makes Mimo feel like a comforting companion, while older children and teenagers need clearer, more mature language that respects their independence. I revised the copy to make these interactions feel more appropriate to the child using them.`}</span>
                      </p>
                      <p className="leading-[22.4px] mb-0">​</p>
                      <p className="font-['Fustat:Regular'] font-normal leading-[22.4px]">{`Another opportunity identified through feedback was adding an active listening animation to the voice interaction screen, giving children clearer feedback when Mimo is listening. `}</p>
                    </div>
                  </div>
                  <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_-0.01px_0] pointer-events-none" />
                </div>
                <div className="absolute border border-[#e3e3e3] border-solid inset-[0_0_-0.24px_0] pointer-events-none" />
                <div className="absolute bg-[#92f9c8] content-stretch flex h-[22px] items-center justify-center left-[18px] pb-[4.41px] pt-[3.39px] px-[8px] top-[-11px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                        <p className="leading-[13.2px]">REVISION.LOG</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white bottom-[-5.23px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white bottom-[-5.23px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
              </div>
</>) }

function MimoResearchCompact() {
  const [tab, setTab] = useState(0)
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-wrap gap-2">
        {['Secondary Research', 'Primary Research', 'Synthesis'].map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setTab(i)}
            className={`min-h-11 px-3.5 py-2 border font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.66px] cursor-pointer transition-colors ${tab === i ? 'bg-[#92f9c8] border-[#92f9c8] text-[#0a0a0a]' : 'bg-[#191919] border-[#565656] text-[#dbdbdb]'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="rounded-[12px] bg-[#f2f2f2] p-5 text-[#0a0a0a] flex flex-col gap-5">
        {tab === 0 && (
          <>
            <div>
              <h4 className="font-['Fustat:Bold'] text-[17px] leading-[23px] text-[#0a0a0a]">Secondary Research</h4>
              <p className="font-['Fustat:Regular'] text-[14px] leading-[20px] text-[#333] mt-1">Key findings from autism communication literature and caregiver support accounts.</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {[
                { title: 'Communication Drops Under Stress', body: 'During sensory overload or emotional distress, verbal speech becomes significantly harder to access even when comprehension remains intact.' },
                { title: 'Questioning Increases Pressure', body: 'Repeated verbal prompts during a meltdown add cognitive demand and can escalate withdrawal.' },
                { title: 'Parents Lack Real-Time Context', body: 'Caregivers often rely on trial and error because triggers build gradually before becoming visible.' },
                { title: 'Structured Tools Stay in Therapy', body: 'Strategies learned in clinical settings rarely translate smoothly into unpredictable everyday environments.' },
              ].map(card => (
                <div key={card.title} className="rounded-lg bg-white p-4 border border-[#e0e0e0]">
                  <p className="font-['Fustat:Bold'] text-[14px] text-[#0a0a0a] mb-1">{card.title}</p>
                  <p className="font-['Fustat:Regular'] text-[14px] leading-[20px] text-[#333]">{card.body}</p>
                </div>
              ))}
            </div>
          </>
        )}
        {tab === 1 && (
          <>
            <div>
              <h4 className="font-['Fustat:Bold'] text-[17px] leading-[23px] text-[#0a0a0a]">Primary Research — Quotes from Interview Transcripts</h4>
            </div>
            <div className="flex flex-col gap-5">
              <div className="rounded-lg bg-white p-4 border border-[#e0e0e0] flex flex-col gap-3">
                <span className="self-start bg-[#cbf730] px-2 py-0.5 font-['Fragment_Mono:Regular'] text-[12px] text-black">[01]</span>
                <Image className="w-full h-auto rounded" alt="Interview transcript quote 01" src={imgImageSs1} />
                <p className="text-[14px] leading-[20px] text-black"><span className="text-[#045500] font-semibold">Expressive comfort:</span> Children communicated more openly when they did not feel pressured to speak immediately.</p>
              </div>
              <div className="rounded-lg bg-white p-4 border border-[#e0e0e0] flex flex-col gap-3">
                <span className="self-start bg-[#cbf730] px-2 py-0.5 font-['Fragment_Mono:Regular'] text-[12px] text-black">[02]</span>
                <Image className="w-full h-auto rounded" alt="Interview transcript quote 02" src={imgImageSs2} />
                <p className="text-[14px] leading-[20px] text-black"><span className="text-[#045500] font-semibold">More spontaneous verbal participation:</span> Used longer, clearer sentences and communicated more frequently than typically observed.</p>
              </div>
            </div>
          </>
        )}
        {tab === 2 && (
          <>
            <div>
              <h4 className="font-['Fustat:Bold'] text-[17px] leading-[23px] text-[#0a0a0a]">Connecting the dots</h4>
              <p className="font-['Fustat:Regular'] text-[14px] leading-[20px] text-[#333] mt-1">Six recurring patterns emerged across communication, emotional regulation and caregiver support.</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {[
                'Non-verbal & low-demand modes reduce distress during overload.',
                'Predictable, friendly presence helps children stay grounded.',
                'Event preparation before routine changes lowers anxiety.',
                'Parents need pattern summaries rather than raw logs.',
                'Calming exercises work best when offered immediately.',
                'Child and caregiver experiences must stay connected.',
              ].map((note, idx) => (
                <div key={idx} className="rounded bg-[#fefcf5] p-3.5 border border-[#e8e2c5] text-[14px] leading-[20px] text-[#1e1e1e]">
                  {note}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous slide" onClick={() => setTab((tab + 2) % 3)} className="grid size-12 place-items-center rounded-full border border-[#565656] bg-[#191919] text-white cursor-pointer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
          </button>
          <span className="min-w-[58px] text-center font-['Space_Mono:Regular'] text-[13px] text-white tabular-nums">0{tab + 1} / 03</span>
          <button type="button" aria-label="Next slide" onClick={() => setTab((tab + 1) % 3)} className="grid size-12 place-items-center rounded-full border border-[#565656] bg-[#191919] text-white cursor-pointer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
          </button>
        </div>
        <div className="flex items-center gap-1">
          {[0, 1, 2].map(i => (
            <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} onClick={() => setTab(i)} className="flex min-w-[36px] min-h-[44px] items-center justify-center cursor-pointer">
              <span className={`size-3 rounded-full bg-white ${tab === i ? 'opacity-100' : 'opacity-45'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
function MimoProblemCompact() {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="flex flex-col gap-4 items-start">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(v => !v)}
        className="inline-flex min-h-11 items-center gap-2 border-2 border-dashed border-[#92f9c8] px-3.5 py-2 font-['Space_Mono:Regular'] text-[11px] uppercase tracking-[0.66px] text-[#92f9c8] cursor-pointer"
      >
        <span>{expanded ? 'Hide details' : 'Read more'}</span>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`size-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}><path d="M7 10l5 5 5-5z" /></svg>
      </button>
      <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden flex flex-col gap-4">
          <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
            Parents lack clear, usable support <strong className="font-['Fustat:Bold'] text-white">during moments where autistic children struggle to communicate distress, emotions, or needs.</strong> This commonly occurs <strong className="font-['Fustat:Bold'] text-white">during stressful or unpredictable everyday situations</strong> such as travel, crowded environments, changes in routine, or emotional overwhelm.
          </p>
          <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
            As communication begins to break down, <strong className="font-['Fustat:Bold'] text-white">parents often become unsure how to respond, leading to frustration, shutdowns, emotional escalation, or complete withdrawal from interaction.</strong> Supporting these moments more effectively can help reduce communication pressure, improve understanding between parent and child, and create safer, more manageable interaction experiences.
          </p>
        </div>
      </div>
    </div>
  )
}

function MimoCompactSolutionLayers() {
  const layers = [
    { badge: 'LAYER 01', badgeBg: 'bg-[#92f9c8] text-[#0a0a0a]', title: '01/ Daily Report & Insights', body: 'Mimo summarises the child\u2019s emotional patterns and triggers across the day, giving parents clear context without requiring constant questioning.', img: imgFrame1000011827 },
    { badge: 'LAYER 02', badgeBg: 'bg-white border border-[#92f9c8] text-[#0a0a0a]', title: '02/ Event Preparation', body: 'Caregivers can add upcoming events to give Mimo context about changes in routine. This allows the companion to introduce unfamiliar situations gradually and help children feel more prepared.', img: imgFrame1000011828 },
  ]
  return (
    <div className="flex flex-col gap-8 w-full">
      {layers.map(item => (
        <div key={item.badge} className="relative border border-[#e3e3e3] w-full flex flex-col">
          <span className={`absolute -top-[11px] left-[18px] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] ${item.badgeBg}`}>{item.badge}</span>
          <div className="bg-[#f2f2f2] flex items-center justify-center p-6">
            <Image className="w-[210px] h-auto rounded-[16px]" alt={item.title} src={item.img} />
          </div>
          <div className="border-t border-[#e3e3e3] p-5 flex flex-col gap-3">
            <h4 className="font-['Fustat:Regular'] text-[17px] leading-[22px] text-white">{item.title}</h4>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">{item.body}</p>
          </div>
        </div>
      ))}
      <div className="relative border border-[#e3e3e3] w-full flex flex-col">
        <span className="absolute -top-[11px] left-[18px] bg-[#92f9c8] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#0a0a0a]">LAYER 03</span>
        <LayerVideo layer={3} title="Child Interaction Flow" className="w-full" />
        <div className="border-t border-[#e3e3e3] p-5 flex flex-col gap-3">
          <h4 className="font-['Fustat:Regular'] text-[17px] leading-[22px] text-white">03/ Child Interaction Flow</h4>
          <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">The child interacts with Mimo through guided conversations, emotional check-ins and calming activities. Multiple ways to communicate allow children to express themselves without relying entirely on speech.</p>
        </div>
      </div>
      <div className="relative border border-[#e3e3e3] w-full flex flex-col">
        <span className="absolute -top-[11px] left-[18px] bg-white border border-[#92f9c8] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#0a0a0a]">LAYER 04</span>
        <LayerVideo layer={4} title="Multiple Ways to Express" className="w-full" />
        <div className="border-t border-[#e3e3e3] p-5 flex flex-col gap-3">
          <h4 className="font-['Fustat:Regular'] text-[17px] leading-[22px] text-white">04/ Multiple Ways to Express</h4>
          <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">Children can choose between voice, text and emoji interactions to communicate with Mimo. This gives non-speaking children alternative ways to express themselves, making communication more accessible, flexible and comfortable.</p>
        </div>
      </div>
    </div>
  )
}
function MimoCompactSection({
  id,
  label,
  children,
}: {
  id?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <Reveal className="w-full">
      <section id={id} className="flex flex-col gap-6 border-t border-[#e3e3e3] pt-6 md:pt-8 pb-6 scroll-mt-8 w-full">
        <h2 className="font-['Space_Mono:Regular'] text-[11px] md:text-[12px] leading-[16px] md:leading-[17px] tracking-[0.08em] uppercase text-[#dbdbdb]">{label}</h2>
        <div className="flex flex-col gap-5 min-w-0">{children}</div>
      </section>
    </Reveal>
  )
}

function MimoCompact() {
  return (
    <div className="overflow-x-clip">
      <Header caseStudy hideDivider />
      <CaseSectionMenu prefix="mimo" sections={sections} accentClass="text-[#92f9c8]" />
      <main className="mx-auto flex w-full flex-col">
        <div id="mimo/overview" className="w-full overflow-hidden bg-[#191919]">
          <div className="aspect-[16/9] max-h-[540px] w-full relative">
            <Image className="absolute inset-0 size-full object-cover" src={imgImage1} alt="Mimo case study cover" />
          </div>
        </div>

        <div className="flex flex-col gap-[140px] md:gap-[156px] px-[6%] pt-10 pb-16">
          <MimoCompactSection label="Overview">
            <p className="font-['Fustat:Regular'] text-[21px] leading-[28px] tracking-[-0.2px] text-white">
              <span className="font-['Fustat:Medium'] font-medium text-[#92f9c8]">Mimo:</span>{' '}
              A conversational companion bridging the communication gap between autistic children and their caregivers.
            </p>
            <p className="font-['Fustat:Regular'] text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              Many autistic children find it difficult to express what they’re feeling in the moment, especially during breakdowns or strong emotions. Mimo helps children communicate their needs and gives caregivers more context to understand and respond.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div><p className="text-[14px] text-[#dbdbdb] mb-1">Role</p><p className="text-[16px] text-white">UX Researcher &amp; UX/UI Designer</p></div>
              <div><p className="text-[14px] text-[#dbdbdb] mb-1">Project Type</p><p className="text-[16px] text-white">Individual Project</p></div>
              <div><p className="text-[14px] text-[#dbdbdb] mb-1">Domain</p><p className="text-[16px] text-white">Inclusive Design, Autism, Emotional Support</p></div>
              <div><p className="text-[14px] text-[#dbdbdb] mb-1">Timeline</p><p className="text-[16px] text-white">January - March 2026</p></div>
            </div>
          </MimoCompactSection>

          <div className="relative border-2 border-dashed border-[#e3e3e3] p-5 sm:p-7 flex flex-col gap-3">
            <span className="absolute -top-[11px] left-4 bg-[#92f9c8] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#0a0a0a]">CONTEXT.TXT</span>
            <p className="text-[15px] leading-[22px] text-[#dbdbdb]">Communication isn't always easy to access, especially during moments of emotional overwhelm.</p>
            <p className="text-[17px] leading-[25px] text-white">For autistic children, sensory overload, unfamiliar environments and unexpected changes can make it difficult to express distress or communicate their needs. Parents, in turn, may struggle to understand what their child is experiencing or how to respond.</p>
            <p className="text-[17px] leading-[25px] text-white">Mimo explores how a digital companion could help bridge this gap through guided emotional expression and connected caregiver support.</p>
          </div>

          <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
            The result was Mimo, a two-sided conversational companion concept designed to support autistic children during emotionally overwhelming moments. It explores a child-facing experience for expressing emotions and accessing guided support, alongside a parent-facing experience that helps caregivers understand their child's needs and respond with greater context.
          </p>

          <div className="mx-auto w-full max-w-[310px] sm:max-w-[460px]">
            <ScaledBox width={1215}>
              <div className="w-[1215px]">
                <MainVisualLoop />
              </div>
            </ScaledBox>
          </div>

          <MimoCompactSection id="mimo/where-i-began" label="Where I Began">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">Understanding communication during emotional distress.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              To understand how autistic children experience distress and why communication breaks down in those moments, I reviewed clinical literature, lived-experience accounts, and caregiver perspectives.
            </p>
            <MimoResearchCompact />
          </MimoCompactSection>

          <MimoCompactSection id="mimo/challenge" label="The Challenge">
            <h3 className="text-[19px] md:text-[21px] leading-[25px] md:leading-[28px] tracking-[-0.01em] text-white">When communication breaks down.</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 pt-6">
              <div className="relative border-2 border-dashed border-[#e3e3e3] p-5 sm:p-6">
                <span className="absolute -top-[11px] left-4 bg-[#121212] border border-[#92f9c8] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] text-[#92f9c8]">THE CHILD</span>
                <p className="text-[16px] leading-[23px] text-white mb-3">Communication becomes less accessible as emotional distress increases.</p>
                <p className="text-[14px] leading-[22px] text-[#dbdbdb]">Children may understand what is happening internally but find it difficult to express it verbally. Repeated questioning can add pressure when communication is already breaking down.</p>
              </div>
              <div className="relative border-2 border-dashed border-[#e3e3e3] p-5 sm:p-6">
                <span className="absolute -top-[11px] left-4 bg-[#277f55] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] text-white">THE PARENT</span>
                <p className="text-[16px] leading-[23px] text-white mb-3">Caregivers are left relying on trial and error.</p>
                <p className="text-[14px] leading-[22px] text-[#dbdbdb]">Parents often struggle to identify triggers, recognise recurring patterns, and know which strategies might help. Support that exists in structured settings doesn't always translate easily into unpredictable everyday situations.</p>
              </div>
            </div>
          </MimoCompactSection>

          <MimoCompactSection id="mimo/problem" label="Problem Statement">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">How might we support communication when a child cannot easily express what they need?</h3>
            <MimoProblemCompact />
          </MimoCompactSection>

          <MimoCompactSection id="mimo/insight" label="What I Found (The Insight)">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">Distress unfolds across an interaction, not just at the point of breakdown.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              A child's communication, a parent's response, and their emotional states influence one another as a difficult situation develops. What begins as uncertainty can progress into communication difficulties, attempts to intervene, and eventually withdrawal.
            </p>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              Looking across these accounts, I mapped a <strong className="font-['Fustat:Bold'] text-white">possible sequence of interaction, from the moments before stress to what follows after.</strong>
            </p>
            <p className="text-[16px] leading-[25px] text-white font-['Fustat:Bold']">
              This revealed that support needs to extend beyond the moment communication breaks down.
            </p>
            <Carousel count={1}>
              <div className="flex flex-col w-full">
                <div className="self-start bg-[#fe0] border border-[#3b53a4] px-2.5 py-1 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#3b53a4]">
                  ILLUSTRATED CHILD’S BREAKDOWN SCENARIO
                </div>
                <div className="relative overflow-hidden border border-[#e3e3e3]">
                  <ScaledBox width={1215}>
                    <div className="relative h-[724.5px] w-[1215px]">
                      <ZoomArtwork>
                        <MimoInsightDiagram compact />
                      </ZoomArtwork>
                    </div>
                  </ScaledBox>
                </div>
              </div>
              <MobileZoomControls className="pt-3" />
            </Carousel>
          </MimoCompactSection>

          <MimoCompactSection id="mimo/direction" label="The Design Direction">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">From possible interventions to a connected companion.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              The research pointed to a need for support that could make communication feel less demanding for children while helping parents understand what was happening. I explored different ways technology could support this interaction, from physical companions and sensory devices to guided communication tools.
            </p>
            <Carousel count={1}>
              <ScaledBox width={1215}>
                <div className="flex w-[1215px] flex-col gap-[32px]">
                  <MimoHmwBoard compact />
                </div>
              </ScaledBox>
              <MobileZoomControls className="pt-3" />
            </Carousel>
            <div className="flex flex-col gap-6 pt-4 w-full">
              {[
                { num: 'Selected Question No. 1:', q: '“How might we create support that works outside therapy sessions?”' },
                { num: 'Selected Question No. 2:', q: '“How might we create a predictable interaction medium that autistic children feel comfortable engaging with?”' },
                { num: 'Selected Question No. 3:', q: '“How might we help caregivers better understand emotional triggers and responses?”' },
              ].map(item => (
                <div key={item.num} className="border-2 border-dashed border-[#92f9c8] p-5 flex flex-col gap-2">
                  <span className="font-['Fustat:Regular'] text-[13px] text-[#92f9c8]">{item.num}</span>
                  <p className="font-['Fustat:Regular'] text-[16px] leading-[23px] text-white">{item.q}</p>
                </div>
              ))}
            </div>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb] pt-2">
              The three selected questions became the starting point for ideation, guiding eight different concepts exploring how technology could support children and their caregivers.
            </p>
            <Carousel count={3}>
              <ScaledBox width={1215}>
                <MimoDirectionCarousel compact />
              </ScaledBox>
              <MobileCarouselBar showZoom className="pr-12" />
            </Carousel>
          </MimoCompactSection>

          <MimoCompactSection id="mimo/solution" label="The Solution">
            <ScaledBox width={1215}>
              <MimoSolutionShowcase compact />
            </ScaledBox>
            <MimoCompactSolutionLayers />
          </MimoCompactSection>

          <MimoCompactSection id="mimo/validation" label="Validation">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">Understanding before evaluating.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              I introduced the prototype to two autistic children to understand whether they could navigate the experience independently. Their responses, alongside feedback from their parents, helped identify what felt intuitive, emotionally comfortable and worth refining.
            </p>
            <div className="flex flex-col gap-12 w-full pt-8">
              <div className="relative border border-[#e3e3e3] w-full">
                <span className="absolute -top-[11px] left-[18px] bg-white border border-[#92f9c8] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#0a0a0a]">RESULT.LOG</span>
                <div className="absolute bg-white left-[-5px] size-[8px] top-[-5px] pointer-events-none" />
                <div className="absolute bg-white right-[-5px] size-[8px] top-[-5px] pointer-events-none" />
                <div className="absolute bg-white bottom-[-5px] left-[-5px] size-[8px] pointer-events-none" />
                <div className="absolute bg-white bottom-[-5px] right-[-5px] size-[8px] pointer-events-none" />
                <div className="bg-[#f2f2f2] w-full overflow-hidden py-10 px-4">
                  <Image className="w-full aspect-[1215/365] object-cover object-top" alt="Participant testing observation photos" src={imgImage101} />
                </div>
                <div className="border-t border-[#e3e3e3] p-5 sm:p-6 flex flex-col gap-4">
                  <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
                    <strong className="font-['Fustat:Bold'] text-white">What was observed. </strong>
                    Both children were able to understand the app's purpose and engage with its interactions without step-by-step guidance. Mrudula responded positively to Mimo's expressions and found the overall flow easy to follow, while Avani connected with Mimo as a friendly presence and particularly enjoyed expressing herself through emojis. A separately demonstrated breathing exercise also helped her feel calmer and more at ease.
                  </p>
                  <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
                    Parents saw potential in the experience beyond the child-facing interactions. Daily emotional reports and pattern visualisations stood out as useful ways to understand their child's experiences, while event preparation offered an opportunity to give Mimo more context before stressful situations.
                  </p>
                </div>
              </div>
              <div className="relative border border-[#e3e3e3] w-full">
                <span className="absolute -top-[11px] left-[18px] bg-[#92f9c8] px-2 py-0.5 font-['Space_Mono:Regular'] text-[11px] tracking-[0.66px] text-[#0a0a0a]">REVISION.LOG</span>
                <div className="absolute bg-white left-[-5px] size-[8px] top-[-5px] pointer-events-none" />
                <div className="absolute bg-white right-[-5px] size-[8px] top-[-5px] pointer-events-none" />
                <div className="absolute bg-white bottom-[-5px] left-[-5px] size-[8px] pointer-events-none" />
                <div className="absolute bg-white bottom-[-5px] right-[-5px] size-[8px] pointer-events-none" />
                <Carousel count={2}>
                  <div className="bg-[#161515] py-10 px-2">
                    <ScaledBox width={1215}>
                      <MimoRevisionCarousel />
                    </ScaledBox>
                  </div>
                  <MobileCarouselBar className="px-4 pb-3 pr-14" />
                </Carousel>
                <div className="border-t border-[#e3e3e3] p-5 sm:p-6 flex flex-col gap-4">
                  <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
                    <strong className="font-['Fustat:Bold'] text-white">What was refined. </strong>
                    Feedback highlighted an opportunity to adapt the language, making Mimo's conversational tone adaptable to different age groups and communication needs. Younger children benefit from simple, reassuring language that makes Mimo feel like a comforting companion, while older children and teenagers need clearer, more mature language that respects their independence.
                  </p>
                  <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
                    Another opportunity identified through feedback was adding an active listening animation to the voice interaction screen, giving children clearer feedback when Mimo is listening.
                  </p>
                </div>
              </div>
            </div>
          </MimoCompactSection>

          <MimoCompactSection id="mimo/working-with-ai" label="Working with AI">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">Shortening the distance between research and prototype.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              I used AI to summarise academic papers, question emerging findings and explore ideas during secondary research. It also helped create contextual imagery of Vicky and his family interacting with Mimo, bringing hypothetical usage scenarios to life. These tools supported exploration and communication, while the research and design decisions remained my own.
            </p>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              The value was shortening the distance between an idea and something we could put in front of people.
            </p>
          </MimoCompactSection>

          <MimoCompactSection id="mimo/whats-next" label="What’s next for Mimo?">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">Validate, expand and scale.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              The next step would be to work alongside autism specialists, therapists and more families to evaluate Mimo across different communication preferences and support needs. Further development would focus on improving emotional interpretation, refining voice interactions and establishing stronger privacy safeguards around children's conversations and stored memories, ensuring sensitive information remains secure and under appropriate caregiver control.
            </p>
          </MimoCompactSection>

          <MimoCompactSection id="mimo/reflection" label="Reflection">
            <h3 className="text-[20px] md:text-[21px] leading-[26px] md:leading-[28px] tracking-[-0.01em] text-white">The hardest part was designing for two perspectives.</h3>
            <p className="text-[14px] md:text-[15px] leading-[22px] md:leading-[20px] tracking-[0.01em] text-[#dbdbdb]">
              The biggest decision was recognising that Mimo couldn't simply be a tool for children to express their emotions. Both experiences needed to be considered within the same system. Accessibility is not just about offering different ways to interact—it is also about recognising when interaction itself can become difficult.
            </p>
          </MimoCompactSection>

          <div className="flex items-center justify-between border-t border-[#e3e3e3] pt-7">
            <a className="flex items-center gap-2 min-h-11 font-['Space_Mono:Regular'] text-[12px] uppercase text-white" href="#booksco">
              <Image className="size-3.5" alt="" src={imgComponent4} />
              <span>Previously: BooksCo (UX Audit)</span>
            </a>
            <a className="flex items-center gap-2 min-h-11 font-['Space_Mono:Regular'] text-[12px] uppercase text-white" href="#roco">
              <span>Next: Roco</span>
              <Image className="size-3.5" alt="" src={imgComponent5} />
            </a>
          </div>
        </div>
      </main>
      <Footer caseStudy />
    </div>
  )
}

export default function Mimo({ width }: { width: number }) {
  useEffect(() => {
    let frame = 0
    function syncLocation() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => scrollToCaseSection(location.hash))
    }
    syncLocation()
    window.addEventListener('hashchange', syncLocation)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', syncLocation)
    }
  }, [])
  if (width < 1024) return <MimoCompact />
  const scale = Math.min(1, width / 1728)
  return (
    <div className="overflow-x-clip">
      <div style={{ width: 1728, zoom: scale }}><Header caseStudy hideDivider /></div>
      
      <div className="mx-auto" style={{ width: 1728 * scale }}>
        <div style={{ zoom: scale, width: 1728 }}>
<main className="relative flex w-[1728px] items-start isolate pl-[30px] max-md:w-[1458px] max-md:pl-0">
        <CaseStudySidebar />
        <div className="border-[#565656] border-l border-solid content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-[1458px] z-[1]">
          <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 w-full" id="mimo/overview" aria-label="Mimo">
            <div className="h-[1155.47px] overflow-clip relative shrink-0 w-[1620px]">
              <div className="-translate-x-1/2 absolute h-[1175px] left-1/2 top-0 w-[2104px]">
                <Image className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} alt="Mimo case study cover" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[176px] items-center pb-[150px] pt-[95px] relative shrink-0 w-[1215px] max-md:gap-[92px]">
            <section className="content-stretch flex flex-col items-start pb-[32px] pt-[70px] relative shrink-0 w-full scroll-mt-8" data-node-id="1:1469">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">Overview</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[301.44px] min-w-px relative">
                  <div className="absolute h-[58.59px] left-0 right-0 top-[-1px]" />
                  <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-0 top-[-1px] w-[1039px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] w-full">
                      <p>
                        <span className="[word-break:break-word] font-['Fustat:Medium'] font-medium leading-[28.6px] text-[#92f9c8]">Mimo:</span>
                        <span className="leading-[28.6px]">{` A `}</span>
                        <span className="leading-[28.6px] text-white">conversational companion bridging the communication gap between autistic children and their caregivers.</span>
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[0.61px] relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[1027px] whitespace-pre-wrap">
                        <p className="leading-[22.4px] mb-0">{`Many autistic children find it difficult to express what they’re feeling in the moment, especially during breakdowns or strong emotions. `}</p>
                        <p className="leading-[22.4px]">Mimo helps children communicate their needs and gives caregivers more context to understand and respond.</p>
                      </div>
                    </div>
                    <div className="h-[200.03px] relative shrink-0 w-full">
                      <div className="absolute content-stretch flex flex-col gap-[7.205px] items-start left-0 right-[537.5px] top-[20px]">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] whitespace-nowrap">
                              <p className="leading-[19.2px]">Role</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">{`UX Researcher & UX/UI Designer`}</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.205px] items-start left-[537.5px] right-0 top-[20px]">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] whitespace-nowrap">
                              <p className="leading-[19.2px]">Project Type</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">Individual Project</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.01px] inset-[128.01px_537.5px_0_0] items-start">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] whitespace-nowrap">
                              <p className="leading-[19.2px]">Domain</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">Inclusive Design, Autism, Emotional Support</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.01px] items-start left-[537.5px] right-0 top-[128.01px]">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] whitespace-nowrap">
                              <p className="leading-[19.2px]">Timeline</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white tracking-[0.16px] whitespace-nowrap">
                              <p className="leading-[22.4px]">January - March 2026</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-0 pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col gap-[35.2px] items-start pb-[24px] relative shrink-0 w-full scroll-mt-8" data-node-id="1:1507">
              <div className="content-stretch flex flex-col gap-[7.99px] items-center min-w-[220px] pb-[32.01px] pt-[31.81px] px-[32px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start min-w-[1151px] relative shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] whitespace-nowrap">
                      <p className="leading-[22.4px]">{`Communication isn't always easy to access, especially during moments of emotional overwhelm.`}</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start min-w-[1151px] relative shrink-0 w-[1151px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                      <p className="leading-[24.4px]">For autistic children, sensory overload, unfamiliar environments and unexpected changes can make it difficult to express distress or communicate their needs. Parents, in turn, may struggle to understand what their child is experiencing or how to respond.</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start min-w-[1151px] relative shrink-0 w-[1151px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                      <p className="leading-[24.4px]">Mimo explores how a digital companion could help bridge this gap through guided emotional expression and connected caregiver support.</p>
                    </div>
                  </div>
                </div>
                <div className="absolute border-2 border-[#e3e3e3] border-dashed inset-[0.81px_0_-0.01px_0] pointer-events-none" />
                <div className="absolute bg-[#92f9c8] content-stretch flex h-[22px] items-center justify-center left-[18px] pb-[4.41px] pt-[3.39px] px-[8px] top-[-10.19px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[11px] tracking-[0.66px] whitespace-nowrap">
                        <p className="leading-[13.2px]">CONTEXT.TXT</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-4.19px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-4.19px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
                <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                  <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                </div>
              </div>
              <div className="h-[40.79px] relative shrink-0 w-full" />
              <div className="content-stretch flex flex-col items-start min-w-[1215px] relative shrink-0">
                <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                  <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[1216px]">
                    <p className="leading-[22.4px]">{`The result was Mimo, a two-sided conversational companion concept designed to support autistic children during emotionally overwhelming moments. It explores a child-facing experience for expressing emotions and accessing guided support, alongside a parent-facing experience that helps caregivers understand their child's needs and respond with greater context.`}</p>
                  </div>
                </div>
              </div>
              <MainVisualLoop />
            </section>
            <section className="content-stretch flex flex-col items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/where-i-began" data-node-id="1:1540">
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0.5px_0.5px_-0.28px_-0.5px] pointer-events-none" />
              <div className="content-stretch flex gap-[48px] h-[250px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">WHERE I BEGAN</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[250px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col gap-[16.67px] h-[251px] items-start left-[0.5px] top-[-0.5px] w-[1039px]">
                    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.22px] w-full">
                        <p className="text-[20px]">
                          <span className="leading-[24px] text-[#dbdbdb]">{`The project began with a broader question: `}</span>
                          <span className="[word-break:break-word] font-['Fustat:Regular'] font-normal leading-[24px]">why do meaningful social interactions become difficult for some autistic children, even when they want to participate?</span>
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.61px] pt-[19.2px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                          <p>
                            <span className="leading-[22.4px]">{`I initially explored the idea of the `}</span>
                            <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold leading-[22.4px] text-white">Reciprocity Gap</span>
                            <span className="leading-[22.4px]">, looking at how differences in interpreting social cues, maintaining conversations, and responding to others can affect everyday interactions.</span>
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[19.2px] relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start pb-[0.61px] relative shrink-0 w-full">
                          <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                            <p className="leading-[22.4px]">As the research progressed, I began to notice a more immediate challenge. Communication difficulties were not limited to social interactions with peers. They also surfaced in moments of emotional overwhelm, when children could struggle to communicate what they were feeling or needed, leaving caregivers unsure of how to respond.</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[19.2px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] whitespace-nowrap">
                          <p className="leading-[22.4px]">This shift brought the focus closer to the everyday experiences of both children and their caregivers.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <MimoResearchCarousel />
            </section>
            <div className="content-stretch flex flex-col items-start pb-[32px] pt-[28px] relative shrink-0 w-full" id="mimo/challenge">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">The Challenge</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[262.22px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">When communication breaks down.</p>
                    </div>
                  </div>
                  <div className="absolute content-start flex flex-wrap gap-[20px] items-start left-0 pb-[4px] pt-[40px] right-0 top-[42.59px]">
                    <div className="content-stretch flex flex-[1_0_0] items-center min-w-[220px] p-[24px] relative">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[9.11px] items-center justify-center min-w-px overflow-clip pt-[10px] relative">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                              <p className="leading-[24px]">Communication becomes less accessible as emotional distress increases.</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start pb-[0.52px] relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[463px]">
                              <p className="leading-[22.4px]">Children may understand what is happening internally but find it difficult to express it verbally. Repeated questioning can add pressure when communication is already breaking down.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border-2 border-[#e3e3e3] border-dashed inset-0 pointer-events-none" />
                      <div className="absolute bg-[#121212] content-stretch flex h-[22px] items-center justify-center left-[18px] px-[8px] py-[3px] top-[-11px]">
                        <div className="h-[13.2px] relative shrink-0 w-[103.5px]">
                          <div className="absolute content-stretch flex flex-col items-center justify-center left-0 right-0 top-[-1px]">
                            <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#92f9c8] text-[11px] text-center tracking-[0.66px] whitespace-nowrap">
                              <p className="leading-[13.2px]">THE CHILD</p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute border border-[#92f9c8] border-solid h-[22px] left-0 top-0 w-[119.5px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] items-center min-w-[220px] p-[24px] relative">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8.91px] items-center justify-center min-w-px overflow-clip pt-[10px] relative">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                              <p className="leading-[18px]">Caregivers are left relying on trial and error.</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[463px]">
                              <p className="leading-[22.4px]">{`Parents often struggle to identify triggers, recognise recurring patterns, and know which strategies might help. Support that exists in structured settings doesn't always translate easily into unpredictable everyday situations.`}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute border-2 border-[#e3e3e3] border-dashed inset-0 pointer-events-none" />
                      <div className="absolute bg-[#277f55] content-stretch flex h-[22px] items-center justify-center left-[18px] pb-[4.41px] pt-[3.39px] px-[8px] top-[-11px]">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-white tracking-[0.66px] whitespace-nowrap">
                              <p className="leading-[13.2px]">THE PARENT</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-white content-stretch flex flex-col items-start left-[-5px] size-[8px] top-[-5px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white content-stretch flex flex-col items-start right-[-5px] size-[8px] top-[-5px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start left-[-5px] size-[8px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                      <div className="absolute bg-white bottom-[-5px] content-stretch flex flex-col items-start right-[-5px] size-[8px]">
                        <div className="border border-solid border-white flex-[1_0_0] min-h-px relative w-[8px] pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-0 pointer-events-none" />
            </div>
            <section className="content-stretch flex flex-col h-[266px] items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/problem" data-node-id="1:1629">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[33.59px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.695px] right-0 top-[-1.11px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px] mb-0 whitespace-pre">{`Problem `}</p>
                      <p className="leading-[16.8px] whitespace-pre">Statement</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[28.59px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col gap-[24px] h-[238px] items-start left-[0.5px] pb-[0.61px] right-[-0.5px] top-[-0.17px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">How might we support communication when a child cannot easily express what they need?</p>
                    </div>
                    <div className="h-[188px] relative shrink-0 w-[1028px]">
                      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] left-0 text-[#dbdbdb] text-[16px] top-[107px] tracking-[0.16px] w-[962px]">
                        <p>
                          <span className="leading-[26px]">{`Parents lack clear, usable support `}</span>
                          <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold leading-[26px] text-white">during moments where autistic children struggle to communicate distress, emotions, or needs.</span>
                          <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold leading-[26px]">{` `}</span>
                          <span className="leading-[26px]">{`This commonly occurs `}</span>
                          <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold leading-[26px] text-white">during stressful or unpredictable everyday situations</span>
                          <span className="leading-[26px]">{` such as travel, crowded environments, changes in routine, or emotional overwhelm. As communication begins to break down, `}</span>
                          <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold leading-[26px] text-white">parents often become unsure how to respond, leading to frustration, shutdowns, emotional escalation, or complete withdrawal from interaction.</span>
                          <span className="leading-[26px]">{` Supporting these moments more effectively can help reduce communication pressure, improve understanding between parent and child, and create safer, more manageable interaction experiences.`}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_0.41px_0] pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col gap-[32px] items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/insight" data-node-id="1:1640">
              <div className="content-stretch flex gap-[48px] h-[189px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px] mb-0 whitespace-pre">{`what i found `}</p>
                      <p className="leading-[16.8px] whitespace-pre">(The Insight)</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[188.63px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">Distress unfolds across an interaction, not just at the point of breakdown.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[41.8px]">
                    <div className="content-stretch flex flex-col items-start pb-[0.61px] relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                        <p className="leading-[22.4px]">{`A child's communication, a parent's response, and their emotional states influence one another as a difficult situation develops. What begins as uncertainty can progress into communication difficulties, attempts to intervene, and eventually withdrawal.`}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[19.2px] relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.61px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                          <p>
                            <span className="leading-[22.4px]">{`Looking across these accounts, I mapped a `}</span>
                            <span className="[word-break:break-word] font-['Fustat:Bold'] font-bold leading-[22.4px] text-white">possible sequence of interaction, from the moments before stress to what follows after.</span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[19.2px] relative shrink-0 w-[1039px]">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Bold'] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-white tracking-[0.16px] whitespace-nowrap">
                        <p className="leading-[22.4px]">This revealed that support needs to extend beyond the moment communication breaks down.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <MimoInsightDiagram />
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_-0.63px_0] pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col gap-[32px] items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/direction" data-node-id="1:2051">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase w-[128px]">
                      <p className="leading-[16.8px]">THE DESIGN DIRECTION</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[190px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">From possible interventions to a connected companion.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.605px] right-0 top-[41.79px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                      <p className="leading-[22.4px]">The research pointed to a need for support that could make communication feel less demanding for children while helping parents understand what was happening.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[100.4px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[1039px]">
                      <p className="leading-[22.4px]">I explored different ways technology could support this interaction, from physical companions and sensory devices to guided communication tools.</p>
                    </div>
                  </div>
                  <div className="absolute h-[23px] left-0 right-0 top-[412px]" />
                </div>
              </div>
              <MimoHmwBoard />
              <div className="content-stretch flex flex-col items-center justify-center min-w-[1215px] relative shrink-0 w-[1216px]">
                <div className="content-stretch flex flex-col items-center pb-[0.605px] relative shrink-0 w-full">
                  <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] text-center tracking-[0.16px] w-[1009px]">
                    <p className="leading-[22.4px]">The three selected questions became the starting point for ideation, guiding eight different concepts exploring how technology could support children and their caregivers.</p>
                  </div>
                </div>
              </div>
              <MimoDirectionCarousel />
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_0.3px_0] pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col gap-[32px] items-center pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/solution" data-node-id="1:2283">
              <div className="content-stretch flex items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">The SOLUTION</p>
                    </div>
                  </div>
                </div>
              </div>
              <MimoSolutionShowcase />
            </section>
            <section className="content-stretch flex flex-col gap-[32px] items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/validation" data-node-id="1:2753">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">Validation</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[162.41px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">Understanding before evaluating.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.605px] right-0 top-[41.79px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-[1040px]">
                      <p className="leading-[22.4px]">I introduced the prototype to two autistic children to understand whether they could navigate the experience independently. Their responses, alongside feedback from their parents, helped identify what felt intuitive, emotionally comfortable and worth refining.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[144.41px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[18px] whitespace-nowrap">
                      <p className="leading-[18px]">Would children be able to navigate the experience independently?</p>
                    </div>
                  </div>
                </div>
              </div>
              <MimoValidationShowcase />
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_0.23px_0] pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/working-with-ai" data-node-id="1:2807">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">Working with AI</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[174.63px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">Shortening the distance between research and prototype.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[41.51px]">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                        <p className="leading-[22.4px]">I used AI to summarise academic papers, question emerging findings and explore ideas during secondary research. It also helped create contextual imagery of Vicky and his family interacting with Mimo, bringing hypothetical usage scenarios to life. These tools supported exploration and communication, while the research and design decisions remained my own.</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[19.2px] relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.61px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                          <p className="leading-[22.4px]">The value was shortening the distance between an idea and something we could put in front of people.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-0 pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/whats-next" data-node-id="1:2822">
              <div className="content-stretch flex gap-[48px] h-[218px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px] mb-0">what’s next</p>
                      <p className="leading-[16.8px]">for mimo?</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[172.22px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">Validate, expand and scale.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[41.59px]">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                        <p className="leading-[22.4px]">{`The next step would be to work alongside autism specialists, therapists and more families to evaluate Mimo across different communication preferences and support needs. Further development would focus on improving emotional interpretation, refining voice interactions and establishing stronger privacy safeguards around children's conversations and stored memories, ensuring sensitive information remains secure and under appropriate caregiver control. With specialist review and further validation, Mimo could offer families another way to navigate difficult moments, making emotional expression more accessible and helping caregivers better understand their children's needs.`}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[19.205px] relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                          <p className="leading-[22.4px]">In initial testing, both children responded positively to Mimo, finding different ways to engage with the companion, from following its conversational flow to expressing themselves.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_-0.22px_0] pointer-events-none" />
            </section>
            <section className="content-stretch flex flex-col items-start pb-[32px] pt-[28px] relative shrink-0 w-full scroll-mt-8" id="mimo/reflection" data-node-id="1:2837">
              <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
                <div className="h-[16.8px] relative shrink-0 w-[128px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdbdb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap">
                      <p className="leading-[16.8px]">Reflection</p>
                    </div>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-[174.63px] min-w-px relative">
                  <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.59px] right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[22px] text-white tracking-[-0.22px] whitespace-nowrap">
                      <p className="leading-[28.6px]">The hardest part was designing for two perspectives.</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[41.79px]">
                    <div className="content-stretch flex flex-col items-start pb-[0.605px] relative shrink-0 w-full">
                      <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                        <p className="leading-[22.4px]">{`The biggest decision was recognising that Mimo couldn't simply be a tool for children to express their emotions. A child might struggle to communicate what they are feeling, while a parent is trying to understand what is happening without making the situation harder. Both experiences needed to be considered within the same system.`}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[18.91px] relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Fustat:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[16px] tracking-[0.16px] w-full">
                          <p className="leading-[22.4px]">{`The project changed how I think about inclusive design. Accessibility is not just about offering different ways to interact. It is also about recognising when interaction itself can become difficult. That's the approach I want to carry into future projects: designing experiences that meet people where they are, rather than expecting them to adapt.`}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute border-[#e3e3e3] border-solid border-t inset-0 pointer-events-none" />
            </section>
          </div>
          <div className="content-stretch flex flex-col h-[168px] items-center pb-[140px] pt-[28px] relative shrink-0 w-[1370px]">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <a className="content-stretch flex gap-[8px] items-center relative shrink-0 min-h-11" href="#booksco">
                <div className="overflow-clip relative shrink-0 size-[14px]">
                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent4} />
                </div>
                <div className="h-[14.41px] relative shrink-0 w-[232.33px]">
                  <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[0.4px] uppercase whitespace-nowrap">
                      <p className="leading-[14.4px]">Previously: BooksCo (UX Audit)</p>
                    </div>
                  </div>
                </div>
              </a>
              <a className="content-stretch flex gap-[8px] items-center relative shrink-0 min-h-11" href="/#project-2">
                <div className="h-[14.41px] relative shrink-0 w-[185.86px]">
                  <div className="absolute content-stretch flex flex-col items-end left-0 right-0 top-[-1px]">
                    <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-right text-white tracking-[0.4px] uppercase whitespace-nowrap">
                      <p className="leading-[14.4px]">Next: project 3</p>
                    </div>
                  </div>
                </div>
                <div className="overflow-clip relative shrink-0 size-[14px]">
                  <Image className="absolute block inset-0 max-w-none size-full" alt="" src={imgComponent5} />
                </div>
              </a>
            </div>
            <div className="absolute border-[#e3e3e3] border-solid border-t inset-[0_0_-0.41px_0] pointer-events-none" />
          </div>
        </div>
      </main>
        </div>
      </div>
      <div style={{ width: 1728, zoom: scale }}><Footer caseStudy /></div>
    </div>
  )
}
