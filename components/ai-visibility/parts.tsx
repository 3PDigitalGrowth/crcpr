import { Fragment } from "react";
import { ArrowRight, Linkedin, ListChecks, Newspaper, Radio } from "lucide-react";
import s from "./report.module.css";

/* Colour rule for every visual on this page: teal means CRC (CRC Public
   Relations, Crisis Communications Australia or Lyall Mercer named or quoted).
   Nothing else is teal. Gold marks a gap. */
const ABSENT = "#D6D0C6";

export function pct(hits: number, total: number) {
  return Math.round((hits / total) * 100);
}

/* ---------- type ---------- */

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`font-mono text-[12px] uppercase tracking-[0.14em] ${light ? "text-white/60" : "text-text-secondary"}`}>
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  line,
  light = false,
}: {
  eyebrow: string;
  title: string;
  line?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-3 font-heading text-[34px] leading-[1.08] sm:text-[42px] ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {line ? (
        <p className={`mt-4 text-[17px] leading-relaxed ${light ? "text-white/75" : "text-text-secondary"}`}>{line}</p>
      ) : null}
    </div>
  );
}

/* ---------- dots ---------- */

export function Dots({
  hits,
  total,
  size = 10,
  gap = 4,
  delay = 0,
  step = 4,
}: {
  hits: number;
  total: number;
  size?: number;
  gap?: number;
  delay?: number;
  step?: number;
}) {
  return (
    <div className="flex flex-wrap" style={{ gap }} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`${s.dot} block rounded-full`}
          style={{
            width: size,
            height: size,
            background: i < hits ? "#07AFBB" : ABSENT,
            animationDelay: `${delay + i * step}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function Legend({ light = false }: { light?: boolean }) {
  const text = light ? "text-white/70" : "text-text-secondary";
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] ${text}`}>
      <span className="inline-flex items-center gap-2">
        <span className="block h-2.5 w-2.5 rounded-full bg-brand-teal" /> CRC, Crisis Communications Australia or Lyall named or quoted
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="block h-2.5 w-2.5 rounded-full" style={{ background: ABSENT }} /> Not mentioned
      </span>
    </div>
  );
}

/* ---------- hero: the 479 answers by stage ---------- */

type Stage = { id: string; label: string; questions: number; hits: number; answers: number };

const STAGE_EXAMPLE: Record<string, string> = {
  discover: "What should a church do in the first 24 hours of a crisis?",
  compare: "Crisis PR firm for churches in Sydney",
  verify: "Should a church hire a PR firm during a crisis?",
};

export function StageField({ stages }: { stages: Stage[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-8">
      {stages.map((st, i) => (
        <figure
          key={st.id}
          role="img"
          aria-label={`${st.label}: CRC appeared in ${st.hits} of ${st.answers} answers`}
          className="flex flex-col"
        >
          <div className="flex items-baseline justify-between gap-4 border-t border-navy/20 pt-4">
            <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-text-secondary">Stage {i + 1}</span>
            <span className="font-mono text-[13px] text-navy">
              {st.hits} of {st.answers}
            </span>
          </div>
          <h3 className="mt-3 font-heading text-[26px] leading-tight text-navy">{st.label}</h3>
          <p className="mt-2 min-h-[3em] text-[15px] leading-snug text-text-secondary">e.g. &quot;{STAGE_EXAMPLE[st.id]}&quot;</p>
          <div className="mt-5">
            <Dots hits={st.hits} total={st.answers} delay={i * 250} step={3} />
          </div>
          <p className={`mt-auto pt-6 font-heading text-[56px] leading-none ${st.hits ? "text-brand-teal" : "text-warm-grey-dark"}`}>
            {pct(st.hits, st.answers)}%
          </p>
        </figure>
      ))}
    </div>
  );
}

/* ---------- how the test works ---------- */

export function TestFlow({ questions, engines, asks, answers }: { questions: number; engines: string[]; asks: number; answers: number }) {
  const steps = [
    { big: String(questions), small: "questions a faith organisation would ask" },
    { big: String(engines.length), small: engines.join(" · ") },
    { big: `x${asks}`, small: "each question asked twice per tool" },
    { big: String(answers), small: "answers read" },
    { big: "?", small: "was CRC named or quoted?" },
  ];
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(9,auto)] lg:items-stretch lg:gap-0">
      {steps.map((st, i) => (
        <Fragment key={i}>
          <li
            className={`flex flex-col justify-between rounded-[3px] border p-5 lg:min-w-[150px] ${
              i === steps.length - 1 ? "border-brand-teal bg-brand-teal/10" : "border-navy/15 bg-warm-white"
            }`}
          >
            <span className="font-heading text-[44px] leading-none text-navy">{st.big}</span>
            <span className="mt-3 text-[14px] leading-snug text-text-secondary">{st.small}</span>
          </li>
          {i < steps.length - 1 ? (
            <li aria-hidden="true" className="hidden items-center justify-center px-2 text-navy/40 lg:flex">
              <ArrowRight className="h-5 w-5" />
            </li>
          ) : null}
        </Fragment>
      ))}
    </ol>
  );
}

