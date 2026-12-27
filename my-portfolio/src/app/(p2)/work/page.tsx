import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbJsonLd, itemListJsonLd, pageMeta } from "@/app/portfolio-content/seo";
import JsonLd from "../_parts/JsonLd";
import { earlierWork, projects } from "@/app/portfolio-content/site-content";
import { STAGE, Chips, CtaEnd, FaqList, PageHead, SecHead, Shot } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Work",
    description:
      "Selected projects: online stores, an AI voice agent and business websites, each with its own page.",
    path: "/work",
  }),
};

/**
 * Work, light design (2026-12-07): heading, every project as a card
 * that opens its own page, earlier work, FAQs, closing line.
 */
export default function P2Work() {
  return (
    <div className="lx">
      <JsonLd data={[breadcrumbJsonLd([{ name: "Work", path: "/work" }]), itemListJsonLd("Projects", projects.flatMap((p) => (p.href ? [{ name: p.title, path: p.href }] : [])))]} />
      <PageHead
        title="Real builds,"
        grey="ready to look through."
        lede={`${projects.length} projects: online stores, an AI voice agent and business websites. Open any of them to see it on every screen.`}
        actions={[{ label: "Start a project", href: "/contact" }]}
      />

      <section className="lx-wrap lx-after-ph" id="work">
        <h2 className="lx-vh">Projects</h2>
        <div className="lx-wg">
          {projects.map((w, i) => (
            <Link key={w.title} className="lx-tile lx-wk" href={w.href ?? "/work"}>
              {w.image ? <span className="lx-wk__im" style={STAGE}><Shot name={w.title} alt={w.imageAlt ?? ""} sizes={i === 0 ? "(max-width: 1000px) 95vw, 700px" : "(max-width: 680px) 95vw, (max-width: 1000px) 48vw, 400px"} /><span className="lx-go" aria-hidden="true">&#8599;</span></span> : null}
              <div className="lx-wk__bd">
                <span className="lx-eb">{w.category}</span>
                <div className="lx-wk__tt"><h3>{w.title}</h3></div>
                <p>{w.body}</p>
                <Chips items={w.tech.split(" · ")} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-start lx-wrap" id="earlier">
        <SecHead title="Earlier work" />
        <div className="lx-two">
          {earlierWork.map((w) => (
            <div key={w.title} className="lx-tile lx-ew">
              <span className="lx-eb">{w.category}</span>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
              {w.href ? (
                <a className="lx-link" href={w.href} target="_blank" rel="noopener noreferrer">Visit site <span aria-hidden="true">&#8599;</span></a>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <FaqList />
      </section>

      <CtaEnd />
    </div>
  );
}
