export default function PaperCutBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F7F2E8]"
      aria-hidden="true"
    >
      {/* Tactile cardstock grain */}
      <div className="paper-grain absolute inset-0 opacity-[0.45]" />

      {/* Upper layered Wayfare paper-cut ridges */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 h-[420px] w-full"
      >
        <defs>
          <filter id="paperDropTop" x="-10%" y="-10%" width="120%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#1c1917" floodOpacity="0.14" />
          </filter>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,260 C1190,320 980,175 720,235 C460,295 240,155 0,220 Z"
          fill="#EFE6D5"
          filter="url(#paperDropTop)"
        />
        <path
          d="M0,0 L1440,0 L1440,185 C1210,235 980,110 760,165 C540,220 280,95 0,155 Z"
          fill="#C8D6DE"
          filter="url(#paperDropTop)"
        />
        <path
          d="M520,0 L1440,0 L1440,115 C1230,155 1030,68 820,105 C690,128 590,45 520,0 Z"
          fill="#E2B8A4"
          filter="url(#paperDropTop)"
        />
      </svg>

      {/* Mid-viewport subtle floating paper-cut terrain ribbon */}
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        className="absolute left-0 top-[40%] h-[300px] w-full opacity-95"
      >
        <defs>
          <filter id="paperDropMid" x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="6" stdDeviation="11" floodColor="#1c1917" floodOpacity="0.12" />
          </filter>
        </defs>
        <path
          d="M0,120 C260,50 490,175 780,95 C1060,20 1250,135 1440,75 L1440,275 C1190,325 940,210 660,270 C390,325 190,215 0,260 Z"
          fill="#C2D1BB"
          filter="url(#paperDropMid)"
        />
        <path
          d="M0,180 C310,125 560,225 860,155 C1140,92 1290,190 1440,145 L1440,295 C1170,335 920,245 640,295 C380,340 180,245 0,285 Z"
          fill="#E3D2BC"
          filter="url(#paperDropMid)"
        />
      </svg>

      {/* Bottom layered Wayfare paper-cut foothills */}
      <svg
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[310px] w-full"
      >
        <defs>
          <filter id="paperDropBot" x="-10%" y="-25%" width="120%" height="145%">
            <feDropShadow dx="0" dy="-8" stdDeviation="12" floodColor="#1c1917" floodOpacity="0.15" />
          </filter>
        </defs>
        <path
          d="M0,120 C250,55 470,175 740,95 C1010,15 1230,130 1440,70 L1440,380 L0,380 Z"
          fill="#C8D6DE"
          filter="url(#paperDropBot)"
        />
        <path
          d="M0,185 C300,130 510,235 810,165 C1090,98 1260,195 1440,148 L1440,380 L0,380 Z"
          fill="#C2D1BB"
          filter="url(#paperDropBot)"
        />
        <path
          d="M0,245 C330,195 570,285 900,220 C1160,170 1320,245 1440,210 L1440,380 L0,380 Z"
          fill="#E3D2BC"
          filter="url(#paperDropBot)"
        />
        <path
          d="M0,295 C390,260 650,325 990,275 C1210,242 1350,298 1440,280 L1440,380 L0,380 Z"
          fill="#E2B8A4"
          filter="url(#paperDropBot)"
        />
      </svg>
    </div>
  );
}
