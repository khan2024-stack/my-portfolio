import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/app/portfolio-content/seo";
import { earlierWork, projects } from "@/app/portfolio-content/site-content";
import { Chips, CtaEnd, FaqList, PageHead, SecHead } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Work",
    description:
      "Selected projects: online stores, an AI voice agent and a business website, each with its own page.",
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
      <PageHead
        eb="Work"
        title="Real builds,"
        grey="ready to look through."
        lede={`${projects.length} projects: online stores, an AI voice agent and a business website. Open any one to see it on every screen.`}
        actions={[{ label: "Start a project", href: "/contact" }]}
      />

      <section className="lx-wrap lx-after-ph" id="work">
        <div className="lx-wg">
          {projects.map((w) => (
            <Link key={w.title} className="lx-tile lx-wk" href={w.href ?? "/work"}>
              {w.image ? <Image src={w.image} alt={w.imageAlt ?? ""} placeholder="blur" sizes="(max-width: 680px) 100vw, 600px" /> : null}
              <div className="lx-wk__bd">
                <span className="lx-eb">{w.category}</span>
                <div className="lx-wk__tt"><h3>{w.title}</h3><span className="lx-go" aria-hidden="true">&#8599;</span></div>
                <p>{w.body}</p>
                <Chips items={w.tech.split(" · ")} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-wrap" id="earlier">
        <SecHead eb="Earlier work" title="Also built" text="Smaller and earlier projects, without a page of their own." />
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

      <section className="lx-sec lx-wrap">
        <FaqList />
      </section>

      <CtaEnd />
    </div>
  );
}
