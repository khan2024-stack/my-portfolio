import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  contact,
  identity,
  pricing,
  pricingSmallPrint,
  skills,
  stats,
  testimonials,
  timeline,
} from "@/app/portfolio-content/site-content";
import { projectPages } from "@/app/portfolio-content/project-pages";
import { FAQS } from "@/app/portfolio-content/faqs";
import ContactForm from "../ContactForm";
import { waHref } from "../GetInTouch";
import homes from "@/assets/builds/stage/homes.webp";
import hotel from "@/assets/builds/stage/hotel.webp";
import clinic from "@/assets/builds/stage/clinic.webp";
import repairs from "@/assets/builds/stage/repairs.webp";
import tickets from "@/assets/builds/stage/tickets.webp";

/**
 * Shared pieces of the light design (2026-12-07), used by the home page
 * and every inner page so they all read as one site. Styles live in
 * theme-light.css under the `.lx` prefix.
 */

export const stat = (label: string) => stats.find((s) => s.label === label)!;

/* The rating shown is the plain average of the published reviews. */
export const ratingAvg = testimonials.length
  ? testimonials.reduce((n, t) => n + t.stars, 0) / testimonials.length
  : null;

/* ── small inline icons (stroke, currentColor) ── */
export const Svg = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
);
export const ICON = {
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8"/>',
  grade: '<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11.5V16c3 2 7 2 10 0v-4.5"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  term: '<path d="M5 8l4 4-4 4M12 17h7"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  build: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  arrow: '<path d="M7 17L17 7M8 7h9v9"/>',
  rocket: '<path d="M12 15l-3-3c1-4 4-8 10-9-1 6-5 9-9 10z"/><path d="M9 12H5l2-3h4M12 15v4l3-2v-4"/>',
};

export const Chips = ({ items }: { items: string[] }) => (
  <div className="lx-chips">{items.map((c) => <span key={c} className="lx-chip">{c}</span>)}</div>
);

export const Stars = ({ n = 5 }: { n?: number }) => (
  <span className="lx-stars" aria-label={`${n} out of 5 stars`}>{"★★★★★".slice(0, Math.round(n))}</span>
);

