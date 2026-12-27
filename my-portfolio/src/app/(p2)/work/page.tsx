import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import homes from "@/assets/builds/stage/homes.webp";
import hotel from "@/assets/builds/stage/hotel.webp";
import clinic from "@/assets/builds/stage/clinic.webp";
import repairs from "@/assets/builds/stage/repairs.webp";
import tickets from "@/assets/builds/stage/tickets.webp";
import { breadcrumbJsonLd, itemListJsonLd, pageMeta } from "@/app/portfolio-content/seo";
import JsonLd from "../_parts/JsonLd";
import { earlierWork, projects } from "@/app/portfolio-content/site-content";
import { STAGE, Chips, CtaEnd, FaqList, PageHead, SecHead, Shot, Timeline } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Work",
    description:
      "Selected projects: online stores, an AI voice agent and business websites, each with its own page.",
    path: "/work",
  }),
};

/* Sample home pages for businesses without a finished project yet. They are
   not client work, so every card says "Sample design". */
const SAMPLES = [
  { name: "Real estate", text: "Search homes, see every room and book a visit.", image: homes },
  { name: "Hotels", text: "Rooms, dates and a booking on one screen.", image: hotel },
  { name: "Clinics", text: "Patients pick a doctor and a time that suits them.", image: clinic },
  { name: "Home services", text: "Pick the job, pick a time, see who is coming.", image: repairs },
  { name: "Events", text: "What is on, and a ticket in a few taps.", image: tickets },
];

/**
 * Work, light design (2026-12-07): heading, every project as a card
 * that opens its own page, sample designs for other businesses, every
 * project by year, earlier work, FAQs, closing line.
 */
export default function P2Work() {
  return (
    <div className="lx">
      <JsonLd data={[breadcrumbJsonLd([{ name: "Work", path: "/work" }]), itemListJsonLd("Projects", projects.flatMap((p) => (p.href ? [{ name: p.title, path: p.href }] : [])))]} />
      <PageHead
        title="Years of work"
        grey="in every build."
        lede={`${projects.length} projects: online stores, an AI voice agent and business websites. Each one planned around how the business works.`}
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

      <section className="lx-sec lx-start lx-wrap" id="samples">
        <SecHead title="What’s your business?" text="Sample designs, not client work. They show how your own site could look on a laptop, a tablet and a phone." />
        <div className="lx-wg">
          {SAMPLES.map((s) => (
            <Link key={s.name} className="lx-tile lx-wk" href="/contact">
              <span className="lx-wk__im"><Image className="lx-stage" src={s.image} alt={`Sample ${s.name.toLowerCase()} website on a laptop, a tablet and a phone`} sizes="(max-width: 680px) 95vw, (max-width: 1000px) 48vw, 400px" placeholder="blur" /></span>
              <div className="lx-wk__bd">
                <span className="lx-eb">Sample design</span>
                <div className="lx-wk__tt"><h3>{s.name}</h3></div>
                <p>{s.text}</p>
              </div>
            </Link>
          ))}
          <Link className="lx-tile lx-wk lx-yours" href="/contact">
            <h3>Next one: yours.</h3>
            <p>Another kind of business? Tell me how it works, and I will plan it around you.</p>
            <span className="lx-btn">Start your project</span>
          </Link>
        </div>
      </section>

      <section className="lx-sec lx-start lx-wrap" id="timeline">
        <SecHead title="2017 to 2026, year by year" href="/resume" cta="See the resume" />
        <Timeline />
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
