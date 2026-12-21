import { Code2, ExternalLink, Mail } from "lucide-react";

const footerLinks = [
  ["GitHub", "https://github.com/Priya-2005-Sharma", Code2],
  ["LinkedIn", "https://linkedin.com/in/priyasharma01", ExternalLink],
  ["Email", "mailto:priyasharma00978@gmail.com", Mail],
];

// Site footer with quick social/contact actions.
const Footer = () => {
  return (
    <footer className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 border-t border-white/10 px-6 py-9 text-center before:absolute before:inset-x-1/2 before:top-0 before:h-px before:w-screen before:-translate-x-1/2 before:bg-gradient-to-r before:from-transparent before:via-cyan-300/40 before:to-transparent sm:flex-row sm:text-left">
      <a className="font-mono text-sm font-bold tracking-[3px] text-white no-underline" href="#top">
        PRIYA<span className="text-cyan-300">.</span>SHARMA
      </a>
      <div className="flex gap-2.5">
        {footerLinks.map(([label, href, Icon]) => (
          <a
            key={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:text-cyan-300"
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
      <p className="m-0 text-sm text-white/50">© 2026 Priya Sharma. Built with React.</p>
    </footer>
  );
};

export default Footer;
