import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiGithub,
  FiMenu,
  FiX,
  FiExternalLink,
} from "react-icons/fi";
import SmoothScroll from "./components/SmoothScroll";

const projects = [
  {
    number: "01",
    type: "DIGITAL STUDIO / WEB",
    name: "KriAde",
    description:
      "A digital studio building thoughtful web experiences and mobile products for modern businesses.",
    image: "/kriade.png",
    stack: "React · TypeScript · Tailwind CSS",
    live: "https://kriade.co.in",
    source: undefined,
  },
  {
    number: "02",
    type: "MOBILE APP / PRODUCTIVITY",
    name: "Platra",
    description:
      "A placement and outreach companion to organize opportunities, track applications and turn job descriptions into focused outreach.",
    image: "/platra.png",
    stack: "React Native · Expo · TypeScript",
    live: undefined,
    source: undefined,
  },
  {
    number: "03",
    type: "FULL-STACK / POS",
    name: "Restora",
    description:
      "A restaurant management system for table operations, order capture, billing and day-to-day service workflows.",
    image: "/restora.png",
    stack: "PHP · MySQL · React Native",
    live: undefined,
    source: undefined,
  },
  {
    number: "04",
    type: "AI / MOBILE APP",
    name: "Travito",
    description:
      "An AI-assisted travel planner that helps turn destination ideas into organized, multi-day itineraries.",
    image: "/proj3.png",
    stack: "React Native · TypeScript · Firebase",
    live: undefined,
    source: "https://github.com/kriishnax/Travito",
  },
];

const capabilities = [
  ["01", "Frontend engineering", "Responsive interfaces, reusable components and thoughtful interaction design."],
  ["02", "Mobile development", "Cross-platform applications with React Native and Expo."],
  ["03", "Backend & data", "REST APIs, authentication, relational databases and application logic."],
  ["04", "Product thinking", "Turning requirements into clear flows and practical, usable experiences."],
];

const stack = ["React", "TypeScript", "JavaScript", "React Native", "Expo", "Tailwind CSS", "Node.js", "PHP", "MySQL", "Firebase", "Git"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <SmoothScroll />
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>KRISHNAX<span>®</span></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {["Work", "About", "Capabilities", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="mailto:krishnasusari@gmail.com" onClick={closeMenu}>Let&apos;s talk <FiArrowUpRight /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-topline"><span>INDEPENDENT DEVELOPER · BHUBANESWAR, INDIA</span><span className="availability"><i /> OPEN TO OPPORTUNITIES</span></div>
        <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow">HELLO, I&apos;M GOPAL KRISHNA SUSARI</p>
          <h1>I build digital<br /><span>things that</span> work<span className="accent-dot">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-description">Frontend &amp; full-stack developer creating clean, useful web and mobile experiences with code, curiosity and care.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><FiArrowDownRight /></a>
          </div>
        </motion.div>
        <div className="hero-image-wrap">
          <img src="/your-image.jpg" alt="Portrait of Gopal Krishna Susari" />
          <div className="image-caption"><span>DESIGN MINDED. ENGINEERING FOCUSED.</span><span>ODISHA, IN ↗</span></div>
        </div>
        <div className="hero-meta"><span>SCROLL TO EXPLORE</span><span>SELECTED WORK / 2026</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker"><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE PIXELS</span></div>
        <div className="intro-grid">
          <h2>Curious by nature.<br /><em>Builder by choice.</em></h2>
          <div className="intro-copy">
            <p>I&apos;m Krishna, a developer focused on building modern web applications and cross-platform mobile products. I enjoy working across the stack—from shaping an interface and its interactions to connecting APIs, data and the logic behind it.</p>
            <p>Currently pursuing my MCA and building products through <a href="https://kriade.co.in" target="_blank" rel="noreferrer">KriAde</a>. I care about clear design, maintainable code and experiences that solve real problems.</p>
            <a className="text-link" href="/Gopal_Krishna_Susari_Resume.pdf" target="_blank" rel="noreferrer">VIEW MY RESUME <FiArrowUpRight /></a>
          </div>
        </div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>A FEW THINGS I&apos;VE BUILT</span></div>
        <div className="work-heading"><h2>Selected<br /><em>projects.</em></h2><p>A mix of web, mobile and full-stack work—built to explore ideas and solve practical problems.</p></div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article className={`project-card project-${index + 1}`} key={project.number} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}>
              <a className="project-image" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
                <img src={project.image} alt={`${project.name} project preview`} loading="lazy" />
                <span className="image-arrow"><FiArrowUpRight /></span>
              </a>
              <div className="project-info">
                <div className="project-title-row"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-bottom"><span>{project.stack}</span><div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} website`}><FiExternalLink /></a>}{project.source && <a href={project.source} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}><FiGithub /></a>}</div></div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="capabilities section-wrap" id="capabilities">
        <div className="section-kicker"><span>03 / WHAT I DO</span><span>FROM IDEA TO INTERFACE</span></div>
        <div className="capabilities-grid">
          <div className="capabilities-intro"><h2>Good work<br />is <em>thoughtful</em><br />work.</h2><p>I bring design awareness and engineering fundamentals together to make digital products feel intuitive and dependable.</p></div>
          <div className="capability-list">
            {capabilities.map(([number, title, description]) => <div className="capability-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><FiArrowUpRight /></div>)}
          </div>
        </div>
        <div className="stack-block"><span className="stack-label">TOOLS &amp; TECHNOLOGIES</span><div className="stack-list">{stack.map((item) => <span key={item}>{item}</span>)}</div></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="section-kicker"><span>04 / HAVE SOMETHING IN MIND?</span><span>LET&apos;S MAKE IT REAL</span></div>
        <div className="contact-content"><p className="eyebrow">AVAILABLE FOR JUNIOR DEVELOPER ROLES &amp; COLLABORATIONS</p><h2>Have a good<br /><em>idea?</em> Let&apos;s talk<span className="accent-dot">.</span></h2><a className="contact-button" href="mailto:krishnasusari@gmail.com">krishnasusari@gmail.com <FiArrowUpRight /></a></div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">KRISHNAX<span>®</span></a>
        <span>DESIGNED &amp; BUILT BY KRISHNA · © 2026</span>
        <div><a href="https://github.com/kriishnax" target="_blank" rel="noreferrer">GITHUB <FiArrowUpRight /></a><a href="https://www.linkedin.com/in/gopal-krishna-susari/" target="_blank" rel="noreferrer">LINKEDIN <FiArrowUpRight /></a><a href="mailto:krishnasusari@gmail.com">EMAIL <FiArrowUpRight /></a></div>
      </footer>
    </main>
  );
}

export default App;
