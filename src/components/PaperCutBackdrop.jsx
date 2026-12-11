export default function PaperCutBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF8F3]"
      aria-hidden="true"
    >
      {/* Subtle physical paper grain */}
      <div className="paper-grain absolute inset-0 opacity-[0.4]" />

      {/* Top Hero Sky: Soft Glowing Peach Paper Sun + Layered Sage Hills */}
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMin slice"
        className="absolute left-0 top-0 h-[420px] w-full"
      >
        <defs>
          <filter id="softPaperShadow" x="-10%" y="-15%" width="120%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#1c241e" floodOpacity="0.1" />
          </filter>
          <radialGradient id="paperSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5B89A" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FAD6C2" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FAF8F3" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Glowing Peach Sun */}
        <circle cx="1160" cy="140" r="115" fill="url(#paperSunGlow)" />
        <circle
          cx="1160"
          cy="140"
          r="56"
          fill="#F4BA9D"
          filter="url(#softPaperShadow)"
        />

        {/* Layered Soft Sage & Cream Paper Hills */}
        <path
          d="M0,190 C280,120 490,235 790,155 C1060,82 1260,185 1440,125 L1440,0 L0,0 Z"
          fill="#F1ECE1"
          filter="url(#softPaperShadow)"
        />
        <path
          d="M0,115 C240,165 470,70 760,125 C1040,178 1240,75 1440,118 L1440,0 L0,0 Z"
          fill="#E6EFE2"
          opacity="0.75"
          filter="url(#softPaperShadow)"
        />
      </svg>

      {/* Mid-Viewport Soft Botanical Paper-Cut Hills + Left/Right Fern Leaves */}
      <svg
        viewBox="0 0 1440 440"
        preserveAspectRatio="none"
        className="absolute left-0 top-[38%] h-[360px] w-full"
      >
        <defs>
          <filter id="midPaperShadow" x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="7" stdDeviation="11" floodColor="#1c241e" floodOpacity="0.1" />
          </filter>
        </defs>
        <path
          d="M0,155 C290,80 540,210 860,125 C1140,52 1290,165 1440,105 L1440,320 C1180,375 910,250 620,315 C360,372 170,260 0,300 Z"
          fill="#E4EDE0"
          filter="url(#midPaperShadow)"
        />
        <path
          d="M0,215 C330,155 590,260 910,185 C1180,122 1310,215 1440,175 L1440,345 C1160,390 880,295 600,348 C340,395 160,295 0,330 Z"
          fill="#D2E0CC"
          filter="url(#midPaperShadow)"
        />

        {/* Subtle Left Botanical Paper-Cut Leaves */}
        <g fill="#7F9B82" opacity="0.55" filter="url(#midPaperShadow)">
          <path d="M-10,295 C25,245 55,210 92,185 C75,235 45,275 10,315 Z" />
          <path d="M12,310 C42,272 82,250 128,242 C95,275 58,302 22,325 Z" />
          <path d="M-8,255 C12,205 32,165 62,135 C54,185 32,230 6,272 Z" />
        </g>

        {/* Subtle Right Botanical Paper-Cut Leaves + Soft Apricot Blossoms */}
        <g fill="#5B785F" opacity="0.55" filter="url(#midPaperShadow)">
          <path d="M1450,245 C1410,195 1375,165 1335,142 C1355,192 1388,232 1430,268 Z" />
          <path d="M1432,268 C1395,232 1352,212 1305,206 C1342,238 1380,262 1420,284 Z" />
        </g>
        <g fill="#F2B89B" opacity="0.85">
          <circle cx="1335" cy="142" r="7" />
          <circle cx="1305" cy="206" r="6" />
          <circle cx="92" cy="185" r="6" />
        </g>
      </svg>
    </div>
  );
}
