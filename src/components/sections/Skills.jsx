import { motion } from "framer-motion";
import { ChevronDown, Code2, Server, Wrench } from "lucide-react";
import { useState } from "react";
import useInitialLoading from "../../hooks/useInitialLoading";
import { scaleReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import PatternLayer from "../ui/PatternLayer";
import SectionHeading from "../ui/SectionHeading";
import Skeleton from "../ui/Skeleton";
import { sectionClass } from "../ui/styles";

const marqueeRows = [
  {
    animationClass: "tech-marquee-left",
    items: [
      ["React", "/images/skills/react.svg"],
      ["Next.js", "/images/skills/nextjs.svg"],
      ["JavaScript", "/images/skills/javascript.svg"],
      ["Node.js", "/images/skills/nodejs.svg"],
      ["MongoDB", "/images/skills/mongodb.svg"],
      ["Git", "/images/skills/git.svg"],
      ["GitHub", "/images/skills/github.svg"],
      ["Material UI", "/images/skills/material-ui.svg"],
    ],
  },
  {
    animationClass: "tech-marquee-right",
    items: [
      ["TypeScript", "/images/skills/typescript.svg"],
      ["HTML5", "/images/skills/html5.svg"],
      ["CSS3", "/images/skills/css3.svg"],
      ["REST APIs", "/images/skills/rest-api.svg"],
      ["Tailwind CSS", "/images/skills/tailwind.svg"],
      ["Vercel", "/images/skills/vercel.svg"],
      ["Netlify", "/images/skills/netlify.svg"],
      ["Express.js", "/images/skills/express.svg"],
    ],
  },
];

const categoryCards = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    Icon: Code2,
    technologies: [
      ["React", "/images/skills/react.svg"],
      ["Next.js", "/images/skills/nextjs.svg"],
      ["JavaScript", "/images/skills/javascript.svg"],
      ["TypeScript", "/images/skills/typescript.svg"],
      ["Material UI", "/images/skills/material-ui.svg"],
    ],
  },
  {
    title: "Backend",
    description: "Developing APIs and server-side applications.",
    Icon: Server,
    technologies: [
      ["Node.js", "/images/skills/nodejs.svg"],
      ["Express.js", "/images/skills/express.svg"],
      ["MongoDB", "/images/skills/mongodb.svg"],
    ],
  },
  {
    title: "Tools",
    description: "Tools and platforms that help me build better.",
    Icon: Wrench,
    technologies: [
      ["Git", "/images/skills/git.svg"],
      ["GitHub", "/images/skills/github.svg"],
      ["Vercel", "/images/skills/vercel.svg"],
      ["Netlify", "/images/skills/netlify.svg"],
      ["Tailwind CSS", "/images/skills/tailwind.svg"],
    ],
  },
];

