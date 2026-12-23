/**
 * Procedural SVG artwork, one treatment per service. No image files needed.
 * Draws on a transparent background; place on a dark gradient container.
 */
const G = "url(#sv-gold)";

function Defs() {
  return (
    <defs>
      <linearGradient id="sv-gold" x1="0" x2="1">
        <stop offset="0" stopColor="#9C7A2E" /><stop offset=".5" stopColor="#F1D48A" /><stop offset="1" stopColor="#C9A24B" />
      </linearGradient>
      <filter id="sv-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" /></filter>
      <linearGradient id="sv-plaster" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F6F1E7" stopOpacity=".16" /><stop offset="1" stopColor="#E8D9B8" stopOpacity=".04" />
      </linearGradient>
    </defs>
  );
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function ServiceVisual({ id, className = "" }: { id: string; className?: string }) {
  let body: React.ReactNode;
  switch (id) {
    case "pop-false-ceiling":
      body = (<>
        <rect x="60" y="50" width="280" height="200" rx="8" fill="none" stroke="#F1D48A" strokeWidth="10" opacity=".55" filter="url(#sv-glow)" className="cove-pulse" />
        <rect x="60" y="50" width="280" height="200" rx="8" fill="none" stroke={G} strokeWidth="2" />
        <rect x="100" y="86" width="200" height="128" rx="6" fill="none" stroke={G} strokeWidth="1.5" opacity=".7" />
        <circle cx="200" cy="150" r="5" fill="#F1D48A" />
      </>); break;
    case "gypsum-wall-paneling":
      body = (<>{range(3).map((i) => <rect key={i} x={50 + i * 105} y="60" width="95" height="180" rx="3" fill="url(#sv-plaster)" stroke={G} strokeWidth="1.5" />)}
        {range(3).map((i) => <rect key={i} x={62 + i * 105} y="74" width="71" height="152" rx="2" fill="none" stroke="#E8D9B8" strokeOpacity=".35" />)}</>); break;
    case "pvc-paneling":
      body = (<>{range(14).map((i) => <g key={i}><rect x={40 + i * 22} y="40" width="18" height="220" fill="url(#sv-plaster)" /><rect x={58 + i * 22} y="40" width="2" height="220" fill="#F1D48A" opacity=".4" /></g>)}</>); break;
    case "wall-punning":
      body = (<>{range(5).map((i) => <path key={i} d={`M40 ${70 + i * 38} C 120 ${40 + i * 38}, 220 ${110 + i * 38}, 360 ${64 + i * 38}`} fill="none" stroke="#F6F1E7" strokeOpacity={0.14 + i * 0.03} strokeWidth="22" strokeLinecap="round" />)}</>); break;
    case "moulding-cornice":
      body = (<><rect x="0" y="40" width="400" height="56" fill="url(#sv-plaster)" />
        {range(4).map((i) => <rect key={i} x="0" y={96 + i * 12} width="400" height={8 - i * 1.5} fill={G} opacity={0.9 - i * 0.18} />)}
        {range(10).map((i) => <path key={i} d={`M${20 + i * 40} 70 q 12 22 24 0`} fill="none" stroke="#F1D48A" strokeOpacity=".7" />)}
        <rect x="0" y="150" width="400" height="30" fill="#F1D48A" opacity=".16" filter="url(#sv-glow)" /></>); break;
    case "armstrong-ceiling":
      body = (<>{range(4).flatMap((r) => range(6).map((c) => <rect key={`${r}${c}`} x={36 + c * 54} y={40 + r * 52} width="50" height="48" fill="url(#sv-plaster)" stroke={G} strokeOpacity=".6" strokeWidth="1" />))}</>); break;
    case "shera-sheet-work":
      body = (<>{range(2).flatMap((r) => range(3).map((c) => <g key={`${r}${c}`}><rect x={40 + c * 114} y={46 + r * 110} width="108" height="104" fill="url(#sv-plaster)" stroke={G} strokeOpacity=".55" />
        {[0, 1].flatMap((a) => [0, 1].map((b) => <circle key={`${a}${b}`} cx={52 + c * 114 + a * 84} cy={58 + r * 110 + b * 80} r="2.4" fill="#F1D48A" />))}</g>))}</>); break;
    case "tv-unit":
      body = (<><rect x="110" y="70" width="180" height="104" rx="4" fill="#0b0a09" stroke={G} strokeWidth="2" />
        <rect x="70" y="50" width="260" height="6" fill="#F1D48A" opacity=".55" filter="url(#sv-glow)" className="cove-pulse" />
        <rect x="60" y="195" width="280" height="40" fill="url(#sv-plaster)" stroke={G} strokeOpacity=".6" />
        <rect x="60" y="40" width="280" height="200" fill="none" stroke={G} strokeOpacity=".4" /></>); break;
    case "bed-back-paneling":
      body = (<><rect x="70" y="60" width="260" height="170" rx="4" fill="url(#sv-plaster)" stroke={G} strokeWidth="1.8" />
        {range(3).map((i) => <rect key={i} x={86 + i * 82} y="78" width="70" height="134" fill="none" stroke="#E8D9B8" strokeOpacity=".4" />)}
        <circle cx="52" cy="130" r="9" fill="#F1D48A" opacity=".5" filter="url(#sv-glow)" /><circle cx="348" cy="130" r="9" fill="#F1D48A" opacity=".5" filter="url(#sv-glow)" />
        <rect x="50" y="230" width="300" height="26" rx="4" fill="#7A5C45" opacity=".6" /></>); break;
    case "fluted-wall-design":
      body = (<>{range(22).map((i) => <g key={i}><rect x={20 + i * 17} y="0" width="11" height="300" fill="#7A5C45" opacity={0.3 + 0.25 * Math.abs(Math.sin(i))} /><rect x={31 + i * 17} y="0" width="1.5" height="300" fill="#F1D48A" opacity=".3" /></g>)}</>); break;
    case "pop-jali-design":
      body = (<>{range(5).flatMap((r) => range(7).map((c) => { const cx = 40 + c * 53, cy = 40 + r * 55; return <path key={`${r}${c}`} d={`M${cx} ${cy - 22} L${cx + 22} ${cy} L${cx} ${cy + 22} L${cx - 22} ${cy} Z`} fill="none" stroke={G} strokeWidth="1.4" />; }))}</>); break;
    default:
      body = (<><circle cx="200" cy="150" r="96" fill="none" stroke={G} strokeWidth="1.5" /><circle cx="200" cy="150" r="64" fill="none" stroke="#E8D9B8" strokeOpacity=".4" />
        <rect x="104" y="150" width="192" height="1.5" fill="#F1D48A" opacity=".5" /><rect x="199" y="54" width="1.5" height="192" fill="#F1D48A" opacity=".5" />
        <circle cx="200" cy="150" r="8" fill="#F1D48A" opacity=".6" filter="url(#sv-glow)" /></>);
  }
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <Defs />{body}
    </svg>
  );
}
