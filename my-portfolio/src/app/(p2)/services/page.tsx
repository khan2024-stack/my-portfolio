import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { pageMeta } from "@/app/portfolio-content/seo";
import { processSteps, services } from "@/app/portfolio-content/site-content";
import svcWeb from "@/assets/services/fit/web-platforms.jpg";
import svcVoice from "@/assets/services/fit/ai-voice.jpg";
import svcAuto from "@/assets/services/fit/automation.jpg";
import svcCare from "@/assets/services/fit/management.jpg";
import { CtaEnd, ICON, PageHead, Pricing, SecHead, Svg } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Services",
    description:
      "E-commerce and web platforms, AI and voice systems, automation, and ongoing management and support — scoped and quoted in writing. Django, FastAPI, Node.js, PostgreSQL, React, Next.js, Twilio, Pinecone.",
    path: "/services",
  }),
};

const IMG: Record<string, StaticImageData> = {
  "Web Platforms": svcWeb,
  "AI & Voice Systems": svcVoice,
  "Automation & Infrastructure": svcAuto,
  "Management & Support": svcCare,
};
/** Short card text and the four points shown on each card (from site-content). */
const CARD: Record<string, { text: string; points: string[] }> = {
  "Web Platforms": {
    text: "Commerce sites and custom platforms, from a design file to a live store that takes payments.",
    points: ["Figma, XD and PSD to production", "Payment, shipping and third-party APIs", "Admin dashboards and role permissions", "SEO-optimised performance"],
  },
  "AI & Voice Systems": {
    text: "Phone and chat agents that answer from your own data and remember the whole call.",
    points: ["Real-time voice over Twilio", "Streaming STT and TTS", "Answers grounded in your own data", "In-call memory and persona control"],
  },
  "Automation & Infrastructure": {
    text: "Systems that remove the manual step, and releases that ship without downtime.",
    points: ["Apps Script and API connectors", "Scheduled reporting and validation", "CI/CD pipelines", "Zero-downtime releases"],
  },
  "Management & Support": {
    text: "One accountable person looking after what is already live.",
    points: ["Uptime monitoring and incident response", "Security, dependency and framework updates", "Bug fixes and small feature requests", "Managed hosting, deployments and backups"],
  },
};
const STEP_ICONS = [ICON.chat, ICON.pen, ICON.build, ICON.rocket];

/**
 * Services, light design (2026-12-07, option G): heading, a 2x2 grid
 * of picture-first service cards (trimmed pictures centred in an even
 * frame), how a project runs, pricing, closing line.
 */
export default function P2Services() {
  return (
    <div className="lx">
      <PageHead
        eb="Services"
        title="Four things,"
        grey="done properly."
        lede="E-commerce and web platforms, AI and voice systems, the automation that keeps them running, and the support that looks after them once they are live."
        actions={[
          { label: "Start a project", href: "/contact" },
          { label: "See pricing", href: "#pricing", ghost: true },
        ]}
      />

      <section className="lx-wrap lx-after-ph lx-sg" id="services">
        {services.map((s) => {
          const c = CARD[s.title] ?? { text: s.body, points: s.capabilities.slice(0, 4) };
          return (
            <Link key={s.title} className="lx-tile lx-sc" href={`/contact?service=${encodeURIComponent(s.title)}#message`}>
              <div className="lx-sc__fr"><Image src={IMG[s.title]} alt="" sizes="(max-width: 680px) 100vw, (max-width: 1000px) 90vw, 560px" /></div>
              <div className="lx-sc__bd">
                <span className="lx-eb">{s.sub}</span>
                <h2>{s.title}</h2>
                <p>{c.text}</p>
                <ul className="lx-check">{c.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <span className="lx-sc__ft">Ask about this<span className="lx-sc__go"><Svg d={ICON.arrow} size={16} /></span></span>
              </div>
            </Link>
          );
        })}
      </section>

      <section className="lx-sec lx-wrap">
        <SecHead eb="Process" title="How a project runs" text="The same four stages every time, so you always know what happens next." />
        <div className="lx-why">
          {processSteps.map((p, i) => (
            <div key={p.title} className="lx-tile">
              <span className="lx-ic"><Svg d={STEP_ICONS[i % 4]} size={18} /></span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-sec lx-wrap" id="pricing">
        <SecHead eb="Pricing" title="Clear prices before we start" text="Pick a ready-built product or ask for a custom quote. You get the scope and the price in writing first." />
        <Pricing />
      </section>

      <CtaEnd />
    </div>
  );
}
