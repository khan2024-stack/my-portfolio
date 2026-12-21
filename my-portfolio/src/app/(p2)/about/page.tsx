import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PERSON_ID, pageMeta } from "@/app/portfolio-content/seo";
import { SITE_URL } from "@/app/portfolio-content/site-url";
import exhibition from "@/assets/exhibition-2019.jpg";
import { about, awards, contact, education, identity } from "@/app/portfolio-content/site-content";
import { CtaEnd, PageHead, SecHead, SkillsGrid, StatsBar } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "About",
    description:
      "Muhammad Sajjad — full-stack and AI engineer, building software since 2017. Gold medalist, A1 in Computer Science; led e-commerce for a UAE company, built an AI voice agent for a company in Abu Dhabi, automates a US Shopify store.",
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
        title="One engineer,"
        grey="end to end."
        lede="Full-stack engineer based in Peshawar, building software since 2017. I build online stores, AI voice agents and the automation behind them for clients in the UAE, UK and USA."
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
      <section className="lx-start lx-wrap lx-after-ph">
        <StatsBar extra={{ value: "Gold", label: "Gold medalist", sub: "Master’s in Computer Science" }} />
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <SecHead title="My story" />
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

      <section className="lx-sec lx-start lx-wrap">
        <SecHead title="Education" href="/resume" cta="Full resume" />
        <div className="lx-cells">
          {education.map((e) => (
            <div key={e.title}>
              <h3>{e.title}<em>{e.period}</em></h3>
              <p>{e.org}</p>
            </div>
          ))}
          {awards.map((a) => (
            <div key={a.title}>
              <h3>{a.title}<em>Award</em></h3>
              <p>{a.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <SecHead title="Skills" />
        <SkillsGrid />
      </section>

      <CtaEnd />
    </div>
  );
}
