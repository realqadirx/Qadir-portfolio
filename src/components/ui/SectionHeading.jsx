import { motion } from "framer-motion";
import { sectionReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import { labelClass } from "./styles";

// Reusable heading block used by every portfolio section.
const SectionHeading = ({ label, title, children, className, labelClassName, titleClassName, subtitleClassName }) => {
  return (
    <motion.div
      className={className ?? "mx-auto mb-14 max-w-3xl text-center"}
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.span className={labelClassName ?? labelClass} variants={sectionReveal}>{label}</motion.span>
      <motion.h2 className={titleClassName ?? "m-0 text-[clamp(32px,4.2vw,52px)] font-bold leading-[1.08] text-white"} variants={sectionReveal}>
        {title}
      </motion.h2>
      {children && (
        <motion.p className={subtitleClassName ?? "mx-auto mt-4 text-lg leading-relaxed text-white/60"} variants={sectionReveal}>
          {children}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
