import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <main className="case-study"><header className="case-header"><Link className="brand" href="/#top">KY<span>/</span></Link><Link className="case-back" href="/#work">← Back to work</Link></header><section className="case-hero section-frame"><p className="eyebrow">CASE STUDY / {project.status}</p><h1>{project.name}</h1><p className="case-summary">{project.summary}</p><div className="case-actions"><a className="button" href={project.repository} target="_blank" rel="noreferrer">View repository ↗</a>{project.liveUrl && <a className="button button-secondary" href={project.liveUrl} target="_blank" rel="noreferrer">Open live project ↗</a>}</div></section><section className="case-content section-frame"><div className="case-facts"><p className="section-label"><span>01</span>Project overview</p><p className="case-meta">{project.type}<br />Status: {project.status}</p><div className="case-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div></div><div className="case-copy"><article><h2>Problem</h2><p>{project.problem}</p></article><article><h2>Solution</h2><p>{project.solution}</p></article><article><h2>Architecture</h2><p>{project.architecture}</p></article><article><h2>Technical decisions</h2><ul>{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></article></div></section><footer className="site-footer"><span>KUNAL YELGATE</span><Link href="/#work">More projects ↗</Link></footer></main>;
}
