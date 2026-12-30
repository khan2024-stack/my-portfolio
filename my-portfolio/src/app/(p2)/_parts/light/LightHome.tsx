import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  awards,
  clients,
  identity,
  pricing,
  services,
  testimonials,
} from "@/app/portfolio-content/site-content";
import { projectPages } from "@/app/portfolio-content/project-pages";
import { CtaEnd, ContactPanel, Pricing, SampleGrid, SecHead, Shot, StatsBar, Stars, ratingAvg, STAGE } from "./kit";
import svcWeb from "@/assets/services/fit/web-platforms-v11.jpg";
import svcVoice from "@/assets/services/fit/ai-voice-v11.jpg";
import svcAuto from "@/assets/services/fit/automation-v12.jpg";
import svcCare from "@/assets/services/fit/management-v11.jpg";

/**
 * Home, light design (2026-12-07).
 *
 * Light grey page, white rounded tiles, black text, no dark bands.
 * One 1200px grid with a 16px gap; every row of tiles is equal height.
 * Order: hero · work · sample designs · about · services · why · pricing · reviews ·
 * contact · closing line. Styles: theme-light.css (`.lx` prefix).
 * The previous design is on branch backup/2026-12-07-solid-black-design.
 */

const page = (slug: string) => projectPages.find((p) => p.slug === slug)!;
const [lead, ...restReviews] = testimonials;

/* ── work cards ── */
type Card = { title: string; body: string; tags: string[]; image: StaticImageData; href: string; alt: string };
const card = (slug: string, body: string, tags: string[]): Card => {
  const p = page(slug);
  return { title: p.name, body, tags, image: p.images.hero, href: `/work/${slug}`, alt: p.heroAlt ?? `${p.name} on a laptop, tablet and phone` };
};
const WORK: Card[] = [
  card("sara", "AI voice agent that answers inbound sales calls in English and Gulf Arabic.", ["AI voice agent", "UAE"]),
  card("madleen", "Online fashion store with live search, cart and a full admin panel.", ["E-commerce", "Online store"]),
  card("fenzacci", "Custom fashion store for a UAE trading company.", ["E-commerce", "UAE"]),
  card("vinwear", "Car-culture clothing store, with orders automated from payment to print-ready draft.", ["Order automation", "USA"]),
  card("duomada", "Website for a UK skylight company, from collections to enquiry.", ["Business website", "UK"]),
  card("uktop", "Business website for a UK company, from design to deployment.", ["Business website", "UK"]),
];

/* ── services ── */
const SVC_EXTRA: Record<string, { image: StaticImageData; text: string; chips: string[] }> = {
  "Web Platforms": { image: svcWeb, text: "Commerce sites and custom platforms, from a design file to a live store that takes payments.", chips: ["Storefronts", "Admin panels", "Payments & shipping", "SEO"] },
  "AI & Voice Systems": { image: svcVoice, text: "Phone and chat agents that answer from your own data and remember the whole call.", chips: ["Real-time voice", "Your own data", "In-call memory"] },
  "Automation & Infrastructure": { image: svcAuto, text: "Systems that remove the manual step, and releases that ship without downtime.", chips: ["Scheduled reports", "API connectors", "Zero-downtime releases"] },
  "Management & Support": { image: svcCare, text: "One accountable engineer looking after everything already live.", chips: ["Uptime monitoring", "Updates & fixes", "Managed backups"] },
};

/* "How I work": only what the site already says elsewhere (process, services, pricing). */
const HOW_I_WORK = [
  { when: "Before we start", text: "A clear scope, a fixed timeline and a written price before any code." },
  { when: "During the build", text: "Weekly updates you can open and click, so there are no long silences." },
  { when: "At launch", text: "I deploy, set up monitoring and walk your team through everything." },
  { when: "After launch", text: "Updates, fixes, backups and one accountable person to call." },
];

