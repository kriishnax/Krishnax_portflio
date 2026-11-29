import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiPlus, FiSun, FiMoon } from "react-icons/fi";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiExpo,
  SiPhp,
  SiMysql,
} from "react-icons/si";
import Container from "../components/Container";

interface HeroProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const stackIcons = [
  { name: "React", icon: <SiReact className="text-[#38BDF8]" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-[#3B82F6]" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#22D3EE]" /> },
  { name: "React Native / Expo", icon: <SiExpo className="text-current" /> },
  { name: "PHP", icon: <SiPhp className="text-[#818CF8]" /> },
  { name: "MySQL", icon: <SiMysql className="text-[#F59E0B]" /> },
];

function Hero({ darkMode, setDarkMode }: HeroProps) {
const [timeStr, setTimeStr] = useState({
  day: "Wednesday",
  hours: "20",
  minutes: "34",
  seconds: "00",
});

useEffect(() => {
  const updateClock = () => {
    const now = new Date();
    const day = now.toLocaleDateString("en-US", { weekday: "long" });
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    setTimeStr({ day, hours, minutes, seconds });
  };
  updateClock();
  const interval = setInterval(updateClock, 1000);
  return () => clearInterval(interval);
}, []);

  const cardSurface = darkMode
    ? "bg-[#141416] bento-card-dark text-[#F5F4F0] hover:border-[#FF5A1F]/40"
    : "bg-[#F5F3EE] bento-card-light text-[#121214] hover:border-[#FF5A1F]/40";

  const subText = darkMode ? "text-zinc-400" : "text-zinc-500";
  const badgeBorder = darkMode
    ? "border-white/15 group-hover:border-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-white"
    : "border-black/15 group-hover:border-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-white";

  return (
    <section id="home" className="py-3 sm:py-5 lg:py-6">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="w-full rounded-[38px] bg-[#060607] p-2.5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.06] sm:rounded-[46px] sm:p-3.5"
        >
          <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-12">
            
            {/* TOP-LEFT: Intro Card (5 cols) */}
            <div
              className={`relative flex min-h-[410px] flex-col justify-between rounded-[28px] p-7 transition-all duration-300 sm:p-9 md:col-span-5 ${cardSurface}`}
            >
              <div className="flex items-start justify-between">
                <a
                  href="#home"
                  aria-label="Krishnax Home"
                  className="group flex items-center gap-2.5"
                >
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 36 36"
                    fill="none"
                    className="transition-transform duration-300 group-hover:scale-105"
                  >
                    <path
                      d="M5 6V30M5 18L16 6M10.5 12L17 30M20 6L31 30M31 6L20 30"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>

                <div className="text-right">
  <p className={`text-xs font-medium tracking-wide ${subText}`}>
    {timeStr.day}
  </p>
  <p className="font-mono-display mt-0.5 text-2xl font-bold tracking-wider tabular-nums sm:text-[28px]">
    {timeStr.hours}
    <span className="text-[#FF5A1F]">:</span>
    {timeStr.minutes}
    <span className="text-[#FF5A1F]">:</span>
    <span className={subText}>{timeStr.seconds}</span>
  </p>
</div>
              </div>

              <div className="my-10">
                {/* Center Hero Headline */}
<div className="my-10">
  <div className="font-mono-display mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
    CURRENTLY BUILDING KRIADE
  </div>

  <h1 className="font-mono-display text-xl font-normal uppercase leading-[1.55] tracking-wide sm:text-2xl lg:text-[25px]">
    HELLO: I&apos;M KRISHNA{" "}
    <span className="inline-block origin-bottom-right transition-transform duration-300 hover:rotate-12">
      👋
    </span>
    <br />
    FRONTEND + FULL-STACK
    <br />
    DEVELOPER{" "}
    <span className="text-[#FF5A1F]">✦</span> PROBABLY.
  </h1>
</div>
                <h1 className="font-mono-display text-xl font-normal uppercase leading-[1.55] tracking-wide sm:text-2xl lg:text-[25px]">
                  HELLO: I&apos;M KRISHNA{" "}
                  <span className="inline-block origin-bottom-right transition-transform duration-300 hover:rotate-12">
                    👋
                  </span>
                  <br />
                  FRONTEND + FULL-STACK
                  <br />
                  DEVELOPER{" "}
                  <span className="text-[#FF5A1F]">✦</span> PROBABLY.
                </h1>
              </div>

              <div className="font-mono-display grid grid-cols-2 gap-x-8 gap-y-2.5 text-[11px] font-bold uppercase tracking-[0.12em] sm:max-w-[300px]">
                <a
                  href="https://github.com/kriishnax"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:translate-x-0.5 hover:text-[#FF5A1F]"
                >
                  GITHUB
                </a>
                <a
                  href="/Gopal_Krishna_Susari_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:translate-x-0.5 hover:text-[#FF5A1F]"
                >
                  RESUME
                </a>
                <a
                  href="https://www.instagram.com/kriishnax_/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:translate-x-0.5 hover:text-[#FF5A1F]"
                >
                  INSTAGRAM
                </a>
                <a
                  href="https://www.linkedin.com/in/gopal-krishna-susari/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:translate-x-0.5 hover:text-[#FF5A1F]"
                >
                  LINKEDIN
                </a>
                <a
                  href="mailto:krishnasusari@gmail.com"
                  className="inline-flex items-center gap-1 transition hover:translate-x-0.5 hover:text-[#FF5A1F]"
                >
                  EMAIL
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 transition hover:translate-x-0.5 hover:text-[#FF5A1F]"
                >
                  PROJECTS
                </a>
              </div>
            </div>

            {/* TOP-CENTER: Portrait + Signature Vermilion CTA Card (4 cols) */}
            <div className="flex flex-col gap-2.5 sm:gap-3 md:col-span-4">
              <div
                className={`group relative h-[305px] overflow-hidden rounded-[28px] sm:h-[325px] ${cardSurface}`}
              >
                <img
                  src="/your-image.jpg"
                  alt="Gopal Krishna Susari"
                  className="h-full w-full object-cover object-top grayscale contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <span className="font-mono-display absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[10px] uppercase tracking-widest text-white/95 backdrop-blur-md">
                  BHUBANESWAR, IN
                </span>
              </div>

              <a
                href="#contact"
                className="bento-card-accent group relative flex flex-1 flex-col justify-between rounded-[28px] p-6 text-white transition-all duration-300 hover:brightness-110 sm:p-7"
              >
                <div>
                  <p className="text-xs font-medium text-orange-100">
                    Say Hello 👋
                  </p>
                  <h2 className="font-mono-display mt-2 text-lg font-bold uppercase tracking-wide sm:text-xl">
                    LET&apos;S WORK TOGETHER
                  </h2>
                </div>

                <div className="mt-4 flex justify-end">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#D9410B]">
                    <FiArrowUpRight className="text-base" />
                  </span>
                </div>
              </a>
            </div>

            {/* TOP-RIGHT: Status + Theme Toggle + Works + About (3 cols) */}
            <div className="flex flex-col gap-2.5 sm:gap-3 md:col-span-3">
              <div
                className={`flex items-center justify-between rounded-[28px] px-6 py-4 transition-all duration-300 ${cardSurface}`}
              >
                <div>
                  <p className={`text-xs font-medium ${subText}`}>Status</p>
                  <div className="font-mono-display mt-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    AVAILABLE
                  </div>
                </div>

                <a
                  href="#contact"
                  aria-label="Contact"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 hover:rotate-90 ${
                    darkMode
                      ? "border-white/15 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                      : "border-black/15 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                  }`}
                >
                  <FiPlus />
                </a>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`group flex flex-col justify-between rounded-[28px] p-6 text-left transition-all duration-300 ${
                  darkMode
                    ? "border border-white/20 bg-[#F5F3EE] text-[#121214] hover:bg-white"
                    : "border border-white/10 bg-[#18181B] text-white hover:bg-[#222226]"
                }`}
              >
                <div className="text-2xl text-[#FF5A1F] transition-transform duration-500 group-hover:rotate-45">
                  {darkMode ? <FiSun /> : <FiMoon />}
                </div>

                <p className="font-mono-display mt-8 text-[11px] font-bold uppercase tracking-[0.12em]">
                  {darkMode ? "SWITCH TO LIGHT MODE." : "SWITCH TO DARK MODE."}
                </p>
              </button>

              <a
                href="#projects"
                className={`group flex flex-1 flex-col justify-between rounded-[28px] p-6 transition-all duration-300 ${cardSurface}`}
              >
                <div>
                  <p className={`text-xs font-medium ${subText}`}>Works</p>
                  <h3 className="font-mono-display mt-2 text-base uppercase tracking-wide sm:text-lg">
                    VIEW MY WORK
                  </h3>
                </div>

                <div className="mt-4 flex justify-end">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${badgeBorder}`}
                  >
                    <FiArrowUpRight />
                  </span>
                </div>
              </a>

              <a
                href="#about"
                className={`group flex flex-col justify-between rounded-[28px] p-6 transition-all duration-300 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <p className={`text-xs font-medium ${subText}`}>About</p>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${badgeBorder}`}
                  >
                    <FiArrowUpRight />
                  </span>
                </div>
              </a>
            </div>

            {/* BOTTOM-LEFT: Journal & Visuals (4 cols) */}
            <a
              href="#gallery"
              className={`group flex h-full flex-col justify-between rounded-[28px] p-6 transition-all duration-300 sm:p-7 md:col-span-4 ${cardSurface}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`text-xs font-medium ${subText}`}>
                    Journal &amp; Visuals
                  </p>
                  <h3 className="font-mono-display mt-2 text-base uppercase leading-snug tracking-wide sm:text-lg">
                    THOUGHTS,
                    <br />
                    UI CONCEPTS &amp; PROCESS.
                  </h3>
                </div>

                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${badgeBorder}`}
                >
                  <FiArrowUpRight />
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="overflow-hidden rounded-2xl border border-current/10">
                  <img
                    src="/restora.png"
                    alt="Mobile UI preview"
                    className="h-20 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-current/10">
                  <img
                    src="/Proj2.png"
                    alt="Web preview"
                    className="h-20 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-current/10">
                  <img
                    src="/gallery1.webp"
                    alt="UI concept"
                    className="h-20 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </a>

            {/* BOTTOM-CENTER: Services (4 cols) */}
            <a
              href="#services"
              className={`group flex h-full flex-col justify-between rounded-[28px] p-6 transition-all duration-300 sm:p-7 md:col-span-4 ${cardSurface}`}
            >
              <div>
                <p className={`text-xs font-medium ${subText}`}>Services</p>
                <h3 className="font-mono-display mt-2 text-base uppercase leading-snug tracking-wide sm:text-lg">
                  WEB, MOBILE &amp; UI SYSTEMS
                </h3>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <span className={`font-mono-display text-[11px] uppercase tracking-wider ${subText}`}>
                  04 CORE CAPABILITIES
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${badgeBorder}`}
                >
                  <FiArrowUpRight />
                </span>
              </div>
            </a>

            {/* BOTTOM-RIGHT: Daily Stack (4 cols) */}
            <div
              className={`flex h-full flex-col justify-between rounded-[28px] p-6 transition-all duration-300 sm:p-7 md:col-span-4 ${cardSurface}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-xs font-medium ${subText}`}>Tools I Use</p>
                  <h3 className="font-mono-display mt-2 text-base uppercase tracking-wide sm:text-lg">
                    MY DAILY STACK
                  </h3>
                </div>
                <span className={`font-mono-display text-[11px] uppercase ${subText}`}>
                  6 TOOLS
                </span>
              </div>

              <div className="mt-6 grid grid-cols-6 gap-2">
                {stackIcons.map((item, idx) => (
                  <div
                    key={idx}
                    title={item.name}
                    className={`flex aspect-square items-center justify-center rounded-2xl border text-xl shadow-sm transition-all duration-200 hover:-translate-y-1 sm:text-2xl ${
                      darkMode
                        ? "border-white/10 bg-[#1E1E22] hover:border-[#FF5A1F]/40 hover:bg-[#25252A]"
                        : "border-black/10 bg-white hover:border-[#FF5A1F]/40 hover:shadow-md"
                    }`}
                  >
                    {item.icon}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Hero;