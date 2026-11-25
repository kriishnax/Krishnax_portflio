import { motion } from "framer-motion";
import {
  FiCode,
  FiLayout,
  FiSmartphone,
  FiDatabase,
  FiArrowUpRight,
} from "react-icons/fi";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

const services = [
  {
    code: "01",
    icon: <FiCode />,
    title: "Frontend Development",
    description:
      "Building responsive, high-performance websites and web apps using React, TypeScript, and Tailwind CSS.",
  },
  {
    code: "02",
    icon: <FiLayout />,
    title: "UI/UX Design",
    description:
      "Designing clean interfaces with strong visual hierarchy, smooth motion, and intuitive user flows.",
  },
  {
    code: "03",
    icon: <FiSmartphone />,
    title: "Mobile App Development",
    description:
      "Building cross-platform Android and iOS applications using React Native and Expo Router.",
  },
  {
    code: "04",
    icon: <FiDatabase />,
    title: "Backend & Databases",
    description:
      "Developing REST APIs, relational schemas, and authentication systems with PHP, MySQL, and Node.js.",
  },
];

function Services({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";
  const badgeBorder = darkMode ? "border-white/20" : "border-black/20";

  return (
    <section id="services" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div
            className={`mb-2.5 flex flex-col justify-between gap-4 rounded-[28px] p-7 sm:mb-3 sm:flex-row sm:items-end sm:p-10 ${cardSurface}`}
          >
            <div>
              <p className={`text-xs font-medium ${subText}`}>Services</p>
              <h2 className="font-mono-display mt-2 text-2xl font-bold uppercase tracking-wide sm:text-4xl">
                WHAT I BUILD
              </h2>
            </div>

            <p className={`max-w-md text-sm leading-7 ${subText}`}>
              Focused on building scalable, responsive, and visually engaging
              web and mobile products.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`group flex flex-col justify-between rounded-[28px] p-7 transition duration-300 hover:-translate-y-1 ${cardSurface}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${
                        darkMode
                          ? "bg-white text-black"
                          : "bg-[#0B0B0B] text-white"
                      }`}
                    >
                      {service.icon}
                    </span>

                    <span className={`font-mono-display text-xs ${subText}`}>
                      /{service.code}
                    </span>
                  </div>

                  <h3 className="font-mono-display mt-8 text-lg font-bold uppercase tracking-wide">
                    {service.title}
                  </h3>

                  <p className={`mt-3 text-sm leading-7 ${subText}`}>
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-current/10 pt-5">
                  <span className={`font-mono-display text-[11px] uppercase ${subText}`}>
                    Modern Stack
                  </span>
                  <a
                    href="#contact"
                    aria-label={`Explore ${service.title}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition duration-300 group-hover:rotate-45 ${badgeBorder}`}
                  >
                    <FiArrowUpRight />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Services;