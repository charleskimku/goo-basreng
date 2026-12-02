import React from 'react';

export function GooBasrengLogo({ width = 220 }: { width?: number }) {
  return (
    <div className="flex flex-col items-center select-none">
      <svg
        width={width}
        viewBox="0 0 280 142"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Goo Basreng Logo"
      >
        {/* Cloche lid lifting */}
        <path
          d="M92 54C95 30 116 14 141 14C166 14 186 29 190 50L92 54Z"
          fill="#FF7622"
          transform="rotate(-8 140 42)"
        />
        <circle cx="137" cy="11" r="5.5" fill="#FF7622" />
        {/* Steam wisps */}
        <path d="M84 44C80 37 85 31 81 24" stroke="#F8B968" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M196 42C200 35 195 29 199 22" stroke="#F8B968" strokeWidth="2.5" strokeLinecap="round" />
        {/* Tray */}
        <path d="M84 68H196C194 74 188 77 180 77H100C92 77 86 74 84 68Z" fill="#FF7622" />
        {/* Crispy basreng pieces on platter */}
        <ellipse cx="118" cy="61" rx="14" ry="6" transform="rotate(-18 118 61)" fill="#E88B2E" stroke="#9A3B08" strokeWidth="1.2" />
        <ellipse cx="140" cy="59" rx="16" ry="6.5" transform="rotate(8 140 59)" fill="#F3A244" stroke="#9A3B08" strokeWidth="1.2" />
        <ellipse cx="163" cy="61" rx="14" ry="6" transform="rotate(-14 163 61)" fill="#E88B2E" stroke="#9A3B08" strokeWidth="1.2" />
        {/* Flying basreng slices */}
        <ellipse cx="56" cy="66" rx="15" ry="7" transform="rotate(24 56 66)" fill="#F3A244" stroke="#9A3B08" strokeWidth="1.2" />
        <ellipse cx="215" cy="48" rx="14" ry="6.5" transform="rotate(-28 215 48)" fill="#F3A244" stroke="#9A3B08" strokeWidth="1.2" />
        <ellipse cx="222" cy="69" rx="15" ry="6.5" transform="rotate(-16 222 69)" fill="#E88B2E" stroke="#9A3B08" strokeWidth="1.2" />
        {/* Red Chili */}
        <path d="M72 48C68 56 72 62 79 65C74 59 74 54 75 49Z" fill="#E04444" />
        <path d="M73 48L71 43" stroke="#2D8A4E" strokeWidth="2" strokeLinecap="round" />
        {/* Wordmark */}
        <text
          x="140"
          y="112"
          textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="33"
          letterSpacing="-0.5"
          fill="#121223"
        >
          goo <tspan fill="#FF7622">basreng</tspan>
        </text>
        {/* Speed lines */}
        <line x1="88" y1="126" x2="112" y2="126" stroke="#F8B968" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="120" y1="126" x2="152" y2="126" stroke="#FF7622" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="160" y1="126" x2="192" y2="126" stroke="#F8B968" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="104" y1="133" x2="174" y2="133" stroke="#F8B968" strokeWidth="2" strokeDasharray="12 10" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function LocationMapIllustration() {
  return (
    <div className="w-56 h-56 rounded-full bg-[#F8FAFC] overflow-hidden relative flex items-center justify-center border border-[#ECEEF2]">
      <svg width="224" height="224" viewBox="0 0 224 224" fill="none">
        <rect width="224" height="224" fill="#F8FAFC" />
        <path d="M0 78L224 38" stroke="#FFE082" strokeWidth="14" />
        <path d="M0 170L224 114" stroke="#FFE082" strokeWidth="14" />
        <path d="M36 0L148 224" stroke="#FFE082" strokeWidth="12" />
        <path d="M142 0L212 224" stroke="#FFE082" strokeWidth="10" />
        <polygon points="150,0 198,0 176,34" fill="#6FD99A" />
        {/* Pin Shadow */}
        <ellipse cx="112" cy="156" rx="18" ry="6" fill="#E2E8F0" />
        {/* Map Pin */}
        <path
          d="M112 56C91 56 74 73 74 94C74 120 112 155 112 155C112 155 150 120 150 94C150 73 133 56 112 56Z"
          fill="#FF5722"
        />
        <circle cx="112" cy="93" r="14" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function MastercardGraphic() {
  return (
    <svg width="168" height="106" viewBox="0 0 168 106" fill="none" aria-hidden="true">
      <rect width="168" height="106" rx="14" fill="#FF7622" />
      <path d="M98 0L154 106H126L74 0H98Z" fill="#E02424" />
      <path d="M132 0L168 68V106L114 0H132Z" fill="#FFD27C" fillOpacity="0.85" />
      <circle cx="28" cy="24" r="9" fill="#E02424" />
      <circle cx="39" cy="24" r="9" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="20" y="48" width="128" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.45" />
      <rect x="20" y="74" width="38" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.45" />
      <rect x="20" y="86" width="54" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.45" />
    </svg>
  );
}

export function SuccessWalletIllustration() {
  return (
    <svg width="180" height="156" viewBox="0 0 180 156" fill="none" aria-hidden="true">
      {/* Confetti */}
      <circle cx="42" cy="34" r="4" fill="#FF7622" />
      <circle cx="144" cy="40" r="4" fill="#6366F1" />
      <circle cx="28" cy="94" r="3" fill="#059C6A" />
      <circle cx="152" cy="108" r="3.5" fill="#F8B968" />
      <path d="M36 60C44 52 52 66 60 58" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
      <path d="M126 58C134 50 142 64 150 56" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
      {/* Gold Coins & Card */}
      <circle cx="72" cy="36" r="14" fill="#FACC15" stroke="#EAB308" strokeWidth="2" />
      <text x="72" y="41" textAnchor="middle" fill="#CA8A04" fontSize="14" fontWeight="800">$</text>
      <rect x="86" y="34" width="44" height="58" rx="6" transform="rotate(14 86 34)" fill="#FDE047" />
      <circle cx="78" cy="64" r="16" fill="#FACC15" stroke="#EAB308" strokeWidth="2" />
      <text x="78" y="70" textAnchor="middle" fill="#CA8A04" fontSize="16" fontWeight="800">$</text>
      {/* Orange Wallet */}
      <rect x="46" y="72" width="88" height="62" rx="12" fill="#FF7622" />
      <rect x="52" y="78" width="76" height="50" rx="8" stroke="#FFE5D3" strokeDasharray="4 4" strokeWidth="1.5" />
      <rect x="108" y="94" width="32" height="18" rx="9" fill="#EA580C" />
      <circle cx="118" cy="103" r="4" fill="#FFFFFF" />
    </svg>
  );
}

export function TrackMapSvg() {
  return (
    <svg
      className="w-full h-full"
      viewBox="0 0 390 460"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <rect width="390" height="460" fill="#EFF3F8" />
      {/* Roads */}
      <path d="M-20 120 Q180 40 410 135" stroke="#FFFFFF" strokeWidth="20" />
      <path d="M85 -10 L250 470" stroke="#FFFFFF" strokeWidth="18" />
      <path d="M-10 350 L410 210" stroke="#FFFFFF" strokeWidth="16" />
      <path d="M220 -10 C210 140 310 220 350 470" stroke="#F8D49A" strokeWidth="16" />
      <path d="M40 -10 C55 150 20 260 60 470" stroke="#F8D49A" strokeWidth="14" />
      {/* Green parks */}
      <polygon points="182,112 325,94 342,226 226,258" fill="#77E58E" />
      <polygon points="88,364 176,330 162,402 92,395" fill="#77E58E" />
      {/* Route orange */}
      <path
        d="M84 328 C122 320 116 244 155 204 C196 162 246 156 286 132"
        stroke="#FF7622"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pickup Red Pin */}
      <circle cx="84" cy="328" r="22" fill="#E04444" />
      <circle cx="84" cy="325" r="7" fill="#FFFFFF" />
      {/* Destination / Courier Pulse */}
      <circle cx="286" cy="132" r="28" fill="#F8B968" fillOpacity="0.45" stroke="#FF7622" strokeWidth="1.5" />
      <circle cx="286" cy="132" r="14" fill="#F59E0B" />
      <circle cx="286" cy="132" r="6" fill="#FFFFFF" />
    </svg>
  );
}
