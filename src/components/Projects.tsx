'use client';

import { useRef, useState } from 'react';
import { ExternalLink, Github, Globe, LayoutDashboard, LayoutGrid, Layers, ShoppingBag } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects, projectTypes, type Project, type ProjectType } from '../data/projects';

const CARD_LIMIT = 6;

const typeDetails: Record<ProjectType, { Icon: typeof Globe; cover: string }> = {
  'SaaS & Platforms': { Icon: Layers, cover: 'from-indigo-600 to-violet-800' },
  'E-Commerce': { Icon: ShoppingBag, cover: 'from-purple-600 to-indigo-800' },
  Dashboards: { Icon: LayoutDashboard, cover: 'from-blue-600 to-indigo-800' },
  Websites: { Icon: Globe, cover: 'from-violet-600 to-blue-800' },
};

const tabs = [
  { type: null, label: 'All', Icon: LayoutGrid, projects },
  ...projectTypes.map((type) => ({
    type,
    label: type,
    Icon: typeDetails[type].Icon,
    projects: projects.filter((project) => project.type === type),
  })),
];

function ProjectCard({ project, index, hidden }: { project: Project; index: number; hidden: boolean }) {
  const { Icon, cover } = typeDetails[project.type];
  const name = project.shortTitle ?? project.title;

  return (
    <li
      data-tilt
      data-reveal="up"
      style={{ '--d': `${(index % 3) * 0.1}s` } as React.CSSProperties}
      className="surface shine group flex flex-col"
      hidden={hidden}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`${name} home page`}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="aspect-[8/5] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className={`flex aspect-[8/5] flex-col items-center justify-center gap-4 bg-linear-to-br px-6 text-white ${cover}`} aria-hidden="true">
          <Icon className="h-12 w-12 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6" strokeWidth={1.5} />
          <span className="text-center text-2xl font-black">{name}</span>
        </div>
      )}

      <div className="relative flex flex-1 flex-col border-t border-line bg-card p-6">
        <p className="text-sm text-link">{project.type}</p>
        <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
        <p className="mt-2 text-ink-soft">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.slice(0, 4).map((tag) => (
            <li key={tag} className="chip">{tag}</li>
          ))}
        </ul>

        <details className="mt-4 mb-5">
          <summary className="cursor-pointer font-medium">How it is built</summary>
          <p className="mt-2 text-[15px] text-ink-soft">{project.architecture}</p>
        </details>

        {(project.url || project.repo) && (
          <div className="mt-auto flex flex-wrap gap-5 border-t border-line pt-4 font-bold">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-link hover:underline"
                aria-label={`Visit site: ${project.title} (opens in new tab)`}
              >
                Visit site
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-link hover:underline"
                aria-label={`Source code: ${project.title} (opens in new tab)`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const matches = tabs[activeTab].projects;
  const isLimited = !showAll && matches.length > CARD_LIMIT;

  const selectTab = (index: number) => {
    setActiveTab(index);
    setShowAll(false);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent) => {
    const next = {
      ArrowRight: (activeTab + 1) % tabs.length,
      ArrowLeft: (activeTab - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="projects" className="scroll-mt-20 py-20 lg:py-28" aria-label="Featured Projects">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading label="Projects" title="Things I have" accent="shipped">
          SaaS platforms, online stores, dashboards and websites.
        </SectionHeading>

        <div
          data-reveal="up"
          className="mb-10 flex flex-wrap justify-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Project type"
          onKeyDown={handleTabKeyDown}
        >
          {tabs.map(({ label, Icon, projects: tabProjects }, index) => {
            const isActive = index === activeTab;
            return (
              <button
                key={label}
                ref={(element) => { tabRefs.current[index] = element; }}
                type="button"
                role="tab"
                id={`project-tab-${index}`}
                aria-selected={isActive}
                aria-controls="project-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(index)}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-[15px] font-bold transition-colors sm:px-5 ${isActive
                  ? 'brand-gradient border-transparent text-white shadow-lg shadow-indigo-900/20'
                  : 'border-line bg-card text-ink hover:border-link hover:text-link'
                  }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
                <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-ink-soft'}`}>{tabProjects.length}</span>
              </button>
            );
          })}
        </div>

        {/* Every match stays in the HTML so search engines see it; cards past the limit are hidden.
            The key restarts the entrance animation when the tab changes. */}
        <div id="project-panel" role="tabpanel" aria-labelledby={`project-tab-${activeTab}`}>
          <ul key={activeTab} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {matches.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} hidden={isLimited && index >= CARD_LIMIT} />
            ))}
          </ul>

          {isLimited && (
            <div className="mt-10 text-center">
              <button type="button" onClick={() => setShowAll(true)} className="btn btn-secondary">
                Show all {matches.length} projects
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
