import type { Metadata } from "next";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { breadcrumbJsonLd, pageMeta } from "@/app/portfolio-content/seo";
import JsonLd from "../_parts/JsonLd";
import { FAQS } from "@/app/portfolio-content/faqs";
import { contact, socials } from "@/app/portfolio-content/site-content";
import { waHref } from "../_parts/GetInTouch";
import { ContactPanel, FaqList, PageHead, SecHead } from "../_parts/light/kit";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Contact",
    description:
      "Send a short brief and get back an approach, an honest estimate and a start date. Email, WhatsApp or the form — available for freelance projects.",
    path: "/contact",
  }),
};

const SOCIAL_ICON: Record<string, IconType> = { LinkedIn: FaLinkedinIn, X: FaXTwitter };

/**
 * Contact, light design (2026-12-07): heading, the working form first,
 * then the other ways to reach me as icon cards, then FAQs.
 */
export default function P2Contact() {
  const ways: { label: string; value: string; href: string; note: string; icon: IconType; external?: boolean }[] = [
    { label: "Email", value: contact.inbox, href: `mailto:${contact.inbox}`, note: "Write to me", icon: FiMail },
    { label: "WhatsApp", value: contact.whatsapp.display, href: waHref, note: "Message me", icon: FaWhatsapp, external: true },
    ...socials.map((s) => ({
      label: s.label,
      value: s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: s.href,
      note: "Open profile",
      icon: SOCIAL_ICON[s.label] ?? FiArrowUpRight,
      external: true,
    })),
  ];
  return (
    <div className="lx">
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      {/* The questions and answers, in the form search engines and AI
          assistants read. Same list as the FAQ block below. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <PageHead
        title="Tell me what"
        grey="you’re building."
        lede={contact.body}
      />

      <section className="lx-start lx-wrap lx-after-ph" id="contact">
        <ContactPanel title="Quick facts" compact />
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <SecHead title="Reach me directly" />
        <div className="lx-ways">
          {ways.map((w) => {
            const Icon = w.icon;
            return (
              <a key={w.label} className="lx-tile lx-way" href={w.href} aria-label={`${w.label}: ${w.value}`} {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <div className="lx-way__top">
                  <span className="lx-way__ic" aria-hidden="true"><Icon /></span>
                  <span className="lx-way__go" aria-hidden="true"><FiArrowUpRight /></span>
                </div>
                <span className="lx-eb">{w.label}</span>
                <b>{w.value}</b>
                <span className="lx-way__note">{w.note}</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="lx-sec lx-start lx-wrap">
        <FaqList />
      </section>
    </div>
  );
}
