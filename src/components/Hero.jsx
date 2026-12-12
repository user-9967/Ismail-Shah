import { ArrowUpRight, FileDown, Github, Instagram, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import CopyEmailButton from './CopyEmailButton';

const NIGHT_STARS = [
  { x: 980, y: 44, r: 1.5, o: 0.65 },
  { x: 1055, y: 82, r: 1.2, o: 0.45 },
  { x: 1125, y: 36, r: 1.8, o: 0.75 },
  { x: 1198, y: 66, r: 1.3, o: 0.5 },
  { x: 1278, y: 42, r: 1.6, o: 0.7 },
  { x: 1358, y: 74, r: 1.2, o: 0.55 },
  { x: 1090, y: 144, r: 1.4, o: 0.45 },
  { x: 1388, y: 152, r: 1.7, o: 0.65 },
  { x: 1030, y: 205, r: 1.2, o: 0.4 },
  { x: 1405, y: 215, r: 1.4, o: 0.5 },
];

export default function Hero({ mode = 'auto', theme = 'day', cycleMode, celestial }) {
  const isNight = theme === 'night';
  const cx = celestial?.cx ?? 1295;
  const cy = celestial?.cy ?? 212;
  const timeLabel = celestial?.timeLabel ?? '';

  const themeBadgeLabel =
    mode === 'auto'
      ? `AUTO · ${isNight ? 'NIGHT' : 'DAY'}${timeLabel ? ` ${timeLabel}` : ''}`
      : isNight
        ? 'NIGHT MODE'
        : 'DAY MODE';

  return (
    <section
      aria-labelledby="hero-heading"
      className="swiss-grid-bg relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--hero-bg)] pb-20 transition-colors duration-500 sm:pb-16"
    >
      {/* Dynamic Paper-Cut Solar / Lunar Arc + Distant Ridge (00 Hero Only) */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMaxYMin slice"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-72 w-full sm:h-96"
      >
        <defs>
          <filter id="heroTopWashi" x="-10%" y="-15%" width="120%" height="145%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="9"
              floodColor={isNight ? '#000000' : '#0a0a0a'}
              floodOpacity={isNight ? '0.45' : '0.1'}
            />
          </filter>
          <filter id="heroSunRecess" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#7c2d12" floodOpacity="0.18" />
          </filter>
          <filter id="heroMoonRecess" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#cbd5e1" floodOpacity="0.28" />
          </filter>
          <radialGradient id="heroPeachSun" cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FCE1CE" />
            <stop offset="55%" stopColor="#F5B293" />
            <stop offset="100%" stopColor="#E99372" />
          </radialGradient>
          <radialGradient id="heroPaperMoon" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </radialGradient>
          <radialGradient id="heroMoonHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
          </radialGradient>
          <mask id="heroMoonCrescentMask">
            <rect x="-60" y="-60" width="120" height="120" fill="black" />
            <circle cx="0" cy="0" r="42" fill="white" />
            <circle cx="17" cy="-12" r="34" fill="black" />
          </mask>
        </defs>

        {/* Pinhole Paper Stars visible in Night mode */}
        {isNight && (
          <g>
            {NIGHT_STARS.map((star) => (
              <circle
                key={`${star.x}-${star.y}`}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill="#E2E8F0"
                opacity={star.o}
              />
            ))}
          </g>
        )}

        {/* Celestial Paper-Cut Orb gliding on Solar/Lunar Arc */}
        <g
          className="celestial-orb"
          style={{ transform: `translate(${cx}px, ${cy}px)` }}
        >
          {isNight ? (
            <g filter="url(#heroMoonRecess)">
              <circle cx="0" cy="0" r="68" fill="url(#heroMoonHalo)" />
              <circle
                cx="0"
                cy="0"
                r="42"
                fill="url(#heroPaperMoon)"
                mask="url(#heroMoonCrescentMask)"
              />
            </g>
          ) : (
            <circle
              cx="0"
              cy="0"
              r="44"
              fill="url(#heroPeachSun)"
              filter="url(#heroSunRecess)"
            />
          )}
        </g>

        <path
          d="M840,0 L1440,0 L1440,120 C1310,88 1170,132 1030,92 C935,65 880,32 840,0 Z"
          fill={isNight ? '#151B28' : '#F1ECE2'}
          opacity={isNight ? '0.85' : '0.72'}
          filter="url(#heroTopWashi)"
        />
      </svg>

      {/* Static Paper-Cut Scalloped Mist Waves & Ink Pine Silhouettes */}
      <svg
        viewBox="0 0 1440 270"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-36 w-full sm:h-44"
      >
        <defs>
          <filter id="heroCutShadow" x="-10%" y="-25%" width="120%" height="150%">
            <feDropShadow
              dx="0"
              dy="-5"
              stdDeviation="7"
              floodColor="#000000"
              floodOpacity={isNight ? '0.45' : '0.12'}
            />
          </filter>
          <linearGradient id="waveIvory1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isNight ? '#242B3D' : '#FFFFFF'} />
            <stop offset="100%" stopColor={isNight ? '#171C28' : '#EAE5DC'} />
          </linearGradient>
          <linearGradient id="waveIvory2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isNight ? '#1C2230' : '#F9F7F2'} />
            <stop offset="100%" stopColor={isNight ? '#121620' : '#E1DBD0'} />
          </linearGradient>
          <linearGradient id="waveIvory3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isNight ? '#151924' : '#F2EFE8'} />
            <stop offset="100%" stopColor={isNight ? '#0E1118' : '#D6CFC3'} />
          </linearGradient>
        </defs>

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
          fill={isNight ? '#0D1017' : '#FAF8F4'}
          filter="url(#heroCutShadow)"
        />

        {/* Ink-Black Paper-Cut Pine Trees & Ridge Grass */}
        <g fill={isNight ? '#040508' : '#0a0a0a'} filter="url(#heroCutShadow)">
          <path d="M0,238 C160,218 290,252 460,248 C650,244 820,262 1040,242 C1210,226 1330,196 1440,186 L1440,270 L0,270 Z" />

          <path d="M1374,210 L1377,52 L1381,210 Z" />
          <path d="M1340,224 L1342,96 L1345,224 Z" />
          <path d="M1302,232 L1304,132 L1307,232 Z" />
          <path d="M1344,58 Q1378,34 1412,58 Q1390,66 1378,60 Q1365,66 1344,58 Z" />
          <path d="M1346,86 Q1376,66 1406,86 Q1388,92 1377,88 Q1362,92 1346,86 Z" />
          <path d="M1316,102 Q1344,82 1370,102 Q1354,108 1343,104 Q1330,108 1316,102 Z" />
          <path d="M1362,118 Q1394,98 1424,118 Q1404,124 1392,120 Q1376,124 1362,118 Z" />
          <path d="M1278,136 Q1305,118 1332,136 Q1316,142 1304,138 Q1290,142 1278,136 Z" />
          <path d="M1314,154 Q1346,136 1376,154 Q1358,160 1345,156 Q1330,160 1314,154 Z" />

          <path d="M46,242 L48,142 L51,242 Z" />
          <path d="M84,244 L86,168 L88,244 Z" />
          <path d="M118,246 L120,186 L122,246 Z" />
          <path d="M18,148 Q48,128 78,148 Q60,154 48,150 Q34,154 18,148 Z" />
          <path d="M26,174 Q50,156 74,174 Q58,179 49,176 Q38,179 26,174 Z" />
          <path d="M62,172 Q86,154 110,172 Q95,177 86,174 Q74,177 62,172 Z" />
          <path d="M98,190 Q120,174 142,190 Q128,195 120,192 Q110,195 98,190 Z" />

          <path d="M180,242 L176,228 L182,240 L185,225 L186,242 Z" />
          <path d="M1245,222 L1241,208 L1247,220 L1250,205 L1251,222 Z" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top Swiss Metadata Bar + Day/Night Solar/Lunar Indicator */}
        <div className="mb-6 flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-3 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-4">
          <div className="flex items-center justify-between gap-2">
            <span>/00 — PORTFOLIO INDEX</span>
            {cycleMode && (
              <button
                type="button"
                onClick={cycleMode}
                aria-label={`Theme mode ${themeBadgeLabel}. Activate to switch between Auto clock, Day, and Night.`}
                title="Follows your local clock automatically (06:00–18:00 Day / 18:00–06:00 Night). Click to cycle Auto / Day / Night."
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:hidden cursor-pointer"
              >
                {isNight ? (
                  <Moon className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Sun className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{themeBadgeLabel}</span>
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:gap-x-4 sm:text-xs">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>CHN CERTIFIED</span>
            <span aria-hidden="true">·</span>
            <span>REV. 2026</span>
            {cycleMode && (
              <button
                type="button"
                onClick={cycleMode}
                aria-label={`Theme mode ${themeBadgeLabel}. Activate to switch between Auto clock, Day, and Night.`}
                title="Follows your local clock automatically (06:00–18:00 Day / 18:00–06:00 Night). Click to cycle Auto / Day / Night."
                className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:inline-flex cursor-pointer"
              >
                {isNight ? (
                  <Moon className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Sun className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{themeBadgeLabel}</span>
              </button>
            )}
          </div>
        </div>

        {/* Giant Split-Weight Title (extra mobile headroom for Sun/Moon sky arc) */}
        <div className="mb-8 mt-24 sm:mb-12 sm:mt-0">
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="hero-display-title uppercase tracking-tighter text-[var(--text-primary)]"
          >
            <span className="hero-outline-word mr-[0.14em] inline-block">{PROFILE.firstName}</span>
            <span className="inline-block font-black">{PROFILE.lastName}</span>
          </h1>
        </div>

        {/* Editorial Split Grid: Left Role/Bio/CTA, Right Pill Stack */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-primary)] sm:text-sm">
              {PROFILE.role}
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-2xl sm:leading-snug">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--btn-solid-bg)] px-6 py-3 text-sm font-semibold text-[var(--btn-solid-text)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--btn-solid-hover)]"
              >
                <span>View Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#workflow"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>Inspect Workflow</span>
              </a>
            </div>
          </div>

          {/* Right Side: Social / Professional Pill Stack */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_1px_0_0_var(--border-subtle)]">
              <p className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                /CONNECT &amp; CREDENTIALS
              </p>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-solid-bg)] hover:text-[var(--btn-solid-text)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-solid-bg)] hover:text-[var(--btn-solid-text)]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow @ismailbuilts on Instagram"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-solid-bg)] hover:text-[var(--btn-solid-text)]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>@ismailbuilts</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.resume}
                  download="Ismail-Shah-Resume.pdf"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--btn-solid-bg)] hover:text-[var(--btn-solid-text)]"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </a>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] min-w-0 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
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
