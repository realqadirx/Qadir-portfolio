// Full-bleed decorative layer used inside selected sections.
const PatternLayer = () => {
  return (
    <div
      className="absolute inset-0 -z-10 w-screen -translate-x-[calc((100vw-100%)/2)] border-y border-white/[0.06] bg-[radial-gradient(50%_40%_at_85%_0%,rgba(16,185,129,0.11),transparent),radial-gradient(45%_45%_at_10%_100%,rgba(34,211,238,0.1),transparent),rgba(255,255,255,0.018)]"
      aria-hidden="true"
    />
  );
};

export default PatternLayer;