type Action = { label: string; href: string; ghost?: boolean; download?: boolean; external?: boolean };
const Btn = ({ a }: { a: Action }) => {
  const cls = `lx-btn${a.ghost ? " lx-btn--w" : ""}`;
  if (a.download || a.external || a.href.startsWith("mailto:"))
    return (
      <a className={cls} href={a.href} {...(a.download ? { download: true } : {})} {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {a.label}
      </a>
    );
  return <Link className={cls} href={a.href}>{a.label}</Link>;
};

/** Top of every inner page: label, two-tone heading, line, buttons,
 *  and an optional picture or panel on the right. */
export function PageHead({ eb, title, grey, lede, actions = [], aside }: { eb?: string; title: string; grey?: string; lede: string; actions?: Action[]; aside?: ReactNode }) {
  return (
    <section className={`lx-ph lx-wrap${aside ? " has-aside" : ""}`}>
      <div className="lx-ph__txt">
        {eb ? <span className="lx-eb">{eb}</span> : null}
        <h1>{title}{grey ? <> <span>{grey}</span></> : null}</h1>
        <p className="lx-ph__lede">{lede}</p>
        {actions.length ? <div className="lx-acts">{actions.map((a) => <Btn key={a.label} a={a} />)}</div> : null}
      </div>
      {aside ? <div className="lx-ph__aside">{aside}</div> : null}
    </section>
  );
}

/** One heading style for every section: label, heading and line on the
 *  left, an optional button on the right. */
export const SecHead = ({ eb, title, text, href, cta }: { eb?: string; title: string; text?: string; href?: string; cta?: string }) => (
  <div className="lx-sh3">
    <div>{eb ? <span className="lx-eb">{eb}</span> : null}<h2>{title}</h2>{text ? <p>{text}</p> : null}</div>
    {href && cta ? <Link className="lx-btn lx-btn--w" href={href}>{cta}</Link> : null}
  </div>
);

/** The white figures bar under a page heading. */
export function StatsBar({ extra }: { extra?: { value: string; label: string; sub: string } }) {
  return (
    <div className="lx-tile lx-bar">
      {(["Years experience", "Applications built", "Faster page loads"] as const).map((l) => {
        const s = stat(l);
        return (
          <div key={l}>
            <span className="lx-n">{s.value}<i className="lx-u">{s.unit}</i></span>
            <p><b>{s.label}</b><span dangerouslySetInnerHTML={{ __html: s.source.replace(/<\/?b>/g, "") }} /></p>
          </div>
        );
      })}
      {extra ? (
        <div>
          <span className="lx-n lx-n--sm">{extra.value}</span>
          <p><b>{extra.label}</b><span>{extra.sub}</span></p>
        </div>
      ) : ratingAvg ? (
        <div>
          <span className="lx-n">{ratingAvg.toFixed(1)}</span>
          <p><b>Client rating</b><Stars n={ratingAvg} /></p>
        </div>
      ) : null}
    </div>
  );
}

export function Pricing() {
  return (
    <>
      <div className="lx-pg">
        {pricing.map((t) => (
          <div key={t.title} className={`lx-tile lx-pr${t.featured ? " is-feat" : ""}`}>
            <h3>{t.title}</h3>
            <p className="lx-pr__s">{t.sub}</p>
            <div className="lx-pr__f">
              <small>{t.price ? "Starting from" : "Price"}</small>
              <b className={t.price ? undefined : "is-quote"}>{t.price ?? "Custom quote"}</b>
              <span>{t.note}</span>
            </div>
            <ul>{t.includes.map((i) => <li key={i}>{i}</li>)}</ul>
            <Link className="lx-btn" href={`/contact?service=${encodeURIComponent(t.title)}#message`}>Talk to me</Link>
          </div>
        ))}
      </div>
      <p className="lx-note">{pricingSmallPrint}</p>
    </>
  );
}

/** Contact details beside the working enquiry form. */
export function ContactPanel({ title = "Tell me what you’re building", compact = false }: { title?: string; compact?: boolean }) {
  /* `compact`: the Contact page shows email and WhatsApp as their own
     cards, so the panel keeps only the details those cards don't. */
  const works = contact.details.find((d) => d.label === "Works")?.value;
  return (
    <div className={`lx-tile lx-ct${compact ? " is-compact" : ""}`} id="message">
      <div className="lx-ct__info">
        <span className="lx-eb">Get in touch</span>
        <h2>{title}</h2>
        {compact ? null : <p className="lx-ct__lead">A short brief is enough. You get back an approach, an honest estimate and a start date.</p>}
        <dl className="lx-rows">
          {compact ? null : (
            <>
              <div><dt>Email</dt><dd><a href={`mailto:${contact.inbox}`}>{contact.inbox}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={waHref} target="_blank" rel="noopener noreferrer">{contact.whatsapp.display}</a></dd></div>
            </>
          )}
          <div><dt>Based in</dt><dd>{identity.location}</dd></div>
          {compact && works ? <div><dt>Works</dt><dd>{works}</dd></div> : null}
          <div><dt>Availability</dt><dd>Open for freelance projects</dd></div>
        </dl>
      </div>
      <div className="lx-ct__form">
        <h3>Send me a message</h3>
        <ContactForm email={contact.inbox} whatsappHref={waHref} picks={compact} />
      </div>
    </div>
  );
}

/** What I work with: one tile per skill group. */
export function SkillsGrid() {
  return (
    <div className="lx-whyp lx-whyp--sk">
      {skills.map((g) => (
        <div key={g.group}>
          <h3>{g.group}</h3>
          <p>{g.items.join(", ").replaceAll(" · ", ", ")}</p>
        </div>
      ))}
    </div>
  );
}

/** Questions and answers. Plain <details>, so it works without script;
 *  the first one starts open. */
export function FaqList() {
  return (
    <>
      <SecHead title="Questions" href="/contact#contact" cta="Ask me directly" />
      <div className="lx-tile lx-faq lx-faq__list">
        {FAQS.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}<span aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

/** Closing line at the bottom of a page. */
export function CtaEnd({ title = "Let’s build something", grey = "made for your business." }: { title?: string; grey?: string }) {
  return (
    <section className="lx-cta lx-wrap">
      <h2>{title}<br /><span>{grey}</span></h2>
      <p>Tell me what you&rsquo;re building. You&rsquo;ll get an approach, an estimate and a start date.</p>
      <div className="lx-acts">
        <Link className="lx-btn" href="/contact">Start a project</Link>
        <a className="lx-btn lx-btn--w" href={waHref} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
      </div>
    </section>
  );
}


/** Project picture: laptop, tablet and phone on the brand's own colour
 *  (the look of the campaign videos, 2026-12-27). Made by
 *  sales-media-library/campaign/v11_clean/src/thumbs.py. */
export function Shot({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  const p = projectPages.find((x) => x.name === name);
  return p ? <Image className="lx-stage" src={p.images.hero} alt={alt} sizes={sizes} placeholder="blur" /> : null;
}

/* Sample designs for businesses without a finished project yet, in the look of
   the campaign (2026-12-30). They are not client work, so every card says
   "Sample design". Made by sales-media-library/campaign/v15_looks/src/web.py. */
const SAMPLES = [
  { name: "Real estate", text: "Search homes, see every room and book a visit.", image: homes, says: "Love at first scroll" },
  { name: "Hotels", text: "Rooms, dates and a booking on one screen.", image: hotel, says: "Shhh. Do not disturb. Your website is taking bookings" },
  { name: "Clinics", text: "Patients pick a doctor and a time that suits them.", image: clinic, says: "Still on hold? Just pick a time" },
  { name: "Home services", text: "Pick the job, pick a time, see who is coming.", image: repairs, says: "Broken? Booked" },
  { name: "Events", text: "What is on, and a ticket in a few taps.", image: tickets, says: "Full house. Pick, pay, walk in" },
];

export function SampleGrid() {
  return (
    <div className="lx-wg">
      {SAMPLES.map((s) => (
        <Link key={s.name} className="lx-tile lx-wk" href="/contact">
          <span className="lx-wk__im"><Image className="lx-stage" src={s.image} alt={`${s.says}. Sample ${s.name.toLowerCase()} website on a phone`} sizes="(max-width: 680px) 95vw, (max-width: 1000px) 48vw, 400px" placeholder="blur" /></span>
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
  );
}

/** Every project by year, newest first. */
export function Timeline() {
  return (
    <div className="lx-tile lx-xp lx-tl">
      {timeline.map((t) => (
        <div key={t.period} className="lx-xp__row">
          <div className="lx-xp__when"><b>{t.period}</b></div>
          <ul className="lx-tl__list">
            {t.items.map((w) => (
              <li key={w.name}>
                <h3>{w.href ? <Link href={w.href}>{w.name}<span aria-hidden="true"> &#8599;</span></Link> : w.name}</h3>
                <span className="lx-tl__kind">{w.kind}</span>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* One light gray stage for every project, so the cards match the services images. */
export const STAGE = { background: "linear-gradient(135deg, #f0f0f3 0%, #e4e4e8 100%)" };
