import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import { projects } from "../../data/portfolioData";
import useInitialLoading from "../../hooks/useInitialLoading";
import { leftReveal, rightReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import Skeleton from "../ui/Skeleton";
import { sectionClass } from "../ui/styles";

const ProjectImage = ({ project }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative h-32 overflow-hidden sm:h-[220px]">
      {!isLoaded && <Skeleton className="absolute inset-0 z-10 rounded-none" />}
      <img
        className={`block h-full w-full object-cover transition duration-500 group-hover:scale-105 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        src={project.image}
        alt={`${project.title} screenshot`}
        onLoad={() => setIsLoaded(true)}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#06070d]/90 via-[#06070d]/28 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};

// Featured project cards with screenshots and technology tags.
const Projects = () => {
  const isLoading = useInitialLoading();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const carouselRef = useRef(null);
  const mobileDotCount = Math.min(projects.length, 5);
  const tabletPageCount = Math.ceil(projects.length / 2);
  const tabletDotCount = Math.min(tabletPageCount, 5);
  const activeMobileDotIndex = mobileDotCount ? activeProjectIndex % mobileDotCount : 0;
  const activeTabletPageIndex = Math.floor(activeProjectIndex / 2);
  const activeTabletDotIndex = tabletDotCount ? activeTabletPageIndex % tabletDotCount : 0;

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const isDesktop = window.innerWidth >= 1024;
    if (isDesktop) return;

    const gap = isTablet ? 24 : 16;
    const cardWidth = isTablet ? (window.innerWidth - 72) / 2 : Math.min(window.innerWidth - 40, 340);
    const slideStep = cardWidth + gap;
    const nextIndex = Math.round(carousel.scrollLeft / slideStep);
    setActiveProjectIndex(Math.min(projects.length - 1, Math.max(0, nextIndex)));
  };

  return (
    <section id="projects" className={`${sectionClass} py-14 sm:py-24`}>
      <SectionHeading
        label="Featured Projects"
        title="Work I'm proud of"
        className="mx-auto mb-8 max-w-[310px] text-center sm:mb-14 sm:max-w-3xl"
        labelClassName="mb-3 inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[1.5px] text-cyan-300 sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-xs sm:tracking-[2px]"
        titleClassName="m-0 text-3xl font-bold leading-[1.08] text-white sm:text-[clamp(32px,4.2vw,52px)]"
        subtitleClassName="mx-auto mt-3 max-w-[280px] text-sm leading-6 text-white/60 sm:mt-4 sm:max-w-none sm:text-lg sm:leading-relaxed"
      >
        A selection of products I've designed and built end to end.
      </SectionHeading>

      <motion.div
        ref={carouselRef}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-smooth items-stretch gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-1 sm:gap-6 sm:overflow-visible sm:px-0 sm:[scroll-snap-type:none] md:-mx-6 md:flex md:snap-x md:snap-mandatory md:gap-6 md:overflow-x-auto md:px-6 md:scroll-px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0 lg:[scroll-snap-type:none]"
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        onScroll={handleCarouselScroll}
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="group premium-hover-lift mx-auto flex h-auto min-h-0 w-[calc(100vw-40px)] max-w-[340px] flex-[0_0_calc(100vw-40px)] snap-center overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] shadow-[0_24px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/25 hover:shadow-[0_28px_80px_rgba(0,0,0,0.3),0_0_42px_rgba(34,211,238,0.12)] sm:mx-0 sm:h-full sm:min-h-0 sm:w-auto sm:max-w-none sm:flex-none sm:snap-align-none md:min-h-[620px] md:w-[calc((100vw-72px)/2)] md:flex-[0_0_calc((100vw-72px)/2)] md:snap-start lg:min-h-0 lg:w-auto lg:flex-none lg:snap-align-none"
            variants={index % 2 === 0 ? leftReveal : rightReveal}
          >
            <div className="flex h-full w-full flex-col">
              <ProjectImage project={project} />

              <div className="flex flex-1 flex-col p-3.5 sm:p-6">
                <div className="md:min-h-[132px] lg:min-h-0">
                  {isLoading ? (
                    <>
                      <Skeleton className="mb-4 h-6 w-4/5" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="mt-2 h-4 w-3/4" />
                    </>
                  ) : (
                    <>
                      <h3 className="m-0 mb-1.5 text-base font-semibold text-white sm:mb-3 sm:text-xl md:min-h-[56px] lg:min-h-0">{project.title}</h3>
                      <p className="m-0 overflow-hidden text-xs leading-5 text-white/60 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] sm:block sm:text-base sm:leading-relaxed sm:[-webkit-line-clamp:unset] md:min-h-[84px] md:[display:-webkit-box] md:[-webkit-box-orient:vertical] md:[-webkit-line-clamp:3] lg:min-h-0 lg:block lg:[-webkit-line-clamp:unset]">{project.description}</p>
                    </>
                  )}
                </div>

                <div className="mt-3 flex min-h-[40px] flex-wrap content-start gap-1.5 sm:mt-5 sm:min-h-0 sm:gap-2 md:min-h-[76px] lg:min-h-0">
                  {isLoading
                    ? project.tags.map((tag) => <Skeleton key={tag} className="h-7 w-20 rounded-full" />)
                    : project.tags.map((tag, index) => (
                        <span
                          key={tag}
                          className={`rounded-full border border-cyan-300/20 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-200/85 sm:px-2.5 sm:py-1.5 sm:text-xs ${index >= 3 ? "max-sm:hidden" : ""}`}
                        >
                          {tag}
                        </span>
                      ))}
                </div>

               <div className="mt-4 flex flex-wrap items-center gap-2 pt-0 sm:mt-auto sm:gap-3 sm:pt-7 md:min-h-[76px] md:items-end lg:min-h-0">
  {project.liveUrl && (
    <a
      className="inline-flex items-center gap-1 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1.5 text-[11px] font-bold text-cyan-300 no-underline transition hover:-translate-y-0.5 hover:scale-[1.02] hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-cyan-100 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Live Demo
      <ExternalLink size={16} />
    </a>
  )}

  {project.githubUrl && (
    <a
      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-bold text-white/75 no-underline transition hover:-translate-y-0.5 hover:scale-[1.02] hover:border-cyan-300/40 hover:bg-white/10 hover:text-cyan-200 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Source Code
      <Code2 size={16} />
    </a>
  )}
</div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-5 flex flex-col items-center gap-2 sm:hidden" aria-label="Project carousel position">
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: mobileDotCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={`h-2 rounded-full transition-all duration-300 ease-out ${activeMobileDotIndex === index ? "w-7 bg-cyan-300" : "w-2 bg-white/25"}`}
              aria-label={`Go to project indicator ${index + 1}`}
              aria-current={activeMobileDotIndex === index ? "true" : undefined}
              onClick={() => {
                const carousel = carouselRef.current;
                if (!carousel) return;

                carousel.scrollTo({
                  left: index * (Math.min(window.innerWidth - 40, 340) + 16),
                  behavior: "smooth",
                });
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 hidden flex-col items-center gap-2 md:flex lg:hidden" aria-label="Project carousel page">
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: tabletDotCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={`h-2 rounded-full transition-all duration-300 ease-out ${activeTabletDotIndex === index ? "w-7 bg-cyan-300" : "w-2 bg-white/25"}`}
              aria-label={`Go to project page ${index + 1}`}
              aria-current={activeTabletDotIndex === index ? "true" : undefined}
              onClick={() => {
                const carousel = carouselRef.current;
                if (!carousel) return;

                const cardWidth = (window.innerWidth - 72) / 2;
                carousel.scrollTo({
                  left: index * 2 * (cardWidth + 24),
                  behavior: "smooth",
                });
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