const TechMarqueeRow = ({ animationClass, items }) => {
  const repeatedItems = [...items, ...items];

  return (
    <div className="tech-marquee-mask overflow-hidden">
      <div className={`flex w-max items-center gap-16 sm:gap-20 ${animationClass}`}>
        {repeatedItems.map(([name, logo], index) => (
          <div
            key={`${name}-${index}`}
            className="group flex min-w-24 flex-col items-center gap-3 text-center text-white/75 transition duration-300 hover:scale-105 hover:text-cyan-200 hover:drop-shadow-[0_0_22px_rgba(34,211,238,0.45)]"
          >
            <img
              className="h-12 w-12 object-contain opacity-100 transition duration-300 group-hover:drop-shadow-[0_0_20px_rgba(34,211,238,0.55)]"
              src={logo}
              alt={`${name} logo`}
              loading="lazy"
            />
            <span className="text-sm font-medium leading-none tracking-normal text-white/75 transition duration-300 group-hover:text-cyan-200">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Technology marquee and grouped category cards.
const Skills = () => {
  const isLoading = useInitialLoading();
  const [openSkillIndex, setOpenSkillIndex] = useState(null);

  const toggleSkillCard = (index) => {
    if (window.matchMedia("(min-width: 768px)").matches) return;
    setOpenSkillIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section id="skills" className={`${sectionClass} pt-12 pb-12 md:py-16 lg:py-24`}>
      <PatternLayer />
      <SectionHeading
        label="Skills"
        title="My technical toolkit"
        className="mx-auto mb-6 max-w-[320px] text-center md:mb-10 md:max-w-3xl lg:mb-14"
        titleClassName="m-0 text-[34px] font-bold leading-[1.08] text-white md:text-5xl lg:text-[clamp(32px,4.2vw,52px)]"
        subtitleClassName="mx-auto mt-3 max-w-[320px] text-base leading-6 text-white/60 md:mt-4 md:max-w-[560px] md:text-lg md:leading-relaxed lg:max-w-none"
      >
        Technologies and concepts I use to design, build, and ship modern web apps.
      </SectionHeading>

      <div className="mb-16 mt-12 hidden gap-8 py-3 lg:grid">
        {marqueeRows.map((row) => (
          <TechMarqueeRow key={row.animationClass} {...row} />
        ))}
      </div>

      <motion.div
        className="grid grid-cols-1 items-stretch gap-4 md:mx-auto md:max-w-[720px] md:grid-cols-1 md:items-start md:gap-5 md:px-8 min-[900px]:max-w-6xl min-[900px]:grid-cols-3 min-[900px]:px-0 lg:max-w-none lg:grid-cols-3 lg:items-stretch"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {categoryCards.map(({ title, description, Icon, technologies }, index) => {
          const isOpen = openSkillIndex === index;

          return (
          <motion.article
            key={title}
            className="premium-hover-lift flex min-h-[88px] flex-col justify-center rounded-[28px] border border-cyan-300/18 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.24),0_0_34px_rgba(34,211,238,0.08)] backdrop-blur-xl transition duration-300 hover:scale-[1.01] max-md:cursor-pointer md:h-auto md:min-h-0 md:justify-start md:border-white/10 md:p-6 md:hover:scale-100 md:hover:border-cyan-300/20 md:hover:shadow-[0_24px_70px_rgba(0,0,0,0.25),0_0_30px_rgba(34,211,238,0.12)] min-[900px]:p-5 lg:h-full lg:p-7 lg:shadow-[0_24px_70px_rgba(0,0,0,0.25)] lg:hover:shadow-[0_24px_70px_rgba(0,0,0,0.25)]"
            variants={scaleReveal}
            onClick={() => toggleSkillCard(index)}
            aria-expanded={isOpen}
          >
            <div className="mb-0 flex min-h-0 items-center justify-between gap-3 md:mb-4 md:block md:min-h-0 min-[768px]:max-[899px]:flex min-[768px]:max-[899px]:gap-4 lg:mb-7 lg:flex lg:min-h-[104px] lg:items-start lg:justify-start lg:gap-4">
              <div className="flex min-w-0 items-center gap-3 md:block min-[768px]:max-[899px]:flex min-[768px]:max-[899px]:gap-4 lg:flex lg:items-start lg:gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300 ">
                  <Icon size={22} />
                </span>
                <div className="min-w-0 md:mt-4 min-[768px]:max-[899px]:mt-0 lg:mt-0">
                  {isLoading ? (
                    <>
                      <Skeleton className="h-6 w-32" />
                      <Skeleton className="mt-3 h-4 w-56 max-w-full" />
                      <Skeleton className="mt-2 h-4 w-44 max-w-full" />
                    </>
                  ) : (
                    <>
                      <h3 className="m-0 text-lg font-semibold text-white md:text-2xl lg:text-xl">{title}</h3>
                      <p className="m-0 mt-1.5 hidden text-sm leading-6 text-white/58 md:block md:mt-2 md:text-sm md:leading-6 lg:mt-2 lg:text-base lg:leading-relaxed">{description}</p>
                    </>
                  )}
                </div>
              </div>
              <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-300/15 bg-cyan-300/10 text-cyan-300 transition duration-300 md:hidden ${isOpen ? "rotate-180" : ""}`}>
                <ChevronDown size={18} />
              </span>
            </div>

            <div className={`flex flex-wrap gap-2 overflow-hidden transition-[max-height,opacity,margin-top] duration-300 ease-out md:mt-0 md:max-h-none md:overflow-visible md:opacity-100 md:gap-2 lg:mt-auto lg:gap-3 ${isOpen ? "mt-4 max-h-80 opacity-100" : "mt-0 max-h-0 opacity-0"}`}>
              {!isLoading && (
                <p className="m-0 w-full text-sm leading-6 text-white/58 md:hidden">{description}</p>
              )}
              {technologies.map(([name, logo]) =>
                isLoading ? (
                  <Skeleton key={name} className="h-9 w-28 rounded-full" />
                ) : (
                  <span
                    key={name}
                    className="inline-flex w-auto items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/72 transition duration-300 hover:border-cyan-300/25 hover:bg-cyan-300/10 hover:text-cyan-100 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)] md:gap-1.5 md:px-3 md:py-1.5 md:text-xs lg:gap-2 lg:px-3.5 lg:py-2 lg:text-sm"
                  >
                    <img className="h-4 w-4 object-contain md:h-5 md:w-5" src={logo} alt={`${name} logo`} loading="lazy" />
                    {name}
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

export default Skills;
