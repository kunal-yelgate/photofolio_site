import Link from "next/link";
import type { Project, ProjectPreview as ProjectPreviewKind } from "@/data/projects";

const previewContent: Record<ProjectPreviewKind, { label: string; heading: string; accent: string }> = {
  repository: { label: "REPOSITORY OVERVIEW", heading: "Understand any codebase.", accent: "#b9a2ff" },
  resume: { label: "CANDIDATE INSIGHTS", heading: "Your next step, made clear.", accent: "#a7e5cd" },
  legal: { label: "LOCAL LEGAL RESEARCH", heading: "Answers grounded in evidence.", accent: "#d9bd8f" },
  recruitment: { label: "RECRUITMENT CHECK", heading: "Know what to verify.", accent: "#f0a27d" },
};

function ProjectPreview({ kind, name }: { kind: ProjectPreviewKind; name: string }) {
  const content = previewContent[kind];

  return (
    <svg className="project-preview-art" viewBox="0 0 960 560" role="img" aria-label={`${name} interface preview`}>
      <rect width="960" height="560" fill="#101112" />
      <path d="M0 43.5h960" stroke="#ffffff1c" />
      <circle cx="23" cy="21" r="5" fill="#ff746d" />
      <circle cx="42" cy="21" r="5" fill="#e2bb70" />
      <circle cx="61" cy="21" r="5" fill="#83c99c" />
      <rect x="370" y="12" width="220" height="18" rx="9" fill="#ffffff0b" />
      <text x="480" y="24" fill="#878787" textAnchor="middle" fontSize="9" fontFamily="monospace">{name}</text>
      <rect x="0" y="44" width="176" height="516" fill="#141516" />
      <path d="M176 44v516" stroke="#ffffff1c" />
      <rect x="18" y="66" width="24" height="24" rx="7" fill={content.accent} />
      <path d="M25 78h10m-5-5v10" stroke="#111" strokeWidth="1.5" />
      <text x="51" y="82" fill="#eee" fontSize="12" fontWeight="600" fontFamily="Arial, sans-serif">{name}</text>
      <text x="19" y="125" fill="#777" fontSize="8" letterSpacing="1.3" fontFamily="monospace">WORKSPACE</text>
      <rect x="12" y="139" width="152" height="31" rx="5" fill="#ffffff0c" />
      <circle cx="29" cy="154" r="4" fill={content.accent} />
      <text x="41" y="157" fill="#dedede" fontSize="10" fontFamily="Arial, sans-serif">Overview</text>
      <circle cx="29" cy="192" r="4" fill="#555" />
      <text x="41" y="195" fill="#8a8a8a" fontSize="10" fontFamily="Arial, sans-serif">{kind === "repository" ? "Architecture" : kind === "resume" ? "My analysis" : kind === "legal" ? "Documents" : "Checks"}</text>
      <circle cx="29" cy="229" r="4" fill="#555" />
      <text x="41" y="232" fill="#8a8a8a" fontSize="10" fontFamily="Arial, sans-serif">{kind === "repository" ? "Dependencies" : kind === "resume" ? "Learning plan" : kind === "legal" ? "Research" : "Evidence"}</text>
      <rect x="20" y="506" width="28" height="28" rx="14" fill="#292a2b" />
      <text x="34" y="524" fill="#ccc" textAnchor="middle" fontSize="9" fontFamily="Arial, sans-serif">KY</text>
      <text x="57" y="517" fill="#ddd" fontSize="9" fontFamily="Arial, sans-serif">Personal workspace</text>
      <text x="57" y="530" fill="#777" fontSize="8" fontFamily="Arial, sans-serif">Local project</text>
      <text x="205" y="83" fill="#777" fontSize="9" letterSpacing="1.5" fontFamily="monospace">{content.label}</text>
      <text x="205" y="117" fill="#f3f1ec" fontSize="23" fontFamily="Arial, sans-serif">{content.heading}</text>
      <rect x="205" y="139" width="710" height="1" fill="#ffffff1c" />
      {kind === "repository" && (
        <>
          <rect x="205" y="161" width="443" height="180" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="225" y="187" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Repository map</text>
          <text x="225" y="207" fill="#777" fontSize="8" fontFamily="monospace">PROJECT STRUCTURE</text>
          {["src / api", "src / services", "src / database", "tests / unit"].map((item, index) => (
            <g key={item}>
              <circle cx="234" cy={230 + index * 25} r="3" fill={index === 0 ? content.accent : "#666"} />
              <text x="246" y={233 + index * 25} fill={index === 0 ? "#ddd" : "#999"} fontSize="9" fontFamily="monospace">{item}</text>
              <rect x="400" y={226 + index * 25} width={90 + (index % 2) * 55} height="5" rx="2.5" fill="#ffffff18" />
            </g>
          ))}
          <rect x="665" y="161" width="250" height="180" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="684" y="187" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Getting started</text>
          <circle cx="693" cy="215" r="9" fill="#b9a2ff22" /><text x="693" y="218" fill={content.accent} textAnchor="middle" fontSize="8" fontFamily="monospace">1</text>
          <rect x="710" y="211" width="157" height="6" rx="3" fill="#ffffff24" />
          <circle cx="693" cy="244" r="9" fill="#ffffff0c" /><text x="693" y="247" fill="#aaa" textAnchor="middle" fontSize="8" fontFamily="monospace">2</text>
          <rect x="710" y="240" width="126" height="6" rx="3" fill="#ffffff18" />
          <circle cx="693" cy="273" r="9" fill="#ffffff0c" /><text x="693" y="276" fill="#aaa" textAnchor="middle" fontSize="8" fontFamily="monospace">3</text>
          <rect x="710" y="269" width="145" height="6" rx="3" fill="#ffffff18" />
          <rect x="205" y="359" width="710" height="153" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="225" y="386" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Analysis summary</text>
          <rect x="225" y="405" width="295" height="7" rx="3.5" fill="#ffffff24" />
          <rect x="225" y="423" width="435" height="6" rx="3" fill="#ffffff12" />
          <rect x="225" y="438" width="380" height="6" rx="3" fill="#ffffff12" />
          <rect x="225" y="469" width="138" height="24" rx="4" fill="#b9a2ff22" />
          <text x="294" y="485" fill={content.accent} textAnchor="middle" fontSize="8" fontFamily="monospace">VIEW REPORT</text>
          <rect x="690" y="402" width="200" height="91" rx="6" fill="#111213" />
          <path d="M711 469l31-27 25 13 27-35 22 17 42-29" fill="none" stroke={content.accent} strokeWidth="2" />
        </>
      )}
      {kind === "resume" && (
        <>
          <rect x="205" y="161" width="430" height="208" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="226" y="190" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Resume match</text>
          <text x="226" y="211" fill="#777" fontSize="8" fontFamily="monospace">TARGET ROLE · SOFTWARE ENGINEER</text>
          <circle cx="286" cy="284" r="48" fill="none" stroke="#ffffff12" strokeWidth="9" />
          <circle cx="286" cy="284" r="48" fill="none" stroke={content.accent} strokeWidth="9" strokeDasharray="230 302" strokeLinecap="round" transform="rotate(-90 286 284)" />
          <text x="286" y="282" fill="#f3f1ec" textAnchor="middle" fontSize="22" fontFamily="Arial, sans-serif">76</text>
          <text x="286" y="299" fill="#888" textAnchor="middle" fontSize="8" fontFamily="monospace">MATCH</text>
          <text x="365" y="259" fill="#ddd" fontSize="9" fontFamily="Arial, sans-serif">Strong skills</text>
          <rect x="365" y="269" width="220" height="5" rx="2.5" fill="#ffffff12" /><rect x="365" y="269" width="176" height="5" rx="2.5" fill={content.accent} />
          <text x="365" y="296" fill="#ddd" fontSize="9" fontFamily="Arial, sans-serif">Role alignment</text>
          <rect x="365" y="306" width="220" height="5" rx="2.5" fill="#ffffff12" /><rect x="365" y="306" width="145" height="5" rx="2.5" fill={content.accent} />
          <rect x="651" y="161" width="264" height="208" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="672" y="190" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Key strengths</text>
          {["Python", "API design", "Data modeling"].map((item, index) => (
            <g key={item}>
              <rect x="672" y={211 + index * 34} width="12" height="12" rx="6" fill="#a7e5cd25" />
              <path d={`M675 ${217 + index * 34}l2 2 4-5`} fill="none" stroke={content.accent} strokeWidth="1.2" />
              <text x="693" y={221 + index * 34} fill="#bdbdbd" fontSize="9" fontFamily="Arial, sans-serif">{item}</text>
            </g>
          ))}
          <rect x="205" y="387" width="710" height="125" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="226" y="414" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Suggested next steps</text>
          <rect x="226" y="433" width="9" height="9" rx="2" fill={content.accent} /><rect x="245" y="435" width="244" height="5" rx="2.5" fill="#ffffff20" />
          <rect x="226" y="456" width="9" height="9" rx="2" fill="#ffffff2a" /><rect x="245" y="458" width="320" height="5" rx="2.5" fill="#ffffff16" />
          <rect x="226" y="479" width="9" height="9" rx="2" fill="#ffffff2a" /><rect x="245" y="481" width="277" height="5" rx="2.5" fill="#ffffff16" />
        </>
      )}
      {kind === "legal" && (
        <>
          <rect x="205" y="161" width="710" height="52" rx="7" fill="#17191a" stroke="#ffffff1c" />
          <circle cx="229" cy="187" r="6" fill="none" stroke="#888" strokeWidth="1.5" /><path d="m233 191 5 5" stroke="#888" strokeWidth="1.5" />
          <text x="248" y="190" fill="#aaa" fontSize="9" fontFamily="Arial, sans-serif">Search within authorized case documents...</text>
          <rect x="820" y="173" width="78" height="27" rx="4" fill="#d9bd8f" /><text x="859" y="190" fill="#191714" textAnchor="middle" fontSize="8" fontFamily="monospace">SEARCH</text>
          <rect x="205" y="230" width="426" height="282" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="226" y="258" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Answer with sources</text>
          <rect x="226" y="278" width="365" height="6" rx="3" fill="#ffffff25" />
          <rect x="226" y="295" width="344" height="6" rx="3" fill="#ffffff17" />
          <rect x="226" y="312" width="380" height="6" rx="3" fill="#ffffff17" />
          <rect x="226" y="341" width="382" height="75" rx="5" fill="#d9bd8f10" stroke="#d9bd8f38" />
          <text x="241" y="362" fill={content.accent} fontSize="8" fontFamily="monospace">CITATION 01 · AUTHORIZED SOURCE</text>
          <rect x="241" y="375" width="340" height="5" rx="2.5" fill="#ffffff24" />
          <rect x="241" y="390" width="291" height="5" rx="2.5" fill="#ffffff15" />
          <rect x="226" y="432" width="382" height="59" rx="5" fill="#ffffff05" stroke="#ffffff12" />
          <text x="241" y="452" fill="#bbb" fontSize="8" fontFamily="monospace">CITATION 02 · DOCUMENT 04</text>
          <rect x="241" y="464" width="277" height="5" rx="2.5" fill="#ffffff19" />
          <rect x="649" y="230" width="266" height="282" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="670" y="258" fill="#ddd" fontSize="11" fontFamily="Arial, sans-serif">Evidence used</text>
          <rect x="670" y="276" width="224" height="68" rx="5" fill="#111213" />
          <path d="M687 293h21l7 7v25h-28z" fill="#d9bd8f25" stroke="#d9bd8f65" /><path d="M708 293v8h7" fill="none" stroke="#d9bd8f65" />
          <text x="728" y="304" fill="#ccc" fontSize="8" fontFamily="Arial, sans-serif">Case document.pdf</text>
          <text x="728" y="319" fill="#777" fontSize="7" fontFamily="monospace">PAGE 12 · LOCAL</text>
          <rect x="670" y="355" width="224" height="68" rx="5" fill="#111213" />
          <path d="M687 372h21l7 7v25h-28z" fill="#d9bd8f25" stroke="#d9bd8f65" /><path d="M708 372v8h7" fill="none" stroke="#d9bd8f65" />
          <text x="728" y="383" fill="#ccc" fontSize="8" fontFamily="Arial, sans-serif">Matter notes.docx</text>
          <text x="728" y="398" fill="#777" fontSize="7" fontFamily="monospace">PAGE 03 · LOCAL</text>
          <text x="670" y="455" fill={content.accent} fontSize="8" fontFamily="monospace">● PRIVATE WORKSPACE</text>
          <text x="670" y="474" fill="#777" fontSize="8" fontFamily="Arial, sans-serif">No unsupported answer returned.</text>
        </>
      )}
      {kind === "recruitment" && (
        <>
          <rect x="205" y="161" width="710" height="66" rx="7" fill="#17191a" stroke="#ffffff1c" />
          <text x="225" y="185" fill="#888" fontSize="8" fontFamily="monospace">JOB POSTING OR RECRUITER MESSAGE</text>
          <rect x="225" y="198" width="470" height="6" rx="3" fill="#ffffff25" />
          <rect x="225" y="211" width="383" height="5" rx="2.5" fill="#ffffff13" />
          <rect x="205" y="244" width="216" height="207" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="225" y="271" fill="#ddd" fontSize="10" fontFamily="Arial, sans-serif">Risk indicators</text>
          <circle cx="313" cy="350" r="48" fill="none" stroke="#ffffff12" strokeWidth="9" />
          <circle cx="313" cy="350" r="48" fill="none" stroke={content.accent} strokeWidth="9" strokeDasharray="115 302" strokeLinecap="round" transform="rotate(-90 313 350)" />
          <text x="313" y="347" fill="#f3f1ec" textAnchor="middle" fontSize="21" fontFamily="Arial, sans-serif">38</text>
          <text x="313" y="364" fill="#888" textAnchor="middle" fontSize="7" fontFamily="monospace">REVIEW</text>
          <text x="225" y="424" fill="#858585" fontSize="8" fontFamily="Arial, sans-serif">Heuristic signal · not a verdict</text>
          <rect x="439" y="244" width="476" height="207" rx="8" fill="#17191a" stroke="#ffffff1c" />
          <text x="460" y="271" fill="#ddd" fontSize="10" fontFamily="Arial, sans-serif">Public evidence</text>
          {["Company domain", "Recruiter profile", "Role details"].map((item, index) => (
            <g key={item}>
              <rect x="460" y={288 + index * 46} width="434" height="34" rx="5" fill="#111213" />
              <circle cx="478" cy={305 + index * 46} r="5" fill={index === 0 ? content.accent : "#686868"} />
              <text x="493" y={308 + index * 46} fill="#c4c4c4" fontSize="8" fontFamily="Arial, sans-serif">{item}</text>
              <text x="866" y={308 + index * 46} fill={index === 0 ? content.accent : "#888"} textAnchor="end" fontSize="7" fontFamily="monospace">{index === 0 ? "FOUND" : "REVIEW"}</text>
            </g>
          ))}
          <rect x="205" y="469" width="710" height="43" rx="6" fill="#f0a27d10" stroke="#f0a27d36" />
          <text x="225" y="495" fill={content.accent} fontSize="8" fontFamily="monospace">CHECK THE EVIDENCE BEFORE SHARING PERSONAL INFORMATION.</text>
        </>
      )}
    </svg>
  );
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <div className="project-stack">
      {projects.map((project, index) => (
        <article
          className="project-card"
          key={project.slug}
          style={{
            zIndex: index + 1,
            top: `calc(5rem + ${index * 1.1}rem)`,
            transform: `scale(${Math.min(1, 0.93 + index * 0.02)})`,
          }}
        >
          <Link className="project-preview-link" href={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}>
            <ProjectPreview kind={project.preview} name={project.name} />
            <span className="project-preview-number">0{index + 1} / 0{projects.length}</span>
            <span className="project-preview-open" aria-hidden="true">VIEW</span>
          </Link>
          <div className="project-card-content">
            <div className="project-card-heading">
              <div>
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
              </div>
              <span className={`project-status project-status-${project.status}`}>{project.status}</span>
            </div>
            <p className="project-card-summary">{project.summary}</p>
            <div className="project-card-tags" aria-label="Technologies used">
              {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <div className="project-card-actions">
              <div className="project-external-links">
                <a className="project-action-button" href={project.repository} target="_blank" rel="noreferrer">Source code</a>
                {project.liveUrl && <a className="project-action-button project-action-live" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo</a>}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