/* What years of building bring (owner, 2026-12-27). Tools are general skills only: never tie a tool to a project. */
const WHY = [
  { title: "Full business flow", text: "From the first click to the order, the payment, the delivery and the daily report. Every step is planned before any code.", tools: ["Storefront", "Payments", "Admin", "Reports"] },
  { title: "Efficient architecture", text: "Database, APIs and hosting designed together, so the system stays fast and is easy to extend.", tools: ["PostgreSQL", "Django", "FastAPI", "Node.js"] },
  { title: "Strong technology", text: "The right tool for each part, including AI voice where it helps, chosen from experience.", tools: ["React", "Next.js", "TypeScript", "Voice AI"] },
  { title: "Built from scratch", text: "Your brand, your rules and your goals decide what gets built.", tools: ["Your design", "Your data", "Your goals"] },
];

const gold = awards.find((a) => a.title === "Gold medalist");
const RECOG = [
  { title: "1st position", sub: "Project exhibition, University of Qurtuba", tag: "2019" },
  { title: gold?.title ?? "Gold medalist", sub: "First in class, Computer Science", tag: "Master's" },
  { title: "A1 grade · 84%", sub: "Final result, Computer Science", tag: "Master's" },
  { title: "Full-stack graduate", sub: "CodeCamp bootcamp", tag: "Training" },
];

