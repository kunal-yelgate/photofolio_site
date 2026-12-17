import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  return <div className="project-list">{projects.map((project, index) => <Link className="project-row" href={`/projects/${project.slug}`} key={project.slug}><span className="project-index">0{index + 1}</span><div className="project-details"><p className="project-type">{project.type} <span>· {project.status}</span></p><h3>{project.name}</h3><p className="project-summary">{project.summary}</p><div className="project-tags">{project.stack.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}</div></div><span className="project-arrow" aria-hidden="true">↗</span></Link>)}</div>;
}
