import type { ReactNode } from 'react'
import { Footer, Header, Image, asset } from './Portfolio'

const roles = [
  {
    title: 'UX Design Intern',
    period: '2025-2026',
    company: 'Wisdom Tech, Hyderabad',
    detail: 'Redesigned Industrial Antenna Interface while collaborating with in-house developers.',
  },
  {
    title: 'Freelance Designer',
    period: 'Present',
    detail: 'Worked on multiple brand and visual design projects.',
  },
]

const schools = [
  { title: 'MIT WPU, User Experience Design', location: 'Pune, India', coursework: true },
  { title: 'B.Des In User Experience Design', location: 'MIT-WPU, India' },
  { title: 'Birla Public School', location: 'Doha, Qatar' },
]

const subjects = ['Design Systems', 'Digital Accessibility', 'Usability']
const copy = "font-['Fustat:Regular'] text-[16px] leading-[22.4px] tracking-[0.16px] text-white"
const detail = "font-['Fustat:Regular'] text-[14px] leading-[19.6px] tracking-[0.14px] text-[#dbdbdb]"

function AboutRow({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid min-w-0 items-start gap-4 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-0">
      <h2 id={id} className="w-fit bg-[#dedede38] px-[3px] py-[2px] font-['Space_Mono:Regular'] text-[12px] leading-[15px] tracking-[0.48px] text-[#dbdbdb] uppercase">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Header aboutPage />
      <main className="px-[5%] pt-[9px] sm:px-[30px]" aria-label="About Sujitha Achanta">
        <h1 className="sr-only">About Sujitha Achanta</h1>
        <div className="grid items-start gap-14 xl:grid-cols-[56.655%_minmax(0,1fr)] xl:gap-0">
          <div className="flex min-w-0 flex-col gap-14 xl:pr-[30px]">
            <AboutRow id="about-bio" label="Whoami?">
              <div className={`${copy} flex max-w-[415px] flex-col gap-[19px] xl:min-h-[199px]`}>
                <p>I’m Sujitha, a UX designer based in India. I design where brand meets product systems, turning visual identity and research into systems that shape how digital experiences look, feel, and work at scale.</p>
                <p>My approach is lean and collaborative. I work closely with creative and product teams to shape ideas and build systems that are coherent, usable, and practical to maintain.</p>
              </div>
            </AboutRow>

            <figure className="sm:pl-[130px] xl:py-[45px]">
              <Image src={asset('5f38188a604a4d23.png')} alt="Black-and-white portrait of Sujitha Achanta"
                width={1280} height={719} className="block h-auto w-full max-w-[472px]" decoding="async" />
            </figure>

            <AboutRow id="about-experience" label="Experience">
              <ul className="flex flex-col gap-4">
                {roles.map(role => (
                  <li key={role.title} className={detail}>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className={copy}>{role.title}</h3>
                      <span className="font-['Fustat:Light'] text-[12px] leading-[16.8px] font-light tracking-[0.12px]">{role.period}</span>
                    </div>
                    {role.company && <p>{role.company}</p>}
                    <p className="max-w-[300px]">{role.detail}</p>
                  </li>
                ))}
              </ul>
            </AboutRow>

            <AboutRow id="about-education" label="Education">
              <ul className="flex flex-col gap-[22px] xl:min-h-[228px]">
                {schools.map(school => (
                  <li key={school.title} className={detail}>
                    <h3 className={copy}>{school.title}</h3>
                    <p>{school.location}</p>
                    {school.coursework && (
                      <div className="mt-[11px] max-w-[420px] font-['Space_Mono:Regular'] text-[12px] leading-[15px] tracking-[0.24px] uppercase">
                        <p className="mb-1 text-[#ababab]">Relevant Coursework ↘</p>
                        <ul className="flex flex-wrap gap-x-3 bg-[#ededed] px-[3px] py-px text-black" aria-label="Relevant coursework">
                          {subjects.map((subject, index) => <li key={subject} className="inline-flex items-start gap-3">{subject}{index < subjects.length - 1 && <span aria-hidden="true">,</span>}</li>)}
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </AboutRow>
          </div>

          <section aria-labelledby="about-beyond" className="grid min-w-0 max-w-[480px] items-start gap-4 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-0 xl:pt-[160px]">
            <h2 id="about-beyond" className="font-['Inter:Regular'] text-[25px] leading-[27.3px] tracking-[1.04px] text-[#dbdbdb]">Beyond<br className="hidden sm:block" />{' '}Design</h2>
            <div className={`${copy} flex max-w-[324px] flex-col gap-6`}>
              <p>Outside of work, I’m usually somewhere between a long walk, a (few) sweet treats, or some side project I got curious about.</p>
              <p>I also enjoy actively getting to know fellow creative minds :)</p>
              <p>I like experimenting with colors and visual art through painting, collecting typography in the wild, finding new places, and puppies.</p>
            </div>
          </section>
        </div>
      </main>
      <Footer aboutPage />
    </>
  )
}