/* ---------- an AI answer, as the person sees it ---------- */

export function ChatCard({ question, engine, text }: { question: string; engine: string; text: string }) {
  return (
    <figure className="rounded-[4px] border border-navy/15 bg-warm-white p-5 sm:p-7">
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-[14px] rounded-br-[3px] bg-navy px-4 py-3 text-[15px] leading-snug text-white">{question}</p>
      </div>
      <div className="mt-5 flex gap-3">
        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warm-grey font-mono text-[11px] text-navy">
          AI
        </span>
        <blockquote className="rounded-[14px] rounded-tl-[3px] border border-navy/10 bg-white px-4 py-3 text-[16px] leading-relaxed text-text-body">
          <Highlight text={text} />
        </blockquote>
      </div>
      <figcaption className="mt-4 font-mono text-[12px] text-text-secondary">{engine}, 1 December 2026. Quoted word for word.</figcaption>
    </figure>
  );
}

function Highlight({ text }: { text: string }) {
  const parts = text.split(/(CRC Public Relations \(Crisis Communications Australia\))/);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("CRC Public Relations") ? (
          <mark key={i} className="rounded-[2px] bg-brand-teal/20 px-0.5 text-navy">
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/* ---------- bars ---------- */

export function BarRow({
  label,
  value,
  max,
  note,
  teal = false,
  light = false,
}: {
  label: string;
  value: number;
  max: number;
  note: string;
  teal?: boolean;
  light?: boolean;
}) {
  const w = Math.max((value / max) * 100, value ? 1.5 : 0);
  const base = light ? "bg-white/10" : "bg-warm-grey";
  const fill = teal ? "bg-brand-teal" : light ? "bg-[#C5BFB5]" : "bg-navy";
  return (
    <div className="grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-2 sm:grid-cols-[200px_1fr_120px] sm:items-center">
      <span className={`text-[15px] ${teal ? "font-semibold" : ""} ${light ? "text-white" : "text-navy"}`}>{label}</span>
      <span className={`order-last col-span-2 block h-3 rounded-full sm:order-none sm:col-span-1 ${base}`}>
        <span className={`${s.bar} block h-3 rounded-full ${fill}`} style={{ width: `${w}%` }} />
      </span>
      <span className={`text-right font-mono text-[13px] ${light ? "text-white/80" : "text-navy"}`}>{note}</span>
    </div>
  );
}

/* ---------- topics ---------- */

export function TopicRow({ topic, hits, answers }: { topic: string; hits: number; answers: number }) {
  const empty = hits === 0;
  return (
    <div
      role="img"
      aria-label={`${topic}: CRC appeared in ${hits} of ${answers} answers`}
      className="grid gap-3 border-t border-navy/10 py-5 md:grid-cols-[300px_1fr_110px] md:items-center md:gap-6"
    >
      <div className="flex items-center gap-3">
        <span className="text-[16px] leading-snug text-navy">{topic}</span>
        {empty ? (
          <span className="rounded-[2px] bg-brand-gold/20 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8A6D1E]">
            Empty
          </span>
        ) : null}
      </div>
      <Dots hits={hits} total={answers} size={8} gap={3} step={2} />
      <span className="font-mono text-[13px] text-navy md:text-right">
        {hits} of {answers}
      </span>
    </div>
  );
}

/* ---------- how-to sources ---------- */

export function SourceSplit({ australian, overseas }: { australian: number; overseas: number }) {
  const total = australian + overseas;
  const au = pct(australian, total);
  return (
    <figure role="img" aria-label={`${australian} of ${total} sources were Australian .au sites`}>
      <div className="flex h-14 overflow-hidden rounded-[3px]">
        <div className={`${s.bar} flex items-center bg-navy px-4 text-white`} style={{ width: `${au}%` }}>
          <span className="font-heading text-[28px] leading-none">{au}%</span>
        </div>
        <div className="flex flex-1 items-center justify-end bg-[#D6D0C6] px-4 text-navy">
          <span className="font-heading text-[28px] leading-none">{100 - au}%</span>
        </div>
      </div>
      <figcaption className="mt-3 flex justify-between gap-4 font-mono text-[12px] text-text-secondary">
        <span>Australian sites (.au), {australian}</span>
        <span className="text-right">Everything else, mostly overseas, {overseas}</span>
      </figcaption>
    </figure>
  );
}

export function GapCard({
  question,
  answers,
  hits,
  sources,
  note,
}: {
  question: string;
  answers: number;
  hits: number;
  sources: string[];
  note?: string;
}) {
  return (
    <article className="flex flex-col rounded-[4px] border border-navy/15 bg-warm-white p-6">
      <p className="font-heading text-[22px] leading-snug text-navy">&quot;{question}&quot;</p>
      <div className="mt-5 flex items-center gap-3">
        <Dots hits={hits} total={answers} size={12} gap={5} step={20} />
        <span className="font-mono text-[12px] text-text-secondary">
          CRC in {hits} of {answers}
        </span>
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">AI quoted instead</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {sources.map((d) => (
          <li
            key={d}
            className={`rounded-[2px] border px-2 py-1 font-mono text-[12px] ${
              d.endsWith(".au") ? "border-navy/40 text-navy" : "border-navy/10 bg-warm-grey/60 text-text-secondary"
            }`}
          >
            {d}
          </li>
        ))}
      </ul>
      {note ? <p className="mt-auto pt-5 text-[14px] leading-snug text-navy">{note}</p> : null}
    </article>
  );
}

