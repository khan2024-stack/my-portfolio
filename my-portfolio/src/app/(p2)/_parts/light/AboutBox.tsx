"use client";

import { useRef, useState } from "react";

/** "How I work" text: a scrollable box that fades at the bottom, and a
 *  Read more / Show less toggle that opens the full text in place. */
export function AboutBox({ paras }: { paras: string[] }) {
  const [open, setOpen] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const onScroll = () => {
    const el = box.current;
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4);
  };

  const toggle = () => {
    if (open && box.current) box.current.scrollTop = 0;
    setOpen(!open);
    setAtEnd(false);
  };

  return (
    <>
      <div
        ref={box}
        id="how-i-work"
        className={`lx-ab__box${open ? " is-open" : ""}${atEnd ? " is-end" : ""}`}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="How I work"
      >
        {paras.map((p, i) => (
          <p key={i} className={i === 0 ? "lx-ab__p1" : undefined}>{p}</p>
        ))}
      </div>
      <button type="button" className="lx-ab__more" onClick={toggle} aria-expanded={open} aria-controls="how-i-work">
        {open ? "Show less" : "Read more"} <span aria-hidden="true">{open ? "↑" : "↓"}</span>
      </button>
    </>
  );
}
