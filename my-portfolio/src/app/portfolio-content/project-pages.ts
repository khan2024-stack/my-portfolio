// ══════════════════════════════════════════════════════════════════════
// PROJECT PAGES — one page per project at /work/<slug>.
// Each page shows its selling images and a short summary, never full
// page captures: enough to judge the work, not enough to copy the site.
// Only features seen working on the real build are listed here.
// ══════════════════════════════════════════════════════════════════════

import type { StaticImageData } from "next/image";

import zushap from "@/assets/builds/zushap.jpg";
import zushapOpen from "@/assets/builds/cut/zushap.webp";
import zushapTop from "@/assets/builds/case/zushap-top.webp";
import zushapTopM from "@/assets/builds/case/zushap-topm.webp";
import zushapDesktop from "@/assets/builds/case/zushap-desktop.jpg";
import zushapTablet from "@/assets/builds/case/zushap-tablet.jpg";
import zushapPhone from "@/assets/builds/case/zushap-phone.jpg";
import sara from "@/assets/builds/sara.jpg";
import saraOpen from "@/assets/builds/cut/sara.webp";
import saraTop from "@/assets/builds/case/sara-top.webp";
import saraTopM from "@/assets/builds/case/sara-topm.webp";
import saraDesktop from "@/assets/builds/case/sara-desktop.jpg";
import saraTablet from "@/assets/builds/case/sara-tablet.jpg";
import saraPhone from "@/assets/builds/case/sara-phone.jpg";
import madleen from "@/assets/builds/madleen.jpg";
import madleenOpen from "@/assets/builds/cut/madleen.webp";
import madleenTop from "@/assets/builds/case/madleen-top.webp";
import madleenTopM from "@/assets/builds/case/madleen-topm.webp";
import madleenDesktop from "@/assets/builds/case/madleen-desktop.jpg";
import madleenTablet from "@/assets/builds/case/madleen-tablet.jpg";
import madleenPhone from "@/assets/builds/case/madleen-phone.jpg";
import fenzacci from "@/assets/builds/fenzacci.jpg";
import fenzacciOpen from "@/assets/builds/cut/fenzacci.webp";
import fenzacciTop from "@/assets/builds/case/fenzacci-top.webp";
import fenzacciTopM from "@/assets/builds/case/fenzacci-topm.webp";
import fenzacciDesktop from "@/assets/builds/case/fenzacci-desktop.jpg";
import fenzacciTablet from "@/assets/builds/case/fenzacci-tablet.jpg";
import fenzacciPhone from "@/assets/builds/case/fenzacci-phone.jpg";
import vinwear from "@/assets/builds/vinwear.jpg";
import vinwearOpen from "@/assets/builds/cut/vinwear.webp";
import vinwearTop from "@/assets/builds/case/vinwear-top.webp";
import vinwearTopM from "@/assets/builds/case/vinwear-topm.webp";
import vinwearDesktop from "@/assets/builds/case/vinwear-desktop.jpg";
import vinwearTablet from "@/assets/builds/case/vinwear-tablet.jpg";
import vinwearPhone from "@/assets/builds/case/vinwear-phone.jpg";
import duomada from "@/assets/builds/duomada.jpg";
import duomadaOpen from "@/assets/builds/cut/duomada.webp";
import duomadaTop from "@/assets/builds/case/duomada-top.webp";
import duomadaTopM from "@/assets/builds/case/duomada-topm.webp";
import duomadaDesktop from "@/assets/builds/case/duomada-desktop.jpg";
import duomadaTablet from "@/assets/builds/case/duomada-tablet.jpg";
import duomadaPhone from "@/assets/builds/case/duomada-phone.jpg";
import uktop from "@/assets/builds/uktop.jpg";
import uktopOpen from "@/assets/builds/cut/uktop.webp";
import uktopTop from "@/assets/builds/case/uktop-top.webp";
import uktopTopM from "@/assets/builds/case/uktop-topm.webp";
import uktopDesktop from "@/assets/builds/case/uktop-desktop.jpg";
import uktopTablet from "@/assets/builds/case/uktop-tablet.jpg";
import uktopPhone from "@/assets/builds/case/uktop-phone.jpg";




