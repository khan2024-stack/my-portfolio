"use client";

import { useEffect, useState } from "react";

/** One line of the call: who speaks, the words, and the second it starts. */
type Line = { who: "sara" | "caller"; text: string; at: number };
type Note = { label: string; value: string; line: number };
type Call = { lines: Line[]; notes: Note[]; end: number };

/* A written sample, not a recorded customer call. Text only: a recording of Sara can be added later. */
const CALLS: Record<"en" | "ar", Call> = {
  en: {
    end: 28,
    lines: [
      { who: "sara", at: 0.2, text: "Hello, this is Sara. How can I help you today?" },
      { who: "caller", at: 3, text: "Hi. How much is a full detail for an SUV?" },
      { who: "sara", at: 6, text: "For an SUV, a full detail is 450 dirhams. It takes about four hours. Shall I book it for you?" },
      { who: "caller", at: 11.5, text: "Yes please. Tomorrow at ten in the morning." },
      { who: "sara", at: 14, text: "Tomorrow at ten. What name should I put on the booking?" },
      { who: "caller", at: 17, text: "Omar." },
      { who: "sara", at: 18.5, text: "Thank you, Omar. Your SUV is booked for tomorrow at ten." },
      { who: "caller", at: 22, text: "Sorry, what was the price again?" },
      { who: "sara", at: 24.5, text: "450 dirhams for the full detail. See you tomorrow, Omar." },
    ],
    notes: [
      { label: "Service", value: "Full detail, SUV", line: 1 },
      { label: "Price", value: "450 dirhams", line: 2 },
      { label: "Time", value: "Tomorrow, 10:00", line: 3 },
      { label: "Name", value: "Omar", line: 5 },
      { label: "Booking", value: "Confirmed", line: 6 },
    ],
  },
  ar: {
    end: 28,
    lines: [
      { who: "sara", at: 0.2, text: "هلا، معاك سارة. كيف أقدر أساعدك؟" },
      { who: "caller", at: 3, text: "هلا، بكم التنظيف الكامل لسيارة دفع رباعي؟" },
      { who: "sara", at: 6, text: "التنظيف الكامل لسيارة الدفع الرباعي بـ 450 درهم، وياخذ تقريباً أربع ساعات. تحب أحجز لك؟" },
      { who: "caller", at: 11.5, text: "إي، باجر الساعة عشر الصبح." },
      { who: "sara", at: 14, text: "تمام، باجر الساعة عشر. شو الاسم للحجز؟" },
      { who: "caller", at: 17, text: "عمر." },
      { who: "sara", at: 18.5, text: "شكراً عمر، حجزك مؤكد باجر الساعة عشر الصبح." },
      { who: "caller", at: 22, text: "عفواً، كم كان السعر؟" },
      { who: "sara", at: 24.5, text: "450 درهم للتنظيف الكامل. نشوفك باجر يا عمر." },
    ],
    notes: [
      { label: "Service", value: "Full detail, SUV", line: 1 },
      { label: "Price", value: "450 dirhams", line: 2 },
      { label: "Time", value: "Tomorrow, 10:00", line: 3 },
      { label: "Name", value: "Omar", line: 5 },
      { label: "Booking", value: "Confirmed", line: 6 },
    ],
  },
};

/** Sara's page: play a sample call. The words appear line by line and the booking fills in beside them. */
export default function SampleCall() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [on, setOn] = useState(false);
  /* null = not started: the whole call can be read. */
  const [pos, setPos] = useState<number | null>(null);
  const call = CALLS[lang];

  useEffect(() => {
    if (!on) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const step = (now - last) / 1000;
      last = now;
      setPos((p) => Math.min((p ?? 0) + step, call.end));
    }, 100);
    return () => window.clearInterval(id);
  }, [on, call]);

  const done = pos !== null && pos >= call.end - 0.3;
  useEffect(() => {
    if (done) setOn(false);
  }, [done]);

  function toggle() {
    if (on) {
      setOn(false);
      return;
    }
    if (done || pos === null) setPos(0);
    setOn(true);
  }

  function choose(next: "en" | "ar") {
    setOn(false);
    setPos(null);
    setLang(next);
  }

  const now = pos === null ? call.lines.length : call.lines.filter((l) => l.at <= pos).length - 1;
  const label = on ? "Pause" : done ? "Play again" : pos === null ? "Follow the call" : "Continue";

  return (
    <section className="lv-call" aria-labelledby="lv-call-t">
      <div className="lv-call__l">
        <h2 id="lv-call-t">Follow a call</h2>
        <p>A caller asks for a price and books a time. Watch the booking fill in while they talk.</p>
        <div className="lv-seg" role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === "en"} onClick={() => choose("en")}>English</button>
          <button type="button" aria-pressed={lang === "ar"} onClick={() => choose("ar")} lang="ar">العربية</button>
        </div>
        <dl className="lv-notes">
          {call.notes.map((n) => {
            const show = now >= n.line;
            return (
              <div key={n.label} className={show ? "is-on" : undefined}>
                <dt>{n.label}</dt>
                <dd><span className="lv-notes__v">{n.value}</span></dd>
              </div>
            );
          })}
        </dl>
        <button type="button" className="lv-play" onClick={toggle}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
            {on ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M3.5 1.8v12.4L14 8z" />}
          </svg>
          {label}
        </button>
        <span className="lv-bar" aria-hidden="true"><i style={{ transform: `scaleX(${pos === null ? 0 : pos / call.end})` }} /></span>
        <small>A written sample call with a sample price.</small>
      </div>
      <ol className="lv-lines" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
        {call.lines.map((l, i) => (
          <li key={i} className={`is-${l.who}${pos !== null && i > now ? " is-next" : ""}`}>
            <b>{lang === "ar" ? (l.who === "sara" ? "سارة" : "المتصل") : l.who === "sara" ? "Sara" : "Caller"}</b>
            <p>{l.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
