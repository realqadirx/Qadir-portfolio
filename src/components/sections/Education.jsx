import { motion } from "framer-motion";
import { BookOpen, Code2, GraduationCap, LineChart, Trophy } from "lucide-react";
import { useState } from "react";
import { education } from "../../data/portfolioData";
import { cardReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import Skeleton from "../ui/Skeleton";
import { sectionClass } from "../ui/styles";

const educationMeta = {
  "Delta Full Stack Web Development": {
    Icon: Code2,
    year: "2026",
    status: "Completed",
    accent: "from-cyan-300/20 to-blue-500/10",
    border: "border-cyan-300/12 hover:border-cyan-300/30",
    statusClass: "border-cyan-300/20 bg-cyan-300/10 text-cyan-200",
  },
  "BCA — Bachelor of Computer Applications": {
    Icon: GraduationCap,
    year: "2022 – 2025",
    status: "Core Degree",
    accent: "from-cyan-300/12 via-blue-500/7 to-white/0",
    border: "border-cyan-300/18 hover:border-cyan-300/35",
    statusClass: "border-blue-300/20 bg-blue-300/10 text-blue-100",
  },
  "Class XII": {
    Icon: BookOpen,
    year: "2022",
    status: "95.4%",
    accent: "from-purple-300/12 to-cyan-400/6",
    border: "border-purple-300/18 hover:border-purple-300/35",
    statusClass: "border-purple-300/20 bg-purple-300/10 text-purple-100",
  },
};

const educationByTitle = Object.fromEntries(education.map((item) => [item[0], item]));

const orderedEducation = [
  educationByTitle["Delta Full Stack Web Development"],
  educationByTitle["BCA — Bachelor of Computer Applications"],
  educationByTitle["Class XII"],
].filter(Boolean);

const achievementStrip = [
  { label: "95.4% Class XII Score", Icon: Trophy },
  { label: "3+ Years of Learning", Icon: BookOpen },
  { label: "Strong Academic Foundation", Icon: GraduationCap },
  { label: "Consistent Growth Mindset", Icon: LineChart },
];

const chipClass =
  "inline-flex w-auto max-w-full items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white/70 max-[360px]:px-2 max-[360px]:text-[11px]";

const deltaSkills = [
  "HTML5, CSS3, JavaScript",
  "React.js & Next.js",
  "Node.js & Express.js",
  "MongoDB & REST APIs",
];

const DeltaFeatureCard = ({ item }) => {
  const [title, place, text] = item;
  const meta = educationMeta[title];
  const Icon = meta.Icon;
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <motion.article
      className="group premium-hover-lift relative overflow-hidden rounded-[30px] border border-cyan-300/20 bg-white/[0.03] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 hover:shadow-[0_28px_80px_rgba(0,0,0,0.28),0_0_34px_rgba(34,211,238,0.08)] lg:p-6"
      variants={cardReveal}
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_20%,rgba(34,211,238,0.12),transparent_34%),radial-gradient(circle_at_92%_84%,rgba(168,85,247,0.12),transparent_34%)]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[0.48fr_0.52fr] lg:items-center">
        <div className="relative aspect-[16/11] max-h-[300px] overflow-hidden rounded-[22px] border border-white/10 bg-black/20 shadow-2xl shadow-black/25">
          {!isImageLoaded && <Skeleton className="absolute inset-0 z-10 rounded-[22px]" />}
          <img
            className={`h-full w-full object-cover transition-opacity duration-500 ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
            src="/images/certificate/delta.jpeg"
            alt="Delta Full Stack Web Development certificate"
            onLoad={() => setIsImageLoaded(true)}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.14)]">
              <Icon size={30} />
            </span>
            <div className="flex flex-wrap justify-end gap-2">
              <span className={chipClass}>{meta.year}</span>
              <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${meta.statusClass}`}>
                {meta.status}
              </span>
            </div>
          </div>

          <div>
            <h3 className="m-0 text-3xl font-semibold leading-tight text-white">{title}</h3>
            <strong className="mt-3 block text-sm font-semibold text-cyan-200">{place}</strong>
            <p className="m-0 mt-4 text-base leading-relaxed text-white/64">{text}</p>
          </div>

          <div>
            <h4 className="mb-3 mt-0 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              Tech Covered
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {deltaSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md transition duration-300 hover:border-cyan-300/25"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const EducationCard = ({ item, className = "" }) => {
  const [title, place, text] = item;
  const meta = educationMeta[title];
  const Icon = meta.Icon;

  return (
    <motion.article
      className={`group premium-hover-lift relative isolate flex min-h-[250px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] p-6 shadow-[0_22px_60px_rgba(0,0,0,0.23)] backdrop-blur-xl transition duration-300 hover:shadow-[0_26px_70px_rgba(0,0,0,0.27),0_0_28px_rgba(34,211,238,0.07)] ${meta.border} lg:p-7 ${className}`}
      variants={cardReveal}
    >
      <div
        className={`absolute inset-0 -z-20 bg-gradient-to-br ${meta.accent} opacity-70 transition duration-300 group-hover:opacity-90`}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.14)]">
          <Icon size={26} />
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          <span className={chipClass}>{meta.year}</span>
          <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${meta.statusClass}`}>
            {meta.status}
          </span>
        </div>
      </div>

      <div className="mt-9">
        <h3 className="m-0 text-xl font-semibold leading-tight text-white">{title}</h3>
        <strong className="mt-3 block text-sm font-semibold text-cyan-200">{place}</strong>
        <p className="m-0 mt-4 text-sm leading-relaxed text-white/64">
          {text}
        </p>
      </div>
    </motion.article>
  );
};

const CompactEducationCard = ({ item, className = "" }) => {
  const [title, place, text] = item;
  const meta = educationMeta[title];
  const Icon = meta.Icon;

  return (
    <motion.article
      className={`group premium-hover-lift relative isolate flex min-h-[220px] w-full max-w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] p-5 shadow-[0_20px_54px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/25 max-[360px]:p-4 md:h-auto md:min-h-0 md:p-6 ${meta.border} ${className}`}
      variants={cardReveal}
    >
      <div
        className={`absolute inset-0 -z-20 bg-gradient-to-br ${meta.accent} opacity-70 transition duration-300 group-hover:opacity-90`}
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-start gap-4 md:flex md:items-start md:justify-between lg:block">
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200 shadow-[0_0_26px_rgba(34,211,238,0.12)]">
          <Icon size={26} />
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap gap-2 md:mt-0 md:flex-none md:justify-end lg:mt-8 lg:flex-1 lg:justify-start">
          <span className={chipClass}>{meta.year}</span>
          <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${meta.statusClass}`}>
            {meta.status}
          </span>
        </div>
      </div>

      <div className="mt-5 md:mt-5 lg:mt-7">
        <h3 className="m-0 text-xl font-semibold leading-tight text-white md:text-2xl lg:text-4xl">{title}</h3>
        <strong className="mt-2.5 block text-sm font-semibold text-cyan-200">{place}</strong>
        <p className="m-0 mt-3 text-sm leading-6 text-white/64 md:text-base">
          {text}
        </p>
      </div>
    </motion.article>
  );
};

