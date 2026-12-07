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
import { CtaEnd, ContactPanel, ICON, Pricing, SecHead, StatsBar, Stars, Svg, ratingAvg, stat } from "./kit";
import vinwear from "@/assets/builds/vinwear.jpg";
import svcWeb from "@/assets/services/web-platforms.jpg";
import svcVoice from "@/assets/services/ai-voice.jpg";
import svcAuto from "@/assets/services/automation.jpg";
import svcCare from "@/assets/services/management.jpg";

/**
 * Home, light design (2026-12-07).
 *
 * Light grey page, white rounded tiles, black text, no dark bands.
 * One 1200px grid with a 16px gap; every row of tiles is equal height.
 * Order: hero · work · about · services · why · pricing · reviews ·
 * contact · closing line. Styles: theme-light.css (`.lx` prefix).
 * The previous design is on branch backup/2026-12-07-solid-black-design.
 */

const page = (slug: string) => projectPages.find((p) => p.slug === slug)!;
const [lead, ...restReviews] = testimonials;
const initials = (name: string) =>
  name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/* ── work cards ── */
type Card = { title: string; body: string; tags: string[]; image: StaticImageData; href: string; alt: string };
const card = (slug: string, body: string, tags: string[]): Card => {
  const p = page(slug);
  return { title: p.name, body, tags, image: p.images.hero, href: `/work/${slug}`, alt: p.heroAlt ?? `${p.name} on a laptop, tablet and phone` };
};
const WORK: Card[] = [
  card("sara", "AI voice agent that answers inbound sales calls in English and Gulf Arabic.", ["AI & Voice", "Twilio", "Deepgram"]),
  card("madleen", "Online fashion store with live search, cart and a full admin panel.", ["E-commerce", "Next.js"]),
  card("nexr", "Fashion store for a brand in Pakistan.", ["E-commerce", "Pakistan"]),
  card("fenzacci", "Custom fashion store for a UAE trading company.", ["E-commerce", "UAE"]),
  { title: "VIN Wear", body: "Shopify store automated from paid order to print-ready draft.", tags: ["Shopify automation", "USA"], image: vinwear, href: "/work", alt: "VIN Wear store on a laptop, tablet and phone" },
  card("uktop", "Business website for a UK company, from design to deployment.", ["Business website", "UK"]),
];

/* ── services ── */
const SVC_EXTRA: Record<string, { image: StaticImageData; text: string; chips: string[] }> = {
  "Web Platforms": { image: svcWeb, text: "Commerce sites and custom platforms, from a design file to a live store that takes payments.", chips: ["Storefronts", "Admin panels", "Payments & shipping", "SEO"] },
  "AI & Voice Systems": { image: svcVoice, text: "Phone and chat agents that answer from your own data and remember the whole call.", chips: ["Real-time voice", "Your own data", "In-call memory"] },
  "Automation & Infrastructure": { image: svcAuto, text: "Systems that remove the manual step, and releases that ship without downtime.", chips: ["Scheduled reports", "API connectors", "Zero-downtime releases"] },
  "Management & Support": { image: svcCare, text: "One accountable person looking after what is already live.", chips: ["Uptime monitoring", "Updates & fixes", "Managed backups"] },
};

const WHY = [
  { icon: ICON.server, title: "Backend", text: "APIs, data and auth that hold up under real traffic.", chips: ["Django", "FastAPI", "Node.js"] },
  { icon: ICON.layout, title: "Frontend", text: "Custom interfaces, built from the design file to deploy.", chips: ["React", "Next.js", "TypeScript"] },
  { icon: ICON.mic, title: "AI & Voice", text: "Voice and chat agents that handle calls in two languages.", chips: ["Deepgram", "Twilio", "Pinecone"] },
  { icon: ICON.term, title: "DevOps", text: `Containers, CI/CD and cloud hosting. Deployments ${stat("Faster deployments").value}% faster after one rollout.`, chips: ["Cloud Run", "Docker", "Nginx"] },
];

