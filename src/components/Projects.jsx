import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Eye, Github, Layers, Monitor, Terminal } from 'lucide-react';
import { PROJECTS, PROJECT_TABS } from '../data/portfolioData';
import ProjectPreviewDialog from './ProjectPreviewDialog';

function ProjectScreenshot({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
      {/* Browser chrome top bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full border border-[var(--text-primary)]" />
          <span className="h-2 w-2 rounded-full border border-neutral-400" />
          <span className="h-2 w-2 rounded-full border border-neutral-300 dark:border-neutral-600" />
        </div>
        <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
          {project.liveUrl
            ? project.liveUrl.replace('https://', '')
            : project.addressLabel || 'demo-sandbox · deploy slot open'}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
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
        /* Architectural drop-in wireframe container when screenshot is unavailable */
        <div className="swiss-grid-bg flex min-h-0 w-full flex-1 flex-col justify-between p-5 text-[var(--text-primary)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--text-primary)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
              {project.id === 'linkflow' ? (
                <Terminal className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Monitor className="h-3 w-3" aria-hidden="true" />
              )}
              <span>Preview Container</span>
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.index} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-2.5 opacity-85" aria-hidden="true">
            <div className="col-span-2 space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
              <div className="h-2.5 w-2/3 rounded bg-[var(--text-primary)]" />
              <div className="h-2 w-full rounded bg-neutral-300 dark:bg-neutral-700" />
              <div className="h-2 w-4/5 rounded bg-neutral-300 dark:bg-neutral-700" />
            </div>
            <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
              <div className="h-2.5 w-full rounded bg-neutral-700 dark:bg-neutral-400" />
              <div className="h-6 w-full rounded border border-dashed border-[var(--border-subtle)]" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
            <span>Drop screenshot at:</span>
            <code className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-[var(--text-primary)]">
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
  const [previewProject, setPreviewProject] = useState(null);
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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              01 / PORTFOLIO ARCHIVE
            </p>
            <h2
              id="work-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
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
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] opacity-70">[{tab.count}]</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* JP Staffing Context Note when filtering JP Staffing assignments */}
        {activeTab === 'jp-staffing' && (
          <div className="mb-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-4 text-sm text-[var(--text-secondary)]">
            <strong className="font-semibold text-[var(--text-primary)]">Why JP Staffing is here:</strong>{' '}
            These three projects were built as hands-on technical selection assessments for JP Staffing&apos;s US-based API CTC and API Export teams—demonstrating practical lead lookup, recruiter outreach automation, and UX problem-solving.
          </div>
        )}

        {/* Projects Grid (Tabpanel) */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_12px_32px_-16px_rgba(10,10,10,0.22)]"
            >
              <div>
                <ProjectScreenshot project={project} />

                <div className="p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.categoryLabel}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      [{project.index}]
                    </span>
                  </div>

                  <h3 className="mb-3 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.description}
                  </p>

                  {/* Metrics strip */}
                  <ul className="mb-4 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {metric}
                      </li>
                    ))}
                  </ul>

                  {/* Structured Technical Specs */}
                  {project.specs && (
                    <dl className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center justify-between gap-3 py-1.5 text-xs"
                        >
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                            {spec.label}
                          </dt>
                          <dd className="text-right font-mono text-[11px] font-medium text-[var(--text-primary)]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>

              {/* Card Footer: Tech Stack Tags + Interactive Preview / Live Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 py-4 sm:px-7">
                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {!project.liveUrl && (
                    <span className="inline-flex min-h-[38px] items-center rounded-full border border-dashed border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      Live Demo Slot
                    </span>
                  )}

                  {project.previewType && (
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Open interactive sandbox preview for ${project.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--btn-solid-bg)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--btn-solid-text)] transition-colors hover:bg-[var(--btn-solid-hover)] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Interactive Preview</span>
                    </button>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--btn-solid-bg)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--btn-solid-text)] transition-colors hover:bg-[var(--btn-solid-hover)]"
                    >
                      <span>{project.ctaLabel || 'Live Demo'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectPreviewDialog project={previewProject} onClose={() => setPreviewProject(null)} />
    </section>
  );
}
