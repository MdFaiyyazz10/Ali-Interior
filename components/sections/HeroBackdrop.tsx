/**
 * CSS-only cove-lit room. This is the hero for low-power devices, small screens and
 * reduced-motion users; Phase 3 layers the 3D scene on top of it for capable devices.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#3a2f25_0%,#141210_70%)]">
      <div className="absolute inset-x-0 top-0 h-[62%] [perspective:900px]">
        <div className="absolute inset-x-[6%] -top-[8%] bottom-0 origin-top [transform:rotateX(62deg)]">
          <div className="cove-pulse absolute inset-0 rounded-md border-[6px] border-gold-light/70 shadow-[0_0_80px_20px_rgba(241,212,138,0.45),inset_0_0_80px_10px_rgba(241,212,138,0.35)]" />
          <div className="cove-pulse absolute inset-[14%] rounded-md border-[3px] border-gold/80 shadow-[0_0_50px_8px_rgba(201,162,75,0.5)] [animation-delay:1.2s]" />
          <div className="absolute inset-[30%] rounded bg-gold-light/10 shadow-[0_0_80px_30px_rgba(241,212,138,0.25)]" />
        </div>
      </div>
      <div className="fluted absolute inset-x-0 bottom-0 h-[42%] opacity-80 [mask-image:linear-gradient(to_top,black_30%,transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,#141210)]" />
    </div>
  );
}
