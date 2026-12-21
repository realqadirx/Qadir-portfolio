import { motion } from "framer-motion";
import { ArrowRight, Code2, ExternalLink, Handshake, Mail, Send, ShieldCheck, Zap } from "lucide-react";
import { contactLinks } from "../../data/portfolioData";
import { cardReveal, staggerChildren, viewportOnce } from "../../utils/motion";
import { sectionClass } from "../ui/styles";

const contactHref = {
  Email: "mailto:priyasharma00978@gmail.com",
  GitHub: "https://github.com/Priya-2005-Sharma",
  LinkedIn: "https://linkedin.com/in/priyasharma01",
};

const contactIcons = {
  Email: Mail,
  GitHub: Code2,
  LinkedIn: ExternalLink,
};

const contactBenefits = [
  ["Reliable", ShieldCheck],
  ["Responsive", Zap],
  ["Collaborative", Handshake],
];

// Contact methods and primary mail-to call to action.
const Contact = () => {
  const visibleLinks = contactLinks.filter(([, label]) => label !== "Phone");

  return (
    <motion.section
      id="contact"
      className={`${sectionClass} w-full max-w-full overflow-hidden py-12 text-center md:overflow-visible md:py-24 lg:py-36`}
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.div className="mx-auto max-w-[300px] md:max-w-3xl" variants={staggerChildren}>
        <motion.span className="mb-3 inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[1.5px] text-cyan-300 md:mb-4 md:px-3.5 md:py-1.5 md:text-xs md:tracking-[2px]" variants={cardReveal}>
          Contact
        </motion.span>
        <motion.span
          className="mx-auto mb-5 block h-px w-16 bg-gradient-to-r from-transparent via-cyan-300 to-transparent md:-mt-1 md:mb-7 md:w-20"
          aria-hidden="true"
          variants={cardReveal}
        />
        <motion.h2 className="m-0 text-4xl font-bold leading-none tracking-normal text-white drop-shadow-[0_18px_50px_rgba(0,0,0,0.35)] md:text-[clamp(44px,5.4vw,72px)]" variants={cardReveal}>
          Get In{" "}
          <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
            Touch
          </span>
        </motion.h2>
        <motion.p className="mx-auto mt-4 max-w-[300px] text-base leading-relaxed text-white/60 md:mt-5 md:max-w-none md:text-lg" variants={cardReveal}>
          Choose your preferred way to connect.
        </motion.p>
      </motion.div>

      <motion.div className="mx-auto mt-8 grid w-full max-w-full gap-4 md:hidden" variants={staggerChildren}>
        {visibleLinks.map(([, label, value]) => {
          const Icon = contactIcons[label] || ExternalLink;

          return (
            <motion.a
              key={label}
              className="group premium-hover-lift flex w-full max-w-full items-center gap-3 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.035] p-4 text-left no-underline shadow-[0_18px_48px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/25 hover:bg-white/[0.05]"
              href={contactHref[label]}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noopener noreferrer"}
              variants={cardReveal}
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.12)]">
                <Icon size={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-white">{label}</span>
                <span className="mt-1 block break-all text-sm leading-5 text-white/62">{value}</span>
              </span>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300">
                <ArrowRight size={20} />
              </span>
            </motion.a>
          );
        })}
      </motion.div>

      <motion.div className="mx-auto mt-8 w-full max-w-full overflow-hidden rounded-[24px] border border-cyan-300/20 bg-cyan-300/[0.035] p-5 text-center shadow-[0_20px_60px_rgba(0,0,0,0.22),0_0_34px_rgba(34,211,238,0.08)] backdrop-blur-xl md:hidden" variants={cardReveal}>
        <span className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-cyan-300 shadow-[0_0_26px_rgba(34,211,238,0.12)]">
          <span className="h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(110,231,183,0.12)]" />
        </span>
        <p className="m-0 text-lg font-semibold leading-snug text-white">
          Available for <span className="text-cyan-300">Web Development</span>
        </p>
        <p className="m-0 mt-2 text-base leading-relaxed text-white/68">
          Freelance Projects<br />&amp; Collaboration
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
          {contactBenefits.map(([label, Icon]) => (
            <div key={label} className="min-w-0 text-center">
              <span className="mx-auto mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/18 bg-white/[0.04] text-cyan-300">
                <Icon size={17} />
              </span>
              <span className="block break-words text-xs font-semibold text-white/70">{label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.a
        className="mt-6 inline-flex h-14 w-full max-w-full items-center justify-center gap-2 rounded-xl border border-cyan-300 bg-transparent px-6 text-base font-bold text-cyan-300 no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:scale-[1.02] hover:bg-cyan-300 hover:text-[#061016] md:hidden"
        href="mailto:priyasharma00978@gmail.com"
        variants={cardReveal}
      >
        <Send size={18} />
        Let's Talk
      </motion.a>

      <motion.div className="mx-auto mt-12 hidden max-w-6xl grid-cols-[1fr_0.9fr] gap-6 text-left md:grid lg:hidden" variants={staggerChildren}>
        <motion.div className="grid gap-4" variants={staggerChildren}>
          {visibleLinks.map(([, label, value]) => {
            const Icon = contactIcons[label] || ExternalLink;

            return (
              <motion.a
                key={label}
                className="group premium-hover-lift flex min-w-0 items-center gap-4 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.035] p-5 no-underline shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/25 hover:bg-white/[0.05]"
                href={contactHref[label]}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                variants={cardReveal}
              >
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.12)]">
                  <Icon size={24} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold text-white">{label}</span>
                  <span className="mt-1 block break-all text-sm leading-5 text-white/62">{value}</span>
                </span>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition duration-300 group-hover:border-cyan-300/25 group-hover:bg-cyan-300/10">
                  <ArrowRight size={22} />
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div className="grid gap-4" variants={staggerChildren}>
          <motion.div className="overflow-hidden rounded-[28px] border border-cyan-300/20 bg-cyan-300/[0.035] p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.22),0_0_34px_rgba(34,211,238,0.08)] backdrop-blur-xl" variants={cardReveal}>
            <span className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-cyan-300 shadow-[0_0_26px_rgba(34,211,238,0.12)]">
              <span className="h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(110,231,183,0.12)]" />
            </span>
            <p className="m-0 text-xl font-semibold leading-snug text-white">
              Available for <span className="text-cyan-300">Web Development</span>
            </p>
            <p className="m-0 mt-2 text-base leading-relaxed text-white/68">
              Freelance Projects<br />&amp; Collaboration
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
              {contactBenefits.map(([label, Icon]) => (
                <div key={label} className="min-w-0 text-center">
                  <span className="mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/18 bg-white/[0.04] text-cyan-300">
                    <Icon size={18} />
                  </span>
                  <span className="block break-words text-xs font-semibold text-white/70">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.a
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-cyan-300 bg-transparent px-6 text-base font-bold text-cyan-300 no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:scale-[1.02] hover:bg-cyan-300 hover:text-[#061016]"
            href="mailto:priyasharma00978@gmail.com"
            variants={cardReveal}
          >
            <Send size={18} />
            Let's Talk
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div className="mx-auto mt-14 hidden max-w-[640px] lg:block" variants={staggerChildren}>
        {visibleLinks.map(([, label, value], index) => {
          const Icon = contactIcons[label] || ExternalLink;

          return (
          <motion.a
            key={label}
            className={`group relative flex items-center gap-5 py-6 text-left no-underline transition duration-300 hover:translate-x-1 ${
              index > 0 ? "before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/12 before:to-transparent" : ""
            }`}
            href={contactHref[label]}
            target={label === "Email" ? undefined : "_blank"}
            rel={label === "Email" ? undefined : "noopener noreferrer"}
            variants={cardReveal}
          >
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.015] text-cyan-300 transition duration-300 group-hover:border-cyan-300/45 group-hover:bg-cyan-300/10 group-hover:text-cyan-100 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]">
              <Icon size={24} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xl font-semibold text-white transition duration-300 group-hover:text-cyan-300">
                {label}
              </span>
              <span className="mt-1 block break-words text-base text-white/62 transition duration-300 group-hover:text-white/78">{value}</span>
            </span>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-cyan-300 transition duration-300 group-hover:bg-cyan-300/10 group-hover:text-cyan-100">
              <ArrowRight className="transition duration-300 group-hover:translate-x-1.5" size={24} />
            </span>
          </motion.a>
          );
        })}
      </motion.div>

      <motion.p className="mx-auto mt-12 hidden max-w-xl text-lg leading-relaxed text-white/62 lg:block" variants={cardReveal}>
        Available for <span className="text-cyan-300">Frontend Development</span>,<br className="hidden sm:block" /> Freelance Projects &amp; Collaboration.
      </motion.p>

      <motion.a
        className="mt-7 hidden min-h-14 min-w-64 items-center justify-center gap-3 rounded-xl border border-cyan-300 bg-transparent px-8 text-lg font-bold text-cyan-300 no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-cyan-300 hover:text-[#061016] hover:shadow-[0_24px_64px_rgba(34,211,238,0.22)] lg:inline-flex"
        href="mailto:priyasharma00978@gmail.com"
        variants={cardReveal}
      >
        <Send size={20} />
        Let's Talk
      </motion.a>
    </motion.section>
  );
};

export default Contact;
