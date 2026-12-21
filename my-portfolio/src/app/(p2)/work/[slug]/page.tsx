import type { CSSProperties } from "react";
import type { Metadata } from "next";
/* Fonts are kept in the project, so dev and builds never depend on Google (2026-12-12). */
import localFont from "next/font/local";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { contact } from "@/app/portfolio-content/site-content";
import { projectPages } from "@/app/portfolio-content/project-pages";
import { PERSON_ID, breadcrumbJsonLd, pageMeta } from "@/app/portfolio-content/seo";
import { SITE_URL } from "@/app/portfolio-content/site-url";
import { ICON, Svg } from "../../_parts/light/kit";
import SampleCall from "../../_parts/light/SampleCall";
import ScreenScroll from "../../_parts/light/ScreenScroll";
import zushapScroll from "@/assets/builds/scroll/zushap.webp";
import vinwearScroll from "@/assets/builds/scroll/vinwear.webp";
import madleenScroll from "@/assets/builds/scroll/madleen.webp";
import fenzacciScroll from "@/assets/builds/scroll/fenzacci.webp";
import "./project-page.css";

/* These pages carry the look of the selling images, not the site's own
   headings, so each project reads as its own piece of work. */
const display = localFont({ src: "../../../../assets/fonts/bricolage-grotesque.woff2", variable: "--pj-display", weight: "500 700", display: "swap" });
const serif = localFont({ src: "../../../../assets/fonts/instrument-serif-italic.woff2", variable: "--pj-serif", weight: "400", style: "italic", display: "swap" });

/* Closing card on every project page (the "next project" link was removed,
   owner, 2026-12-14). Same promises as the process steps on Services. */
const NEXT_STEPS = [
  { icon: ICON.chat, title: "We talk", text: "What you need, and what you already have." },
  { icon: ICON.pen, title: "You get a plan", text: "A clear scope and a fixed timeline before any code." },
  { icon: ICON.layout, title: "You see it grow", text: "Weekly updates you can open and click." },
  { icon: ICON.rocket, title: "We launch", text: "With support while everything settles." },
];

/* Home page of each store, scrolling inside a screen. Madleen and Fenzacci use their tablet screens. */
const SCROLL = {
  zushap: { image: zushapScroll, device: "monitor" },
  vinwear: { image: vinwearScroll, device: "monitor" },
  madleen: { image: madleenScroll, device: "tablet" },
  fenzacci: { image: fenzacciScroll, device: "tablet" },
} as const;

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectPages.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name}: ${p.label}`,
    description: `${p.line} ${p.summary}`,
    path: `/work/${p.slug}`,
    image: p.images.hero, // the project's own picture when the page is shared
  });
}

/* Tells search engines what this page is (a piece of work by this person)
   and where it sits in the site (Home › Work › project). */
function projectJsonLd(p: (typeof projectPages)[number]) {
  return [
    breadcrumbJsonLd([
      { name: "Work", path: "/work" },
      { name: p.name, path: `/work/${p.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: `${p.name}: ${p.label}`,
      headline: p.line,
      description: p.summary,
      url: `${SITE_URL}/work/${p.slug}`,
      image: `${SITE_URL}${p.images.hero.src}`,
      creator: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
    },
  ];
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projectPages.find((x) => x.slug === slug);
  if (!p) notFound();
  const c = p.colors;
  const look = slug in SCROLL ? SCROLL[slug as keyof typeof SCROLL] : null;

  const whatsapp = `https://wa.me/${contact.whatsapp.digits}?text=${encodeURIComponent(
    `Hi Sajjad, I saw ${p.name} on your portfolio and would like to talk about a project.`,
  )}`;

  const style = {
    "--pj-hero": c.hero,
    "--pj-on-hero": c.onHero,
    "--pj-hero-accent": c.heroAccent,
    "--pj-page": c.page,
    "--pj-ink": c.ink,
    "--pj-key": c.key,
    "--pj-band": c.band,
    "--pj-on-band": c.onBand,
  } as CSSProperties;

  const sizes = "(max-width: 760px) 100vw, 1500px";
  const alt = p.heroAlt;
  /* Phones get their own cut of the opening picture, with bigger devices. */
  const { props: top } = getImageProps({ src: p.images.top, alt, sizes, priority: true });
  const { props: topM } = getImageProps({ src: p.images.topM, alt, sizes, priority: true });

  return (
    <article className={`pj pjc ${display.variable} ${serif.variable}`} style={style}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(p)) }}
      />

      <div className="pjc-stage">
        <Link className="pj-back" href="/work">
          <span aria-hidden="true">&#8592;</span> All work
        </Link>
        <picture>
          <source media="(max-width: 760px)" srcSet={topM.srcSet} sizes="100vw" width={topM.width} height={topM.height} />
          <img {...top} alt={alt} />
        </picture>
      </div>

      <header className="pjc-top">
        <div>
          <h1>{p.name}</h1>
          <p className="pjc-line">{p.line}</p>
        </div>
        <div className="pjc-top__r">
          <p>{p.summary}</p>
          <div className="pjc-acts">
            <a className="pj-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
              Talk to us <span aria-hidden="true">&#8599;</span>
            </a>
            {p.site ? (
              <a className="pj-btn pj-btn--ghost" href={p.site.href} target="_blank" rel="noopener noreferrer">
                {p.site.label} <span aria-hidden="true">&#8599;</span>
              </a>
            ) : null}
          </div>
          {p.notice ? <p className="pjc-note">{p.notice}</p> : null}
        </div>
      </header>

      <dl className="pjc-facts">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      {slug === "sara" ? <SampleCall /> : null}
      {look ? <ScreenScroll image={look.image} name={p.name} device={look.device} /> : null}

      <div className="pjc-views">
        {(["desktop", "tablet", "phone"] as const).map((k) => {
          const v = p.views[k];
          return (
            <section className={`pjc-view pjc-view--${k}`} key={k}>
              <Image
                src={v.image}
                alt={v.alt}
                placeholder="blur"
                sizes={k === "desktop" ? "(max-width: 1240px) 100vw, 1200px" : "(max-width: 760px) 100vw, 600px"}
              />
              <div>
                <h2>
                  {v.title} <em>{v.grey}</em>
                </h2>
                <p>{v.text}</p>
              </div>
            </section>
          );
        })}
      </div>

      <section className="pjc-also">
        <h2>
          Main <em>features</em>
        </h2>
        <ul>
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <dl>
          {p.details.map((d) => (
            <div key={d.label}>
              <dt>{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="pjc-end">
        <section className="pjc-talk">
          <h2>{p.price?.headline ?? "Talk to us"}</h2>
          {p.price?.sub && p.price.sub !== p.cta ? <p>{p.price.sub}</p> : null}
          <p>{p.cta}</p>
          <a className="pj-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp <span aria-hidden="true">&#8599;</span>
          </a>
          {p.price?.small ? <small>{p.price.small}</small> : null}
        </section>
        <section className="pjc-steps">
          <h2>What happens next</h2>
          <ul>
            {NEXT_STEPS.map((s) => (
              <li key={s.title}>
                <span className="pjc-steps__ic"><Svg d={s.icon} size={18} /></span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
