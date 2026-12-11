import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Layers, Monitor, Terminal } from 'lucide-react';
import { PROJECTS, PROJECT_TABS } from '../data/portfolioData';

function ProjectScreenshot({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col overflow-hidden border-b border-[#e5e5e5] bg-neutral-100">
      {/* Browser chrome top bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#e5e5e5] bg-white px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full border border-[#0a0a0a]" />
          <span className="h-2 w-2 rounded-full border border-neutral-400" />
          <span className="h-2 w-2 rounded-full border border-neutral-300" />
        </div>
        <span className="truncate font-mono text-[11px] text-neutral-500">
          {project.liveUrl.replace('https://', '')}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          {project.index}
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
          className="min-h-0 w-full flex-1 object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        /* Architectural drop-in wireframe container when screenshot PNG is not yet placed */
        <div className="swiss-grid-bg flex min-h-0 w-full flex-1 flex-col justify-between p-5 text-[#0a0a0a]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0a0a0a] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
              {project.id === 'linkflow' ? (
                <Terminal className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Monitor className="h-3 w-3" aria-hidden="true" />
              )}
              <span>Preview Container</span>
            </span>
            <span className="font-mono text-[11px] text-neutral-500">{project.index} / 04</span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-2.5 opacity-85" aria-hidden="true">
            <div className="col-span-2 space-y-2 rounded-lg border border-[#0a0a0a]/20 bg-white p-3">
              <div className="h-2.5 w-2/3 rounded bg-[#0a0a0a]" />
              <div className="h-2 w-full rounded bg-neutral-200" />
              <div className="h-2 w-4/5 rounded bg-neutral-200" />
            </div>
            <div className="space-y-2 rounded-lg border border-[#0a0a0a]/20 bg-white p-3">
              <div className="h-2.5 w-full rounded bg-neutral-800" />
              <div className="h-6 w-full rounded border border-dashed border-neutral-300" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e5e5] pt-2.5 font-mono text-[11px] text-neutral-600">
            <span>Drop screenshot at:</span>
            <code className="rounded bg-white px-2 py-0.5 text-[#0a0a0a] border border-[#e5e5e5]">
              public{project.image}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');
  const tablistRef = useRef(null);
  const tabRefs = useRef([]);

  const filteredProjects = PROJECTS.filter((project) =>
    project.categories.includes(activeTab)
  );

  // Fallback scrollability edge fades when CSS scroll-driven animations are unsupported
  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller) return undefined;
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')) {
      return undefined;
    }

    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? 'more-start' : 'more-end',
            intersectionRatio < 1
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: '1px' }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const selectTab = (index) => {
    const tab = PROJECT_TABS[index];
    if (!tab) return;
    setActiveTab(tab.id);
    tabRefs.current[index]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      container: 'nearest',
    });
  };

  const handleTabKeyDown = (e, index) => {
    const count = PROJECT_TABS.length;
    let nextIndex = null;

    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="border-b border-[#e5e5e5] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#e5e5e5] pb-6 md:flex-row md:items-end">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">
              01 / PORTFOLIO ARCHIVE
            </p>
            <h2
              id="work-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#0a0a0a] sm:text-5xl"
            >
              /SELECTED WORK
            </h2>
          </div>

          {/* Single-row scrollbar-free horizontal Tablist */}
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Filter projects by category"
            className="swiss-tablist max-w-full shrink-0 gap-1.5 sm:gap-2"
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
                  onClick={() => selectTab(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`swiss-tab inline-flex min-h-[42px] items-center gap-1.5 px-3 py-2 font-mono text-xs font-medium tracking-tight transition-colors sm:px-3.5 cursor-pointer ${
                    isSelected
                      ? 'text-[#0a0a0a]'
                      : 'text-neutral-500 hover:text-[#0a0a0a]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] text-neutral-400">[{tab.count}]</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid (Tabpanel) */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white transition-all duration-300 hover:border-[#0a0a0a] hover:shadow-[0_12px_32px_-16px_rgba(10,10,10,0.2)]"
            >
              <div>
                <ProjectScreenshot project={project} />

                <div className="p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.categoryLabel}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0a0a0a]">
                      [{project.index}]
                    </span>
                  </div>

                  <h3 className="mb-3 font-display text-xl font-bold tracking-tight text-[#0a0a0a] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {project.description}
                  </p>

                  {/* Metrics strip */}
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="rounded-md border border-[#e5e5e5] bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-700"
                      >
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer: Tech Stack Tags + External Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e5e5] bg-neutral-50/70 px-6 py-4 sm:px-7">
                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#e5e5e5] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0a0a0a]"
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
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#0a0a0a] transition-colors hover:border-[#0a0a0a]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0a0a0a] px-4 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#181818]"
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
