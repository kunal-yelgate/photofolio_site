import MagneticButton from "./components/MagneticButton";
import ScrollExperience from "./components/ScrollExperience";
import HeroCanvas from "./scenes/HeroCanvas";
import ProjectGallery from "./components/ProjectGallery";
import { projects } from "@/data/projects";
import PointerAtmosphere from "./components/PointerAtmosphere";
import HeroTitle from "./components/HeroTitle";

const skillGroups = [
  ["Languages & frontend", "C · C++ · JavaScript · TypeScript · Python · React · Next.js"],
  ["Backend & AI", "Node.js · FastAPI · MongoDB · PostgreSQL · RAG · LangChain"],
  ["Infrastructure & tools", "Docker · AWS · Git"],
];

export default function Home() {
  return (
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

      <section id="playground" className="playground-section section-frame reference-section">
        <div className="reference-section-heading"><h2>Skills &amp; Technologies</h2></div>
        <div className="skill-list">
          {skillGroups.map(([group, skills]) => <div className="skill-row" key={group}><span>{group}</span><p>{skills}</p></div>)}
        </div>
      </section>

      <section className="approach-section section-frame reference-section">
        <div className="reference-section-heading"><h2>How I Work</h2><p>From problem to shipped product</p></div>
        <div className="approach-grid">{[["01", "Understand"], ["02", "Architect"], ["03", "Engineer"], ["04", "Validate"], ["05", "Deploy"]].map(([number, title]) => <div className="approach-item" key={number}><span>{number}</span><h3>{title}</h3><p>Clarify the problem, make deliberate technical decisions, and keep the system useful.</p></div>)}</div>
      </section>

      <section id="contact" className="contact-section section-frame reference-section">
        <HeroCanvas variant="contact" />
        <div className="contact-content">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let&apos;s build something<br /><em>meaningful.</em></h2>
          <p className="contact-summary">Open to thoughtful collaborations, interesting problems, and opportunities to build useful things.</p>
          <MagneticButton href="mailto:yelgatekunal@gmail.com">Get in touch</MagneticButton>
          <div className="contact-links"><a href="mailto:yelgatekunal@gmail.com">yelgatekunal@gmail.com ↗</a><a href="https://github.com/kunal-yelgate" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/kunal-yelgate/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://dev.to/kunalyelgate" target="_blank" rel="noreferrer">DEV Community ↗</a><a href="mailto:yelgatekunal@gmail.com?subject=Resume%20request">Resume on request ↗</a></div>
        </div>
      </section>

      <footer className="site-footer"><span>KUNAL YELGATE</span><span>© 2026 — BUILT WITH INTENTION.</span><a href="https://kunalyelgate.vercel.app/" target="_blank" rel="noreferrer">Portfolio ↗</a></footer>
    </main>
  );
}
