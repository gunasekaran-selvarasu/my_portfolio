'use client';

import { ArrowRight, Braces, Cloud, Database, Github, Linkedin, Mail, Server } from 'lucide-react';
import Counter from './Counter';
import RoleTyper from './RoleTyper';
import { projects } from '../data/projects';

const technologies = ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MySQL', 'AWS'];

const socialLinks = [
  { href: 'https://github.com/gunasekaran-selvarasu', label: 'GitHub', Icon: Github },
  { href: 'https://linkedin.com/in/gunasekaran-selvarasu', label: 'LinkedIn', Icon: Linkedin },
];

const orbitIcons = [
  { Icon: Database, position: 'top-0 left-1/2 -mt-5.5 -ml-5.5', tile: 'from-blue-500 to-blue-700' },
  { Icon: Cloud, position: 'top-1/2 right-0 -mt-5.5 -mr-5.5', tile: 'from-sky-500 to-indigo-600' },
  { Icon: Braces, position: 'bottom-0 left-1/2 -mb-5.5 -ml-5.5', tile: 'from-indigo-500 to-indigo-700' },
  { Icon: Server, position: 'top-1/2 left-0 -mt-5.5 -ml-5.5', tile: 'from-violet-500 to-purple-700' },
];

const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as React.CSSProperties;

/** The photo with its background removed. The ring crops the shoulders, and the head rises above it. */
function Portrait({ headOnly = false }: { headOnly?: boolean }) {
  return (
    <div className={`pointer-events-none absolute inset-x-1.5 bottom-1.5 h-[116%] overflow-hidden rounded-b-full ${headOnly ? 'head-only' : ''}`} aria-hidden={headOnly || undefined}>
      <picture>
        <source srcSet="/profile/gunasekaran_selvarasu_cutout.avif" type="image/avif" />
        <img
          src="/profile/gunasekaran_selvarasu_cutout.webp"
          alt={headOnly ? '' : 'Gunasekaran Selvarasu'}
          width={720}
          height={720}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="depth-front absolute -bottom-[3%] left-[-10%] h-auto w-[120%] max-w-none"
        />
      </picture>
    </div>
  );
}

export default function Hero() {
  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="scroll-mt-20 pt-28 pb-16 lg:pt-36 lg:pb-24" aria-label="About and Introduction">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="enter text-2xl text-ink-soft sm:text-3xl">Hi, I'm</p>
          <h1 className="enter" style={delay(0.08)}>
            <span className="block text-[clamp(2.9rem,13.5vw,4.5rem)] leading-[1.02] font-black tracking-[-0.03em] lg:text-[clamp(4.5rem,7vw,5.75rem)]">
              Gunasekaran <span className="block">Selvarasu</span>
            </span>{' '}
            <span className="sr-only">Senior Fullstack Developer</span>
            <RoleTyper />
          </h1>

          <p style={delay(0.16)} className="enter mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ink-soft">
            I build FSqlStudio, a SQL IDE for Oracle Fusion Cloud. Before that: SaaS platforms, dashboards and online
            stores, from database to interface.
          </p>

          <ul style={delay(0.24)} className="enter mt-6 flex flex-wrap gap-2" aria-label="Main technologies">
            {technologies.map((name) => (
              <li key={name} className="skill-chip rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-bold hover:text-link">{name}</li>
            ))}
          </ul>

          <div style={delay(0.32)} className="enter mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => handleScrollTo('#projects')} className="btn btn-primary shine group">
              See all projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => handleScrollTo('#contact')} className="btn btn-secondary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get in touch
            </button>
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${label} (opens in new tab)`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Portrait with floating cards. Padding reserves the space the cards hang into. */}
        <div className="relative mx-auto w-full max-w-[21rem] pt-36 pb-14 sm:max-w-md sm:pt-40">
          <div className="enter-photo relative mx-auto aspect-square w-[84%]">
            {/* The layers shift by different amounts as this tilts, which gives the depth */}
            <div data-tilt="depth" className="relative h-full rounded-full">
              <div className="brand-gradient morph absolute -inset-5 rounded-full opacity-20" aria-hidden="true" />
              <div className="brand-gradient photo-ring absolute inset-0 rounded-full p-1.5 shadow-2xl shadow-indigo-900/20" aria-hidden="true">
                <div className="photo-disc h-full rounded-full" />
              </div>
              <Portrait />
              <div className="depth-mid absolute inset-0" aria-hidden="true">
                <div className="orbit absolute inset-0">
                  {orbitIcons.map(({ Icon, position, tile }) => (
                    <span key={position} className={`absolute flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-lg ${position} ${tile}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                  ))}
                </div>
              </div>
              {/* The head again, above the icons, so they pass behind it */}
              <Portrait headOnly />
            </div>
          </div>

          <div className="surface float absolute -top-2 right-0 sm:-right-6 px-4 py-3 sm:px-5 sm:py-4" aria-hidden="true">
            <div className="mb-2 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            </div>
            <pre className="font-mono text-xs leading-relaxed sm:text-sm">
              <span className="font-bold text-link">function</span> App() {'{\n'}
              {'  '}<span className="font-bold text-link">return</span> <span className="text-purple-700 dark:text-purple-300">{'<YourIdea />'}</span>;{'\n}'}
            </pre>
          </div>

          <dl className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-2 sm:gap-3">
            {([
              [<Counter key="years" to={5} suffix="+" />, 'years'],
              [<Counter key="projects" to={projects.length} suffix="+" />, 'projects'],
              ['AWS', 'certified'],
            ] as const).map(([value, label]) => (
              <div key={label} className="surface flex flex-col-reverse px-3 py-3 text-center">
                <dt className="text-sm text-ink-soft">{label}</dt>
                <dd className="text-gradient text-2xl font-black sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
