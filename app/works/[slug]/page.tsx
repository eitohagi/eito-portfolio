import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "../../site";
import { works } from "../../works-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};

  const title = `${work.title} | ${site.nameJa} ${site.nameEn}`;
  const description = `${site.nameJa}（${site.nameEn}）の作品「${work.title}」。${work.text[0] ?? ""}`;
  const url = `/works/${slug}`;

  return {
    title: work.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: site.name,
      locale: "ja_JP",
      images: [work.poster],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [work.poster],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const index = works.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const work = works[index];
  const next = works[(index + 1) % works.length];

  return (
    <main>
      <nav className="page-nav">
        <Link href="/#works" className="label text-link">
          ← BACK
        </Link>
      </nav>

      <header className="detail-head">
        <h1>{work.title}</h1>
        <p className="label">
          {site.nameEn} / {site.role}
        </p>
      </header>

      {work.video ? (
        <video
          className="detail-video"
          src={work.video}
          poster={work.poster}
          autoPlay
          muted
          loop
          playsInline
          controls
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- 軽量化済み
        <img
          className="detail-image"
          src={work.poster}
          alt={`${site.nameJa}の作品「${work.title}」`}
          {...work.imageSize}
        />
      )}

      <section className="section detail-body">
        <dl>
          {work.year && (
            <>
              <dt className="label">YEAR</dt>
              <dd>{work.year}</dd>
            </>
          )}
          <dt className="label">CREATOR</dt>
          <dd>萩 栄斗 / Hagi Eito</dd>
        </dl>
        <div className="detail-text">
          {work.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <nav className="page-nav detail-next">
        <Link href="/#works" className="label text-link">
          作品一覧
        </Link>
        <Link href={`/works/${next.slug}`} className="text-link">
          次の作品　{next.title} →
        </Link>
      </nav>
    </main>
  );
}
