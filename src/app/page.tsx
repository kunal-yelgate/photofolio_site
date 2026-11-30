import type { ReactNode } from "react";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Preloader from "./components/Preloader";
import Reveal from "./components/Reveal";

const projects = [
  {
    number: "01",
    title: "RepoLens",
    type: "AI · Developer tooling",
    summary:
      "Understand an unfamiliar codebase faster. RepoLens builds a deterministic knowledge graph, maps dependencies and entry points, and generates grounded architecture documentation.",
    stack: ["Python", "AST", "NetworkX", "Ollama"],
    href: "https://github.com/kunal-yelgate/repolens",
    accent: "project-lime",
    visual: "graph",
    status: "Open source",
  },
  {
    number: "02",
    title: "GithubAI",
    type: "Full-stack · AI",
    summary:
      "A repository intelligence platform with GitHub sign-in, repository and language analysis, technology detection, and AI-assisted code insights.",
    stack: ["React", "FastAPI", "GitHub OAuth", "AI"],
    href: "https://github.com/kunal-yelgate/GithubAI",
    live: "https://githubai-anly.vercel.app",
    accent: "project-blue",
    visual: "terminal",
    status: "Live demo",
  },
  {
    number: "03",
    title: "Legal RAG System",
    type: "Privacy · Retrieval augmented generation",
    summary:
      "A local legal research assistant that retrieves evidence from uploaded documents, answers with source citations, and abstains when the evidence is insufficient.",
    stack: ["FastAPI", "Next.js", "SQLite", "Ollama"],
    href: "https://github.com/kunal-yelgate/Privacy-Preserving-RAG-Systems-for-Legal-Document-Retrieval",
    accent: "project-lilac",
    visual: "document",
    status: "Research project",
  },
];

const skillLayers = [
  {
    number: "00",
    title: "Languages",
    note: "What I write in",
    skills: ["C++", "Python", "Java", "JavaScript", "TypeScript"],
    detail: "Programming fundamentals, scripting and application logic.",
  },
  {
    number: "01",
    title: "Interface",
    note: "What people interact with",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
    detail: "Responsive interfaces, component-driven UI and web experiences.",
  },
  {
    number: "02",
    title: "Backend",
    note: "What powers the product",
    skills: ["Node.js", "Express", "FastAPI", "REST APIs", "GraphQL"],
    detail: "API design, server-side logic and service integration.",
  },
  {
    number: "03",
    title: "Data",
    note: "What keeps the context",
    skills: ["MongoDB", "PostgreSQL", "SQLite"],
    detail: "Working with application data and persistence.",
  },
  {
    number: "04",
    title: "AI systems",
    note: "What makes it intelligent",
    skills: ["LLMs", "RAG", "Ollama", "AI Integration"],
    detail: "Retrieval workflows, local model integration and grounded answers.",
  },
  {
    number: "05",
    title: "Build & ship",
    note: "What gets it out there",
    skills: ["Git", "GitHub", "Docker", "AWS", "GCP", "Vercel"],
    detail: "Version control, containers and deployment platforms.",
  },
];

const tickerItems = [
  "BUILD WITH INTENT",
  "FULL-STACK ENGINEERING",
  "AI-POWERED TOOLS",
  "LEARN BY SHIPPING",
  "OPEN SOURCE",
];

function ChapterHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="chapter-heading">
      <div className="chapter-meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Marquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`editorial-marquee ${reverse ? "marquee-reverse" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1, 2, 3].map((copy) => (
          <div className="marquee-group" key={copy}>
            {tickerItems.map((item) => (
              <span key={item}>{item}<i>✳</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectArtwork({ type }: { type: string }) {
  if (type === "graph") {
    return (
      <div className="artwork-graph" aria-hidden="true">
        <span className="graph-node node-a">APP</span>
        <span className="graph-node node-b">API</span>
        <span className="graph-node node-c">DB</span>
        <span className="graph-node node-d">AUTH</span>
        <span className="graph-line line-a" />
        <span className="graph-line line-b" />
        <span className="graph-line line-c" />
        <span className="graph-line line-d" />
        <span className="graph-orbit" />
      </div>
    );
  }

  if (type === "terminal") {
    return (
      <div className="artwork-terminal" aria-hidden="true">
        <div className="terminal-top"><i /><i /><i /><span>repository-insights</span></div>
        <p><b>›</b> scan repository</p>
        <p><b>✓</b> languages detected</p>
        <p><b>✓</b> dependencies mapped</p>
        <p className="terminal-highlight">insights generated_</p>
      </div>
    );
  }

  return (
    <div className="artwork-document" aria-hidden="true">
      <div className="document-sheet">
        <span>CASE FILE / 001</span>
        <strong>RETRIEVE.<br />VERIFY.<br />CITE.</strong>
        <i /><i /><i />
        <small>LOCAL · PRIVATE · GROUNDED</small>
      </div>
      <div className="document-stamp">RAG</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="portfolio-shell">
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <section id="home" className="editorial-hero">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-topline">
          <span>KY / FIELD NOTES — 2026</span>
          <span>CSE STUDENT · BUILDER · INDIA</span>
        </div>

        <div className="hero-layout">
          <div className="hero-copy">
            <Reveal>
              <p className="hero-kicker"><span className="status-dot" /> COMPUTER SCIENCE STUDENT / DEVELOPER IN PROGRESS</p>
              <h1>Kunal<br /><em>Yelgate.</em></h1>
              <p className="hero-lede">
                I build useful digital products at the intersection of full-stack engineering and AI.
                I care about how things work, not just how they look.
              </p>
              <div className="hero-actions">
                <a className="button-dark" href="#projects">Explore the work <span>↘</span></a>
                <a className="text-link" href="https://github.com/kunal-yelgate" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="text-link" href="https://www.linkedin.com/in/kunal-yelgate" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="hero-object" aria-label="Kunal Yelgate monogram artwork">
              <div className="hero-object-ring ring-one" />
              <div className="hero-object-ring ring-two" />
              <div className="hero-object-core"><span>KY</span></div>
              <span className="orbit-label orbit-label-top">IDEAS INTO INTERFACES</span>
              <span className="orbit-label orbit-label-bottom">BUILT TO KEEP LEARNING</span>
              <span className="hero-object-index">01 / 08</span>
            </div>
          </Reveal>
        </div>

        <div className="hero-bottomline">
          <span>SCROLL TO EXPLORE</span>
          <span>OPEN SOURCE · PROJECTS · EXPERIMENTS</span>
          <a href="#projects">↓</a>
        </div>
      </section>

      <Marquee />
      <Marquee reverse />

      <section id="projects" className="editorial-section work-section">
        <div className="section-inner">
          <ChapterHeading
            number="01"
            eyebrow="01 / SELECTED WORK — BUILT TO SOLVE"
            title={<>Things I&apos;ve<br /><em>been building.</em></>}
            description="A selection of projects exploring developer tooling, full-stack products and privacy-aware AI systems."
          />

          <div className="project-list">
            {projects.map((project) => (
              <Reveal key={project.number}>
                <article className={`project-entry ${project.accent}`}>
                  <div className="project-art">
                    <ProjectArtwork type={project.visual} />
                    <span className="art-index">PROJECT / {project.number}</span>
                  </div>
                  <div className="project-content">
                    <div className="project-meta"><span>{project.type}</span><span>{project.status}</span></div>
                    <div className="project-title-row">
                      <h3>{project.title}</h3>
                      <span className="project-number">{project.number}</span>
                    </div>
                    <p>{project.summary}</p>
                    <div className="project-tags">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="project-links">
                      <a href={project.href} target="_blank" rel="noreferrer">View repository <span>↗</span></a>
                      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <span>↗</span></a>}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="editorial-section stack-section">
        <div className="section-inner">
          <ChapterHeading
            number="02"
            eyebrow="02 / TOOLKIT — THE PARTS THAT SHIP"
            title={<>Every layer<br /><em>has a purpose.</em></>}
            description="A practical map of the technologies I have been learning and using across my projects. No arbitrary skill percentages."
          />
          <div className="stack-intro"><span>SCROLL THROUGH THE LAYERS</span><span>06 AREAS / TOOLKIT</span></div>
          <div className="skill-stack">
            {skillLayers.map((layer, index) => (
              <Reveal key={layer.number} delay={index * 55}>
                <article className="skill-layer">
                  <div className="skill-layer-number">{layer.number}</div>
                  <div className="skill-layer-title">
                    <h3>{layer.title}</h3>
                    <p>{layer.note}</p>
                  </div>
                  <div className="skill-layer-content">
                    <p>{layer.detail}</p>
                    <div className="skill-pills">
                      {layer.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </div>
                  <span className="skill-layer-arrow">↗</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <section id="about" className="editorial-section story-section">
        <div className="section-inner">
          <ChapterHeading
            number="03"
            eyebrow="03 / THE PERSON BEHIND THE CODE"
            title={<>Curious by nature.<br /><em>Builder by habit.</em></>}
          />
          <div className="story-grid">
            <Reveal>
              <div className="story-statement">
                <span className="story-mark">“</span>
                <p>Learn by building real things, understand the details, then make the next version better.</p>
                <span className="story-caption">A WORKING PRINCIPLE</span>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="story-copy">
                <p>I&apos;m a Computer Science and Engineering student interested in full-stack development, AI systems, cloud technologies and the engineering behind reliable products.</p>
                <p>I prefer learning through projects: finding a problem, breaking it into smaller parts, building a working version, and improving it with feedback.</p>
                <div className="story-facts">
                  <div><span>01</span><strong>Build</strong><small>Turn ideas into working software.</small></div>
                  <div><span>02</span><strong>Understand</strong><small>Learn the systems beneath the UI.</small></div>
                  <div><span>03</span><strong>Improve</strong><small>Iterate with clarity and purpose.</small></div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="experience" className="editorial-section experience-section">
        <div className="section-inner">
          <ChapterHeading
            number="04"
            eyebrow="04 / EXPERIENCE — LEARNING IN PUBLIC"
            title={<>Learning in the<br /><em>real world.</em></>}
            description="Open-source contribution experience and academic background."
          />
          <div className="experience-timeline">
            <Reveal>
              <article className="timeline-entry">
                <div className="timeline-date"><span>APR — JUL</span><strong>2026</strong><small>4 MONTHS</small></div>
                <div className="timeline-marker" />
                <div className="timeline-body">
                  <span className="timeline-type">OPEN SOURCE · REMOTE</span>
                  <h3>Nexus Spring of Code (NSoC)</h3>
                  <p>Open-source contributor</p>
                  <ul>
                    <li>Contributed 10+ merged pull requests across backend systems and full-stack features.</li>
                    <li>Worked on concurrency and data consistency issues in the GitHub sync pipeline, improving reliability during ranking calculations.</li>
                    <li>Improved dashboard experience with skeleton loading states, clearer flows, and performance and stability fixes.</li>
                  </ul>
                </div>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="timeline-entry">
                <div className="timeline-date"><span>2025 — 2028</span><strong>B.Tech</strong><small>IN PROGRESS</small></div>
                <div className="timeline-marker" />
                <div className="timeline-body">
                  <span className="timeline-type">EDUCATION · NANDed, INDIA</span>
                  <h3>Shri Guru Gobind Singhji Institute of Engineering and Technology</h3>
                  <p>Bachelor of Technology · Computer Science and Engineering</p>
                  <p className="timeline-extra">Vishnupuri, Nanded · August 2025 – August 2028</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className="timeline-entry">
                <div className="timeline-date"><span>2022 — 2025</span><strong>Diploma</strong><small>COMPLETED</small></div>
                <div className="timeline-marker" />
                <div className="timeline-body">
                  <span className="timeline-type">EDUCATION</span>
                  <h3>Vilasrao Deshmukh Foundation</h3>
                  <p>Diploma · Electronics and Telecommunication</p>
                  <p className="timeline-extra">Maharashtra State Board of Technical Education (MSBTE)</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>


      <section id="receipts" className="editorial-section receipts-section">
        <div className="section-inner">
          <ChapterHeading number="05" eyebrow="05 / PROOF OF WORK" title={<>Less talk.<br /><em>More receipts.</em></>} description="A few verifiable signals from building, contributing and learning in public." />
          <div className="receipt-grid">
            <Reveal><article className="receipt-card receipt-featured"><span className="receipt-label">OPEN SOURCE / NEXUS SPRING OF CODE</span><strong>10<span>+</span></strong><h3>Merged pull requests</h3><p>Contributions across backend reliability, data consistency, dashboard experience and application stability.</p><span className="receipt-stamp">MERGED ↗</span></article></Reveal>
            <Reveal delay={90}><article className="receipt-card"><span className="receipt-label">PROJECT / 001</span><strong>01</strong><h3>RepoLens</h3><p>A repository intelligence tool exploring deterministic codebase maps, dependency relationships and grounded onboarding documentation.</p><a href="https://github.com/kunal-yelgate/repolens" target="_blank" rel="noreferrer">INSPECT THE REPO ↗</a></article></Reveal>
            <Reveal delay={160}><article className="receipt-card"><span className="receipt-label">RESEARCH / 002</span><strong>02</strong><h3>Privacy-first RAG</h3><p>An offline legal document retrieval research project focused on source-backed answers and matter-level access control.</p><a href="https://github.com/kunal-yelgate/Privacy-Preserving-RAG-Systems-for-Legal-Document-Retrieval" target="_blank" rel="noreferrer">READ THE RESEARCH ↗</a></article></Reveal>
          </div>
        </div>
      </section>

      <section id="services" className="editorial-section contribution-section">
        <div className="section-inner">
          <ChapterHeading number="06" eyebrow="06 / HOW I CAN CONTRIBUTE" title={<>Useful skills.<br /><em>Real teamwork.</em></>} description="The kinds of problems I am actively learning to solve and would love to work on with an engineering team." />
          <div className="contribution-list">
            <Reveal><article><span>01</span><div><h3>Build product interfaces</h3><p>Responsive frontends, accessible components and thoughtful interactions that make complex products easier to use.</p></div><b>↗</b></article></Reveal>
            <Reveal delay={70}><article><span>02</span><div><h3>Connect the full stack</h3><p>API integration, data modelling, authentication and application workflows across frontend and backend.</p></div><b>↗</b></article></Reveal>
            <Reveal delay={140}><article><span>03</span><div><h3>Explore applied AI</h3><p>Retrieval pipelines, LLM integrations and developer tools that make information more useful and explainable.</p></div><b>↗</b></article></Reveal>
            <Reveal delay={210}><article><span>04</span><div><h3>Contribute to a team</h3><p>Understand an existing codebase, work through reviews, debug carefully and ship improvements incrementally.</p></div><b>↗</b></article></Reveal>
          </div>
        </div>
      </section>

      <section className="closing-marquee">
        <div className="closing-marquee-track">
          {[0, 1, 2, 3].map((item) => <span key={item}>MAKE IT USEFUL <i>✳</i> MAKE IT REAL <i>✳</i> KEEP SHIPPING <i>✳</i></span>)}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-inner">
          <div className="contact-topline"><span>07 / THE NEXT CHAPTER</span><span>OPEN TO INTERNSHIPS · OPEN SOURCE · COLLABORATION</span></div>
          <Reveal>
            <h2>Have a good<br /><em>problem?</em></h2>
            <p>Let&apos;s talk about projects, internships, open-source work or ideas worth building.</p>
            <div className="contact-actions">
              <a href="https://www.linkedin.com/in/kunal-yelgate" target="_blank" rel="noreferrer" className="button-light">Connect on LinkedIn ↗</a>
              <a href="https://github.com/kunal-yelgate" target="_blank" rel="noreferrer" className="contact-secondary">Explore GitHub ↗</a>
            </div>
          </Reveal>
          <footer className="editorial-footer">
            <span>© 2026 KUNAL YELGATE</span>
            <span>BUILT WITH CURIOSITY · SHIPPED WITH INTENT</span>
            <a href="#home">BACK TO THE BEGINNING ↑</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
