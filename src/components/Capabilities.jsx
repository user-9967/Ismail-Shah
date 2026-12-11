import { useState } from 'react';
import { Plus, Cpu, Globe, Network, Database } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

const ICONS = {
  'cap-web': Globe,
  'cap-infra': Network,
  'cap-hardware': Cpu,
  'cap-data': Database,
};

export default function Capabilities() {
  const [openMap, setOpenMap] = useState({
    'cap-web': true,
    'cap-infra': false,
    'cap-hardware': false,
    'cap-data': false,
  });

  const allExpanded = CAPABILITIES.every((cap) => openMap[cap.id]);

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    const updated = {};
    for (const cap of CAPABILITIES) {
      updated[cap.id] = nextState;
    }
    setOpenMap(updated);
  };

  const handleItemToggle = (id, isOpen) => {
    setOpenMap((prev) => {
      if (prev[id] === isOpen) return prev;
      return { ...prev, [id]: isOpen };
    });
  };

  return (
    <section
      id="capabilities"
      tabIndex={-1}
      aria-labelledby="capabilities-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              02 / T-SHAPED ENGINEERING PROFILE
            </p>
            <h2
              id="capabilities-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              /CORE CAPABILITIES
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Software × Hardware × Networking
            </span>
            <button
              type="button"
              onClick={handleToggleAll}
              aria-expanded={allExpanded}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-solid-bg)] hover:text-[var(--btn-solid-text)] cursor-pointer"
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
        </div>

        {/* Native <details> Accordion Grid */}
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {CAPABILITIES.map((cap) => {
            const Icon = ICONS[cap.id] || Globe;
            const isOpen = !!openMap[cap.id];

            return (
              <details
                key={cap.id}
                open={isOpen}
                onToggle={(e) => handleItemToggle(cap.id, e.currentTarget.open)}
                className="capability-details group bg-[var(--bg-page)] transition-colors open:bg-[var(--bg-subtle)]"
              >
                {/* No heading elements inside <summary> for JAWS/TalkBack button semantics */}
                <summary className="flex min-h-[72px] flex-wrap items-center justify-between gap-4 px-2 py-5 text-left transition-colors hover:bg-[var(--bg-subtle)] sm:px-4">
                  <div className="flex min-w-0 items-center gap-3.5 sm:gap-5">
                    <span
                      className="capability-marker inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)]"
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>

                    <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                      {cap.index}
                    </span>

                    <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {cap.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pl-11 sm:pl-0">
                    <span className="hidden font-mono text-xs text-[var(--text-muted)] lg:inline">
                      {cap.summary}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-primary)]">
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      <span>{cap.discipline}</span>
                    </span>
                  </div>
                </summary>

                <div className="border-t border-[var(--border-subtle)] px-4 pb-7 pt-5 sm:pl-20 sm:pr-6">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                        {cap.description}
                      </p>
                      <ul className="space-y-2">
                        {cap.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 lg:col-span-5">
                      <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                        Tools &amp; Domain Stack
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {cap.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
