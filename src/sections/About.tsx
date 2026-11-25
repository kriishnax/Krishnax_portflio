import { motion } from "framer-motion";
import { FiArrowUpRight, FiMapPin, FiCode } from "react-icons/fi";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

const highlights = [
  {
    code: "01",
    value: "2+ YRS",
    label: "BUILDING WEB & MOBILE APPS",
  },
  {
    code: "02",
    value: "20+",
    label: "SHIPPED DIGITAL PROJECTS",
  },
  {
    code: "03",
    value: "10+",
    label: "TECHNOLOGIES MASTERED",
  },
  {
    code: "04",
    value: "100%",
    label: "RESPONSIVE & SCALABLE UI",
  },
];

function About({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";
  const badgeBorder = darkMode ? "border-white/20" : "border-black/20";

  return (
    <section id="about" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 shadow-xl sm:rounded-[44px] sm:p-3.5">
          <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-12">

            {/* LEFT COLUMN: Portrait + Current Focus (4 cols) */}
            <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className={`group relative h-[380px] overflow-hidden rounded-[28px] sm:h-[430px] ${cardSurface}`}
              >
                <img
                  src="/your-image2.webp"
                  alt="Gopal Krishna Susari"
                  className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100"
                />
              </motion.div>

              <div
                className={`flex flex-1 flex-col justify-between rounded-[28px] p-6 sm:p-7 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-medium ${subText}`}>
                    Current Focus
                  </span>
                  <FiCode className="text-[#FF5A1F]" />
                </div>

                <div className="mt-5">
  <p className="font-mono-display text-sm font-bold uppercase tracking-wide sm:text-base">
    BUILDING <span className="text-[#FF5A1F]">KRIADE</span> &amp; FULL-STACK APPS
  </p>
  <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${subText}`}>
    <FiMapPin /> Bhubaneswar, Odisha, India
  </p>
</div>
              </div>
            </div>

            {/* RIGHT COLUMN: Main Story Tile + 4 Metric Tiles (8 cols) */}
            <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                viewport={{ once: true }}
                className={`flex flex-1 flex-col justify-between rounded-[28px] p-7 sm:p-10 ${cardSurface}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <p className={`text-xs font-medium ${subText}`}>About Me</p>
                    <span className="font-mono-display text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                      // DEVELOPER &amp; DESIGNER
                    </span>
                  </div>

                  <h2 className="font-mono-display mt-5 text-2xl font-normal uppercase leading-snug tracking-wide sm:text-3xl lg:text-[34px]">
                    DESIGNING CLEAN INTERFACES &amp; BUILDING MODERN DIGITAL
                    EXPERIENCES <span className="text-[#FF5A1F]">✦</span>
                  </h2>

                  <p className={`mt-6 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 ${subText}`}>
                    I’m{" "}
                    <strong className={darkMode ? "text-white" : "text-black"}>
                      Krishna
                    </strong>
                    , a full-stack web and mobile developer pursuing my MCA in
                    Bhubaneswar. I specialize in building responsive web
                    applications and cross-platform mobile apps using React,
                    TypeScript, React Native (Expo), and PHP/MySQL.
                  </p>

                  <p className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 ${subText}`}>
                    My goal is to craft interfaces that feel simple, fast, and
                    visually engaging while maintaining clean, scalable
                    architecture under the hood.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-current/10 pt-6">
                  <div className="font-mono-display flex flex-wrap gap-2 text-[11px] uppercase tracking-wider">
                    <span className={`rounded-full border px-3.5 py-1.5 ${badgeBorder}`}>
                      UI/UX ENGINEERING
                    </span>
                    <span className={`rounded-full border px-3.5 py-1.5 ${badgeBorder}`}>
                      FULL-STACK WEB
                    </span>
                    <span className={`rounded-full border px-3.5 py-1.5 ${badgeBorder}`}>
                      MOBILE APPS
                    </span>
                  </div>

                  <a
                    href="#projects"
                    className="font-mono-display group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition hover:opacity-70"
                  >
                    EXPLORE WORKS
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition duration-300 group-hover:rotate-45 ${badgeBorder}`}
                    >
                      <FiArrowUpRight />
                    </span>
                  </a>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    viewport={{ once: true }}
                    className={`flex flex-col justify-between rounded-[28px] p-5 sm:p-6 ${cardSurface}`}
                  >
                    <span className={`font-mono-display text-[11px] ${subText}`}>
                      /{item.code}
                    </span>

                    <div className="mt-6">
                      <h3 className="font-mono-display text-xl font-bold tracking-wide sm:text-2xl">
                        {item.value}
                      </h3>
                      <p className={`font-mono-display mt-1.5 text-[11px] uppercase leading-relaxed ${subText}`}>
                        {item.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;