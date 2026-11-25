import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

const faqs = [
  {
    question: "What technologies do you work with?",
    answer:
      "I mainly work with React, TypeScript, Tailwind CSS, React Native (Expo), Framer Motion, PHP, and MySQL.",
  },
  {
    question: "Do you build both web and mobile applications?",
    answer:
      "Yes. I build responsive web applications as well as cross-platform mobile apps for Android and iOS using React Native and Expo.",
  },
  {
    question: "Can you redesign an existing website or app?",
    answer:
      "Absolutely. I can modernize existing interfaces with improved UI/UX, animations, responsiveness, and cleaner component architecture.",
  },
  {
    question: "Are you available for freelance projects or SDE roles?",
    answer:
      "Yes—I am open to freelance projects, internships, and software development opportunities.",
  },
];

function FAQ({ darkMode }: ThemeProps) {
  const [active, setActive] = useState<number | null>(0);

  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";
  const badgeBorder = darkMode ? "border-white/20" : "border-black/20";

  return (
    <section id="faq" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-12">
            <div
              className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-10 lg:col-span-4 ${cardSurface}`}
            >
              <div>
                <p className={`text-xs font-medium ${subText}`}>FAQ</p>
                <h2 className="font-mono-display mt-2 text-2xl font-bold uppercase leading-snug tracking-wide sm:text-3xl">
                  COMMON QUESTIONS
                </h2>
              </div>

              <p className={`mt-6 text-sm leading-7 ${subText}`}>
                Answers to frequently asked questions about my stack, workflow,
                and availability.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-8">
              {faqs.map((faq, index) => {
                const isOpen = active === index;

                return (
                  <div
                    key={index}
                    className={`overflow-hidden rounded-[28px] ${cardSurface}`}
                  >
                    <button
                      onClick={() => setActive(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left sm:p-7"
                    >
                      <h3 className="font-mono-display text-sm font-bold uppercase tracking-wide sm:text-base">
                        {faq.question}
                      </h3>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${badgeBorder}`}
                      >
                        {isOpen ? <FiMinus /> : <FiPlus />}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                            <p className={`text-sm leading-7 ${subText}`}>
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default FAQ;