import { useState, type ReactNode } from 'react'
import { background, jobs, profile, projects, skills, type Project } from './data'

const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-8'

const navLinks = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

function External({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  )
}

function Header() {
  return (
    <header className="on-deep sticky top-0 z-10 border-b border-white/10 bg-deep text-white">
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" className="hidden text-lg font-bold tracking-tight sm:block">Sathsara</a>
        <nav aria-label="Main" className="flex w-full justify-between text-sm font-medium sm:-mr-4 sm:w-auto sm:gap-1 sm:text-base">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full py-2 text-mist transition-colors hover:text-white sm:px-4 sm:hover:bg-white/10">{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Showcase() {
  const [activeId, setActiveId] = useState(projects[0].id)
  const active = projects.find((p) => p.id === activeId) ?? projects[0]

  return (
    <div className="min-w-0">
      <div role="group" aria-label="Choose a project to preview" className="flex flex-wrap gap-1">
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === active.id}
            onClick={() => setActiveId(p.id)}
            className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-semibold text-mist transition-colors hover:bg-white/10 hover:text-white aria-pressed:bg-white aria-pressed:text-deep"
          >
            {p.name}
          </button>
        ))}
      </div>
      <a href={`#${active.id}`} aria-label={`Read about ${active.name}`} className="group mt-4 block rounded-2xl">
        <span className="relative block aspect-[1440/757] overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/40">
          {projects.map((p) => (
            <img
              key={p.id}
              src={p.images[0].src}
              width={p.images[0].width}
              height={p.images[0].height}
              alt={p.id === active.id ? p.images[0].alt : ''}
              aria-hidden={p.id !== active.id}
              className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ${p.id === active.id ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </span>
        <span className="mt-4 flex items-center justify-between gap-4">
          <span className="text-mist">{active.kind}</span>
          <span className="flex items-center gap-1 font-semibold whitespace-nowrap transition-colors group-hover:text-gold">
            Details <Arrow className="rotate-135" />
          </span>
        </span>
      </a>
    </div>
  )
}

function Hero() {
  const outline = 'rounded-full px-6 py-3 font-semibold ring-1 ring-mist/50 ring-inset transition-colors hover:bg-white/10'
  return (
    <section id="top" className="on-deep bg-deep text-white">
      <div className={`${wrap} pt-10 pb-16 sm:pt-14 sm:pb-20`}>
        <h1 className="text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.1] font-extrabold tracking-tight lg:whitespace-nowrap">{profile.name}</h1>
        <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.55fr]">
          <div className="min-w-0">
            <p className="text-2xl leading-snug font-semibold text-gold">
              {profile.role}
              <span className="block text-mist">{profile.location}</span>
            </p>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mist">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="rounded-full bg-gold px-6 py-3 font-bold text-ink transition-colors hover:bg-white">Email me</a>
              <a href={profile.cv} download className={outline}>Download CV</a>
              <External href={profile.github} className={outline}>GitHub</External>
            </div>
          </div>
          <Showcase />
        </div>
      </div>
    </section>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{children}</h2>
}

function SplitSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={`${wrap} grid gap-x-16 gap-y-8 pt-20 sm:pt-28 lg:grid-cols-[1fr_2.2fr]`}>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionTitle>{title}</SectionTitle>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-tint px-3 py-1 text-sm font-medium">{item}</li>
      ))}
    </ul>
  )
}

