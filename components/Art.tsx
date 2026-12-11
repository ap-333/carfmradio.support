/**
 * Original, inline SVG artwork (no third-party logos or trademarked assets).
 * Inline SVG keeps the hero instantly renderable with zero layout shift.
 */
import type { ReactNode } from "react";

type Props = { className?: string; title: string };

function Svg({ className, title, children, vb = "0 0 800 520" }: Props & { children: ReactNode; vb?: string }) {
  return (
    <svg viewBox={vb} className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}

export function DashboardScene({ className, title }: Props) {
  return (
    <Svg className={className} title={title}>
      <defs>
        <linearGradient id="d-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07040f" />
          <stop offset=".55" stopColor="#1a0b3d" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <linearGradient id="d-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1034" />
          <stop offset="1" stopColor="#06040b" />
        </linearGradient>
        <radialGradient id="d-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#8a4dff" stopOpacity=".55" />
          <stop offset="1" stopColor="#8a4dff" stopOpacity="0" />
        </radialGradient>
        <filter id="d-blur"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect width="800" height="520" fill="url(#d-sky)" />
      <ellipse cx="400" cy="250" rx="320" ry="110" fill="url(#d-glow)" />
      {/* horizon city lights */}
      <g opacity=".7" fill="#8a4dff">
        {Array.from({ length: 34 }).map((_, i) => (
          <rect key={i} x={30 + i * 22} y={236 - ((i * 37) % 26)} width="6" height={((i * 37) % 26) + 6} opacity={0.25 + ((i * 13) % 5) / 10} />
        ))}
      </g>
      {/* road */}
      <path d="M0 262 H800 V520 H0Z" fill="url(#d-road)" />
      <path d="M392 262 L330 520 M408 262 L470 520" stroke="#4a2f8c" strokeWidth="2" />
      <path d="M400 262 V520" stroke="#ffc629" strokeWidth="3" strokeDasharray="14 22" opacity=".8" />
      <path d="M200 262 L-80 520 M600 262 L880 520" stroke="#31205e" strokeWidth="2" />
      {/* dashboard hood */}
      <path d="M0 360 C180 318 330 312 400 312 C470 312 620 318 800 360 V520 H0Z" fill="#000000" />
      <path d="M0 360 C180 318 330 312 400 312 C470 312 620 318 800 360" fill="none" stroke="#8a4dff" strokeOpacity=".6" strokeWidth="2" />
      {/* vents */}
      <g fill="#0d0a17" stroke="#2b2340">
        <rect x="118" y="388" width="92" height="26" rx="8" />
        <rect x="590" y="388" width="92" height="26" rx="8" />
      </g>
      <g stroke="#3b2b66" strokeWidth="2">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path d={`M${130 + i * 17} 393 V409`} />
            <path d={`M${602 + i * 17} 393 V409`} />
          </g>
        ))}
      </g>
      {/* screen glow + screen */}
      <ellipse cx="400" cy="395" rx="230" ry="90" fill="#8a4dff" opacity=".35" filter="url(#d-blur)" />
      <rect x="248" y="318" width="304" height="178" rx="20" fill="#06040b" stroke="#8a4dff" strokeWidth="2" />
      <rect x="256" y="326" width="288" height="162" rx="14" fill="#0a0714" />
      {/* UI: header */}
      <text x="274" y="354" fill="#b6aecb" fontSize="12" fontWeight="700" letterSpacing="1.5">FM RADIO</text>
      <circle cx="520" cy="349" r="4" fill="#ffc629" />
      {/* UI: frequency */}
      <text x="274" y="406" fill="#f8fafc" fontSize="46" fontWeight="800">98.7</text>
      <text x="372" y="406" fill="#b6aecb" fontSize="14" fontWeight="700">MHz</text>
      {/* eq bars */}
      <g fill="#8a4dff">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} className="eq-bar" style={{ animationDelay: `${i * 0.18}s` }} x={430 + i * 14} y="370" width="8" height="40" rx="3" />
        ))}
      </g>
      {/* dial ruler */}
      <g stroke="#5a4690">
        {Array.from({ length: 29 }).map((_, i) => (
          <path key={i} d={`M${274 + i * 9} 436 V${i % 4 === 0 ? 424 : 430}`} />
        ))}
      </g>
      <g className="needle"><path d="M300 418 V444" stroke="#ffc629" strokeWidth="3" strokeLinecap="round" /></g>
      {/* presets */}
      <g fill="#0f0b18" stroke="#2b2340">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={274 + i * 67} y="452" width="58" height="24" rx="12" />
        ))}
      </g>
      <g fill="#b6aecb" fontSize="11" fontWeight="700" textAnchor="middle">
        {[1, 2, 3, 4].map((n, i) => (
          <text key={n} x={303 + i * 67} y="468">P{n}</text>
        ))}
      </g>
      {/* steering wheel */}
      <path d="M-40 560 C-40 430 40 372 150 372 C210 372 250 400 270 440" fill="none" stroke="#030208" strokeWidth="34" strokeLinecap="round" />
      <path d="M-40 560 C-40 430 40 372 150 372 C210 372 250 400 270 440" fill="none" stroke="#8a4dff" strokeOpacity=".35" strokeWidth="2" transform="translate(0 -14)" />
    </Svg>
  );
}

