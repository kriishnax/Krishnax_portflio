import { FiArrowUpRight, FiMail } from "react-icons/fi";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

function Contact({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";

  return (
    <section id="contact" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-12">
            <div className={`rounded-[28px] p-8 sm:p-12 lg:col-span-8 ${cardSurface}`}>
              <p className="font-mono-display text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                Contact
              </p>

              <h2 className="font-mono-display mt-3 text-3xl font-bold uppercase leading-tight tracking-wide sm:text-5xl">
                LET&apos;S BUILD SOMETHING MODERN TOGETHER.
              </h2>

              <p className={`mt-6 max-w-2xl text-base leading-8 ${subText}`}>
                I&apos;m always open to discussing new projects, creative ideas,
                and software development opportunities.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:krishnasusari@gmail.com"
                  className={`font-mono-display inline-flex items-center gap-2 rounded-full px-7 py-4 text-xs font-bold uppercase tracking-wider transition hover:scale-105 ${
                    darkMode ? "bg-white text-black" : "bg-[#0B0B0B] text-white"
                  }`}
                >
                  <FiMail className="text-base" />
                  krishnasusari@gmail.com
                  <FiArrowUpRight className="text-base" />
                </a>
              </div>
            </div>

            <div
              className={`flex flex-col justify-between rounded-[28px] p-8 sm:p-10 lg:col-span-4 ${cardSurface}`}
            >
              <div>
                <p className={`text-xs font-medium ${subText}`}>Location</p>
                <h3 className="font-mono-display mt-2 text-lg font-bold uppercase">
                  BHUBANESWAR, IN (IST)
                </h3>
                <p className={`mt-3 text-sm leading-7 ${subText}`}>
                  Available for remote collaborations and software engineering
                  roles.
                </p>
              </div>

              <div className="mt-8 border-t border-current/10 pt-5">
                <p className={`font-mono-display text-xs uppercase ${subText}`}>
                  Response Time: &lt; 24 Hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;