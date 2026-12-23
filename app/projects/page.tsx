import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "../projects-data";
import { site } from "../site";

const description = `${site.nameJa}（${site.nameEn}）が参加したプロジェクト。${projects.map((p) => p.title).join("、")}。`;
const title = `Projects | ${site.nameJa} ${site.nameEn}`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title,
    description,
    url: "/projects",
    type: "website",
    siteName: site.name,
    locale: "ja_JP",
    images: ["/posters/shigure-hikari.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <main>
      <nav className="page-nav">
        <Link href="/#projects" className="label text-link">
          ← BACK
        </Link>
      </nav>

      <header className="detail-head">
        <h1>Projects</h1>
        <p className="label">
          {site.nameEn} / {site.role}
        </p>
      </header>

      {projects.map((project) => (
        <article key={project.title} className="project">
          <p className="label">{project.year}</p>
          <div className="project-body">
            <h2>{project.title}</h2>
            {project.facts.length > 0 && (
              <dl className="project-facts">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="label">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="detail-text">
              {project.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {project.video && (
              <video
                src={project.video.src}
                poster={project.video.poster}
                aria-label={project.video.label}
                width={1080}
                height={1080}
                preload="none"
                playsInline
                controls
              />
            )}
            {project.link && (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="label text-link"
              >
                {project.link.label}
              </a>
            )}
          </div>
        </article>
      ))}
    </main>
  );
}
