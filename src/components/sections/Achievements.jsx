import { motion } from "framer-motion";
import { Award, Briefcase, CalendarDays, ChevronRight, Code2, LineChart, Rocket, Sparkles, Star, Trophy } from "lucide-react";
import { achievements } from "../../data/portfolioData";
import { cardReveal, leftReveal, rightReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import PatternLayer from "../ui/PatternLayer";
import SectionHeading from "../ui/SectionHeading";
import { sectionClass } from "../ui/styles";

const achievementIcons = {
  "Certificate of Recognition": Award,
  "Internship Completion": Briefcase,
  "Full Stack Projects": Code2,
  "Academic Excellence": Trophy,
};

const achievementMeta = {
  "Certificate of Recognition": {
    detail: "2024",
    DetailIcon: CalendarDays,
    accent: "cyan",
  },
  "Internship Completion": {
    detail: "2024",
    DetailIcon: CalendarDays,
    accent: "purple",
  },
  "Full Stack Projects": {
    detail: "3+ Projects",
    DetailIcon: Star,
    accent: "cyan",
  },
  "Academic Excellence": {
    detail: "95.4%",
    DetailIcon: LineChart,
    accent: "purple",
  },
};

const achievementStats = [
  { value: "4+", label: "Achievements", Icon: Star, tone: "text-cyan-200 border-cyan-300/25 bg-cyan-300/10" },
  { value: "100%", label: "Growth Mindset", Icon: LineChart, tone: "text-blue-200 border-blue-300/25 bg-blue-300/10" },
  { value: "Always", label: "Learning", Icon: Sparkles, tone: "text-cyan-200 border-cyan-300/25 bg-cyan-300/10" },
  { value: "On a", label: "Mission", Icon: Rocket, tone: "text-purple-200 border-purple-300/25 bg-purple-300/10" },
];

const renderAchievementText = (text) => {
  const highlights = ["6-month", "3+", "95.4%"];
  const pattern = new RegExp(`(${highlights.map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");

  return text.split(pattern).map((part) =>
    highlights.includes(part) ? (
      <strong key={part} className="font-semibold text-cyan-200">
        {part}
      </strong>
    ) : (
      part
    ),
  );
};

// Recognition and milestone cards.
const Achievements = () => {
  return (
    <section id="achievements" className={`${sectionClass} py-14 md:py-16 lg:py-24`}>
      <PatternLayer />
      <SectionHeading
        label="Achievements"
        title={
          <>
            Milestones{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-300 bg-clip-text text-transparent">
              along the way
            </span>
          </>
        }
        className="mx-auto mb-8 max-w-[340px] text-center md:mb-8 md:max-w-4xl lg:mb-14 lg:max-w-3xl"
        titleClassName="m-0 text-4xl font-bold leading-[1.08] text-white md:text-5xl lg:text-[clamp(32px,4.2vw,52px)]"
        subtitleClassName="mx-auto mt-3 max-w-[320px] text-base leading-7 text-white/60 md:max-w-[640px] md:text-lg md:leading-relaxed lg:max-w-none"
      >
        Recognition and results that mark my growth as a developer.
      </SectionHeading>
      <motion.div
        className="relative grid grid-cols-1 gap-5 pl-10 md:grid-cols-2 md:auto-rows-fr md:gap-5 md:pl-0 lg:grid-cols-4 lg:auto-rows-auto"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <span
          className="pointer-events-none absolute bottom-8 left-3 top-8 w-px bg-gradient-to-b from-cyan-300/10 via-cyan-300/42 to-purple-300/10 md:hidden"
          aria-hidden="true"
        />
        {achievements.map(([title, text], index) => {
          const Icon = achievementIcons[title] || Trophy;
          const meta = achievementMeta[title];
          const DetailIcon = meta.DetailIcon;
          const isPurple = meta.accent === "purple";

          return (
          <motion.article
            key={title}
            className={`group premium-hover-lift relative flex min-h-0 items-start gap-3.5 overflow-visible rounded-[28px] border bg-white/[0.035] p-[18px] shadow-[0_18px_48px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 md:h-full md:min-h-[240px] md:gap-0 md:overflow-hidden md:p-6 md:shadow-[0_22px_60px_rgba(0,0,0,0.22)] lg:h-auto lg:min-h-[230px] lg:flex-col lg:p-6 ${
              isPurple
                ? "border-purple-300/16 hover:border-purple-300/30 hover:shadow-[0_28px_70px_rgba(0,0,0,0.26),0_0_36px_rgba(168,85,247,0.12)]"
                : "border-cyan-300/14 hover:border-cyan-300/25 hover:shadow-[0_28px_70px_rgba(0,0,0,0.26),0_0_36px_rgba(34,211,238,0.1)]"
            }`}
            variants={index % 2 === 0 ? leftReveal : rightReveal}
          >
            <span
              className={`absolute -left-[2.35rem] top-10 z-10 h-5 w-5 rounded-full border-2 bg-[#07111f] shadow-[0_0_18px_currentColor] md:hidden ${
                isPurple ? "border-purple-300 text-purple-300" : "border-cyan-300 text-cyan-300"
              }`}
              aria-hidden="true"
            />
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${isPurple ? "from-purple-300/12 via-fuchsia-400/5" : "from-cyan-300/12 via-blue-400/5"} to-transparent opacity-80 transition duration-300 group-hover:opacity-100`}
              aria-hidden="true"
            />
            <span
              className={`absolute inset-y-0 left-0 w-1 ${isPurple ? "bg-purple-400 shadow-[0_0_22px_rgba(168,85,247,0.55)]" : "bg-cyan-300 shadow-[0_0_22px_rgba(34,211,238,0.55)]"} lg:hidden`}
              aria-hidden="true"
            />
            <span className={`absolute right-4 top-4 rounded-full border px-2.5 py-1 font-mono text-xs font-bold md:right-6 md:top-6 md:px-4 md:py-2 md:text-base lg:right-5 lg:top-5 lg:border-0 lg:p-0 lg:text-xs ${isPurple ? "border-purple-300/20 bg-purple-300/10 text-purple-300/80 lg:bg-transparent" : "border-cyan-300/20 bg-cyan-300/10 text-cyan-300/80 lg:bg-transparent"}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={`relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border shadow-[0_0_24px_rgba(34,211,238,0.12)] md:mt-6 md:h-20 md:w-20 md:shadow-[0_0_28px_rgba(34,211,238,0.14)] lg:mt-0 lg:h-12 lg:w-12 ${isPurple ? "border-purple-300/25 bg-purple-300/10 text-purple-200" : "border-cyan-300/25 bg-cyan-300/10 text-cyan-200"}`}>
              <Icon className="h-6 w-6 md:h-9 md:w-9 lg:h-[23px] lg:w-[23px]" />
            </span>
            <div className="relative min-w-0 flex-1 pr-12 md:ml-6 md:pt-6 md:pr-0 lg:ml-0 lg:pt-0">
              <h3 className="mb-1.5 mt-0 text-lg font-semibold leading-tight text-white md:mb-2 md:pr-16 md:text-xl md:leading-snug lg:mt-6 lg:pr-0 lg:text-lg">{title}</h3>
              <p className="m-0 overflow-hidden text-sm leading-6 text-white/62 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] md:text-base md:leading-7 md:[-webkit-line-clamp:unset] lg:text-base lg:leading-relaxed">{renderAchievementText(text)}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-2.5 text-sm font-medium text-white/58 md:mt-5 md:gap-x-3 md:pt-3">
                <DetailIcon size={16} className={isPurple ? "text-purple-300" : "text-cyan-300"} />
                <span>{meta.detail}</span>
              </div>
            </div>
            <span className={`relative ml-3 mt-auto hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-white/[0.045] md:inline-flex lg:hidden ${isPurple ? "border-purple-300/15 text-purple-300" : "border-cyan-300/15 text-cyan-300"}`}>
              <ChevronRight size={20} />
            </span>
          </motion.article>
          );
        })}
      </motion.div>

      <motion.div
        className="mt-5 grid grid-cols-2 gap-2 rounded-[28px] border border-white/10 bg-white/[0.025] p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl md:mt-7 md:grid-cols-4 md:gap-0 md:p-4 lg:hidden"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {achievementStats.map(({ value, label, Icon, tone }) => (
          <motion.div
            key={`${value}-${label}`}
            className="rounded-2xl border border-white/10 bg-white/[0.035] p-3 text-center text-white/70 md:rounded-none md:border-y-0 md:border-l-0 md:border-r md:border-white/10 md:bg-transparent md:px-5 md:py-2 last:md:border-r-0"
            variants={cardReveal}
          >
            <span className={`mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full border md:h-14 md:w-14 ${tone}`}>
              <Icon className="h-[18px] w-[18px] md:h-6 md:w-6" />
            </span>
            <strong className="block text-xl font-extrabold leading-none text-white md:text-2xl">{value}</strong>
            <span className="mt-1.5 block text-xs font-medium leading-snug text-white/58 md:text-sm">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Achievements;
