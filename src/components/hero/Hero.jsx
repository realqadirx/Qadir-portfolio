import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Cloud,
  Code2,
  Coffee,
  Database,
  Download,
  ExternalLink,
  Keyboard,
  Leaf,
  Mail,
  MousePointer2,
  Rocket,
  Server,
  Star,
  Terminal,
  Zap,
} from "lucide-react";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "UI Engineer",

];

const workspaceSkills = [
  { title: "Frontend", details: "React • Next.js • Tailwind CSS", Icon: Code2, tone: "cyan", position: "xl:-left-12 2xl:-left-24 xl:top-7" },
  { title: "Backend", details: "Node.js • REST APIs", Icon: Server, tone: "blue", position: "xl:-left-16 2xl:-left-28 xl:top-[31%]" },
  { title: "Database", details: "MongoDB Atlas", Icon: Database, tone: "purple", position: "xl:-left-12 2xl:-left-24 xl:top-[55%]" },
  { title: "Deployment", details: "Vercel • Render", Icon: Cloud, tone: "purple", position: "xl:-left-8 2xl:-left-20 xl:bottom-5" },
];

const workspaceStats = [
  { value: "4+", label: "Months Experience", Icon: Code2 },
  { value: "6+", label: "Projects Completed", Icon: Rocket },
  { value: "100%", label: "Client Satisfaction", Icon: Star },
  { value: "Perf.", label: "Optimized", Icon: Zap },
];

const mobileTechStack = [
  { name: "React", Icon: Code2 },
  { name: "Next.js", Icon: Code2 },
  { name: "Node.js", Icon: Server },
  { name: "MongoDB", Icon: Database },
];

const codeLines = [
  "import { useState } from 'react'",
  "import Hero from './components/Hero'",
  "",
  "export default function App() {",
  "  const [data, setData] = useState(null)",
  "  return <Hero experience=\"full-stack\" />",
  "}",
];

const terminalLines = [
  "npm run dev",
  "compiled successfully",
  "local: http://localhost:3000",
];

const floatDirections = ["hero-float-a", "hero-float-b", "hero-float-c", "hero-float-b"];

const buttonBase =
  "inline-flex min-h-10 w-full min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold no-underline transition duration-300 sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm md:w-auto md:shrink-0";



