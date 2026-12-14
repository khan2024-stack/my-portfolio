import type { Metadata } from "next";
import { pageMeta } from "@/app/portfolio-content/seo";
import { awards, education, experience } from "@/app/portfolio-content/site-content";
import { CtaEnd, ICON, PageHead, SecHead, SkillsGrid, Svg } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Resume",
    description:
      "Experience and education: AI Voice Systems Engineer, E-Commerce Development Lead, full-stack developer since 2017. Master's in Computer Science, gold medalist.",
    path: "/resume",
  }),
};

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];

/**
 * Resume, light design (2026-12-07): heading with the PDF download,
 * every role as a row (dates left, detail right), education, awards,
 * skills, closing line.
 */
export default function P2Resume() {
  return (
    <div className="lx">
      <PageHead
        eb="Resume"
        title="Since 2017,"
        grey={`${WORDS[experience.length] ?? experience.length} roles, one straight line.`}
        lede="From a Peshawar bootcamp to production AI voice systems. Available for freelance projects."
        actions={[
          { label: "Download resume (PDF)", href: "/Muhammad-Sajjad-Resume.pdf", download: true },
          { label: "Contact me", href: "/contact", ghost: true },
        ]}
      />

      <section className="lx-wrap lx-after-ph" id="resume">
        <SecHead eb="Experience" title="Where I’ve worked" />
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

      <section className="lx-sec lx-wrap">
        <SecHead eb="Education" title="Study and training" />
        <div className="lx-two">
          {education.map((e) => (
            <div key={e.title} className="lx-tile lx-edu">
              <div className="lx-edu__top"><span className="lx-ic"><Svg d={ICON.grade} /></span><em>{e.period}</em></div>
              <h3>{e.title}</h3>
              <p className="lx-xp__org">{e.org}</p>
              <ul className="lx-check">{e.points.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}</ul>
            </div>
          ))}
        </div>
        <div className="lx-two lx-awards">
          {awards.map((a, i) => (
            <div key={a.title} className="lx-tile lx-rw lx-rw--tile">
              <span className="lx-ic"><Svg d={i ? ICON.trophy : ICON.medal} /></span>
              <div><b>{a.title}</b><span>{a.detail}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-wrap">
        <SecHead eb="Skills" title="What I work with" />
        <SkillsGrid />
      </section>

      <CtaEnd />
    </div>
  );
}
