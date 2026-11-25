import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

function Footer({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";
  const badgeBorder = darkMode ? "border-white/20" : "border-black/20";

  return (
    <footer className="pb-6 pt-3 sm:pb-8 sm:pt-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div className={`rounded-[28px] p-7 sm:p-10 ${cardSurface}`}>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-mono-display text-2xl font-bold uppercase tracking-tight">
                  KRISHNAX.
                </h2>
                <p className={`mt-2 max-w-md text-sm leading-7 ${subText}`}>
                  Building modern websites and cross-platform applications with
                  clean design and scalable code.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="font-mono-display flex flex-wrap gap-5 text-xs uppercase tracking-wider">
                  <a href="#home" className="hover:opacity-60">
                    Home
                  </a>
                  <a href="#about" className="hover:opacity-60">
                    About
                  </a>
                  <a href="#services" className="hover:opacity-60">
                    Services
                  </a>
                  <a href="#projects" className="hover:opacity-60">
                    Projects
                  </a>
                  <a href="#contact" className="hover:opacity-60">
                    Contact
                  </a>
                </div>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/kriishnax"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${badgeBorder} ${
                      darkMode
                        ? "hover:bg-white hover:text-black"
                        : "hover:bg-[#0B0B0B] hover:text-white"
                    }`}
                  >
                    <FiGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/gopal-krishna-susari/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${badgeBorder} ${
                      darkMode
                        ? "hover:bg-white hover:text-black"
                        : "hover:bg-[#0B0B0B] hover:text-white"
                    }`}
                  >
                    <FiLinkedin />
                  </a>
                  <a
                    href="https://www.instagram.com/kriishnax_/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${badgeBorder} ${
                      darkMode
                        ? "hover:bg-white hover:text-black"
                        : "hover:bg-[#0B0B0B] hover:text-white"
                    }`}
                  >
                    <FiInstagram />
                  </a>
                </div>
              </div>
            </div>

            <div
              className={`font-mono-display mt-8 flex flex-col justify-between gap-2 border-t border-current/10 pt-6 text-xs uppercase tracking-wider md:flex-row ${subText}`}
            >
              <p>© 2026 Krishnax. All rights reserved.</p>
              <p>Designed &amp; Developed by Krishna</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;