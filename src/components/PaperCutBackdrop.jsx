export default function PaperCutBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
      aria-hidden="true"
    >
      {/* Top minimalist monochrome cut-paper layers */}
      <svg
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 h-[320px] w-full"
      >
        <defs>
          <filter id="minPaperTop" x="-10%" y="-10%" width="120%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0a0a0a" floodOpacity="0.06" />
          </filter>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,210 C1180,265 950,135 700,190 C440,245 220,125 0,175 Z"
          fill="#F5F5F5"
          filter="url(#minPaperTop)"
        />
        <path
          d="M0,0 L1440,0 L1440,145 C1200,185 980,82 740,128 C510,172 260,72 0,120 Z"
          fill="#EDEDED"
          filter="url(#minPaperTop)"
        />
        <path
          d="M540,0 L1440,0 L1440,86 C1220,118 1020,48 820,76 C680,96 600,32 540,0 Z"
          fill="#E5E5E5"
          filter="url(#minPaperTop)"
        />
      </svg>

      {/* Mid-page subtle monochrome paper ridge */}
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="absolute left-0 top-[44%] h-[240px] w-full"
      >
        <defs>
          <filter id="minPaperMid" x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="5" stdDeviation="9" floodColor="#0a0a0a" floodOpacity="0.05" />
          </filter>
        </defs>
        <path
          d="M0,110 C280,50 510,160 800,90 C1070,25 1260,125 1440,70 L1440,245 C1180,285 930,190 650,240 C380,285 180,195 0,230 Z"
          fill="#F5F5F5"
          filter="url(#minPaperMid)"
        />
        <path
          d="M0,165 C320,115 570,205 870,142 C1140,85 1290,175 1440,132 L1440,265 C1160,295 910,220 630,260 C370,298 170,220 0,252 Z"
          fill="#ECECEC"
          filter="url(#minPaperMid)"
        />
      </svg>
    </div>
  );
}
