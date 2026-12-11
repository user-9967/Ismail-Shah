import { ArrowUpRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import CopyEmailButton from './CopyEmailButton';

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="swiss-grid-bg relative overflow-hidden border-b border-[#e5e5e5] bg-[#FAF8F4] pb-20 sm:pb-16"
    >
      {/* Recessed Peach Paper Sun + Distant Paper-Cut Mountain Ridge (00 Hero Only) */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMaxYMin slice"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-56 w-full sm:h-96"
      >
        <defs>
          <filter id="heroTopWashi" x="-10%" y="-15%" width="120%" height="145%">
            <feDropShadow dx="0" dy="6" stdDeviation="9" floodColor="#0a0a0a" floodOpacity="0.1" />
          </filter>
          <filter id="heroSunRecess" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#7c2d12" floodOpacity="0.18" />
          </filter>
          <radialGradient id="heroPeachSun" cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FCE1CE" />
            <stop offset="55%" stopColor="#F5B293" />
            <stop offset="100%" stopColor="#E99372" />
          </radialGradient>
        </defs>
        <circle cx="1295" cy="212" r="44" fill="url(#heroPeachSun)" filter="url(#heroSunRecess)" />
        <path
          d="M840,0 L1440,0 L1440,120 C1310,88 1170,132 1030,92 C935,65 880,32 840,0 Z"
          fill="#F1ECE2"
          opacity="0.72"
          filter="url(#heroTopWashi)"
        />
      </svg>

      {/* Static Alabaster Scalloped Mist Waves & Detailed Ink Pine Silhouettes */}
      <svg
        viewBox="0 0 1440 270"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-36 w-full sm:h-44"
      >
        <defs>
          <filter id="heroCutShadow" x="-10%" y="-25%" width="120%" height="150%">
            <feDropShadow dx="0" dy="-5" stdDeviation="7" floodColor="#0a0a0a" floodOpacity="0.12" />
          </filter>
          <linearGradient id="waveIvory1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EAE5DC" />
          </linearGradient>
          <linearGradient id="waveIvory2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9F7F2" />
            <stop offset="100%" stopColor="#E1DBD0" />
          </linearGradient>
          <linearGradient id="waveIvory3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2EFE8" />
            <stop offset="100%" stopColor="#D6CFC3" />
          </linearGradient>
        </defs>

        {/* Overlapping hand-cut scalloped paper mist layers */}
        <path
          d="M0,105 Q150,55 310,100 T620,90 T940,108 T1240,80 T1440,95 L1440,270 L0,270 Z"
          fill="url(#waveIvory1)"
          filter="url(#heroCutShadow)"
        />
        <path
          d="M0,142 Q190,98 370,138 T730,126 T1090,145 T1440,120 L1440,270 L0,270 Z"
          fill="url(#waveIvory2)"
          filter="url(#heroCutShadow)"
        />
        <path
          d="M0,178 Q170,142 350,175 T710,165 T1070,180 T1440,162 L1440,270 L0,270 Z"
          fill="url(#waveIvory3)"
          filter="url(#heroCutShadow)"
        />
        <path
          d="M0,206 Q230,180 460,206 T920,196 T1440,202 L1440,270 L0,270 Z"
          fill="#FAF8F4"
          filter="url(#heroCutShadow)"
        />

        {/* Ink-Black Paper-Cut Pine Trees & Ridge Grass (Left & Right Corners) */}
        <g fill="#0a0a0a" filter="url(#heroCutShadow)">
          {/* Bottom dark ink ridge */}
          <path d="M0,238 C160,218 290,252 460,248 C650,244 820,262 1040,242 C1210,226 1330,196 1440,186 L1440,270 L0,270 Z" />

          {/* Tall slender right pine cluster */}
          <path d="M1374,210 L1377,52 L1381,210 Z" />
          <path d="M1340,224 L1342,96 L1345,224 Z" />
          <path d="M1302,232 L1304,132 L1307,232 Z" />
          {/* Right pine needle fans */}
          <path d="M1344,58 Q1378,34 1412,58 Q1390,66 1378,60 Q1365,66 1344,58 Z" />
          <path d="M1346,86 Q1376,66 1406,86 Q1388,92 1377,88 Q1362,92 1346,86 Z" />
          <path d="M1316,102 Q1344,82 1370,102 Q1354,108 1343,104 Q1330,108 1316,102 Z" />
          <path d="M1362,118 Q1394,98 1424,118 Q1404,124 1392,120 Q1376,124 1362,118 Z" />
          <path d="M1278,136 Q1305,118 1332,136 Q1316,142 1304,138 Q1290,142 1278,136 Z" />
          <path d="M1314,154 Q1346,136 1376,154 Q1358,160 1345,156 Q1330,160 1314,154 Z" />

          {/* Left low pine cluster */}
          <path d="M46,242 L48,142 L51,242 Z" />
          <path d="M84,244 L86,168 L88,244 Z" />
          <path d="M118,246 L120,186 L122,246 Z" />
          <path d="M18,148 Q48,128 78,148 Q60,154 48,150 Q34,154 18,148 Z" />
          <path d="M26,174 Q50,156 74,174 Q58,179 49,176 Q38,179 26,174 Z" />
          <path d="M62,172 Q86,154 110,172 Q95,177 86,174 Q74,177 62,172 Z" />
          <path d="M98,190 Q120,174 142,190 Q128,195 120,192 Q110,195 98,190 Z" />

          {/* Tiny ridge grass tufts */}
          <path d="M180,242 L176,228 L182,240 L185,225 L186,242 Z" />
          <path d="M1245,222 L1241,208 L1247,220 L1250,205 L1251,222 Z" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top Swiss Metadata Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-[#e5e5e5] pb-4 font-mono text-xs uppercase tracking-widest text-neutral-500">
          <span>/00 — PORTFOLIO INDEX</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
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
