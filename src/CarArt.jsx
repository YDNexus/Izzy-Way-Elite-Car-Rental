import { useId } from "react";

// Illustrated "photo" for vehicles without a real photo URL: a Gulf Coast
// scene (sun, palm, water, road) with a car silhouette per body style.
// Body styles: sedan | hatch | suv | jeep | van | pickup | convertible | sport

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)));
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

const GLASS = "#BFE3EA";

function Wheels({ xs, r = 17 }) {
  return xs.map((x) => (
    <g key={x}>
      <circle cx={x} cy={210} r={r} fill="#22333B" />
      <circle cx={x} cy={210} r={r * 0.55} fill="#8FA6AD" />
      <circle cx={x} cy={210} r={r * 0.2} fill="#22333B" />
    </g>
  ));
}

function Body({ body, color }) {
  const dark = shade(color, 0.72);
  switch (body) {
    case "suv":
      return (
        <g>
          <path d={"M56,210 L56,176 Q56,166 70,164 L100,160 L118,124 Q122,116 132,116 L282,116 Q292,116 296,124 L312,160 L336,164 Q348,166 348,176 L348,210 Q348,214 342,214 L62,214 Q56,214 56,210 Z"} fill={color} />
          <path d="M124,126 h60 v34 h-76 Z" fill={GLASS} transform="translate(4,0)" />
          <path d="M198,126 h84 l14,34 h-98 Z" fill={GLASS} />
          <rect x="128" y="108" width="150" height="6" rx="3" fill={dark} />
          <rect x="56" y="184" width="292" height="8" fill={dark} opacity="0.5" />
          <Wheels xs={[112, 296]} r={19} />
        </g>
      );
    case "jeep":
      return (
        <g>
          <rect x="58" y="150" width="288" height="62" rx="8" fill={color} />
          <path d="M100,150 L108,118 L288,118 L296,150 Z" fill={color} />
          <path d="M116,124 h72 v26 h-78 Z" fill={GLASS} />
          <path d="M200,124 h80 l6,26 h-86 Z" fill={GLASS} />
          <rect x="106" y="112" width="186" height="7" rx="3.5" fill={shade(color, 0.6)} />
          <rect x="50" y="170" width="304" height="10" rx="5" fill={shade(color, 0.6)} />
          <circle cx="330" cy="170" r="14" fill="#22333B" />
          <Wheels xs={[112, 292]} r={21} />
        </g>
      );
    case "van":
      return (
        <g>
          <path d="M58,210 L58,140 Q58,124 76,122 L120,118 Q150,104 190,102 L300,102 Q322,102 332,120 L344,148 Q348,156 348,176 L348,210 Q348,214 342,214 L64,214 Q58,214 58,210 Z" fill={color} />
          <path d="M132,112 h64 v40 h-72 Z" fill={GLASS} />
          <path d="M208,112 h70 v40 h-70 Z" fill={GLASS} />
          <path d="M290,112 h22 q14,2 20,20 l6,20 h-48 Z" fill={GLASS} />
          <rect x="58" y="168" width="290" height="7" fill={shade(color, 0.65)} opacity="0.6" />
          <Wheels xs={[110, 300]} r={18} />
        </g>
      );
    case "pickup":
      return (
        <g>
          <path d="M58,210 L58,158 Q58,150 68,148 L196,148 L196,120 Q196,112 206,112 L268,112 Q278,112 283,120 L300,148 L336,152 Q348,154 348,164 L348,210 Q348,214 342,214 L64,214 Q58,214 58,210 Z" fill={color} />
          <path d="M206,120 h56 l18,28 h-74 Z" fill={GLASS} />
          <rect x="58" y="148" width="138" height="10" fill={shade(color, 0.65)} />
          <rect x="58" y="180" width="290" height="7" fill={shade(color, 0.65)} opacity="0.55" />
          <Wheels xs={[116, 298]} r={19} />
        </g>
      );
    case "convertible":
      return (
        <g>
          <path d="M56,210 L56,182 Q56,172 70,170 L150,164 L170,168 L250,168 Q300,164 336,170 Q348,172 348,182 L348,210 Q348,214 342,214 L62,214 Q56,214 56,210 Z" fill={color} />
          <path d="M150,164 L166,140 L172,142 L162,166 Z" fill={GLASS} />
          <path d="M236,168 q34,-16 54,-2 l4,4 h-58 Z" fill={shade(color, 0.6)} />
          <rect x="56" y="188" width="292" height="6" fill={shade(color, 0.65)} opacity="0.5" />
          <Wheels xs={[112, 292]} />
        </g>
      );
    case "sport":
      return (
        <g>
          <path d="M54,210 L54,186 Q54,174 70,172 L130,164 L170,138 Q178,132 190,132 L240,132 Q254,132 266,140 L296,162 L338,170 Q350,174 350,186 L350,210 Q350,214 344,214 L60,214 Q54,214 54,210 Z" fill={color} />
          <path d="M176,140 h52 v24 h-84 Z" fill={GLASS} />
          <path d="M238,140 h16 l26,24 h-42 Z" fill={GLASS} />
          <rect x="54" y="190" width="296" height="6" fill={shade(color, 0.6)} opacity="0.6" />
          <Wheels xs={[116, 290]} />
        </g>
      );
    case "hatch":
      return (
        <g>
          <path d="M70,210 L70,178 Q70,168 84,166 L118,162 L146,132 Q152,126 162,126 L252,126 Q262,126 268,132 L296,160 L316,164 Q328,166 328,176 L328,210 Q328,214 322,214 L76,214 Q70,214 70,210 Z" fill={color} />
          <path d="M152,134 h50 v28 h-72 Z" fill={GLASS} />
          <path d="M214,134 h40 l24,28 h-64 Z" fill={GLASS} />
          <rect x="70" y="184" width="258" height="6" fill={shade(color, 0.65)} opacity="0.55" />
          <Wheels xs={[122, 282]} />
        </g>
      );
    case "sedan":
    default:
      return (
        <g>
          <path d="M56,210 L56,180 Q56,170 70,168 L116,162 L148,134 Q154,128 164,128 L246,128 Q256,128 263,135 L292,162 L336,168 Q348,170 348,180 L348,210 Q348,214 342,214 L62,214 Q56,214 56,210 Z" fill={color} />
          <path d="M154,136 h48 v26 h-70 Z" fill={GLASS} />
          <path d="M214,136 h34 l26,26 h-60 Z" fill={GLASS} />
          <rect x="56" y="184" width="292" height="6" fill={shade(color, 0.65)} opacity="0.55" />
          <Wheels xs={[116, 288]} />
        </g>
      );
  }
}

