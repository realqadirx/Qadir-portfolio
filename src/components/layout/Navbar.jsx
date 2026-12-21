import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";


const links = ["About", "Experience", "Skills", "Projects", "Education", "Contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleScroll = (e, id) => {
    e.preventDefault();

    const element = document.getElementById(id);

    if (element) {
      const navbarOffset = 10;

      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: elementPosition - navbarOffset,
        behavior: "smooth",
      });

    }

    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-0 md:pt-4 lg:px-4 lg:pt-4">
      <nav className="relative mx-auto mt-0 min-h-[68px] w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/[0.08] bg-black/40 px-[14px] py-3 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:mt-0 md:h-[92px] md:min-h-0 md:w-[calc(100%_-_48px)] md:max-w-[900px] md:rounded-[48px] md:px-6 md:py-[18px] lg:h-auto lg:min-h-[88px] lg:w-full lg:max-w-5xl lg:px-8 lg:py-3">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-transparent to-blue-500/10 opacity-60" />

        <div className="relative flex min-h-[44px] items-center justify-between gap-2.5 md:min-h-[60px] lg:min-h-[64px] lg:gap-4">
          <a
            className="group flex shrink-0 cursor-pointer items-center no-underline"
          
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });

              setIsOpen(false);
            }}
          >

            <span className="text-[15px] font-semibold tracking-normal text-white transition-colors duration-300 group-hover:text-cyan-300 min-[360px]:text-lg md:text-2xl lg:text-sm lg:tracking-wide">
              Priya Sharma
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link}>
                <a
                  className="group relative rounded-full px-4 py-2 text-sm text-white/65 no-underline transition-all duration-300 hover:text-white"
                  href={`#${link.toLowerCase()}`} onClick={(e) => handleScroll(e, link.toLowerCase())}
                >
                  <span className="relative z-10">{link}</span>
                  <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4">
            <button
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-300 min-[360px]:h-[52px] min-[360px]:w-[52px] md:h-16 md:w-16 lg:hidden"
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <a
              className="group inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-cyan-400 px-3.5 text-sm font-semibold text-[#061016] no-underline shadow-lg shadow-cyan-400/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-cyan-400/40 min-[360px]:h-12 min-[360px]:gap-2 min-[360px]:px-[18px] min-[360px]:text-base md:h-16 md:px-8 md:py-0 md:text-xl lg:h-auto lg:px-7 lg:py-4 lg:text-base"
              href="#contact"
              onClick={(e) => handleScroll(e, "contact")}
            >
              Let's talk
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {isOpen && (
          <div className="relative mt-4 grid gap-2 border-t border-white/10 pt-4 lg:hidden">
            {links.map((link) => (
              <a
                key={link}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-white/75 no-underline transition-all duration-300 hover:bg-cyan-300/10 hover:text-cyan-300"
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleScroll(e, link.toLowerCase())}
              >
                {link}
              </a>
            ))}

            <a
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 text-sm font-semibold text-[#061016] no-underline transition hover:bg-cyan-300"
              href="#contact"
             onClick={(e) => handleScroll(e, "contact")}
            >
              Let's talk  <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
