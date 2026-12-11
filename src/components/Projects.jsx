import { useRef, useState } from 'react';
import { ArrowUpRight, Github, Layers, Monitor, Terminal } from 'lucide-react';
import { PROJECTS, PROJECT_TABS } from '../data/portfolioData';

function ProjectScreenshot({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-black">
      {/* NIKAR-inspired dark gallery chrome bar */}
      <div className="flex items-center justify-between border-b border-[#222222] bg-[#080808] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full border border-neutral-500" />
          <span className="h-2 w-2 rounded-full border border-neutral-700" />
        </div>
        <span className="truncate font-mono text-[11px] tracking-wide text-neutral-300">
          {project.liveUrl.replace('https://', '')}
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400">
          // {project.index}
        </span>
      </div>

      {!imgFailed ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={600}
          loading={project.index === '01' || project.index === '02' ? 'eager' : 'lazy'}
          fetchPriority={project.index === '01' || project.index === '02' ? 'high' : 'auto'}
          onError={() => setImgFailed(true)}
          decoding="async"
          className="h-[calc(100%-37px)] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="nikar-halftone flex h-[calc(100%-37px)] w-full flex-col justify-between bg-black p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#333] bg-[#111] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
              {project.id === 'linkflow' ? (
                <Terminal className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Monitor className="h-3 w-3" aria-hidden="true" />
              )}
              <span>Preview Container</span>
            </span>
            <span className="font-mono text-[11px] text-neutral-400">{project.index} / 04</span>
          </div>
          <div className="flex items-center justify-between border-t border-[#222] pt-2.5 font-mono text-[11px] text-neutral-400">
            <span>public{project.image}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');
  const tabRefs = useRef([]);

  const filteredProjects = PROJECTS.filter((project) =>
    project.categories.includes(activeTab)
  );

  const handleTabKeyDown = (e, index) => {
    const count = PROJECT_TABS.length;
    let nextIndex = null;

    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(PROJECT_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="border-b border-[#e5e5e5]/70 bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#0a0a0a]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-700">
              01 / PORTFOLIO ARCHIVE
            </p>
            <h2
              id="work-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#0a0a0a] sm:text-5xl"
            >
              /SELECTED WORK
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {PROJECT_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs font-semibold tracking-tight transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                      : 'border-[#0a0a0a]/15 bg-white/80 text-neutral-700 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] opacity-65">[{tab.count}]</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* NIKAR-Inspired Monochrome Poster Cards */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="nikar-halftone group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262626] bg-[#080808] text-white shadow-[0_18px_40px_-18px_rgba(10,10,10,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-white/60"
            >
              <div>
                <ProjectScreenshot project={project} />

                <div className="p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                      <Layers className="h-3.5 w-3.5 text-neutral-300" aria-hidden="true" />
                      <span>{project.categoryLabel}</span>
                    </span>
                    <span className="rounded-full border border-[#333333] bg-[#141414] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-200">
                      IB PRODUCTS · {project.index}
                    </span>
                  </div>

                  <h3 className="mb-3 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                    {project.description}
                  </p>

                  {/* Metrics strip inspired by NIKAR card box */}
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="rounded-md border border-[#2c2c2e] bg-[#121212] px-2.5 py-1 font-mono text-[11px] text-neutral-200"
                      >
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#222222] bg-[#0d0d0d] px-6 py-4 sm:px-7">
                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#2e2e32] bg-[#161618] px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#333333] bg-[#141414] px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:border-white"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-mono text-xs font-bold text-[#0a0a0a] transition-colors hover:bg-neutral-200"
                  >
                    <span>{project.ctaLabel || 'Live Demo'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
