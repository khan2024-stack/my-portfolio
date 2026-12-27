import type { Metadata } from "next";
import { breadcrumbJsonLd, pageMeta } from "@/app/portfolio-content/seo";
import JsonLd from "../_parts/JsonLd";
import { awards, education, experience } from "@/app/portfolio-content/site-content";
import { CtaEnd, PageHead, SecHead, SkillsGrid, Timeline } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Resume",
    description:
      "Experience and education: AI Voice Systems Engineer, E-Commerce Development Lead, full-stack developer since 2017. Master's in Computer Science, gold medalist.",
    path: "/resume",
  }),
};

/**
 * Resume, light design (2026-12-07): heading with the PDF download,
 * every role as a row (dates left, detail right), projects by year, education, awards,
 * skills, closing line.
 */
export default function P2Resume() {
  return (
    <div className="lx">
      <JsonLd data={breadcrumbJsonLd([{ name: "Resume", path: "/resume" }])} />
      <PageHead
        title="Since 2017,"
        grey="building without a break."
        lede="From a Peshawar bootcamp to online stores, business platforms and AI voice systems for clients in the UAE, UK and USA. Available for freelance projects."
        actions={[
          { label: "Download resume (PDF)", href: "/Muhammad-Sajjad-Resume.pdf", download: true },
          { label: "Contact me", href: "/contact", ghost: true },
        ]}
      />

      <section className="lx-start lx-wrap lx-after-ph" id="resume">
        <SecHead title="Experience" />
        <div className="lx-tile lx-xp">
          {experience.map((r) => (
            <div key={r.title + r.period} className="lx-xp__row">
              <div className="lx-xp__when"><b>{r.period}</b><span>{r.duration}</span></div>
              <div className="lx-xp__what">
                <h3>{r.title}</h3>
                <p className="lx-xp__org">{r.org}</p>
                <ul className="lx-check">{r.points.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}</ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <SecHead title="Projects by year" href="/work" cta="See the work" />
        <Timeline />
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <SecHead title="Education & awards" />
        <div className="lx-cells">
          {education.map((e) => (
            <div key={e.title}>
              <h3>{e.title}<em>{e.period}</em></h3>
              <p>{e.org}</p>
              <ul className="lx-check">{e.points.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}</ul>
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
