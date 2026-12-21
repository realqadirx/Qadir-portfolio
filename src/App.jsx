import { lazy, Suspense, useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { HeroSkeleton, NavbarSkeleton, PageSkeleton, SectionBlockSkeleton } from "./components/ui/LoadingSkeletons";
import { pageStagger, sectionReveal } from "./utils/motion";

const lazySection = (loader, delay = 0) =>
  lazy(() =>
    Promise.all([
      loader(),
      new Promise((resolve) => {
        window.setTimeout(resolve, delay);
      }),
    ]).then(([module]) => module),
  );

const Navbar = lazySection(() => import("./components/layout/Navbar"), 80);
const Hero = lazySection(() => import("./components/hero/Hero"), 140);
const About = lazySection(() => import("./components/sections/About"), 220);
const Experience = lazySection(() => import("./components/sections/Experience"), 280);
const Skills = lazySection(() => import("./components/sections/Skills"), 340);
const Projects = lazySection(() => import("./components/sections/Projects"), 400);
const Education = lazySection(() => import("./components/sections/Education"), 460);
const Achievements = lazySection(() => import("./components/sections/Achievements"), 520);
const Contact = lazySection(() => import("./components/sections/Contact"), 580);
const Footer = lazySection(() => import("./components/layout/Footer"), 620);

const pageSections = [
  [Navbar, "navbar", <NavbarSkeleton />],
  [Hero, "hero", <HeroSkeleton />],
  [About, "about", <SectionBlockSkeleton type="about" />],
  [Experience, "experience", <SectionBlockSkeleton />],
  [Skills, "skills", <SectionBlockSkeleton />],
  [Projects, "projects", <SectionBlockSkeleton type="projects" />],
  [Education, "education", <SectionBlockSkeleton />],
  [Achievements, "achievements", <SectionBlockSkeleton type="achievements" />],
  [Contact, "contact", <SectionBlockSkeleton type="contact" />],
  [Footer, "footer", null],
];

// App stays as the page composition layer; section markup and data live in their own modules.
function App() {
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsPageLoading(false), 420);
    return () => window.clearTimeout(timeout);
  }, []);

  if (isPageLoading) {
    return <PageSkeleton />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        id="top"
        className="min-h-screen scroll-smooth overflow-x-clip bg-[#06070d] font-sans text-white antialiased"
        variants={pageStagger}
        initial="hidden"
        animate="visible"
      >
        {pageSections.map(([Component, key, fallback]) => (
          <motion.div key={key} variants={sectionReveal}>
            <Suspense fallback={fallback}>
              <Component />
            </Suspense>
          </motion.div>
        ))}
      </motion.main>
    </MotionConfig>
  );
}

export default App;
