import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import CopyEmailButton from './CopyEmailButton';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="border-t border-[#262626] bg-[#0a0a0a] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Main CTA Block */}
        <div className="border-b border-[#262626] pb-14">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400">
            05 / INITIATE COLLABORATION
          </p>

          <h2
            id="contact-heading"
            className="max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            HAVE A PROJECT OR ROLE IN MIND?
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-xl">
            Together, we can create something clear and impactful. Follow my build logs on Instagram or connect on LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold tracking-tight text-[#0a0a0a] transition-transform hover:-translate-y-0.5 hover:bg-neutral-200"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#262626] bg-[#181818] p-1.5 pl-4">
              <span className="font-mono text-xs text-neutral-300">{PROFILE.email}</span>
              <CopyEmailButton
                text={PROFILE.email}
                variant="dark"
                label="Copy Ismail Shah email address"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-neutral-400">
            <span>
              &copy; {year} Built by <strong className="font-semibold text-white">Ismail Shah</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="rounded-full border border-[#262626] bg-[#181818] px-2.5 py-0.5 text-[11px] text-neutral-300">
              {PROFILE.brand}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#262626] bg-[#181818] px-4 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white hover:text-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#262626] bg-[#181818] px-4 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow @ismailbuilts on Instagram"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#262626] bg-[#181818] px-4 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
