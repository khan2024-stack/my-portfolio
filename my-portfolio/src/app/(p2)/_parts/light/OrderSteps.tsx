"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { title: "Paid", text: "A customer pays in the store. The order goes to the automation by itself." },
  { title: "Checked", text: "Garment, colour and size are checked. If something fails, it tries again before it calls a person." },
  { title: "Number placed", text: "The garment’s own number goes on the sleeve. Nobody types it in." },
  { title: "Ready to print", text: "The print-ready draft is waiting, about 15 seconds after payment." },
];
const ROWS = [
  { label: "Payment", value: "Paid", step: 0 },
  { label: "Garment", value: "T-shirt, white, L", step: 1 },
  { label: "Number", value: "SAMPLE-0001", step: 2 },
  { label: "Draft", value: "Ready to print", step: 3 },
];

/** Services: one order, from payment to print-ready draft. Plays once when it comes into view; every step can be chosen. */
export default function OrderSteps() {
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(STEPS.length - 1);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setOn(true);
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return;
    if (step >= STEPS.length - 1) {
      setOn(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 2200);
    return () => window.clearTimeout(id);
  }, [on, step]);

  return (
    <div className="lv-ord">
      <div className="lv-ord__steps">
        {STEPS.map((s, i) => (
          <button key={s.title} type="button" aria-pressed={i === step} className={i <= step ? "is-done" : undefined} onClick={() => { setOn(false); setStep(i); }}>
            <b>{s.title}</b>
            <span>{s.text}</span>
          </button>
        ))}
      </div>
      <div className="lv-ord__show">
        <div className="lv-ord__sheet">
          <h3>Order <span>Sample order</span></h3>
          <dl className="lv-notes">
            {ROWS.map((r) => (
              <div key={r.label} className={step >= r.step ? "is-on" : undefined}>
                <dt>{r.label}</dt>
                <dd><span className="lv-notes__v">{r.value}</span></dd>
              </div>
            ))}
          </dl>
          <button type="button" className="lv-again" onClick={() => { setStep(0); setOn(true); }}>Play again</button>
        </div>
        <div className={`lv-ord__pic at-${step}`} aria-hidden="true" ref={box}>
          <svg viewBox="0 0 420 340">
            <path className="lv-tee" d="M150 42 L96 62 L30 142 L82 184 L112 152 V306 H308 V152 L338 184 L390 142 L324 62 L270 42 C258 74 162 74 150 42 Z" />
            <path className="lv-seam" d="M150 42 C162 88 258 88 270 42 M112 152 L116 96 M308 152 L304 96 M44 131 L94 173 M376 131 L326 173 M112 296 H308" />
            <g className="lv-num"><rect x="-41" y="-12" width="82" height="24" rx="3" /><text x="0" y="4" textAnchor="middle">SAMPLE-0001</text></g>
          </svg>
          <span className="lv-ready">Ready to print</span>
        </div>
      </div>
    </div>
  );
}