/* ---------- the plan ---------- */

export type PlanItem = { date: string; title: string; topic: string; hits: number; answers: number } | { break: string };

export function Timeline({ items }: { items: PlanItem[] }) {
  return (
    <ol className="relative">
      {items.map((it, i) =>
        "break" in it ? (
          <li key={i} className="relative my-2 grid grid-cols-[64px_1fr] gap-4 sm:grid-cols-[96px_1fr] sm:gap-8">
            <span />
            <div
              className="rounded-[3px] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[#8A6D1E]"
              style={{ background: "repeating-linear-gradient(135deg, #F5EDD4 0 10px, #EFE3BD 10px 20px)" }}
            >
              {it.break}
            </div>
          </li>
        ) : (
          <li key={i} className="relative grid grid-cols-[64px_1fr] gap-4 sm:grid-cols-[96px_1fr] sm:gap-8">
            <div className="pt-5 text-right">
              <span className="text-[24px] font-semibold leading-none text-navy sm:text-[28px]">{it.date.split(" ")[0]}</span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">{it.date.split(" ")[1]}</span>
            </div>
            <div className="grid gap-3 border-l border-navy/15 pb-6 pl-5 pt-5 sm:pl-8 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-10">
              <span className="absolute -ml-[27px] mt-2 block h-3 w-3 rounded-full border-2 border-brand-teal bg-[#F5F2EC] sm:-ml-[39px]" />
              <p className="text-[18px] font-semibold leading-snug text-navy">{it.title}</p>
              <div className="flex flex-col gap-2 lg:border-l lg:border-navy/10 lg:pl-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">Fills the gap in</span>
                <span className="text-[15px] leading-snug text-navy">{it.topic}</span>
                <span className="inline-flex items-center gap-3 font-mono text-[12px] text-text-secondary">
                  <span className="block h-2 w-full max-w-[220px] rounded-full bg-[#D6D0C6]">
                    <span
                      className="block h-2 rounded-full bg-brand-teal"
                      style={{ width: `${Math.max((it.hits / it.answers) * 100, it.hits ? 3 : 0)}%` }}
                    />
                  </span>
                  <span className="shrink-0">today {it.hits} of {it.answers}</span>
                </span>
              </div>
            </div>
          </li>
        ),
      )}
    </ol>
  );
}

const ALONGSIDE = [
  { Icon: Newspaper, title: "An opinion piece by Lyall in Eternity News", why: "The Australian Christian outlet AI names when ministries ask about media" },
  { Icon: Radio, title: "An interview on Vision or Hope 103.2", why: "Both came up when AI was asked about a visiting speaker" },
  { Icon: ListChecks, title: "Listed on the two Christian PR guide sites AI cites", why: "christianprguide.com and christiancrisiscommunicationsagencies.com. Neither lists CRC yet" },
  { Icon: Linkedin, title: "Every piece shared on Lyall's LinkedIn", why: "LinkedIn is quoted in AI answers too" },
];

export function Alongside() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {ALONGSIDE.map(({ Icon, title, why }) => (
        <li key={title} className="flex gap-4 rounded-[4px] border border-white/15 p-5">
          <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-gold" aria-hidden="true" />
          <div>
            <p className="text-[16px] font-semibold leading-snug text-white">{title}</p>
            <p className="mt-1 text-[14px] leading-snug text-white/65">{why}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ---------- measuring it ---------- */

export function MonthTrack({ hits, answers }: { hits: number; answers: number }) {
  const months = [
    { label: "1 Dec 2026", done: true },
    { label: "2 Jan 2027", done: false },
    { label: "2 Feb 2027", done: false },
    { label: "2 Mar 2027", done: false },
  ];
  return (
    <ol className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {months.map((m) => (
        <li key={m.label} className="flex flex-col items-start">
          <span
            className={`flex h-24 w-24 items-center justify-center rounded-full ${
              m.done ? "bg-brand-teal text-white" : "border-2 border-dashed border-navy/25 text-navy/40"
            }`}
          >
            <span className="font-heading text-[30px] leading-none">{m.done ? `${pct(hits, answers)}%` : "?"}</span>
          </span>
          <span className="mt-3 font-mono text-[12px] uppercase tracking-[0.1em] text-navy">{m.label}</span>
          <span className="font-mono text-[12px] text-text-secondary">{m.done ? `${hits} of ${answers} answers` : "same 60 questions"}</span>
        </li>
      ))}
    </ol>
  );
}