export type ProjectPage = {
  slug: string;
  name: string;
  label: string;
  line: string;
  summary: string;
  features: string[];
  details: { label: string; value: string }[];
  /* Left out for client work in progress: no price and no sales call to action. */
  price?: { headline: string; sub?: string; small?: string };
  status?: { headline: string; sub: string };
  /* Shown beside the images when they could be misread. */
  notice?: string;
  site?: { label: string; href: string };
  cta?: string;
  heroAlt: string;
  /* Short facts in a row under the opening picture. */
  facts: { label: string; value: string }[];
  images: {
    /* Flat picture, also used when the page is shared. */
    hero: StaticImageData;
    /* Cut-out monitor, tablet and phone, for the "next project" link. */
    open: StaticImageData;
    /* Opening picture with monitor, tablet and phone; topM is cut for phones. */
    top: StaticImageData;
    topM: StaticImageData;
  };
  /* One large picture per device, in this order, with a short text under it. */
  views: Record<"desktop" | "tablet" | "phone", { title: string; grey: string; text: string; image: StaticImageData; alt: string }>;
  /* Each project keeps the colours of its own selling images. */
  colors: {
    hero: string;
    onHero: string;
    heroAccent: string;
    page: string;
    ink: string;
    key: string;
    band: string;
    onBand: string;
  };
};

const STORE_INCLUDED =
  "We add your branding and products, connect your payment gateway, and launch.";
const STORE_PRICE = {
  headline: "Talk to us",
  sub: "One-time payment. 3 months of free support from our team.",
  small: "Hosting, gateway and usage fees go to those providers.",
};
const STORE_CTA = "Tell us what you sell. We'll suggest the best fit.";