function Gallery({ project: p }: { project: Project }) {
  const [index, setIndex] = useState(0)
  const image = p.images[index]

  return (
    <div className="flex min-w-0 flex-col justify-center gap-4 bg-tint p-4 sm:p-6 lg:p-8">
      <External href={image.src} className="block overflow-hidden rounded-xl bg-white shadow-lg shadow-deep/10">
        <img {...image} loading="lazy" className="block aspect-[16/10] w-full object-contain" />
        <span className="sr-only">Open full-size screenshot</span>
      </External>
      <div role="group" aria-label={`${p.name} screenshots`} className="grid grid-cols-6 gap-2">
        {p.images.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            aria-pressed={i === index}
            aria-label={`Show screenshot ${i + 1} of ${p.images.length}: ${shot.alt}`}
            onClick={() => setIndex(i)}
            className="cursor-pointer overflow-hidden rounded-md bg-white opacity-70 ring-1 ring-line transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-teal"
          >
            <img src={shot.src} alt="" width={shot.width} height={shot.height} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article
      id={p.id}
      className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white lg:grid lg:grid-cols-[1.35fr_1fr]"
    >
      <Gallery project={p} />
      <div className="flex grow flex-col p-6 sm:p-9">
        <p className="font-semibold text-teal">{p.kind}</p>
        <h3 className="mt-1 text-3xl font-bold tracking-tight">{p.name}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
        <ul className="mt-5 mb-7 list-disc space-y-2 pl-5 leading-relaxed marker:text-teal">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <div className="mt-auto space-y-5 border-t border-line pt-6">
          <ol aria-label="Architecture" className="flex flex-wrap items-center gap-y-1 text-sm font-semibold">
            {p.flow.map((step, i) => (
              <li key={step} className="flex items-center whitespace-nowrap">
                {i > 0 && <span aria-hidden="true" className="mx-2 h-px w-4 bg-teal" />}
                {step}
              </li>
            ))}
          </ol>
          <Chips items={p.stack} />
          <External href={p.repo} className="inline-flex items-center gap-1.5 rounded-full bg-deep px-5 py-2.5 font-semibold text-white transition-colors hover:bg-teal">
            View code<span className="sr-only"> for {p.name} on GitHub</span> <Arrow />
          </External>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main className="pb-24 sm:pb-32">
        <Hero />

        <section id="projects" className={`${wrap} pt-20 sm:pt-28`}>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <SectionTitle>Projects</SectionTitle>
            <p className="text-muted">Screenshots show demo data.</p>
          </div>
          <div className="mt-10 grid gap-6">
            {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>

        <SplitSection id="experience" title="Experience">
          <ol className="ml-2 space-y-12 border-l-2 border-line">
            {jobs.map((j, i) => (
              <li key={j.company} className="relative pl-7 sm:pl-10">
                <span aria-hidden="true" className={`absolute top-1 -left-[9px] size-4 rounded-full border-2 border-teal ${i === 0 ? 'bg-teal' : 'bg-paper'}`} />
                <p className="font-semibold text-teal">{j.dates}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">{j.title}</h3>
                <p className="mt-1 text-lg text-muted">{j.company}</p>
                <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 leading-relaxed marker:text-teal">
                  {j.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </SplitSection>

        <SplitSection id="skills" title="Skills">
          <dl className="border-b border-line">
            {skills.map((s) => (
              <div key={s.label} className="grid gap-x-8 gap-y-3 border-t border-line py-5 sm:grid-cols-[9rem_1fr]">
                <dt className="text-lg font-bold">{s.label}</dt>
                <dd><Chips items={s.items.split(', ')} /></dd>
              </div>
            ))}
          </dl>
        </SplitSection>

        <SplitSection id="background" title="Background">
          <div className="border-b border-line">
            {background.map((b) => (
              <div key={b.heading} className="grid gap-x-8 gap-y-3 border-t border-line py-6 sm:grid-cols-[9rem_1fr]">
                <h3 className="text-lg font-bold">{b.heading}</h3>
                <div className="space-y-4">
                  {b.entries.map((e) => (
                    <div key={e.title}>
                      <p className="leading-snug font-semibold">{e.title}</p>
                      <p className="mt-1 text-muted">{e.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SplitSection>
      </main>

      <footer id="contact" className="on-deep bg-deep text-white">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className="max-w-4xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Hiring a full stack developer?</h2>
          <p className="mt-5 text-lg text-mist">Email is the best way to reach me.</p>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-block rounded-full bg-gold px-6 py-4 font-bold break-all text-ink transition-colors hover:bg-white sm:px-8 sm:text-xl">
            {profile.email}
          </a>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-8 font-semibold">
            <External href={profile.linkedin} className="flex items-center gap-1 py-1 transition-colors hover:text-gold">LinkedIn <Arrow /></External>
            <External href={profile.github} className="flex items-center gap-1 py-1 transition-colors hover:text-gold">GitHub <Arrow /></External>
            <a href={profile.cv} download className="py-1 transition-colors hover:text-gold">Download CV</a>
          </div>
        </div>
      </footer>
    </>
  )
}
