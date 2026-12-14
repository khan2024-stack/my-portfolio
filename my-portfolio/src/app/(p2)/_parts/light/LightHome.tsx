import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { AboutBox } from "./AboutBox";
import {
  awards,
  clients,
  identity,
  pricing,
  services,
  testimonials,
} from "@/app/portfolio-content/site-content";
import { projectPages } from "@/app/portfolio-content/project-pages";
import { CUT, CtaEnd, ContactPanel, ICON, Pricing, SecHead, StatsBar, Stars, Svg, ratingAvg, stat, STAGE } from "./kit";
import vinwear from "@/assets/builds/vinwear.jpg";
import svcWeb from "@/assets/services/fit/web-platforms-v10.jpg";
import svcVoice from "@/assets/services/fit/ai-voice-v10.jpg";
import svcAuto from "@/assets/services/fit/automation-v10.jpg";
import svcCare from "@/assets/services/fit/management-v10.jpg";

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
  card("sara", "AI voice agent that answers inbound sales calls in English and Gulf Arabic.", ["AI voice agent", "UAE"]),
  card("madleen", "Online fashion store with live search, cart and a full admin panel.", ["E-commerce", "Online store"]),
  card("fenzacci", "Custom fashion store for a UAE trading company.", ["E-commerce", "UAE"]),
  { title: "VIN Wear", body: "Shopify store automated from paid order to print-ready draft.", tags: ["Shopify automation", "USA"], image: vinwear, href: "/work", alt: "VIN Wear store on a desktop monitor, a tablet and a phone" },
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
  "Today I work remotely with businesses in the UAE, UK and USA, on projects where reliability matters more than launch day.",
  "My focus is what happens after launch: fast pages, safe releases and systems that run without supervision. You work with one engineer from the first call through launch and beyond.",
  "Every project starts with a conversation about what you need and what already exists. You get a clear scope, a fixed timeline and a written price before any code is written.",
  "During the build you get weekly updates you can open and click, so there are no long silences and no surprises at the end. Data, API and interface decisions are settled early, so the work never stalls on a question we should have answered.",
  "Launch is not the finish line. I deploy, set up monitoring and walk your team through everything, then stay on through a support window while it settles.",
  "After that I can keep looking after it: updates, fixes, backups and one accountable person to call.",
];

/* Tool chips are general skills only. Never tie a tool to a project, so a build can't be copied from the page. */
const WHY = [
  { icon: ICON.server, title: "Backend", text: "APIs, data and auth that hold up under real traffic.", chips: ["APIs", "Databases", "Secure sign-in"], tools: ["Django", "FastAPI", "Node.js"] },
  { icon: ICON.layout, title: "Frontend", text: "Custom interfaces, from design file to production.", chips: ["Responsive layouts", "Fast pages", "Admin panels"], tools: ["React", "Next.js", "TypeScript"] },
  { icon: ICON.mic, title: "AI & Voice", text: "Voice and chat agents that handle calls in English and Gulf Arabic.", chips: ["Phone agents", "Chat agents", "Your own data"], tools: ["Deepgram", "Twilio", "Pinecone"] },
  { icon: ICON.term, title: "DevOps", text: `Containers, CI/CD and cloud hosting. Deployments ${stat("Faster deployments").value}% faster after one rollout.`, chips: ["Cloud hosting", "CI/CD", "Monitoring"], tools: ["Cloud Run", "Docker", "Nginx"] },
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
              I&rsquo;m {identity.fullName}, a full-stack engineer shipping production software since 2017. Online stores,
              AI voice agents and automation for businesses in the UAE, UK and USA.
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
      <section className="lx-sec lx-wrap" id="work">
        <SecHead eb="Selected work" title="Real products, built end to end" text="Online stores, an AI voice agent and business websites. Open one to take a closer look." href="/work" cta="See all work" />
        <article className="lx-tile lx-feat">
          <Link className="lx-feat__im" href="/work/zushap" style={STAGE}>
            <Image src={CUT.ZuShap} alt={zushap.heroAlt ?? "ZuShap on a laptop, tablet and phone"} sizes="(max-width: 1000px) 100vw, 800px" />
          </Link>
          <div className="lx-feat__bd">
            <span className="lx-pill"><span aria-hidden="true">&#9733;</span> Featured project</span>
            <h3>{zushap.name}</h3>
            <p>Our own store platform, launched under your brand in days.</p>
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
              <span className="lx-wk__im" style={STAGE}><Image src={CUT[w.title] ?? w.image} alt={w.alt} sizes="(max-width: 680px) 90vw, (max-width: 1000px) 45vw, 380px" /><span className="lx-go" aria-hidden="true">&#8599;</span></span>
              <div className="lx-wk__bd">
                <div className="lx-wk__tt"><h3>{w.title}</h3></div>
                <p>{w.body}</p>
                <div className="lx-chips">{w.tags.map((t) => <span key={t} className="lx-chip">{t}</span>)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section className="lx-sec lx-wrap" id="about">
        <SecHead eb="About me" title="Shipping production software since 2017" text="What working with me looks like, from the first call to long after launch." />
        <div className="lx-tile lx-ab">
          <div className="lx-ab__l">
            <h3>How I work</h3>
            <AboutBox paras={HOW_I_WORK} />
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
        <SecHead eb="Services" title="Build, automate, support" text="From the first build to long-term care. Every project is scoped and priced in writing before work begins." href="/services" cta="All services" />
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
        <SecHead eb="Why work with me" title="One engineer, no hand-offs" text="Backend, frontend, AI and infrastructure under one owner, so decisions are fast and nothing falls between teams." />
        <div className="lx-why">
          {WHY.map((w) => (
            <div key={w.title} className="lx-tile">
              <span className="lx-ic"><Svg d={w.icon} size={18} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <div className="lx-chips">{w.chips.map((c) => <span key={c} className="lx-chip">{c}</span>)}</div>
              <div className="lx-chips lx-chips--tools">{w.tools.map((c) => <span key={c} className="lx-chip">{c}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="lx-sec lx-wrap" id="pricing">
        <SecHead eb="Pricing" title="Clear prices before we start" text="The voice agent has a published starting price. Everything else is quoted to your scope, in writing, before work begins." />
        <Pricing />
      </section>

      {/* ── Reviews ── */}
      {lead ? (
        <section className="lx-sec lx-wrap" id="testimonials">
          <SecHead eb="Client reviews" title="Trusted by the people I build for" text="Shared with permission by clients in the UAE, UK and USA." />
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
