import type { Metadata } from "next";
import { SITE_TITLE } from "@/app/portfolio-content/seo";
import LightHome from "./_parts/light/LightHome";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
};

/**
 * Home — light design (2026-12-07). All sections live in LightHome;
 * the previous home (dark hero, ticker, Why band) is on branch
 * backup/2026-12-07-solid-black-design.
 */
export default function Portfolio2() {
  return <LightHome />;
}
