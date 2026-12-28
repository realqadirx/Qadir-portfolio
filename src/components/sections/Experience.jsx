import { motion } from "framer-motion";
import { Briefcase, Building2, Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import {
  fullTimeExperienceTools,
  internshipExperienceTools,
} from "../../data/portfolioData";
import useInitialLoading from "../../hooks/useInitialLoading";
import { leftReveal, rightReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import Skeleton from "../ui/Skeleton";
import { sectionClass } from "../ui/styles";

const experiences = [
  {
    Icon: Briefcase,
    title: "Web Developer Intern",
    company: "HEPTLEY WEBWORKS (OPC) PRIVATE LIMITED",
    duration: "Nov 2026 – Present",
    note: "Full-time role till date",
    status: "Current",
    accent: "cyan",
    tools: fullTimeExperienceTools,
  },
  {
    Icon: GraduationCap,
    title: "Full Stack Developer Intern",
    company: "Appoint Distributors (Bizzpride India Pvt. Ltd.)",
    duration: "Aug 2025 – Oct 2026",
    note: "3 months internship",
    accent: "purple",
    tools: internshipExperienceTools,
  },
];

const accentClasses = {
  cyan: {
    card: "border-cyan-300/25 ",
    icon: "border-cyan-300/30 bg-cyan-400/10 text-cyan-300",
    text: "text-cyan-300",
    pill: "border-cyan-300/25 bg-cyan-400/10 text-cyan-100",
    check: "text-cyan-300",
  },
  purple: {
    card: "border-violet-300/25 ",
    icon: "border-violet-300/30 bg-violet-400/10 text-violet-300",
    text: "text-violet-300",
    pill: "border-violet-300/25 bg-violet-400/10 text-violet-100",
    check: "text-violet-300",
  },
};

const Experience = () => {
  const isLoading = useInitialLoading();

  return (
    <section id="experience" className={sectionClass}>
      <SectionHeading
        className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 lg:mb-14"
        label="Experience"
        title="Where I've made an impact"
        titleClassName="m-0 text-[32px] font-bold leading-[1.08] text-white sm:text-[42px] lg:text-[clamp(32px,4.2vw,52px)]"
        subtitleClassName="mx-auto mt-3 text-base leading-7 text-white/60 sm:mt-4 sm:text-lg sm:leading-relaxed"
      >
        Real-world product work, shipped and deployed to production.
      </SectionHeading>

      <motion.div
        className="mx-auto grid w-full max-w-[calc(100vw-2rem)] gap-4 sm:max-w-[880px] sm:gap-5 lg:max-w-[980px] lg:gap-6"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {experiences.map(({ Icon, title, company, duration, note, status, accent, tools }, index) => {
          const styles = accentClasses[accent];

          return (
            <motion.article
              key={`${title}-${duration}`}
              className={`group premium-hover-lift relative overflow-hidden rounded-[22px] border bg-white/[0.035] p-4 backdrop-blur-xl transition duration-300 hover:bg-white/[0.045] sm:rounded-[26px] sm:p-6 lg:rounded-[28px] lg:p-7 ${styles.card}`}
              variants={index % 2 === 0 ? leftReveal : rightReveal}
            >
              <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-80" />

              <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-start">
                <div className="flex gap-3 sm:gap-4 lg:gap-5">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border sm:h-14 sm:w-14 sm:rounded-2xl lg:h-16 lg:w-16 ${styles.icon}`}>
                    <Icon className="h-5 w-5 sm:h-7 sm:w-7 lg:h-[30px] lg:w-[30px]" strokeWidth={1.8} />
                  </span>

                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 sm:mb-2 sm:gap-2.5">
                      {isLoading ? <Skeleton className="h-7 w-48 sm:h-8 sm:w-56" /> : <h3 className="m-0 text-lg font-bold text-white sm:text-xl lg:text-2xl">{title}</h3>}

                      {status && (
                        <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200 sm:px-3 sm:py-1 sm:text-xs">
                          {status}
                        </span>
                      )}
                    </div>

                    {isLoading ? (
                      <Skeleton className="mt-3 h-5 w-36" />
                    ) : (
                      <p className="m-0 flex items-center gap-2 text-sm text-white/65 sm:text-base">
                        <Building2 className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${styles.text}`} />
                        {company}
                      </p>
                    )}

                    {isLoading ? <Skeleton className="mt-3 h-4 w-44" /> : <p className={`m-0 mt-2 text-sm font-medium sm:mt-3 ${styles.text}`}>{note}</p>}
                  </div>
                </div>

                <span className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${styles.pill}`}>
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {duration}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-2 sm:gap-4 sm:pt-6">
                {tools.map((tool) =>
                  isLoading ? (
                    <Skeleton key={tool} className="h-6 w-4/5" />
                  ) : (
                    <span key={tool} className="inline-flex items-center gap-2.5 text-sm leading-6 text-white/72 sm:gap-3 sm:text-base">
                      <CheckCircle2 className={`h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px] ${styles.check}`} />
                      {tool}
                    </span>
                  ),
                )}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Experience;