const gold = awards.find((a) => a.title === "Gold medalist");
const RECOG = [
  { icon: ICON.trophy, title: "1st position", sub: "Project exhibition, University of Qurtuba", tag: "2019" },
  { icon: ICON.medal, title: gold?.title ?? "Gold medalist", sub: "First in class, Computer Science", tag: "Master's" },
  { icon: ICON.grade, title: "A1 grade · 84%", sub: "Final result, Computer Science", tag: "Master's" },
  { icon: ICON.code, title: "Full-stack graduate", sub: "CodeCamp bootcamp", tag: "Training" },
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
              I&rsquo;m {identity.fullName}, a full-stack engineer building online stores, AI voice agents and
              automation for clients in the UAE, UK and USA. In production since 2017.
            </p>
            <div className="lx-acts">
              <Link className="lx-btn" href="/work">View my work</Link>
              <Link className="lx-btn lx-btn--w" href="/contact">Contact me</Link>
            </div>
            <div className="lx-trust">
              <p>Trusted by clients in the UAE, UK and USA</p>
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
      <section className="lx-sec lx-wrap" id="work">
        <SecHead eb="Selected work" title="Live products, built end to end" text="Online stores, a voice agent and a business website, all running today. Each project has its own page with every screen." href="/work" cta="See all work" />
        <article className="lx-tile lx-feat">
          <Link className="lx-feat__im" href="/work/zushap" style={{ background: zushap.colors.hero }}>
            <Image src={zushap.images.hero} alt={zushap.heroAlt ?? "ZuShap on a laptop, tablet and phone"} sizes="(max-width: 1000px) 100vw, 800px" />
          </Link>
          <div className="lx-feat__bd">
            <span className="lx-eb">Featured project</span>
            <h3>{zushap.name}</h3>
            <p>Our own online store on Medusa and Next.js, ready to launch with your brand in days.</p>
            <div className="lx-figs">
              <div><b>{store.price}</b><span>{store.note.toLowerCase()}</span></div>
              <div><b>3 months</b><span>free support</span></div>
            </div>
            <Link className="lx-btn" href="/work/zushap">See the project</Link>
          </div>
        </article>
        <div className="lx-wg">
          {WORK.map((w) => (
            <Link key={w.title} className="lx-tile lx-wk" href={w.href}>
              <Image src={w.image} alt={w.alt} sizes="(max-width: 680px) 100vw, 600px" />
              <div className="lx-wk__bd">
                <div className="lx-wk__tt"><h3>{w.title}</h3><span className="lx-go" aria-hidden="true">&#8599;</span></div>
                <p>{w.body}</p>
                <div className="lx-chips">{w.tags.map((t) => <span key={t} className="lx-chip">{t}</span>)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section className="lx-sec lx-wrap" id="about">
        <SecHead eb="About me" title="Nine years of shipping real products" text="Who I am and how I work. The projects above show what that looks like." />
        <div className="lx-tile lx-ab">
          <div className="lx-ab__l">
            <h3>How I work</h3>
            <p className="lx-ab__p1">I started building software in production in 2017, and today I work remotely with businesses in the UAE, UK and USA.</p>
            <p>I care most about what happens after launch: pages that stay fast, releases that don&rsquo;t break anything, and systems that keep running without someone watching them. You work with one person from the first call to launch, and after it.</p>
            <div className="lx-ab__foot">
              <div className="lx-sig"><b>{identity.fullName}</b><span>{identity.role} · {identity.location}</span></div>
              <div className="lx-acts">
                <Link className="lx-btn" href="/about">More about me</Link>
                <Link className="lx-btn lx-btn--w" href="/resume">View resume</Link>
              </div>
            </div>
          </div>
          <div className="lx-ab__r">
            <h3>Education &amp; recognition</h3>
            {RECOG.map((r) => (
              <div key={r.title} className="lx-rw">
                <span className="lx-ic"><Svg d={r.icon} /></span>
                <div><b>{r.title}</b><span>{r.sub}</span></div>
                <em>{r.tag}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="lx-sec lx-wrap" id="services">
        <SecHead eb="Services" title="Everything your product needs" text="I build it, automate it and look after it once it’s live. Every project is scoped and priced in writing first." href="/services" cta="All services" />
        <div className="lx-svc">
          {services.map((s) => {
            const x = SVC_EXTRA[s.title];
            return (
              <Link key={s.title} className="lx-tile lx-sv" href={`/contact?service=${encodeURIComponent(s.title)}#message`}>
                <span className="lx-eb">{s.sub}</span>
                <h3>{s.title}</h3>
                <p>{x?.text ?? s.body}</p>
                <div className="lx-chips">{(x?.chips ?? []).map((c) => <span key={c} className="lx-chip">{c}</span>)}</div>
                {x ? <span className="lx-svf"><Image src={x.image} alt="" sizes="(max-width: 680px) 100vw, 560px" /></span> : null}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Why ── */}
      <section className="lx-sec lx-wrap">
        <SecHead eb="Why work with me" title="One engineer, no hand-offs" text="Backend, frontend, AI and infrastructure handled by the same person, so nothing gets lost between teams." />
        <div className="lx-why">
          {WHY.map((w) => (
            <div key={w.title} className="lx-tile">
              <span className="lx-ic"><Svg d={w.icon} size={18} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <div className="lx-chips">{w.chips.map((c) => <span key={c} className="lx-chip">{c}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="lx-sec lx-wrap" id="pricing">
        <SecHead eb="Pricing" title="Clear prices before we start" text="Pick a ready-built product or ask for a custom quote. You get the scope and the price in writing first." />
        <Pricing />
      </section>

      {/* ── Reviews ── */}
      {lead ? (
        <section className="lx-sec lx-wrap" id="testimonials">
          <SecHead eb="Client reviews" title="Trusted by the people I build for" text="Words from clients in the UAE, UK and USA, shared with their permission." />
          <div className="lx-rv">
            <figure className="lx-tile lx-rv__q">
              <Stars n={lead.stars} />
              <blockquote>&ldquo;{lead.quote}&rdquo;</blockquote>
              <figcaption className="lx-who"><i>{initials(lead.name)}</i><span><b>{lead.name}</b><span>{[lead.project, lead.country].filter(Boolean).join(" · ")}</span></span></figcaption>
            </figure>
            <div className="lx-tile lx-rv__sum">
              <span className="lx-n">{ratingAvg?.toFixed(1)}</span>
              <Stars n={ratingAvg ?? 5} />
              <p>Average from {testimonials.length} client reviews across the UAE, UK and USA.</p>
              <div className="lx-avs">{testimonials.map((t) => <i key={t.name}>{initials(t.name)}</i>)}</div>
              <Link className="lx-btn" href="/contact">Start a project</Link>
            </div>
          </div>
          <div className="lx-r3">
            {restReviews.map((t) => (
              <figure key={t.name} className="lx-tile">
                <Stars n={t.stars} />
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="lx-who"><i>{initials(t.name)}</i><span><b>{t.name}</b><span>{[t.project, t.country].filter(Boolean).join(" · ")}</span></span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* ── Contact ── */}
      <section className="lx-sec lx-wrap" id="contact">
        <ContactPanel />
      </section>

      <CtaEnd />
    </div>
  );
}

/* "Web platforms and AI agents that stay live." → the last three words go grey. */
function splitTagline(t: string): [string, string] {
  const i = t.lastIndexOf(" that ");
  return i > 0 ? [t.slice(0, i), t.slice(i + 1)] : [t, ""];
}
