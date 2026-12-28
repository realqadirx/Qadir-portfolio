import { motion } from "framer-motion";
import { Briefcase, GraduationCap, UserRound,CalendarDays, FolderCheck, Atom, Code2  } from "lucide-react";
import { useState } from "react";
import { stats } from "../../data/portfolioData";
import { cardReveal, leftReveal, rightReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import PatternLayer from "../ui/PatternLayer";
import SectionHeading from "../ui/SectionHeading";
import Skeleton from "../ui/Skeleton";
import { glassCard, sectionClass } from "../ui/styles";

const aboutTimeline = [
  {
    Icon: Briefcase,
    title: "Web Developer at Heptley",
    text: "Building production-ready web interfaces with React & Next.js.",
  },
  {
    Icon: GraduationCap,
    title: "BCA Graduate",
    text: "Bachelor of Computer Applications, Maharshi Dayanand University - Rohtak.",
  },
  {
    Icon: UserRound,
    title: "4 Months Professional Experience",
    text: "3 months as a Full Stack Developer Intern, now working as a Web Developer Intern.",
  },
];
const statIcons = [CalendarDays, FolderCheck, Code2, Atom];
const About = () => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <section id="about" className={sectionClass}>
      <PatternLayer />

      <SectionHeading
        label="About Me"
        titleClassName="m-0 text-[34px] font-bold leading-[1.08] text-white sm:text-[42px] md:text-[clamp(32px,4.2vw,52px)]"
        subtitleClassName="mx-auto mt-4 text-base leading-7 text-white/60 sm:text-lg sm:leading-relaxed"
        title={
          <>
            Crafting{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </>
        }
      >
        A frontend developer focused on building fast, accessible, and beautiful web experiences.
      </SectionHeading>

      <motion.div
        className="grid grid-cols-1 items-start gap-8 sm:gap-14 lg:grid-cols-2 lg:items-stretch lg:gap-12"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.div className={`premium-hover-lift flex flex-col overflow-hidden rounded-[1.25rem] md:rounded-[2rem] ${glassCard}`} variants={rightReveal}>
          <div className="relative lg:min-h-[400px] lg:flex-1">
          {!isImageLoaded && <Skeleton className="absolute inset-0 rounded-none" />}
          <img
            className={`block aspect-[4/3] w-full object-cover object-[50%_35%] transition-opacity duration-500 md:aspect-[5/4] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
            src="/images/Qadir.jpg"
            alt="Portrait of Qadir Raza"
            onLoad={() => setIsImageLoaded(true)}
          />
          </div>

          <motion.div className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-4" variants={staggerChildren}>
            {stats.map(([value, label], index) => {
              const Icon = statIcons[index];

              return (
                <motion.div
                  key={label}
                  className="flex min-w-0 flex-col items-center bg-[#0a0e18] px-2 py-5 text-center sm:py-6"
                  variants={cardReveal}
                >
                  <Icon className="mb-3 h-5 w-5 text-cyan-300 sm:h-6 sm:w-6" />
                  <strong className="block text-xl font-extrabold leading-none text-white">{value}</strong>
                  <span className="mt-2 block text-xs leading-snug text-white/60">{label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div className="flex w-full min-w-0 flex-col gap-5 sm:gap-6" variants={leftReveal}>
          <p className="m-0 max-w-2xl text-[15px] leading-7 text-white/70">
            I&apos;m A Full Stack Developer focused on building modern, responsive, and user-friendly web applications.

I'm Qadir Raza, a BCA graduate and Web Developer Intern at Heptley Webworks. I specialize in the MERN stack and work with React.js, Next.js, Node.js, Express.js, and MongoDB. I enjoy transforming complex problems into clean, intuitive interfaces and building scalable web experiences.
          </p>

          <p className="m-0 max-w-2xl border-l-2 border-cyan-300/50 pl-4 text-[15px] italic leading-7 text-cyan-200/85">
            &quot;Passionate about creating modern digital experiences through clean code and thoughtful design.&quot;
          </p>

          <motion.div className="relative grid w-full min-w-0 gap-3 pl-5 before:absolute before:left-1 before:top-[50%] before:-translate-y-1/2 before:h-[calc(100%-120px)] before:w-px before:bg-white/15 sm:pl-7 sm:before:left-[6px]" variants={staggerChildren}>
            <span className="timeline-flow-line !left-1 sm:!left-[7px]" />
            {aboutTimeline.map(({ Icon, title, text }) => (
              <motion.article
                key={title}
                className="premium-hover-lift relative w-full rounded-[18px] border border-white/10 bg-white/[0.03] p-3 shadow-[0_18px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:rounded-[24px] sm:p-4"
                variants={cardReveal}
              >
                <span className="absolute left-[-22px] top-1/2 z-10 h-3 w-3 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.75)] sm:left-[-30px] sm:h-4 sm:w-4" />

                <div className="grid gap-3 sm:grid-cols-[64px_1fr] sm:items-center sm:gap-5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300 shadow-[0_14px_34px_rgba(34,211,238,0.12)] sm:h-16 sm:w-16 sm:rounded-2xl">
                    <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                  </span>

                  <div>
                    <h3 className="m-0 text-lg font-semibold text-white sm:text-lg">{title}</h3>
                    <p className="m-0 mt-1 text-sm leading-6 text-white/60 sm:text-base sm:leading-relaxed">{text}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
