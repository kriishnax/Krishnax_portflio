import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

const projects = [
  {
    tag: "MOBILE APP // 2026",
    title: "Platra – Smart Outreach & Placement Tracker",
    description:
      "A React Native & Expo Router mobile app built to track internship and placement pipelines, featuring a Smart JD Keyword Extractor that turns pasted job descriptions into tailored cold emails and LinkedIn referral notes.",
    image: "/proj3.png",
    tech: ["React Native", "Expo Router", "TypeScript", "AsyncStorage"],
    live: "https://github.com/kriishnax",
    github: "https://github.com/kriishnax",
  },
  {
    tag: "FULL-STACK & POS // 2026",
    title: "Restora – Restaurant POS & Table Management",
    description:
      "A full-stack restaurant management platform and Expo mobile POS powered by PHP 8+ and MySQL, supporting live table status, dine-in order capture, Cash/UPI/Card settlement, and instant invoice generation.",
    image: "/Proj2.png",
    tech: ["PHP 8", "MySQL", "React Native", "Bootstrap 5"],
    live: "https://github.com/kriishnax",
    github: "https://github.com/kriishnax",
  },
  {
    tag: "AI & MOBILE // 2026",
    title: "Travito – Your AI Travel Buddy",
    description:
      "An AI-powered travel planning mobile application that builds personalized multi-day itineraries, recommends destinations, and organizes trip logistics in one clean interface.",
    image: "/proj3.png",
    tech: ["React Native", "TypeScript", "Firebase", "AI Integration"],
    live: "https://github.com/kriishnax/Travito",
    github: "https://github.com/kriishnax/Travito",
  },
  {
    tag: "WEB & UI // 2026",
    title: "TaskFlow – Mobile-Responsive To-Do App",
    description:
      "A fast, distraction-free task manager built with React, TypeScript, and local persistence with clean filtering and responsive mobile ergonomics.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "TypeScript", "Tailwind CSS", "Lucide Icons"],
    live: "https://github.com/kriishnax",
    github: "https://github.com/kriishnax",
  },
];

function Projects({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";
  const badgeBorder = darkMode ? "border-white/20" : "border-black/20";

  return (
    <section id="projects" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div
            className={`mb-2.5 flex flex-col justify-between gap-4 rounded-[28px] p-7 sm:mb-3 sm:flex-row sm:items-end sm:p-10 ${cardSurface}`}
          >
            <div>
              <p className={`text-xs font-medium ${subText}`}>Selected Works</p>
              <h2 className="font-mono-display mt-2 text-2xl font-bold uppercase tracking-wide sm:text-4xl">
                FEATURED PROJECTS
              </h2>
            </div>

            <p className={`max-w-md text-sm leading-7 ${subText}`}>
              Web applications and cross-platform mobile apps engineered from
              scratch with clean UI and scalable backends.
            </p>
          </div>

          <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`group flex flex-col justify-between overflow-hidden rounded-[28px] p-5 sm:p-7 ${cardSurface}`}
              >
                <div>
                  <div className="relative overflow-hidden rounded-[22px] bg-black/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-[240px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[280px]"
                    />
                  </div>

                  <p className="font-mono-display mt-6 text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                    {project.tag}
                  </p>

                  <h3 className="font-mono-display mt-2 text-xl font-bold uppercase leading-snug sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className={`mt-3 text-sm leading-7 ${subText}`}>
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((item, i) => (
                      <span
                        key={i}
                        className={`font-mono-display rounded-full border px-3.5 py-1.5 text-xs ${badgeBorder}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-current/10 pt-5">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-mono-display inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:scale-105 ${
                        darkMode
                          ? "bg-white text-black"
                          : "bg-[#0B0B0B] text-white"
                      }`}
                    >
                      Live Preview
                      <FiArrowUpRight />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-mono-display inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${badgeBorder} ${
                        darkMode
                          ? "hover:bg-white hover:text-black"
                          : "hover:bg-[#0B0B0B] hover:text-white"
                      }`}
                    >
                      Source
                      <FiGithub />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Projects;