const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentRole((role) => (role + 1) % roles.length);
    }, 1800);

    return () => window.clearInterval(interval);
  }, []);

  const handleSectionScroll = (e, id) => {
    e.preventDefault();

    const section = document.getElementById(id);
    if (!section) return;

    const navbarOffset = 110;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: sectionTop - navbarOffset,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative isolate min-h-screen overflow-x-hidden bg-[#010511] px-4 pt-20 text-white sm:px-6 md:pt-28 lg:min-h-0 lg:overflow-hidden lg:pt-28 lg:pb-8">
      <style>
        {`
          @keyframes hero-enter-up {
            from { opacity: 0; transform: translate3d(0, 40px, 0); }
            to { opacity: 1; transform: translate3d(0, 0, 0); }
          }

          @keyframes hero-enter-right {
            from { opacity: 0; transform: translate3d(60px, 10px, 0) scale(0.98); }
            to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
          }

          @keyframes hero-enter-left {
            from { opacity: 0; transform: translate3d(-60px, 0, 0); }
            to { opacity: 1; transform: translate3d(0, 0, 0); }
          }

          @keyframes hero-float-a {
            0%, 100% { transform: translate3d(0, 0, 0); }
            50% { transform: translate3d(0, -10px, 0); }
          }

          @keyframes hero-float-b {
            0%, 100% { transform: translate3d(0, 0, 0); }
            50% { transform: translate3d(0, 9px, 0); }
          }

          @keyframes hero-float-c {
            0%, 100% { transform: translate3d(0, 0, 0); }
            50% { transform: translate3d(0, -7px, 0); }
          }

          @keyframes hero-glow-pulse {
            0%, 100% { opacity: 0.48; filter: saturate(1); }
            50% { opacity: 0.9; filter: saturate(1.35); }
          }

          @keyframes hero-border-pulse {
            0%, 100% { opacity: 0.48; transform: scale(0.985); }
            50% { opacity: 0.82; transform: scale(1.015); }
          }

          @keyframes hero-cursor-blink {
            0%, 42% { opacity: 1; }
            43%, 100% { opacity: 0; }
          }

          .hero-enter-up {
            animation: hero-enter-up 820ms cubic-bezier(.22, 1, .36, 1) both;
          }

          .hero-enter-up-delay {
            animation: hero-enter-up 820ms cubic-bezier(.22, 1, .36, 1) 680ms both;
          }

          .hero-enter-right {
            animation: hero-enter-right 900ms cubic-bezier(.22, 1, .36, 1) 1050ms both;
          }

          .hero-seq-left {
            opacity: 0;
            animation: hero-enter-left 780ms cubic-bezier(.22, 1, .36, 1) both;
          }

          .hero-seq-up {
            opacity: 0;
            animation: hero-enter-up 760ms cubic-bezier(.22, 1, .36, 1) both;
          }

          .hero-delay-1 { animation-delay: 120ms; }
          .hero-delay-2 { animation-delay: 220ms; }
          .hero-delay-3 { animation-delay: 320ms; }
          .hero-delay-4 { animation-delay: 430ms; }
          .hero-delay-5 { animation-delay: 540ms; }
          .hero-delay-6 { animation-delay: 650ms; }
          .hero-delay-7 { animation-delay: 760ms; }
          .hero-delay-8 { animation-delay: 880ms; }
          .hero-delay-9 { animation-delay: 1160ms; }
          .hero-delay-10 { animation-delay: 1320ms; }
          .hero-delay-11 { animation-delay: 1460ms; }

          .hero-float-a { animation: hero-float-a 5.8s ease-in-out infinite; }
          .hero-float-b { animation: hero-float-b 6.3s ease-in-out infinite; }
          .hero-float-c { animation: hero-float-c 7s ease-in-out infinite; }
          .hero-glow-pulse { animation: hero-glow-pulse 3.4s ease-in-out infinite; }
          .hero-border-pulse { animation: hero-border-pulse 4.8s ease-in-out infinite; }
          .hero-cursor { animation: hero-cursor-blink 1.05s steps(1, end) infinite; }

          @media (prefers-reduced-motion: reduce) {
            .hero-enter-up,
            .hero-enter-up-delay,
            .hero-enter-right,
            .hero-seq-left,
            .hero-seq-up,
            .hero-float-a,
            .hero-float-b,
            .hero-float-c,
            .hero-glow-pulse,
            .hero-border-pulse,
            .hero-cursor {
              animation: none !important;
              opacity: 1 !important;
              transform: none !important;
            }
          }
        `}
      </style>
      <div
        className="absolute inset-0 -z-50 bg-[radial-gradient(circle_at_0%_38%,rgba(34,211,238,0.16),transparent_35%),radial-gradient(circle_at_96%_58%,rgba(124,58,237,0.13),transparent_42%),linear-gradient(180deg,#020817_0%,#010511_54%,#03020e_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 left-0 -z-40 w-[54vw] bg-[radial-gradient(rgba(103,232,249,0.62)_1px,transparent_1.2px)] bg-[length:34px_34px] opacity-[0.08] [mask-image:linear-gradient(to_right,black,transparent_82%)]"
        aria-hidden="true"
      />
      <div
        className="absolute left-[-18rem] top-14 -z-30 hidden h-[560px] w-[560px] rounded-full bg-cyan-400/16 opacity-80 blur-[86px] sm:block"
        aria-hidden="true"
      />
      <div
        className="absolute right-[-16rem] top-28 -z-30 hidden h-[520px] w-[520px] rounded-full bg-fuchsia-500/12 opacity-75 blur-[100px] sm:block"
        aria-hidden="true"
      />
      <div className="mx-auto grid min-h-[calc(100vh-96px)] w-full max-w-[1400px] grid-cols-1 items-start gap-x-12 gap-y-6 px-0 py-4 [align-content:start] md:justify-items-center md:gap-y-7 md:py-6 lg:min-h-[calc(100vh-96px)] lg:max-w-[1500px] lg:grid-cols-[minmax(320px,0.8fr)_minmax(520px,1.2fr)] lg:items-center lg:justify-items-stretch lg:gap-x-[clamp(2rem,5vw,6rem)] lg:gap-y-4 lg:px-7 lg:py-0 lg:[align-content:center] xl:px-8">
        <div className="flex min-w-0 flex-col items-start gap-5 text-left md:items-center md:text-center lg:col-start-1 lg:row-start-1 lg:w-[clamp(320px,36vw,520px)] lg:translate-y-4 lg:items-start lg:text-left">
          <p className="hero-seq-left hero-delay-1 m-0 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
            <span className="relative h-2 w-2" aria-hidden="true">
              <span className="status-dot-ring absolute inset-0 rounded-full bg-emerald-300/35" />
              <span className="status-dot-breathe absolute inset-0 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(110,231,183,0.12)]" />
            </span>
            Available for Opportunities
          </p>

          <p className="hero-seq-left hero-delay-2 m-0 text-lg font-medium text-white/82">
            Hi, I'm
          </p>

          <h1 className="hero-seq-left hero-delay-3 m-0 text-[clamp(48px,15vw,72px)] font-black leading-[0.95] tracking-normal text-white drop-shadow-[0_18px_44px_rgba(0,0,0,0.35)] max-[360px]:text-[44px] sm:text-[clamp(58px,10vw,78px)] md:text-[clamp(64px,10vw,92px)] lg:text-[clamp(48px,5.7vw,84px)]">
            <span>QADIR</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-200 via-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow(0 0 25px rgba(34,211,238,.18))">
              RAZA
            </span>
          </h1>

          <div className="hero-seq-left hero-delay-4 flex min-h-10 items-center gap-4 md:min-h-16">
            <span
              className="hidden h-14 w-px rounded-full bg-gradient-to-b from-cyan-200 via-cyan-400 to-blue-500 shadow-[0_0_22px_rgba(34,211,238,0.65)] lg:block"
              aria-hidden="true"
            />
            <div>
              <p className="m-0 mb-1 hidden text-lg font-medium text-white/68 md:block">
                Software Engineer
              </p>
              <span className="font-sans text-[clamp(25px,7vw,32px)] font-semibold text-white md:hidden">
                Full Stack Developer
              </span>
              <span className="hidden font-mono text-[clamp(24px,6vw,34px)] text-cyan-300 md:inline sm:text-[clamp(28px,5vw,38px)] lg:text-[clamp(21px,2vw,28px)]">
                {roles[currentRole]}
              </span>
              <i
                className="hero-cursor ml-0.5 inline-block h-6 w-0.5 bg-cyan-300 align-[-4px]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="hero-seq-left hero-delay-6 no-scrollbar -mx-1 flex w-[calc(100%+0.5rem)] max-w-full items-center gap-3 overflow-x-auto py-0.5 pr-2 md:hidden" aria-label="Core technologies">
            {mobileTechStack.map(({ name, Icon }, index) => (
              <span key={name} className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white/72">
                <Icon className="h-5 w-5 text-cyan-300" />
                {name}
                {index < mobileTechStack.length - 1 ? (
                  <span className="ml-1 h-1 w-1 rounded-full bg-white/35" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>

          <p className="hero-seq-left hero-delay-5 m-0 max-w-full text-left text-base leading-[1.6] text-white/60 md:max-w-[620px] md:text-center sm:text-lg lg:text-left">
            I design and build polished web interfaces with React, Tailwind CSS,
            and practical product thinking — from landing pages to dashboards.
          </p>



        </div>
        <div className="order-2 flex min-w-0 flex-col items-stretch gap-4 md:order-2 md:w-full md:max-w-[760px] md:items-center lg:order-none lg:col-start-1 lg:row-start-2 lg:w-[clamp(320px,36vw,520px)] lg:translate-y-1 lg:items-start lg:gap-4">
          <div className="grid w-full max-w-[760px] grid-cols-1 items-stretch gap-3 px-0 min-[390px]:grid-cols-2 md:flex md:flex-row md:items-center md:justify-center lg:max-w-none lg:flex-wrap lg:justify-start 2xl:flex-nowrap">
            <a
              className={`hero-seq-up hero-delay-7 ${buttonBase} bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 text-[#031018] shadow-[0_16px_45px_rgba(34,211,238,0.28)] hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_20px_58px_rgba(59,130,246,0.34)]`}
              href="#projects"
              onClick={(e) => handleSectionScroll(e, "projects")}
            >
              View Projects
              <ArrowRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
            <a
              className={`hero-seq-up hero-delay-7 ${buttonBase} border border-white/15 bg-white/[0.04] text-white/86 backdrop-blur-md hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/50 hover:bg-white/10 hover:text-cyan-200`}
              href="/resume/Qadir_Raza_Resume.pdf"
              download
            >
              <Download className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              Download Resume
            </a>
            <a
              className={`hero-seq-up hero-delay-7 ${buttonBase} border border-white/10 bg-transparent text-white/82 hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/50 hover:bg-white/10 hover:text-cyan-200 min-[390px]:col-span-2 md:col-span-1`}
              href="#contact"
              onClick={(e) => handleSectionScroll(e, "contact")}
            >
              <Mail className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              Contact Me
            </a>
          </div>

          <div className="hero-seq-up hero-delay-8 flex items-center justify-center gap-3 lg:justify-start" aria-label="Social profile links">
            <a
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/78 shadow-lg shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:text-cyan-200"
              href="https://github.com/realqadirx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={20} />
            </a>
            <a
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/78 shadow-lg shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:text-cyan-200"
              href="https://www.linkedin.com/in/qadir-raza-b591092a8/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <ExternalLink size={20} />
            </a>
            <a
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/78 shadow-lg shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:text-cyan-200"
              href="mailto:realqadirx@gmail.com"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
        {/* Right workspace wrapper */}
        <div className="hero-enter-right relative order-3 mx-auto w-full max-w-[420px] min-w-0 justify-self-center md:order-3 md:w-[min(100%,720px)] md:max-w-[720px] lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:ml-auto lg:w-[clamp(520px,52vw,980px)] lg:max-w-[min(52vw,760px)] lg:justify-self-end lg:-translate-y-3 xl:max-w-[min(52vw,860px)] 2xl:max-w-[980px]">
          <div
            className="hero-border-pulse absolute -inset-4 -z-20 rounded-[32px] bg-[conic-gradient(from_140deg,rgba(34,211,238,0.28),rgba(124,58,237,0.18),rgba(34,211,238,0.1),rgba(34,211,238,0.28))] opacity-55 blur-2xl md:-inset-7 md:rounded-[44px] md:opacity-70"
            aria-hidden="true"
          />

          <div className="mb-4 grid grid-cols-1 gap-2 min-[390px]:grid-cols-2 md:grid-cols-4 lg:hidden">
            {workspaceSkills.map(({ title, details, Icon, tone }) => (
              <div
                key={`mobile-${title}`}
                className={`flex min-w-0 items-center gap-2 rounded-2xl border bg-[#060b17]/70 p-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl ${
                  tone === "purple" ? "border-purple-300/18" : tone === "blue" ? "border-blue-300/18" : "border-cyan-300/18"
                }`}
              >
                <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${tone === "purple" ? "border-purple-300/25 bg-purple-300/10 text-purple-200" : tone === "blue" ? "border-blue-300/25 bg-blue-300/10 text-blue-200" : "border-cyan-300/25 bg-cyan-300/10 text-cyan-200"}`}>
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-xs font-semibold text-white">{title}</strong>
                  <span className="mt-0.5 block truncate text-[10px] text-white/52">{details}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="hero-float-c group relative overflow-hidden rounded-[1.5rem] border border-cyan-300/35 bg-white/[0.04] p-px shadow-[0_28px_70px_rgba(0,0,0,0.48),0_0_46px_rgba(34,211,238,0.2),0_0_54px_rgba(168,85,247,0.14)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 hover:rotate-[0.15deg] md:shadow-[0_38px_110px_rgba(0,0,0,0.55),0_0_70px_rgba(34,211,238,0.26),0_0_90px_rgba(168,85,247,0.18)] lg:rounded-[2.25rem]">
            <div
              className="pointer-events-none absolute inset-0 z-20 rounded-[1.5rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_36%,rgba(34,211,238,0.08)_82%)] lg:rounded-[2.25rem]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.45rem] bg-[#080b12] p-3 sm:p-4 md:min-h-[500px] md:p-5 lg:min-h-[520px] lg:rounded-[2.2rem] lg:p-6">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(34,211,238,0.14),transparent_32%),radial-gradient(circle_at_84%_70%,rgba(168,85,247,0.17),transparent_38%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_42%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-4 left-6 right-6 h-16 rounded-[50%] bg-cyan-300/10 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 mx-auto flex h-full max-w-[520px] flex-col justify-between gap-3 md:gap-4">
                <div className="relative rounded-[1.35rem] border border-cyan-200/25 bg-[#050914]/88 p-2 shadow-[0_26px_90px_rgba(0,0,0,0.55),0_0_42px_rgba(34,211,238,0.14)] backdrop-blur-xl sm:rounded-[1.7rem] sm:p-3">
                  <div className="rounded-[1.1rem] border border-white/10 bg-[#070b16] p-2 sm:rounded-[1.45rem] sm:p-3">
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/90" />
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-white/70">
                        app.tsx
                      </span>
                    </div>

                    <div className="grid gap-2 md:min-h-[280px] md:grid-cols-[1.05fr_0.95fr]">
                      <div className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-[9px] leading-4 text-white/62 sm:text-[10px] md:text-[11px] md:leading-5">
                        {codeLines.map((line, index) => (
                          <p key={`${line}-${index}`} className="m-0 flex min-w-0 gap-2">
                            <span className="w-4 shrink-0 text-white/25">{index + 1}</span>
                            <span className={`min-w-0 truncate ${line.includes("export") || line.includes("return") ? "text-cyan-200" : line.includes("import") ? "text-purple-200" : "text-white/62"}`}>
                              {line || "\u00a0"}
                              {index === codeLines.length - 2 ? (
                                <i className="hero-cursor ml-1 inline-block h-3 w-1 bg-cyan-200 align-[-2px]" aria-hidden="true" />
                              ) : null}
                            </span>
                          </p>
                        ))}
                      </div>

                      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#060b17] p-3 md:p-4">
                        <div className="absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.26),transparent_64%)]" />
                        <div className="absolute bottom-4 left-0 right-0 h-20 bg-[repeating-radial-gradient(ellipse_at_50%_100%,transparent_0_18px,rgba(34,211,238,0.18)_20px,transparent_22px)] opacity-70" />
                        <div className="relative z-10">
                          <span className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/54 md:mb-8">
                            <span className="h-2 w-2 rounded-full border border-cyan-300" />
                            Live Preview
                          </span>
                          <h3 className="m-0 text-lg font-bold leading-tight text-white sm:text-xl md:text-2xl">
                            Building digital{" "}
                            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                              experiences
                            </span>
                          </h3>
                          <p className="m-0 mt-3 text-xs leading-5 text-white/58">
                            Scalable. Performant. Beautiful.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 rounded-xl border border-white/10 bg-black/35 p-3 font-mono text-[10px] leading-5 sm:text-[11px]">
                      <div className="mb-1 flex items-center gap-2 text-white/54">
                        <Terminal size={13} className="text-cyan-300" />
                        Terminal
                      </div>
                      {terminalLines.map((line, index) => (
                        <p key={line} className={`m-0 ${index === 0 ? "text-emerald-300" : index === 1 ? "text-cyan-200" : "text-green-300/90"}`}>
                          <span className="text-white/24">&gt;</span> {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative hidden grid-cols-[1fr_auto_1fr] items-end gap-3 px-2 sm:px-6 lg:grid">
                  <div className="hidden h-24 w-20 items-center justify-center rounded-2xl border border-cyan-300/20 bg-black/35 text-cyan-300 shadow-[0_18px_48px_rgba(0,0,0,0.28),0_0_26px_rgba(34,211,238,0.12)] backdrop-blur-xl sm:flex">
                    <Coffee size={30} />
                  </div>

                  <div className="mx-auto grid justify-items-center gap-2">
                    <div className="grid grid-cols-10 gap-1 rounded-2xl border border-white/10 bg-black/45 p-3 shadow-[0_18px_54px_rgba(0,0,0,0.34)]">
                      {Array.from({ length: 30 }, (_, index) => (
                        <span
                          key={index}
                          className={`h-2 w-3 rounded-sm ${index % 7 === 0 ? "bg-purple-300/80" : index % 5 === 0 ? "bg-cyan-300/75" : "bg-white/18"}`}
                        />
                      ))}
                    </div>
                    <Keyboard className="h-4 w-4 text-white/35" />
                  </div>

                  <div className="flex items-end justify-end gap-3">
                    <div className="hidden w-24 rounded-2xl border border-blue-300/20 bg-white/[0.045] p-3 shadow-[0_18px_44px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:block">
                      <div className="mb-2 flex items-center gap-1.5 text-[10px] text-white/58">
                        <BarChart3 size={12} className="text-cyan-300" />
                        Commits
                      </div>
                      <div className="flex h-12 items-end gap-1.5">
                        {[30, 50, 82, 42, 66].map((height, index) => (
                          <span
                            key={index}
                            className="w-2 rounded-t-full bg-gradient-to-t from-blue-500 to-cyan-300"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="hidden h-20 w-16 items-center justify-center rounded-2xl border border-emerald-300/15 bg-emerald-300/5 text-emerald-200 shadow-[0_18px_44px_rgba(0,0,0,0.25)] sm:flex">
                      <Leaf size={28} />
                    </div>
                    <div className="flex h-16 w-24 items-center justify-center rounded-[999px] border border-purple-300/20 bg-black/45 text-purple-200 shadow-[0_18px_44px_rgba(0,0,0,0.32),0_0_22px_rgba(168,85,247,0.14)]">
                      <MousePointer2 size={22} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 hidden grid-cols-2 gap-2 min-[430px]:grid md:hidden">
            {workspaceStats.map(({ value, label, Icon }) => (
              <div key={`mobile-${label}`} className="flex items-center gap-2 rounded-2xl border border-cyan-300/15 bg-[#060b17]/70 p-2.5 backdrop-blur-xl">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-200">
                  <Icon size={16} />
                </span>
                <span className="min-w-0">
                  <strong className="block text-sm font-black leading-none text-cyan-200">{value}</strong>
                  <span className="mt-0.5 block truncate text-[10px] text-white/55">{label}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="hero-glow-pulse pointer-events-none absolute left-[-4.5rem] top-16 hidden h-[72%] w-20 xl:block" aria-hidden="true">
            <span className="absolute left-9 top-8 h-px w-16 bg-gradient-to-r from-cyan-300/70 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.55)]" />
            <span className="absolute left-9 top-[35%] h-px w-16 bg-gradient-to-r from-blue-400/70 to-transparent shadow-[0_0_16px_rgba(59,130,246,0.55)]" />
            <span className="absolute left-9 top-[61%] h-px w-16 bg-gradient-to-r from-purple-400/70 to-transparent shadow-[0_0_16px_rgba(168,85,247,0.55)]" />
            <span className="absolute left-9 bottom-10 h-px w-16 bg-gradient-to-r from-purple-300/70 to-transparent shadow-[0_0_16px_rgba(168,85,247,0.55)]" />
          </div>

          {workspaceSkills.map(({ title, details, Icon, tone, position }, index) => (
            <div
              key={title}
              className={`absolute z-20 hidden w-48 items-center gap-3 rounded-2xl border bg-[#060b17]/74 p-3 shadow-[0_18px_42px_rgba(0,0,0,0.36),0_0_28px_rgba(34,211,238,0.08)] backdrop-blur-xl xl:flex ${floatDirections[index]} ${position} ${
                tone === "purple" ? "border-purple-300/20" : tone === "blue" ? "border-blue-300/20" : "border-cyan-300/20"
              }`}
            >
              <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone === "purple" ? "border-purple-300/25 bg-purple-300/10 text-purple-200" : tone === "blue" ? "border-blue-300/25 bg-blue-300/10 text-blue-200" : "border-cyan-300/25 bg-cyan-300/10 text-cyan-200"}`}>
                <Icon size={24} />
              </span>
              <span>
                <strong className="block text-sm font-semibold text-white">{title}</strong>
                <span className="mt-1 block text-[11px] leading-4 text-white/56">{details}</span>
              </span>
            </div>
          ))}

          <div className="hero-float-b absolute right-3 top-[16%] z-20 hidden w-40 rounded-[1.5rem] border border-purple-300/22 bg-[#060b17]/78 p-4 shadow-[0_22px_54px_rgba(0,0,0,0.38),0_0_36px_rgba(168,85,247,0.12)] backdrop-blur-xl xl:grid 2xl:-right-10">
            {workspaceStats.map(({ value, label, Icon }, index) => (
              <div
                key={label}
                className={`flex items-center gap-3 py-3 ${index > 0 ? "border-t border-white/10" : ""}`}
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-300/15 bg-cyan-300/10 text-cyan-200">
                  <Icon size={20} />
                </span>
                <span>
                  <strong className="block text-lg font-black leading-none text-cyan-200">{value}</strong>
                  <span className="mt-1 block text-[11px] leading-4 text-white/56">{label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
