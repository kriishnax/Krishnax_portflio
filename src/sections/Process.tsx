import { motion } from "framer-motion";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Defining product goals, brand positioning, and technical scope before writing a single line of code.",
  },
  {
    number: "02",
    title: "Architecture & UI",
    description:
      "Wireframing layouts, design systems, and database schemas for a frictionless user flow.",
  },
  {
    number: "03",
    title: "Engineering",
    description:
      "Building responsive web and mobile interfaces paired with clean, modular APIs and smooth animations.",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "Performance tuning, cross-device QA, and production deployment ready for real-world users.",
  },
];

function Process({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bento-card-dark text-white"
    : "bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";

  return (
    <section id="process" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div className={`mb-2.5 rounded-[28px] p-7 sm:mb-3 sm:p-10 ${cardSurface}`}>
            <p className={`text-xs font-medium ${subText}`}>Workflow</p>
            <h2 className="font-mono-display mt-2 text-2xl font-bold uppercase tracking-wide sm:text-4xl">
              HOW WE SHIP
            </h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`flex flex-col justify-between rounded-[28px] p-7 ${cardSurface}`}
              >
                <span className="font-mono-display text-3xl font-bold text-[#FF5A1F]">
                  {step.number}
                </span>

                <div className="mt-10">
                  <h3 className="font-mono-display text-lg font-bold uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-7 ${subText}`}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Process;