import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PERSON_ID, pageMeta } from "@/app/portfolio-content/seo";
import { SITE_URL } from "@/app/portfolio-content/site-url";
import exhibition from "@/assets/exhibition-2019.jpg";
import { about, awards, contact, education, identity } from "@/app/portfolio-content/site-content";
import { CtaEnd, ICON, PageHead, SecHead, SkillsGrid, StatsBar, Svg } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "About",
    description:
      "Muhammad Sajjad — full-stack and AI engineer in production since 2017. Gold medalist, A1 in Computer Science; led e-commerce for a UAE company, built an AI voice agent for a company in Abu Dhabi, automates a US Shopify store.",
    path: "/about",
  }),
};

/* Quick facts: the same values the old About block showed, minus the
   personal phone line (WhatsApp is the public number). */
const FACTS = [
  { label: "Based in", value: identity.location },
  { label: "Works", value: "Remote, for clients in the UAE, UK and USA" },
  { label: "Languages", value: about.facts.find((f) => f.label === "Languages")?.value ?? "" },
  { label: "Freelance", value: "Available for freelance projects" },
  { label: "Email", value: contact.inbox, href: `mailto:${contact.inbox}` },
];

const AWARD_ICONS = [ICON.medal, ICON.trophy];
const EDU_ICONS = [ICON.grade, ICON.grade, ICON.code, ICON.code];

/**
 * About, light design (2026-12-07): heading with the exhibition photo,
 * the figures bar, the full story beside quick facts, education and
 * recognition, skills, closing line.
 */
export default function P2About() {
  return (
    <div className="lx">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: `${SITE_URL}/about`,
            mainEntity: { "@id": PERSON_ID },
          }),
        }}
      />
      <PageHead
        eb="About"
        title="One engineer,"
        grey="end to end."
        lede="Full-stack engineer based in Peshawar, shipping production software since 2017. I build online stores, AI voice agents and the automation behind them for clients in the UAE, UK and USA."
        actions={[
          { label: "Start a project", href: "/contact" },
          { label: "View resume", href: "/resume", ghost: true },
        ]}
        aside={
          <figure className="lx-photo">
            <Image src={exhibition} alt="Certificate presentation at a project exhibition, 12 November 2019" placeholder="blur" priority sizes="(max-width: 1000px) 100vw, 560px" />
            <figcaption><b>1st position</b><span>University of Qurtuba project exhibition · 12 November 2019</span></figcaption>
          </figure>
        }
      />
      <section className="lx-wrap lx-after-ph">
        <StatsBar extra={{ value: "Gold", label: "Gold medalist", sub: "Master’s in Computer Science" }} />
      </section>

      <section className="lx-sec lx-wrap">
        <SecHead eb="My story" title="From a Peshawar bootcamp to AI voice agents" text="How the work grew, year by year." />
        <div className="lx-tile lx-story">
          <div className="lx-story__txt">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "is-lead" : undefined} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          <aside className="lx-story__facts">
            <h3>Quick facts</h3>
            <dl className="lx-rows">
              {FACTS.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.href ? <a href={f.href}>{f.value}</a> : f.value}</dd></div>
              ))}
            </dl>
            <Link className="lx-btn" href="/contact">Get in touch</Link>
          </aside>
        </div>
      </section>

      <section className="lx-sec lx-wrap">
        <SecHead eb="Education & recognition" title="The record behind the work" href="/resume" cta="Full resume" />
        <div className="lx-two">
          <div className="lx-tile lx-list">
            <h3>Recognition</h3>
            {awards.map((a, i) => (
              <div key={a.title} className="lx-rw">
                <span className="lx-ic"><Svg d={AWARD_ICONS[i % 2]} /></span>
                <div><b>{a.title}</b><span>{a.detail}</span></div>
              </div>
            ))}
          </div>
          <div className="lx-tile lx-list">
            <h3>Education</h3>
            {education.map((e, i) => (
              <div key={e.title} className="lx-rw">
                <span className="lx-ic"><Svg d={EDU_ICONS[i % 4]} /></span>
                <div><b>{e.title}</b><span>{e.org}</span><small className="lx-rw__when">{e.period}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-sec lx-wrap">
        <SecHead eb="Skills" title="What I work with" text="The main tools I work with across web, AI and cloud." />
        <SkillsGrid />
      </section>

      <CtaEnd />
    </div>
  );
}
