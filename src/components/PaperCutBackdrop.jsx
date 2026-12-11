export default function PaperCutBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF8F4]"
      aria-hidden="true"
    >
      {/* Subtle tactile washi paper grain */}
      <div className="paper-grain absolute inset-0 opacity-[0.42]" />

      {/* Upper paper-cut arch & recessed warm peach sun + mist ridges */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMin slice"
        className="absolute left-0 top-0 h-[460px] w-full"
      >
        <defs>
          <filter id="washiShadow" x="-10%" y="-15%" width="120%" height="145%">
            <feDropShadow dx="0" dy="7" stdDeviation="10" floodColor="#0a0a0a" floodOpacity="0.11" />
          </filter>
          <filter id="sunRecess" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#7c2d12" floodOpacity="0.18" />
          </filter>
          <radialGradient id="peachSun" cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FCE1CE" />
            <stop offset="55%" stopColor="#F5B293" />
            <stop offset="100%" stopColor="#E99372" />
          </radialGradient>
          <linearGradient id="ridgeGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF8F4" />
            <stop offset="100%" stopColor="#EAE5DC" />
          </linearGradient>
          <linearGradient id="ridgeGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F3EFE7" />
            <stop offset="100%" stopColor="#DFD9CE" />
          </linearGradient>
        </defs>

        {/* Recessed Peach Sun */}
        <circle cx="1165" cy="145" r="56" fill="url(#peachSun)" filter="url(#sunRecess)" />

        {/* Distant layered paper-cut mountain ridges */}
        <path
          d="M680,320 L880,175 L1015,245 L1215,92 L1390,210 L1440,185 L1440,0 L0,0 L0,255 L140,175 L340,260 L530,195 Z"
          fill="url(#ridgeGrad1)"
          filter="url(#washiShadow)"
        />
        <path
          d="M0,180 C210,120 390,235 640,155 C870,82 1080,195 1440,118 L1440,0 L0,0 Z"
          fill="url(#ridgeGrad2)"
          filter="url(#washiShadow)"
        />
      </svg>

      {/* Mid-page stacked alabaster scalloped paper mist waves */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute left-0 top-[40%] h-[360px] w-full"
      >
        <defs>
          <filter id="mistShadow" x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="-5" stdDeviation="9" floodColor="#0a0a0a" floodOpacity="0.1" />
          </filter>
          <linearGradient id="mistFillA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#ECE7DE" />
          </linearGradient>
          <linearGradient id="mistFillB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8F5EF" />
            <stop offset="100%" stopColor="#E3DDD2" />
          </linearGradient>
        </defs>

        <path
          d="M0,140 Q180,75 360,130 T720,115 T1080,135 T1440,105 L1440,320 Q1260,365 1080,325 T720,335 T360,315 T0,340 Z"
          fill="url(#mistFillA)"
          filter="url(#mistShadow)"
        />
        <path
          d="M0,200 Q200,145 420,195 T840,180 T1220,205 T1440,175 L1440,360 Q1220,395 980,355 T540,365 T0,370 Z"
          fill="url(#mistFillB)"
          filter="url(#mistShadow)"
        />
      </svg>
    </div>
  );
}