export default function CarScene({ body = "sedan", color = "#B23A48", className = "" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id + "-sky"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFF3F4" />
          <stop offset="100%" stopColor="#F6EFDC" />
        </linearGradient>
        <linearGradient id={id + "-sea"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4FA3AC" />
          <stop offset="100%" stopColor="#0E7C86" />
        </linearGradient>
      </defs>
      {/* sky */}
      <rect width="400" height="240" fill={"url(#" + id + "-sky)"} />
      {/* sun */}
      <circle cx="322" cy="52" r="40" fill="#FFB703" opacity="0.25" />
      <circle cx="322" cy="52" r="24" fill="#FFB703" />
      <circle cx="314" cy="44" r="9" fill="#FFE29A" opacity="0.9" />
      {/* clouds */}
      <g fill="#FFFFFF" opacity="0.85">
        <ellipse cx="120" cy="46" rx="30" ry="10" />
        <ellipse cx="146" cy="40" rx="20" ry="8" />
        <ellipse cx="238" cy="70" rx="24" ry="8" opacity="0.7" />
      </g>
      {/* water */}
      <rect x="0" y="142" width="400" height="40" fill={"url(#" + id + "-sea)"} opacity="0.85" />
      <path d="M0,146 C60,152 120,140 200,146 C280,152 340,140 400,146 L400,152 C340,146 280,158 200,152 C120,146 60,158 0,152 Z" fill="#FFFFFF" opacity="0.35" />
      {/* sand + road */}
      <rect x="0" y="178" width="400" height="62" fill="#EFDFB4" />
      <rect x="0" y="192" width="400" height="40" fill="#415A64" />
      <g stroke="#FFE29A" strokeWidth="3" strokeDasharray="18 14">
        <line x1="0" y1="228" x2="400" y2="228" />
      </g>
      {/* palm */}
      <g>
        <path d="M34,192 C36,168 30,150 22,138" stroke="#0B3C49" strokeWidth="7" fill="none" strokeLinecap="round" />
        <g fill="#0E7C86">
          <path d="M22,138 C10,128 0,128 -6,134 C6,120 18,124 22,138 Z" />
          <path d="M22,138 C16,122 20,110 30,104 C22,116 26,128 22,138 Z" />
          <path d="M22,138 C32,124 46,122 54,128 C42,118 28,126 22,138 Z" />
          <path d="M22,138 C36,134 48,140 52,150 C42,140 30,140 22,138 Z" />
        </g>
        <circle cx="24" cy="140" r="4" fill="#8A6100" />
      </g>
      {/* car shadow */}
      <ellipse cx="202" cy="222" rx="150" ry="10" fill="#0B3C49" opacity="0.25" />
      <Body body={body} color={color} />
    </svg>
  );
}
