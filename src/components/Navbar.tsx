import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiSun, FiMoon } from "react-icons/fi";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const navLinks = ["Home", "About", "Services", "Projects", "FAQ", "Contact"];

function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 420);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!scrolled) return null;

  return (
    <header className="fixed left-0 top-0 z-50 w-full transition-all duration-300">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div
          className={`mt-4 flex items-center justify-between rounded-full border px-6 py-3.5 shadow-xl backdrop-blur-xl ${
            darkMode
              ? "border-white/12 bg-[#121214]/90 text-[#F5F4F0]"
              : "border-black/12 bg-[#F5F3EE]/90 text-[#121214]"
          }`}
        >
          <a
            href="#home"
            className="font-mono-display text-lg font-bold tracking-tight md:text-xl"
          >
            KRISHNAX<span className="text-[#FF5A1F]">.</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`font-mono-display text-xs uppercase tracking-wider transition ${
                  darkMode
                    ? "text-zinc-400 hover:text-white"
                    : "text-zinc-600 hover:text-black"
                }`}
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                darkMode
                  ? "border-white/15 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                  : "border-black/15 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
              }`}
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>

            <a
              href="#contact"
              className="font-mono-display flex items-center justify-center rounded-full bg-[#FF5A1F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:scale-105 hover:bg-[#E54B12]"
            >
              Let&apos;s Talk
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="flex text-2xl md:hidden"
          >
            {isOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mx-3 mt-2.5 rounded-[28px] border border-white/10 bg-[#121214] p-6 text-white shadow-2xl md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="font-mono-display text-sm uppercase tracking-wider text-zinc-300 hover:text-white"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={() => {
                setDarkMode(!darkMode);
                setIsOpen(false);
              }}
              className="font-mono-display flex-1 rounded-full border border-white/20 py-3 text-xs uppercase tracking-wider"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="font-mono-display flex-1 rounded-full bg-[#FF5A1F] py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;