export default function LightHome() {
  const [titleA, titleB] = splitTagline(identity.tagline);
  const zushap = page("zushap");
  const store = pricing[0];

  return (
    <div className="lx">
      {/* ── Hero ── */}
      <section className="lx-hero lx-wrap">
        <div className="lx-hero__grid">
          <div className="lx-hero__txt">
            <h1>{titleA} <span>{titleB}</span></h1>
            <p className="lx-hero__sub">
              <span className="lx-hero__me">I&rsquo;m {identity.fullName}, a full-stack engineer building software since 2017. </span>
              <span className="lx-hero__do">Online stores, AI voice agents and automation for businesses in the UAE, UK and USA.</span>
            </p>
            <div className="lx-acts">
              <Link className="lx-btn" href="/work">View my work</Link>
              <Link className="lx-btn lx-btn--w" href="/contact">Contact me</Link>
            </div>
            <div className="lx-trust">
              <p>Selected clients</p>
              <ul>{clients.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
            </div>
          </div>
          <figure className="lx-hero__pic">
            <Image src={identity.portrait} alt={`${identity.fullName}, ${identity.role}`} priority sizes="(max-width: 680px) 100vw, 500px" />
            <figcaption>
              <span><b>{identity.fullName}</b><span>{identity.role}</span></span>
              <em>{identity.location}</em>
            </figcaption>
          </figure>
        </div>
        <StatsBar />
      </section>

      {/* ── Work ── */}
      <section className="lx-sec lx-start lx-wrap" id="work">
        <SecHead title="Selected work" href="/work" cta="See all work" />
        <article className="lx-tile lx-feat">
          <Link className="lx-feat__im" href="/work/zushap" style={STAGE} aria-label="Open the ZuShap project">
            <Shot name="ZuShap" alt={zushap.heroAlt ?? "ZuShap on a laptop, tablet and phone"} sizes="(max-width: 1000px) 100vw, 800px" />
          </Link>
          <div className="lx-feat__bd">
            <span className="lx-pill"><span aria-hidden="true">&#9733;</span> Featured project</span>
            <h3>{zushap.name}</h3>
            <p>Your shop never closes. Our own store platform, launched under your brand in days.</p>
            <div className="lx-figs">
              <div><b>{store.price ?? "Custom"}</b><span>{store.price ? store.note.toLowerCase() : "price for your store"}</span></div>
              <div><b>3 months</b><span>free support</span></div>
            </div>
            <Link className="lx-btn" href="/work/zushap">See the project</Link>
          </div>
        </article>
        <div className="lx-wg">
          {WORK.map((w) => (
            <Link key={w.title} className="lx-tile lx-wk" href={w.href}>
              <span className="lx-wk__im" style={STAGE}><Shot name={w.title} alt={w.alt} sizes="(max-width: 680px) 95vw, (max-width: 1000px) 48vw, 400px" /><span className="lx-go" aria-hidden="true">&#8599;</span></span>
              <div className="lx-wk__bd">
                <div className="lx-wk__tt"><h3>{w.title}</h3></div>
                <p>{w.body}</p>
                <div className="lx-chips">{w.tags.map((t) => <span key={t} className="lx-chip">{t}</span>)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Sample designs ── */}
      <section className="lx-sec lx-start lx-wrap" id="samples">
        <SecHead title="What’s your business?" text="Sample designs, not client work. Pick the closest one, and I will plan yours around how you work." />
        <SampleGrid />
      </section>

      {/* ── About ── */}
      <section className="lx-sec lx-start lx-wrap" id="about">
        <SecHead title="About me" href="/about" cta="More about me" />
        <div className="lx-me">
          <div className="lx-me__top">
            <p>I work remotely with businesses in the UAE, UK and USA. You work with one engineer, from the first call through launch and beyond.</p>
            <Link className="lx-btn lx-btn--w" href="/resume">View resume</Link>
          </div>
          <div className="lx-me__c">
            <h3>How I work</h3>
            <dl>
              {HOW_I_WORK.map((s) => <div key={s.when}><dt>{s.when}</dt><dd>{s.text}</dd></div>)}
            </dl>
          </div>
          <div className="lx-me__c lx-me__c--r">
            <h3>Education &amp; recognition</h3>
            <dl>
              {RECOG.map((r) => <div key={r.title}><dt>{r.title}<em>{r.tag}</em></dt><dd>{r.sub}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="lx-sec lx-start lx-wrap" id="services">
        <SecHead title="Services" href="/services" cta="All services" />
        <div className="lx-svc">
          {services.map((s) => {
            const x = SVC_EXTRA[s.title];
            return (
              <Link key={s.title} className="lx-tile lx-sv" href={`/contact?service=${encodeURIComponent(s.title)}#message`}>
                {x ? <span className="lx-svf"><Image src={x.image} alt="" sizes="(max-width: 680px) 100vw, 600px" /></span> : null}
                <div className="lx-sv__bd">
                  <h3>{s.title}</h3>
                  <p>{x?.text ?? s.body}</p>
                  <div className="lx-tags">{(x?.chips ?? []).map((c) => <span key={c}>{c}</span>)}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Why ── */}
      <section className="lx-sec lx-start lx-wrap" id="why">
        <SecHead title="A page is easy. The business behind it is not." />
        <div className="lx-whyp">
          <p className="lx-whyp__top">Today anyone can generate a page in an afternoon. Orders, stock, payments and staff that work every day take years to understand. I have been building them since 2017.</p>
          {WHY.map((w) => (
            <div key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <span>{w.tools.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="lx-sec lx-start lx-wrap" id="pricing">
        <SecHead title="Pricing" />
        <Pricing />
      </section>

      {/* ── Reviews ── */}
      {lead ? (
        <section className="lx-sec lx-start lx-wrap" id="testimonials">
          <SecHead title="Client reviews" />
          <div className="lx-rv">
            <figure className="lx-tile lx-rv__q">
              <Stars n={lead.stars} />
              <blockquote>&ldquo;{lead.quote}&rdquo;</blockquote>
              <figcaption className="lx-who"><span><b>{lead.name}</b><span>{[lead.project, lead.country].filter(Boolean).join(" · ")}</span></span></figcaption>
            </figure>
            <div className="lx-tile lx-rv__sum">
              <span className="lx-n">{ratingAvg?.toFixed(1)}</span>
              <Stars n={ratingAvg ?? 5} />
              <p>Average from {testimonials.length} client reviews across the UAE, UK and USA.</p>
              <Link className="lx-btn" href="/contact">Start a project</Link>
            </div>
          </div>
          <div className="lx-r3">
            {restReviews.map((t) => (
              <figure key={t.name} className="lx-tile">
                <Stars n={t.stars} />
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="lx-who"><span><b>{t.name}</b><span>{[t.project, t.country].filter(Boolean).join(" · ")}</span></span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* ── Contact ── */}
      <section className="lx-sec lx-start lx-wrap" id="contact">
        <SecHead title="Get in touch" />
        <ContactPanel />
      </section>

      <CtaEnd />
    </div>
  );
}

/* "Websites and AI agents built end to end." → the part from "built" goes grey. */
function splitTagline(t: string): [string, string] {
  const i = t.lastIndexOf(" built ");
  return i > 0 ? [t.slice(0, i), t.slice(i + 1)] : [t, ""];
}