export function CabinScene({ className, title }: Props) {
  return (
    <Svg className={className} title={title} vb="0 0 600 400">
      <defs>
        <linearGradient id="c-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#150a33" /><stop offset="1" stopColor="#030208" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#c-bg)" />
      <path d="M0 300 C150 250 450 250 600 300 V400 H0Z" fill="#000000" />
      <path d="M0 300 C150 250 450 250 600 300" stroke="#8a4dff" strokeOpacity=".7" strokeWidth="2" fill="none" />
      <path d="M40 250 C150 150 450 150 560 250" stroke="#8a4dff" strokeOpacity=".25" strokeWidth="2" fill="none" />
      <rect x="200" y="215" width="200" height="120" rx="14" fill="#06040b" stroke="#8a4dff" strokeWidth="2" />
      <g fill="#8a4dff">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <rect key={i} x={222 + i * 18} y={300 - ((i * 29) % 46) - 10} width="10" height={((i * 29) % 46) + 10} rx="3" opacity={0.55 + (i % 3) * 0.15} />
        ))}
      </g>
      <rect x="222" y="236" width="70" height="8" rx="4" fill="#ffc629" />
      <rect x="222" y="252" width="110" height="6" rx="3" fill="#2b2340" />
    </Svg>
  );
}

export function RoadScene({ className, title }: Props) {
  return (
    <Svg className={className} title={title} vb="0 0 600 400">
      <defs>
        <linearGradient id="r-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1260" /><stop offset=".6" stopColor="#150a33" /><stop offset="1" stopColor="#000000" />
        </linearGradient>
        <radialGradient id="r-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffc629" stopOpacity=".9" /><stop offset="1" stopColor="#ffc629" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="600" height="400" fill="url(#r-bg)" />
      <circle cx="300" cy="190" r="120" fill="url(#r-sun)" />
      <path d="M0 215 L120 170 L210 205 L320 150 L450 200 L530 175 L600 205 V400 H0Z" fill="#0a0618" />
      <path d="M285 215 L120 400 H480 L315 215Z" fill="#05030c" />
      <path d="M300 215 V400" stroke="#ffc629" strokeWidth="3" strokeDasharray="12 18" />
    </Svg>
  );
}

export function WaveScene({ className, title }: Props) {
  return (
    <Svg className={className} title={title} vb="0 0 600 400">
      <defs>
        <linearGradient id="w-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d0d45" /><stop offset="1" stopColor="#030208" /></linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#w-bg)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M0 ${200 + i * 8} C120 ${120 - i * 12} 200 ${300 + i * 10} 300 ${200 + i * 4} S480 ${100 + i * 14} 600 ${200 - i * 6}`} fill="none" stroke="#8a4dff" strokeOpacity={0.9 - i * 0.16} strokeWidth="2.5" />
      ))}
      <circle cx="300" cy="204" r="6" fill="#ffc629" />
    </Svg>
  );
}
