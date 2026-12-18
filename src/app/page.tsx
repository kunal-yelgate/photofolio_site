import MagneticButton from "./components/MagneticButton";
import ScrollExperience from "./components/ScrollExperience";
import HeroCanvas from "./scenes/HeroCanvas";
import ProjectGallery from "./components/ProjectGallery";
import { projects } from "@/data/projects";
import PointerAtmosphere from "./components/PointerAtmosphere";
import HeroTitle from "./components/HeroTitle";
import Navbar from "./components/Navbar";
import HangingAiCard from "./components/HangingAiCard";
import GithubActivity from "./components/GithubActivity";
import { FaAws, FaBrain, FaCodeBranch, FaDatabase, FaDocker, FaGitAlt, FaGithub, FaJava, FaLaptopCode, FaServer, FaTools } from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const about = [
  "I'm Kunal Yelgate, a Computer Science student and aspiring Software Engineer passionate about building practical software solutions.",
  "My interests revolve around backend engineering, artificial intelligence, and full-stack development. I enjoy understanding how systems work behind the scenes, exploring new technologies, and turning ideas into functional applications.",
  "Beyond personal projects, I actively explore open-source development and learn by collaborating with real-world codebases.",
  "I'm currently focused on strengthening my engineering fundamentals, building meaningful projects, and growing as a developer.",
] as const;

const philosophy = "Learn deeply, build consistently, and never stop exploring.";
const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "SQL", icon: FaDatabase },
    ],
  },
  {
    title: "Frontend Technologies",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend Technologies",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaServer },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Firestore", icon: SiFirebase },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "RAG", icon: FaBrain },
      { name: "LangChain", icon: SiLangchain },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    skills: [
      { name: "Docker", icon: FaDocker },
      { name: "CI/CD", icon: FaCodeBranch },
      { name: "AWS", icon: FaAws },
    ],
  },
];

export default function Home() {
  return (
    <>
    <Navbar />
    <main id="top">
      <ScrollExperience />
      <PointerAtmosphere />

      <section className="hero hero-reference" aria-labelledby="hero-title">
        <HeroCanvas />
        <p className="eyebrow hero-eyebrow">FULL-STACK / AI ENGINEERING <span></span></p>
        <div className="hero-copy">
          <HeroTitle />
          <p className="hero-technologies">PYTHON · REACT · TYPESCRIPT</p>
          <p className="hero-summary">I build intelligent systems, craft digital experiences and turn ideas into impact.</p>
          <div className="hero-actions"><MagneticButton href="#work">Explore my work</MagneticButton><MagneticButton href="#contact" secondary>Start a conversation</MagneticButton></div>
          <div className="hero-socials" aria-label="Social links">
            <a href="mailto:yelgatekunal@gmail.com" aria-label="Email Kunal">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" /></svg>
            </a>
            <a href="https://github.com/kunal-yelgate" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.2 13.2 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" /></svg>
            </a>
            <a href="https://www.linkedin.com/in/kunal-yelgate/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" /><circle cx="5" cy="5" r="1.2" /></svg>
            </a>
          </div>
        </div>
        <div className="hero-meta"><span>BASED IN INDIA</span><a href="#work">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section id="work" className="work-section section-frame reference-section">
        <div className="reference-section-heading"><h2>Selected Projects</h2><p>Independent work · case studies</p></div>
        <ProjectGallery projects={projects} />
      </section>

      <section id="about" className="about-section section-frame reference-section">
        <div className="reference-section-heading"><h2>About</h2><p>Full-stack / AI engineering</p></div>
        <div className="about-layout">
          <div className="about-content">
            <div className="about-copy">
              {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="about-philosophy"><span>MY PHILOSOPHY</span>{philosophy}</p>
              <div className="about-focus" aria-label="Areas of focus">
                <span>Full-stack products</span>
                <span>Applied AI</span>
                <span>Privacy-aware systems</span>
              </div>
            </div>
          </div>
          <aside className="about-visual" aria-label="Interactive profile card">

            <HangingAiCard />
            <p className="about-visual-hint">DRAG OR CLICK TO SWING</p>
          </aside>
        </div>
      </section>

      <section id="playground" className="playground-section section-frame reference-section">
        <div className="reference-section-heading"><h2>Skills &amp; Technologies</h2></div>
        <div className="skill-list">
          {skillGroups.map((group) => (
            <div className="skill-row" key={group.title}>
              <span>{group.title}</span>
              <div className="skill-items">
                {group.skills.map((skill) => {
                  const SkillIcon = skill.icon;
                  return (
                    <div className="skill-item" key={skill.name}>
                      <SkillIcon aria-hidden="true" />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="approach-section section-frame reference-section">
        <div className="reference-section-heading"><h2>How I Work</h2><p>From problem to shipped product</p></div>
        <div className="approach-grid">{[["01", "Understand"], ["02", "Architect"], ["03", "Engineer"], ["04", "Validate"], ["05", "Deploy"]].map(([number, title]) => <div className="approach-item" key={number}><span>{number}</span><h3>{title}</h3><p>Clarify the problem, make deliberate technical decisions, and keep the system useful.</p></div>)}</div>
      </section>

      <section id="activities" className="activity-section section-frame reference-section">
        <div className="reference-section-heading"><h2>Activities</h2><p>GitHub contributions · last 365 days</p></div>
        <GithubActivity />
      </section>

      <section id="contact" className="contact-section section-frame reference-section">
        <HeroCanvas variant="contact" />
        <div className="contact-content">
          <p className="eyebrow">HAVE AN IDEA IN MIND?</p>
          <h2>Let&apos;s build something<br /><em>meaningful.</em></h2>
          <p className="contact-summary">I’m open to collaborating on thoughtful projects, solving interesting problems, and building useful products.</p>
          <MagneticButton href="mailto:yelgatekunal@gmail.com">Get in touch</MagneticButton>
          <div className="contact-links"><a href="mailto:yelgatekunal@gmail.com">yelgatekunal@gmail.com</a><a href="https://github.com/kunal-yelgate" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/kunal-yelgate/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://dev.to/kunalyelgate" target="_blank" rel="noreferrer">DEV Community</a><a href="mailto:yelgatekunal@gmail.com?subject=Resume%20request">Resume on request</a></div>
        </div>
      </section>

      <footer className="site-footer"><span>KUNAL YELGATE</span><span>© 2026 — BUILT WITH INTENTION.</span></footer>
    </main>
    </>
  );
}
