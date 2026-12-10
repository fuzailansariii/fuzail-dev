// Three soft, still glows behind the whole site. Colors come from --glow1/2/3 (theme aware).
export default function GlowBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-[18vw] -left-[14vw] size-[64vw] rounded-full bg-[radial-gradient(circle,var(--glow1),transparent_68%)]" />
      <div className="absolute top-[22%] -right-[18vw] size-[58vw] rounded-full bg-[radial-gradient(circle,var(--glow2),transparent_68%)]" />
      <div className="absolute -bottom-[16vw] left-[8%] size-[52vw] rounded-full bg-[radial-gradient(circle,var(--glow3),transparent_68%)]" />
    </div>
  );
}