export const projectPages: ProjectPage[] = [
  {
    slug: "zushap",
    name: "ZuShap",
    label: "Online fashion store, our own build",
    line: "Your own online store, ready in days.",
    summary:
      "A complete online fashion shop, working from the first search to checkout, with its own admin behind it to run products, categories, banners and menus. We build it, set it up and launch it. You pay once, it is fully yours, and it is ready in days with 3 months of free support.",
    features: [
      "Live search with product pictures",
      "Filters by size and price",
      "Category pages with sub-category chips",
      "Product gallery and size choice",
      "Add to cart with slide-in mini-cart",
      "Checkout with delivery choice and cash on delivery",
      "Admin for products, categories, banners and menus",
    ],
    details: [
      { label: "What's included", value: STORE_INCLUDED },
    ],
    price: STORE_PRICE,
    cta: STORE_CTA,
    /* Home page and one product or page only, so the design cannot be copied (owner, 2026-12-12). */
    heroAlt: "ZuShap on a desktop monitor, a tablet and a phone",
    facts: [
      { label: "Type", value: "Online fashion store" },
      { label: "Built by", value: "Our own store build" },
      { label: "Payment", value: "Pay once, it is fully yours" },
      { label: "Support", value: "3 months free" },
    ],
    images: { hero: zushap, open: zushapOpen, top: zushapTop, topM: zushapTopM },
    views: {
      desktop: {
        title: "Easy",
        grey: "to buy",
        text: "Size, price, delivery and the cart button stay together on one screen.",
        image: zushapDesktop,
        alt: "ZuShap product page on a desktop monitor",
      },
      tablet: {
        title: "Easy",
        grey: "to find",
        text: "Search, categories and new arrivals are all on the first screen.",
        image: zushapTablet,
        alt: "ZuShap home page on a tablet",
      },
      phone: {
        title: "The full store,",
        grey: "on a phone",
        text: "Shoppers browse and buy with one hand, and checkout takes cash on delivery.",
        image: zushapPhone,
        alt: "ZuShap home page and product page on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#e8b4a6",
      page: "#f6ecdf",
      ink: "#2a0a10",
      key: "#8a1c30",
      band: "#2f0a12",
      onBand: "#f6ecdf",
    },
  },
  {
    slug: "sara",
    name: "Sara",
    label: "AI voice agent",
    line: "Who answers when you're closed?",
    summary:
      "Sara answers your phone calls in English and Gulf Arabic, quotes prices from your own list, remembers the call and takes bookings. The engine has 2,428 automated engine tests passing. These are automated tests, not call results.",
    features: [
      "Answers your phone calls in English and Gulf Arabic",
      "Follows the caller's language turn by turn",
      "Quotes prices from your own list",
      "Remembers the call",
      "Takes bookings",
      "Takes a message for a manager callback",
      "Daily summary for the owner",
      "Admin console with analytics, call logs and bookings",
    ],
    details: [
      { label: "What's included", value: "Built system, your brand, launch, 3 months of free support." },
      { label: "Tech", value: "Built on the latest voice AI and cloud tech, with a web console for the owner." },
    ],
    price: {
      headline: "Talk to us",
      sub: "One-time payment. 3 months of free support from our team.",
      small: "You pay your own running costs directly: phone line and minutes, speech, AI model and hosting.",
    },
    notice: "Admin: real interface, sample data. Call screens: real interface, not a real call.",
    cta: STORE_CTA,
    /* Home page and one product or page only, so the design cannot be copied (owner, 2026-12-12). */
    heroAlt: "Sara on a desktop monitor, a tablet and a phone, with sample data",
    facts: [
      { label: "Type", value: "AI voice agent" },
      { label: "Languages", value: "English and Gulf Arabic" },
      { label: "Testing", value: "2,428 automated engine tests passing" },
      { label: "Support", value: "3 months free" },
    ],
    images: { hero: sara, open: saraOpen, top: saraTop, topM: saraTopM },
    views: {
      desktop: {
        title: "Every call",
        grey: "in one place",
        text: "The owner sees calls, bookings and results in one console. The screen shows sample data.",
        image: saraDesktop,
        alt: "Sara bookings with sample data on a desktop monitor",
      },
      tablet: {
        title: "Results",
        grey: "at a glance",
        text: "Calls and results on a tablet, away from the desk. Sample data.",
        image: saraTablet,
        alt: "Sara analytics with sample data on a tablet",
      },
      phone: {
        title: "She picks up",
        grey: "and listens",
        text: "Sara talks with the caller in their own language and answers from your price list.",
        image: saraPhone,
        alt: "Sara call screens on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#ff5a3c",
      page: "#e9eef5",
      ink: "#0b0d12",
      key: "#c93a1f",
      band: "#0b0d12",
      onBand: "#e9eef5",
    },
  },
  {
    slug: "madleen",
    name: "Madleen",
    label: "Online fashion store",
    line: "A complete fashion store.",
    summary:
      "A marketplace-style online fashion store for dresses, abayas, bags and shoes, built for a fashion client and set up for shoppers who pay cash on delivery, from the first search to the order placed.",
    features: [
      "Live search suggestions while typing",
      "Filters by size and offers",
      "Sub-category chips and price sorting",
      "Product gallery, size choice and stock status",
      "Add to cart with sliding mini-cart",
      "Cart page with savings shown",
      "Checkout with delivery choice and cash on delivery",
      "Order success page after checkout",
      "Phone layout from product page to order placed",
    ],
    details: [
      { label: "What's included", value: STORE_INCLUDED },
    ],
    price: STORE_PRICE,
    cta: STORE_CTA,
    /* Home page and one product or page only, so the design cannot be copied (owner, 2026-12-12). */
    heroAlt: "Madleen on a desktop monitor, a tablet and a phone",
    facts: [
      { label: "Type", value: "Online fashion store" },
      { label: "Built for", value: "A fashion client" },
      { label: "Payment", value: "Cash on delivery" },
      { label: "Support", value: "3 months free" },
    ],
    images: { hero: madleen, open: madleenOpen, top: madleenTop, topM: madleenTopM },
    views: {
      desktop: {
        title: "A big catalogue,",
        grey: "easy to browse",
        text: "Dresses, abayas, bags and shoes, with search, filters and sorting to get to the right one.",
        image: madleenDesktop,
        alt: "Madleen collections on a desktop monitor",
      },
      tablet: {
        title: "Offers first,",
        grey: "then categories",
        text: "The banners lead straight into the categories and the new arrivals.",
        image: madleenTablet,
        alt: "Madleen home page on a tablet",
      },
      phone: {
        title: "From dress",
        grey: "to cart",
        text: "The photo, the size and the cart button are on one phone screen.",
        image: madleenPhone,
        alt: "Madleen home page and product page on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#1d2b9e",
      page: "#fffcee",
      ink: "#14140f",
      key: "#1d2b9e",
      band: "#14140f",
      onBand: "#ffe600",
    },
  },
  {
    slug: "fenzacci",
    name: "Fenzacci",
    label: "Custom fashion store, UAE",
    line: "Built around the product.",
    summary:
      "A custom online fashion store for the UAE, with a fast custom storefront and its own back office, built so the product photos do the work.",
    features: [
      "Live search suggestions while typing",
      "Category and sub-category listings",
      "Product gallery, sizes and colour swatches",
      "Add to cart with cart count",
      "Cart with quantity and totals",
      "Layout made for phones",
      "Admin for products",
    ],
    details: [
      { label: "In this build", value: "Storefront, live search, cart and product admin." },
    ],
    price: { headline: "Custom online stores.", sub: "Tell us what you need." },
    cta: "Tell us what you need.",
    /* Home page and one product or page only, so the design cannot be copied (owner, 2026-12-12). */
    heroAlt: "Fenzacci on a desktop monitor, a tablet and a phone",
    facts: [
      { label: "Type", value: "Custom fashion store" },
      { label: "Market", value: "UAE" },
      { label: "My role", value: "E-Commerce Development Lead" },
      { label: "Years", value: "2023 to 2025" },
    ],
    images: { hero: fenzacci, open: fenzacciOpen, top: fenzacciTop, topM: fenzacciTopM },
    views: {
      desktop: {
        title: "The photos",
        grey: "do the work",
        text: "Large pictures lead every page, with the filters quietly at the side.",
        image: fenzacciDesktop,
        alt: "Fenzacci dresses page on a desktop monitor",
      },
      tablet: {
        title: "The new edit",
        grey: "up front",
        text: "The home page opens on the latest edit, then the categories.",
        image: fenzacciTablet,
        alt: "Fenzacci home page on a tablet",
      },
      phone: {
        title: "Made",
        grey: "for phones",
        text: "Categories, sorting and filters are all within reach of a thumb.",
        image: fenzacciPhone,
        alt: "Fenzacci home page and dresses page on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#d9b45b",
      page: "#f3eee3",
      ink: "#12241f",
      key: "#0f5a48",
      band: "#0f3f35",
      onBand: "#f3eee3",
    },
  },
  {
    slug: "vinwear",
    name: "VIN Wear",
    label: "Clothing store and order automation, USA",
    line: "Every garment, its own number.",
    summary:
      "A car-culture clothing store for a client in the USA, where every garment carries its own registration number. The order automation is live: each paid order becomes a print-ready draft, with the number on the sleeve, in about 15 seconds. The new store shown here is still being built.",
    features: [
      "Paid orders turned into print-ready drafts",
      "Registration number placed on every order",
      "Live search suggestions while typing",
      "Category pages with a filter panel",
      "Garment, colour and size choice",
      "Add to cart with slide-in mini-cart",
      "Checkout with delivery choice",
    ],
    details: [
      { label: "In this build", value: "Order automation, product pages, search, filters, cart and checkout." },
    ],
    price: { headline: "Orders without the manual work.", sub: "From paid order to print-ready draft." },
    cta: "Tell us what you still do by hand.",
    /* Home page and one product only, so the design cannot be copied (owner, 2026-12-12).
       The automation is live; the new storefront is not, so the page says so. */
    heroAlt: "VIN Wear on a desktop monitor, a tablet and a phone",
    facts: [
      { label: "Type", value: "Car-culture clothing store" },
      { label: "Market", value: "USA" },
      { label: "Order automation", value: "Live since September 2026" },
      { label: "New store", value: "In progress" },
    ],
    images: { hero: vinwear, open: vinwearOpen, top: vinwearTop, topM: vinwearTopM },
    views: {
      desktop: {
        title: "One product,",
        grey: "every choice",
        text: "Photos, price, style and the cart button stay together on one screen.",
        image: vinwearDesktop,
        alt: "VIN Wear cap page on a desktop monitor",
      },
      tablet: {
        title: "The artwork",
        grey: "leads",
        text: "The home page opens on the latest designs, then every category.",
        image: vinwearTablet,
        alt: "VIN Wear home page on a tablet",
      },
      phone: {
        title: "Made",
        grey: "for one hand",
        text: "The menu and the cart button stay at the bottom, close to the thumb.",
        image: vinwearPhone,
        alt: "VIN Wear home page and cap page on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#f39200",
      page: "#f4f4f6",
      ink: "#1d1d1f",
      key: "#1d1d1f",
      band: "#1d1d1f",
      onBand: "#f4f4f6",
    },
  },
  {
    slug: "duomada",
    name: "Duomada",
    label: "Skylight company website, UK",
    line: "Daylight, designed.",
    summary:
      "A website for a UK skylight and rooflight company, built so the architecture carries the page. Visitors move from full-screen images into skylight collections, category pages and a page for each product, and enquiries come through a contact form.",
    features: [
      "Full-screen hero images",
      "Skylight collections and category pages",
      "Product pages with a request a quote button",
      "Systems, custom design and why-us pages",
      "Contact page with enquiry form",
      "Layouts for desktop, tablet and phone",
    ],
    details: [
      { label: "In this build", value: "Home, collections, categories, products, systems, custom design, about and contact pages." },
    ],
    price: { headline: "Custom business websites.", sub: "Tell us what you need." },
    site: { label: "Visit site", href: "https://duomada.co.uk" },
    cta: "Tell us what you need.",
    /* Home page and one product or page only, so the design cannot be copied (owner, 2026-12-12). */
    heroAlt: "Duomada on a desktop monitor, a tablet and a phone",
    facts: [
      { label: "Type", value: "Business website" },
      { label: "Client", value: "Skylight company" },
      { label: "Market", value: "UK" },
      { label: "Live at", value: "duomada.co.uk" },
    ],
    images: { hero: duomada, open: duomadaOpen, top: duomadaTop, topM: duomadaTopM },
    views: {
      desktop: {
        title: "The architecture",
        grey: "leads",
        text: "Full-screen images open each page, then take visitors into the collections.",
        image: duomadaDesktop,
        alt: "Duomada home page on a desktop monitor",
      },
      tablet: {
        title: "Pictures and details",
        grey: "side by side",
        text: "Every product has its own page, with the quote button beside the picture.",
        image: duomadaTablet,
        alt: "Duomada product page on a tablet",
      },
      phone: {
        title: "From looking",
        grey: "to asking",
        text: "The quote button stays in reach on a phone.",
        image: duomadaPhone,
        alt: "Duomada home page and product page on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#a8262b",
      page: "#f4f2ee",
      ink: "#17212b",
      key: "#a8262b",
      band: "#23476b",
      onBand: "#ffffff",
    },
  },
  {
    slug: "uktop",
    name: "UK Top",
    label: "Custom business website",
    line: "Your best work, shown properly.",
    summary:
      "A business website for a London facade and glazing company, built to show finished work first, with a page for every project, six product ranges and an enquiry form.",
    features: [
      "Home hero carousel",
      "Project pages with a full-screen photo view",
      "Client, architect and key features for each project",
      "Products menu with six ranges",
      "Contact page with enquiry form",
      "Layouts for desktop, tablet and phone",
    ],
    details: [
      { label: "In this build", value: "Home, projects, project pages, products, about and contact pages." },
    ],
    price: { headline: "Custom business websites.", sub: "Tell us what you need." },
    site: { label: "Visit site", href: "https://www.uktop.eu" },
    cta: "Tell us what you need.",
    /* Home page and one product or page only, so the design cannot be copied (owner, 2026-12-12). */
    heroAlt: "UK Top on a desktop monitor, a tablet and a phone",
    facts: [
      { label: "Type", value: "Business website" },
      { label: "Client", value: "Facade and glazing company" },
      { label: "Market", value: "London, UK" },
      { label: "Live at", value: "uktop.eu" },
    ],
    images: { hero: uktop, open: uktopOpen, top: uktopTop, topM: uktopTopM },
    views: {
      desktop: {
        title: "Finished work",
        grey: "first",
        text: "Every project has its own page, with photos, client, architect and key features.",
        image: uktopDesktop,
        alt: "UK Top project page on a desktop monitor",
      },
      tablet: {
        title: "A strong",
        grey: "first view",
        text: "The home page opens on the products, each shown in a real building.",
        image: uktopTablet,
        alt: "UK Top home page on a tablet",
      },
      phone: {
        title: "Every project",
        grey: "in your hand",
        text: "Museums, schools, offices and private houses, easy to look through.",
        image: uktopPhone,
        alt: "UK Top home page and selected work on two phones",
      },
    },
    colors: {
      hero: "#ececef",
      onHero: "#1d1d1f",
      heroAccent: "#a8c5ff",
      page: "#f1f2ee",
      ink: "#141c28",
      key: "#1f5bd0",
      band: "#141c28",
      onBand: "#f1f2ee",
    },
  },
];
