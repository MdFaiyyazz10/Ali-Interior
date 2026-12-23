import { lightTones, type CeilingTypeId, type LightToneId } from "@/data/studio";

/**
 * 2D perspective drawing of the chosen ceiling. This is both the no-3D fallback
 * (Phase 3 mounts the real 3D scene instead when the device can handle it).
 */
export function CeilingPreview2D({ type, tone }: { type: CeilingTypeId; tone: LightToneId }) {
  const c = lightTones.find((l) => l.id === tone)!.color;
  const line = { fill: "none", stroke: c, strokeWidth: 3 } as const;
  const glow = { fill: "none", stroke: c, strokeWidth: 16, opacity: 0.5, filter: "url(#pv-blur)" } as const;
  const both = (el: (p: typeof line | typeof glow) => React.ReactNode) => <>{el(glow)}{el(line)}</>;

  let art: React.ReactNode;
  switch (type) {
    case "simple-cove":
      art = both((p) => <rect x="60" y="50" width="480" height="300" rx="10" {...p} />); break;
    case "double-cove":
      art = <>{both((p) => <rect x="40" y="35" width="520" height="330" rx="12" {...p} />)}{both((p) => <rect x="130" y="95" width="340" height="210" rx="8" {...p} />)}</>; break;
    case "box":
      art = <>{[0, 1, 2].flatMap((a) => [0, 1].map((b) => <g key={`${a}${b}`}>{both((p) => <rect x={60 + a * 160} y={55 + b * 150} width="140" height="130" rx="4" {...p} />)}</g>))}</>; break;
    case "round":
      art = <>{both((p) => <circle cx="300" cy="200" r="150" {...p} />)}{both((p) => <circle cx="300" cy="200" r="90" {...p} />)}<circle cx="300" cy="200" r="22" fill={c} opacity=".9" /></>; break;
    case "rafter":
      art = <>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={60 + i * 85} y="45" width="46" height="310" fill="#7A5C45" opacity=".75" /><rect x={106 + i * 85} y="45" width="3" height="310" fill={c} opacity=".9" /></g>)}</>; break;
    default:
      art = <>{both((p) => <rect x="70" y="50" width="460" height="300" rx="8" {...p} />)}{[0, 1, 2, 3, 4, 5].flatMap((a) => [0, 1, 2, 3].map((b) => <path key={`${a}${b}`} d={`M${112 + a * 75} ${86 + b * 70} l22 22 l-22 22 l-22 -22 Z`} fill="none" stroke={c} strokeWidth="2" opacity=".9" />))}</>;
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_20%,#3a2f25,#141210_75%)]" role="img" aria-label={`Ceiling preview: ${type.replace("-", " ")} with ${tone} light`}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 blur-[80px] transition-colors duration-500" style={{ background: `radial-gradient(ellipse at 50% 0%, ${c}55, transparent 70%)` }} />
      <div className="absolute inset-0 flex items-center justify-center [perspective:900px]">
        <svg viewBox="0 0 600 400" className="w-[92%] [transform:rotateX(38deg)] transition-all duration-500" aria-hidden>
          <defs><filter id="pv-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter></defs>
          <rect x="0" y="0" width="600" height="400" rx="6" fill="#2a231c" opacity=".55" />
          {art}
        </svg>
      </div>
    </div>
  );
}
