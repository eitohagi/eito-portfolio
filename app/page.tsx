import type { Metadata } from "next";
import Link from "next/link";
import LazyVideo from "./components/LazyVideo";
import OpeningJump from "./components/OpeningJump";
import PencilBirds from "./components/PencilBirds";
import { projects } from "./projects-data";
import { isDev, site } from "./site";
import { works } from "./works-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: ["萩栄斗ホームページ", site.nameJa, site.nameEn],
      url: `${site.url}/`,
      inLanguage: "ja",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.nameJa,
      alternateName: ["萩 栄斗", site.nameEn, "Eito Hagi"],
      url: `${site.url}/`,
      jobTitle: "アーティスト",
      description: site.statement,
      sameAs: [site.instagram],
    },
  ],
};

export default function Home() {
  return (
    <main className="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <OpeningJump targetId="works" />

      <section className="opening">
        {/* eslint-disable @next/next/no-img-element -- 加工済みの小さな装飾画像 */}
        <img
          className="eclipse"
          src="/images/eclipse.webp"
          alt=""
          width={1800}
          height={1800}
        />
        <PencilBirds />
        <img
          className="hand hand-left"
          src="/images/hand.webp"
          alt=""
          width={910}
          height={1458}
        />
        <img
          className="hand hand-right"
          src="/images/hand.webp"
          alt=""
          width={910}
          height={1458}
        />
        {/* eslint-enable @next/next/no-img-element */}
        <h1>{site.nameJa}</h1>
        <div className="opening-about">
          <p className="opening-statement">{site.statement}</p>
          <p className="label">
            {site.nameEn} / {site.role}
          </p>
        </div>
        <a href="#works" className="label opening-scroll">
          ↓ SCROLL
        </a>
      </section>

      <div className="after-opening" id="works">
        <section className="section">
          <header className="section-head">
            <h2 className="label">SELECTED WORKS</h2>
            <p className="label">2026</p>
          </header>

          <div className="works">
            {works.map((work) => (
              <Link
                key={work.slug}
                href={`/works/${work.slug}`}
                className={work.tile ? `work work-${work.tile}` : "work"}
              >
                {work.preview ? (
                  <LazyVideo src={work.preview} poster={work.poster} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- 軽量化済み
                  <img
                    src={work.poster}
                    alt=""
                    {...work.imageSize}
                    loading="lazy"
                  />
                )}
                <h3>{work.title}</h3>
              </Link>
            ))}

            {isDev &&
              Array.from({ length: Math.max(0, 16 - works.length) }, (_, i) => (
                <div key={i} className="work work-dummy">
                  <h3>仮の作品</h3>
                </div>
              ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <header className="section-head">
            <h2 className="label">PROJECTS</h2>
            <Link href="/projects" className="label text-link">
              詳しく見る →
            </Link>
          </header>
          <ul>
            {projects.map((project) => (
              <li key={project.title}>
                <Link href="/projects" className="text-link">
                  {project.title}
                </Link>
                <span className="label">{project.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section spirit">
          <h2 className="label">精神</h2>
          <p className="spirit-text">{site.spirit}</p>
        </section>

        <footer className="section closing">
          <p className="closing-text">
            LET&apos;S MAKE
            <br />
            EVOLUTION.
          </p>
          <div className="closing-links label">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              INSTAGRAM ↗
            </a>
            <a href={`mailto:${site.email}`} className="text-link">
              EMAIL ↗
            </a>
          </div>
          <div className="closing-notes label">
            <p>© 2026 {site.nameEn}</p>
            <p>手・日食の画像：Canva素材</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
