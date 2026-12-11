import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';
import { EXPERIENCE_EDUCATION, LEADERSHIP_COMMUNITY } from '../data/portfolioData';

const TYPE_ICONS = {
  EXPERIENCE: Briefcase,
  EDUCATION: GraduationCap,
  CERTIFICATION: Award,
  LEADERSHIP: Users,
};

function ExperienceRow({ item, index }) {
  const Icon = TYPE_ICONS[item.type] || Briefcase;

  return (
    <article className="grid grid-cols-1 gap-4 px-6 py-7 transition-colors hover:bg-[#181818]/70 sm:px-10 sm:py-9 lg:grid-cols-12 lg:items-start lg:gap-8">
      {/* Left: Index & Period */}
      <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-4 lg:flex-col lg:items-start">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-400">
          <Icon className="h-3.5 w-3.5 text-neutral-300" aria-hidden="true" />
          <span>
            0{index + 1} / {item.type}
          </span>
        </div>
        <time className="font-mono text-xs font-medium text-neutral-300 sm:text-sm">
          {item.period}
        </time>
      </div>

      {/* Center: Organization & Role */}
      <div className="lg:col-span-5">
        <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          {item.organization}
        </h3>
        <p className="mt-1 text-sm font-medium text-neutral-300 sm:text-base">
          {item.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          {item.details}
        </p>
      </div>

      {/* Right: Distinction Pill */}
      <div className="flex lg:col-span-3 lg:justify-end">
        <span className="inline-flex items-center rounded-full border border-[#262626] bg-[#181818] px-3.5 py-1.5 font-mono text-xs font-medium text-neutral-200">
          {item.badge}
        </span>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dark Contrast Container */}
        <div className="overflow-hidden rounded-3xl border border-[#262626] bg-[#0a0a0a] text-white">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#262626] px-6 py-8 sm:flex-row sm:items-end sm:px-10 sm:py-10">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400">
                03 / BACKGROUND &amp; CREDENTIALS
              </p>
              <h2
                id="experience-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
              >
                /EXPERIENCE &amp; EDUCATION
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
              Mumbai · Field &amp; Academic Track
            </p>
          </div>

          {/* Entries with sleek #262626 divider lines */}
          <div className="divide-y divide-[#262626]">
            {EXPERIENCE_EDUCATION.map((item, idx) => (
              <ExperienceRow key={item.id} item={item} index={idx} />
            ))}
          </div>

          {/* Adjacent Sub-section: Leadership & Community */}
          <div className="border-t border-[#262626]">
            <div className="flex flex-col justify-between gap-2 border-b border-[#262626] bg-[#181818]/40 px-6 py-4 sm:flex-row sm:items-center sm:px-10">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-300">
                /LEADERSHIP &amp; COMMUNITY
              </p>
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                Campus &amp; Event Operations
              </span>
            </div>

            <div className="divide-y divide-[#262626]">
              {LEADERSHIP_COMMUNITY.map((item, idx) => (
                <ExperienceRow key={item.id} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