const CompactDeltaCard = ({ item }) => {
  const [title, place, text] = item;
  const meta = educationMeta[title];
  const Icon = meta.Icon;
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <motion.article
      className="group premium-hover-lift relative isolate flex min-h-[300px] w-full max-w-full flex-col overflow-hidden rounded-[28px] border border-cyan-300/18 bg-white/[0.035] p-5 shadow-[0_20px_58px_rgba(0,0,0,0.24)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 max-[360px]:p-4 md:h-auto md:min-h-0 md:p-6"
      variants={cardReveal}
    >
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_16%_18%,rgba(34,211,238,0.12),transparent_32%),radial-gradient(circle_at_90%_80%,rgba(168,85,247,0.1),transparent_34%)]"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-start gap-4">
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200 shadow-[0_0_26px_rgba(34,211,238,0.12)]">
          <Icon size={28} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-2">
            <span className={chipClass}>{meta.year}</span>
            <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${meta.statusClass}`}>
              {meta.status}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 lg:gap-4">
        <div className="min-w-0">
          <h3 className="m-0 text-xl font-semibold leading-tight text-white md:text-2xl lg:text-4xl">{title}</h3>
          <strong className="mt-2.5 block text-sm font-semibold text-cyan-200">{place}</strong>
          <p className="m-0 mt-3 text-sm leading-6 text-white/64 md:text-base">{text}</p>
        </div>

        <div className="relative mx-auto aspect-[16/10] h-auto w-full max-w-full overflow-hidden rounded-2xl border border-white/10 bg-black/20 shadow-xl shadow-black/20 md:max-w-[220px] lg:max-w-[260px]">
          {!isImageLoaded && <Skeleton className="absolute inset-0 z-10 rounded-2xl" />}
          <img
            className={`h-auto w-full max-w-full object-cover transition-opacity duration-500 ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
            src="/images/certificate/delta.jpeg"
            alt="Delta Full Stack Web Development certificate"
            onLoad={() => setIsImageLoaded(true)}
          />
        </div>
      </div>

      <div className="mt-4 lg:mt-5">
        <h4 className="mb-2.5 mt-0 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 lg:mb-3">
          Tech Covered
        </h4>
        <div className="flex flex-wrap gap-1.5 lg:gap-2">
          {deltaSkills.map((skill) => (
            <span
              key={skill}
              className="w-auto max-w-full rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] max-[360px]:px-2 max-[360px]:text-[11px] md:px-2.5 md:py-1 lg:px-3 lg:py-1.5"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

// Education and training cards.
const Education = () => {
  const [delta, bca, classXii] = orderedEducation;

  return (
    <section id="education" className={`${sectionClass} w-full overflow-hidden scroll-mt-36 pt-16 pb-12 md:py-20 lg:py-24`}>
      <SectionHeading
        label="Education"
        title="My academic journey"
        className="mx-auto mb-8 max-w-[340px] text-center md:mb-10 md:max-w-3xl lg:mb-14"
        titleClassName="m-0 text-4xl font-bold leading-[1.08] text-white md:text-5xl lg:text-[clamp(32px,4.2vw,52px)]"
        subtitleClassName="mx-auto mt-3 max-w-[320px] text-base leading-7 text-white/60 md:max-w-[560px] md:text-lg md:leading-relaxed lg:max-w-none"
      >
        The foundation behind the way I think and build.
      </SectionHeading>

      <motion.div
        className="mx-auto grid w-full max-w-full grid-cols-1 gap-4 px-4 md:max-w-5xl md:grid-cols-2 md:items-stretch md:gap-5 md:px-8 lg:hidden"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {bca && <CompactEducationCard item={bca} />}
        {delta && <CompactDeltaCard item={delta} />}
        {classXii && <CompactEducationCard item={classXii} className="md:col-span-2" />}
      </motion.div>

      <motion.div
        className="mx-auto mt-8 hidden max-w-6xl grid-cols-1 gap-5 lg:grid"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {delta && <DeltaFeatureCard item={delta} />}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {bca && <EducationCard item={bca} />}
          {classXii && <EducationCard item={classXii} />}
        </div>
      </motion.div>

      <motion.div
        className="mx-auto mt-4 grid w-full max-w-full grid-cols-2 gap-1.5 rounded-[28px] border border-white/10 bg-white/[0.025] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl md:max-w-6xl md:grid-cols-2 md:auto-rows-fr md:gap-3 md:p-3 lg:mt-3 lg:grid-cols-4"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {achievementStrip.map(({ label, Icon }) => (
          <motion.div
            key={label}
            className="flex h-full min-w-0 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] px-2 py-2 text-xs font-semibold text-white/72 transition duration-300 hover:border-cyan-300/45 md:gap-3 md:px-3.5 md:py-2.5 md:text-sm"
            variants={cardReveal}
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,0.12)]">
              <Icon size={17} />
            </span>
            <span className="min-w-0 break-words leading-snug">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;
