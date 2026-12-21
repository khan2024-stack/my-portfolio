"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

/** A store's home page inside a screen. It scrolls while the mouse is over it; on touch, a tap starts and stops it. */
export default function ScreenScroll({ image, name, device }: { image: StaticImageData; name: string; device: "monitor" | "tablet" }) {
  const [on, setOn] = useState(false);
  return (
    <section className="lv-look" aria-labelledby="lv-look-t">
      <div className="lv-look__t">
        <h2 id="lv-look-t">Look around <em>the store</em></h2>
        <p>
          <span className="lv-hover">Move your mouse over the screen and the home page scrolls.</span>
          <span className="lv-tap">Tap the screen and the home page scrolls.</span>
        </p>
      </div>
      <div className="lv-stage">
        <button type="button" className={`lv-dev is-${device}${on ? " is-on" : ""}`} aria-pressed={on} aria-label={`Scroll the ${name} home page`} onClick={() => setOn((v) => !v)}>
          <span className="lv-dev__s">
            <Image src={image} alt={`${name} home page`} sizes="(max-width: 760px) 95vw, 900px" />
          </span>
        </button>
      </div>
    </section>
  );
}
