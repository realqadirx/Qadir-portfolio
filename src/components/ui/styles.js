// Shared Tailwind class strings keep section components visually consistent.
export const sectionClass = "relative isolate mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24";
export const glassCard =
  "border border-white/10 bg-white/5 shadow-2xl shadow-black/25 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-white/[0.07]";
export const labelClass =
  "mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-[2px] text-cyan-300";

// Tailwind needs static class names, so numeric skill levels resolve through this map.
export const skillWidthClass = {
  78: "w-[78%]",
  80: "w-[80%]",
  82: "w-[82%]",
  85: "w-[85%]",
  88: "w-[88%]",
  90: "w-[90%]",
  92: "w-[92%]",
  95: "w-[95%]",
};
