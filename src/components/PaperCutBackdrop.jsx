export default function PaperCutBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F9F6F0]"
      aria-hidden="true"
    >
      {/* Subtle tactile paper grain overlay */}
      <div className="paper-grain absolute inset-0 opacity-[0.35]" />

      {/* Top-right dusty sky & sage cut-paper hills */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 h-[340px] w-full opacity-80"
      >
        <defs>
          <filter id="paperShadowTop" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0a0a0a" floodOpacity="0.08" />
          </filter>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,145 C1210,185 1040,95 820,135 C580,178 390,70 0,140 Z"
          fill="#EFE8DC"
          filter="url(#paperShadowTop)"
        />
        <path
          d="M640,0 L1440,0 L1440,105 C1240,145 1050,60 850,90 C760,104 690,48 640,0 Z"
          fill="#DCE4E8"
          filter="url(#paperShadowTop)"
        />
      </svg>

      {/* Bottom layered Wayfare paper-cut terrain ridges */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[280px] w-full opacity-90"
      >
        <defs>
          <filter id="paperShadowUp" x="-10%" y="-20%" width="120%" height="130%">
            <feDropShadow dx="0" dy="-6" stdDeviation="10" floodColor="#0a0a0a" floodOpacity="0.08" />
          </filter>
        </defs>
        <path
          d="M0,150 C240,90 430,190 710,120 C990,50 1210,150 1440,95 L1440,360 L0,360 Z"
          fill="#DCE4E8"
          filter="url(#paperShadowUp)"
        />
        <path
          d="M0,205 C290,155 480,245 780,180 C1080,115 1250,210 1440,165 L1440,360 L0,360 Z"
          fill="#D7DFD1"
          filter="url(#paperShadowUp)"
        />
        <path
          d="M0,260 C320,215 560,295 890,235 C1150,188 1310,255 1440,225 L1440,360 L0,360 Z"
          fill="#EAE0D0"
          filter="url(#paperShadowUp)"
        />
        <path
          d="M0,305 C380,275 640,335 980,285 C1200,252 1340,305 1440,288 L1440,360 L0,360 Z"
          fill="#E8CFC2"
          filter="url(#paperShadowUp)"
        />
      </svg>
    </div>
  );
}
