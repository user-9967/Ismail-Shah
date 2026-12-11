import { ArrowUpRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import CopyEmailButton from './CopyEmailButton';

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="swiss-grid-bg relative overflow-hidden border-b border-[#e5e5e5] bg-transparent pb-12"
    >
      {/* Layered Wayfare paper-cut horizon across bottom of hero */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-28 w-full sm:h-36"
      >
        <defs>
          <filter id="heroPaperShadow" x="-10%" y="-20%" width="120%" height="140%">
            <feDropShadow dx="0" dy="-5" stdDeviation="7" floodColor="#0a0a0a" floodOpacity="0.08" />
          </filter>
        </defs>
        <path
          d="M0,95 C260,40 480,130 760,72 C1020,18 1240,105 1440,58 L1440,220 L0,220 Z"
          fill="#DCE4E8"
          filter="url(#heroPaperShadow)"
        />
        <path
          d="M0,135 C300,92 520,165 820,115 C1100,68 1270,145 1440,110 L1440,220 L0,220 Z"
          fill="#D7DFD1"
          filter="url(#heroPaperShadow)"
        />
        <path
          d="M0,175 C360,142 620,200 940,158 C1180,126 1330,175 1440,152 L1440,220 L0,220 Z"
          fill="#EAE0D0"
          filter="url(#heroPaperShadow)"
        />
        <path
          d="M0,202 C410,182 690,216 1020,192 C1220,176 1350,204 1440,194 L1440,220 L0,220 Z"
          fill="#E8CFC2"
          filter="url(#heroPaperShadow)"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Top Swiss Metadata Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e5e5] pb-4 font-mono text-xs uppercase tracking-widest text-neutral-500">
          <span>/00 — PORTFOLIO INDEX</span>
          <div className="flex flex-wrap items-center gap-4">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>CHN CERTIFIED</span>
            <span aria-hidden="true">·</span>
            <span>REV. 2026</span>
          </div>
        </div>

        {/* Giant Split-Weight Title */}
        <div className="mb-8 sm:mb-12">
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="hero-display-title uppercase tracking-tighter text-[#0a0a0a]"
          >
            <span className="hero-outline-word mr-[0.14em] inline-block">{PROFILE.firstName}</span>
            <span className="inline-block font-black">{PROFILE.lastName}</span>
          </h1>
        </div>

        {/* Editorial Split Grid: Left Role/Bio/CTA, Right Pill Stack */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#0a0a0a] sm:text-sm">
              {PROFILE.role}
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-700 sm:text-2xl sm:leading-snug">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#181818]"
              >
                <span>View Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#workflow"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#0a0a0a] transition-colors hover:border-[#0a0a0a]"
              >
                <span>Inspect Workflow</span>
              </a>
            </div>
          </div>

          {/* Right Side: Social / Professional Pill Stack */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#e5e5e5] bg-white p-5 shadow-[0_1px_0_0_#e5e5e5]">
              <p className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                /CONNECT &amp; CREDENTIALS
              </p>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e5e5e5] bg-neutral-50 px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e5e5e5] bg-neutral-50 px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.resume}
                  download="Ismail-Shah-Resume.pdf"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e5e5e5] bg-neutral-50 px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </a>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#e5e5e5] pt-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] min-w-0 items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-3.5 py-2 font-mono text-xs text-[#0a0a0a] transition-colors hover:border-[#0a0a0a]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <CopyEmailButton text={PROFILE.email} label="Copy Ismail Shah email address" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
