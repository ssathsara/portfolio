import type { ReactNode } from 'react'
import { background, jobs, profile, projects, skills, type Project } from './data'

const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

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

function Header() {
  return (
    <header className="on-deep sticky top-0 z-10 bg-deep text-white">
      <div className={`${wrap} flex h-15 items-center justify-between gap-4`}>
        <a href="#top" className="hidden font-bold sm:block">Sathsara</a>
        <nav aria-label="Main" className="flex w-full justify-between text-sm sm:w-auto sm:gap-7 sm:text-base">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="py-2 text-mist hover:text-white">{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const outline = 'rounded-md px-5 py-3 font-semibold ring-1 ring-mist/60 ring-inset hover:bg-white/10'
  return (
    <section id="top" className="on-deep bg-deep text-white">
      <div className={`${wrap} grid gap-14 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.5fr_1fr] lg:gap-20`}>
        <div>
          <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">{profile.name}</h1>
          <p className="mt-6 text-xl font-semibold text-gold">{profile.role}, {profile.location}</p>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-mist">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-md bg-gold px-5 py-3 font-bold text-ink hover:bg-white">Email me</a>
            <a href={profile.cv} download className={outline}>Download CV</a>
            <External href={profile.github} className={outline}>GitHub</External>
          </div>
        </div>
        <nav aria-label="Project list" className="self-end">
          <h2 className="text-sm font-semibold text-mist">Selected projects</h2>
          <ul className="mt-3 border-t border-white/25">
            {projects.map((p) => (
              <li key={p.id} className="border-b border-white/25">
                <a href={`#${p.id}`} className="group block py-3">
                  <span className="block text-lg font-bold group-hover:text-gold">{p.name}</span>
                  <span className="block text-sm text-mist">{p.kind}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={`${wrap} pt-16 sm:pt-24`}>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function ProjectRow({ project: p }: { project: Project }) {
  return (
    <article id={p.id} className="grid items-start gap-x-14 gap-y-8 border-t border-line py-10 lg:grid-cols-[1fr_1.3fr] lg:py-14">
      <div>
        <p className="font-semibold text-teal">{p.kind}</p>
        <h3 className="mt-1 text-3xl font-bold tracking-tight">{p.name}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed marker:text-teal">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <External href={p.repo} className="mt-5 inline-block py-1 font-bold text-teal underline decoration-2 underline-offset-4 hover:text-ink">
          View code<span className="sr-only"> for {p.name} on GitHub</span>
        </External>
      </div>
      <div className="min-w-0">
        <External href={p.image.src} className="block overflow-hidden rounded-lg border border-line bg-white">
          <img {...p.image} loading="lazy" className="block h-auto w-full" />
        </External>
        <ol aria-label="Architecture" className="mt-5 flex flex-wrap items-center gap-y-2 text-sm font-semibold">
          {p.flow.map((step, i) => (
            <li key={step} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="h-px w-3 bg-teal sm:w-5" />}
              <span className="rounded border border-teal bg-white px-2.5 py-1.5 whitespace-nowrap">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">{p.stack.join(', ')}</p>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="projects" title="Projects">
          <p className="mb-8 -mt-4 text-muted">Screenshots show demo data.</p>
          {projects.map((p) => <ProjectRow key={p.id} project={p} />)}
        </Section>

        <Section id="experience" title="Experience">
          <ol>
            {jobs.map((j) => (
              <li key={j.company} className="grid gap-x-16 gap-y-3 border-t border-line py-8 md:grid-cols-[11rem_1fr]">
                <p className="font-semibold text-teal">{j.dates}</p>
                <div>
                  <h3 className="text-xl font-bold">{j.title}</h3>
                  <p className="text-muted">{j.company}</p>
                  <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 leading-relaxed marker:text-teal">
                    {j.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="grid gap-x-16 md:grid-cols-2">
            {skills.map((s) => (
              <div key={s.label} className="border-t border-line py-5">
                <dt className="font-bold">{s.label}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="background" title="Background">
          <div className="grid gap-x-16 pb-20 md:grid-cols-2">
            {background.map((b) => (
              <div key={b.heading} className="border-t border-line py-6">
                <h3 className="font-semibold text-teal">{b.heading}</h3>
                {b.entries.map((e) => (
                  <div key={e.title} className="mt-2">
                    <p className="font-bold">{e.title}</p>
                    <p className="text-muted">{e.detail}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Section>
      </main>

      <footer id="contact" className="on-deep bg-deep text-white">
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Hiring a full stack developer?</h2>
          <p className="mt-4 text-lg text-mist">Email is the best way to reach me.</p>
          <a href={`mailto:${profile.email}`} className="mt-7 inline-block text-lg font-bold break-all text-gold underline decoration-2 underline-offset-6 hover:text-white sm:text-2xl">
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-6 font-semibold">
            <External href={profile.linkedin} className="py-1 hover:text-gold">LinkedIn</External>
            <External href={profile.github} className="py-1 hover:text-gold">GitHub</External>
            <a href={profile.cv} download className="py-1 hover:text-gold">Download CV</a>
          </div>
        </div>
      </footer>
    </>
  )
}
