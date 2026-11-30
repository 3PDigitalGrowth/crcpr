import data from "@/content/ai-visibility/2026-12-01.json";
import {
  Alongside,
  BarRow,
  ChatCard,
  Eyebrow,
  GapCard,
  Legend,
  MonthTrack,
  SectionHead,
  SourceSplit,
  StageField,
  TestFlow,
  Timeline,
  TopicRow,
  pct,
  type PlanItem,
} from "@/components/ai-visibility/parts";

/* AI search check for CRC: faith-based organisations. Every number comes from
   content/ai-visibility/2026-12-01.json, built by scripts/ai-visibility/build_data.py
   from the 1 December 2026 probe round (panel 2026-12-faith-v1). Noindex, bare
   (no site chrome), linked only from the email to Lyall. */

/* Instrument Serif's 1 reads like an l at heading sizes, so small counts in headings are words. */
const NUMBER_WORDS: Record<number, string> = {
  1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten",
  11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen",
};
const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);

const topic = (name: string) => {
  const t = data.topics.find((x) => x.topic === name);
  if (!t) throw new Error(`topic missing: ${name}`);
  return { topic: name, hits: t.hits, answers: t.answers };
};

const PLAN: PlanItem[] = [
  { date: "7 Dec", title: "A page on crcpr.com.au for churches and Christian organisations", ...topic("Choosing a PR firm for a faith organisation") },
  { date: "14 Dec", title: "Bringing an international Christian speaker to Australia", ...topic("International ministry visits") },
  { break: "CRC break, 21 December to 21 January" },
  { date: "25 Jan", title: "When a pastor is accused: the first 48 hours for a church board", ...topic("Leader misconduct and transitions") },
  { date: "1 Feb", title: "Media training for pastors: preparing for TV and radio", ...topic("Media training for church leaders") },
  { date: "8 Feb", title: "Christian media or mainstream media: where a ministry's story belongs", ...topic("Mainstream and Christian media") },
  { date: "15 Feb", title: "Abuse allegations: what a church can and can't say publicly", ...topic("Abuse and safeguarding communications") },
  { date: "22 Feb", title: "A crisis communication plan for Australian churches", ...topic("Church crisis communication") },
  { date: "1 Mar", title: "Rebuilding trust after a scandal", ...topic("Reputation management for churches and ministries") },
];

type Gap = (typeof data.gapExamples)[number];
const GAP_NOTES: ((g: Gap) => string)[] = [
  (g) => `Only ${g.auSites} of the ${g.sites} websites quoted ${g.auSites === 1 ? "ends" : "end"} in .au.`,
  (g) => `Church safeguarding offices, here and overseas (${g.auSites} of ${g.sites} end in .au). No communications adviser among them.`,
  (g) => `Christian radio, tourism and visa sites. Jersey Road PR is named in ${g.jerseyRoad} answers, CRC in none.`,
];

export default function AiVisibilityPage() {
  const total = data.total;
  const firmMax = Math.max(...data.firms.map((f) => f.answers));
  const emptyTopics = data.topics.filter((t) => t.hits === 0).length;
  const chat = data.quotes[0];

  return (
    <main>
      {/* header */}
      <header className="border-b border-navy/10">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/crc-2026/crc-logo-ink.png" alt="CRC Public Relations" width={555} height={140} className="h-8 w-auto sm:h-9" />
          <span className="text-right font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary sm:text-[12px]">
            AI search check · 1 Dec 2026
          </span>
        </div>
      </header>

      {/* hero: the thesis and all 479 answers */}
      <section className="mx-auto max-w-[1180px] px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <Eyebrow>Faith-based organisations · what AI says</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-heading text-[42px] leading-[1.04] text-navy sm:text-[60px]">
          When a church asks AI who to call, CRC is in the answer. When it asks what to do, CRC isn&apos;t.
        </h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-text-secondary">
          {data.questions} questions a church, ministry, Christian school or charity would ask. Four AI tools. Every answer below is one dot.
        </p>
        <div className="mt-12">
          <StageField stages={data.stages} />
        </div>
        <div className="mt-10">
          <Legend />
        </div>
      </section>

      {/* how the test works */}
      <section className="border-y border-navy/10 bg-warm-white">
        <div className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 lg:px-8">
          <SectionHead eyebrow="How we tested" title="The same questions, put to the tools people actually use" />
          <div className="mt-10">
            <TestFlow questions={data.questions} engines={data.engines} asks={data.asks} answers={data.answers} />
          </div>
          <p className="mt-6 font-mono text-[12px] text-text-secondary">
            Live web answers, {new Date(data.date).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. One answer failed to load, so {data.answers} rather than{" "}
            {data.answers + data.failed}.
          </p>
        </div>
      </section>

      {/* where CRC already wins */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Where you already win"
          title={`ChatGPT's first pick, ${NUMBER_WORDS[data.chatgptFirst.answers] ?? data.chatgptFirst.answers} times`}
          line="Ask who to hire for a church crisis and CRC is often the first name."
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          {chat ? <ChatCard question={chat.question} engine={chat.engine} text={chat.text} /> : null}
          <div>
            <Eyebrow>Questions where ChatGPT named CRC first</Eyebrow>
            <ul className="mt-4 flex flex-col gap-2">
              {data.chatgptFirst.questions.map((q) => (
                <li key={q} className="flex gap-3 border-b border-navy/10 pb-2 text-[16px] leading-snug text-navy">
                  <span className="mt-1.5 block h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal" />
                  {q}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-text-secondary">
              Perplexity, same Brisbane question: &quot;strongest faith-sector fit&quot;.
            </p>
          </div>
        </div>
      </section>

      {/* by tool */}
      <section className="border-y border-navy/10 bg-warm-white">
        <div className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 lg:px-8">
          <SectionHead eyebrow="By AI tool" title="ChatGPT knows you best. Gemini barely does." />
          <div className="mt-10 flex flex-col gap-5">
            {data.byEngine.map((e) => (
              <BarRow
                key={e.id}
                label={e.label}
                value={e.hits}
                max={e.answers}
                teal
                note={`${e.hits} of ${e.answers} · ${pct(e.hits, e.answers)}%`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* by topic */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="By topic"
          title={`${cap(NUMBER_WORDS[emptyTopics] ?? String(emptyTopics))} topics where AI has nothing from CRC`}
          line="Strongest on Christian schools. Nothing at all on media training, misconduct, visiting speakers or reputation."
        />
        <div className="mt-10">
          {data.topics.map((t) => (
            <TopicRow key={t.topic} {...t} />
          ))}
        </div>
        <div className="mt-6">
          <Legend />
        </div>
      </section>

      {/* the how-to gap */}
      <section className="border-y border-navy/10 bg-warm-white">
        <div className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="The gap"
            title="On how-to questions, AI quotes someone else"
            line={`Across the ${data.howtoSources.answers} how-to and should-we answers, most of the websites AI quoted were overseas.`}
          />
          <div className="mt-10">
            <SourceSplit australian={data.howtoSources.australian} overseas={data.howtoSources.overseas} />
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {data.gapExamples.map((g, i) => (
              <GapCard key={g.question} question={g.question} answers={g.answers} hits={g.hits} sources={g.sources} note={GAP_NOTES[i](g)} />
            ))}
          </div>
        </div>
      </section>

      {/* who AI names instead */}
      <section className="bg-navy">
        <div className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 lg:px-8">
          <SectionHead
            light
            eyebrow="Who AI names instead"
            title={`${cap(NUMBER_WORDS[data.firms.findIndex((f) => f.own)] ?? "Some")} firms are named more often than CRC`}
            line={`Answers naming each firm, out of ${total.answers}.`}
          />
          <div className="mt-10 flex flex-col gap-5">
            {data.firms.map((f) => (
              <BarRow key={f.name} light teal={f.own} label={f.name} value={f.answers} max={firmMax} note={`${f.answers}`} />
            ))}
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1fr]">
            {data.ownSites.map((o) => (
              <div key={o.site} className="rounded-[4px] border border-brand-teal/50 p-5">
                <span className="font-heading text-[40px] leading-none text-brand-teal">{o.answers}</span>
                <p className="mt-2 font-mono text-[12px] text-white/80 [overflow-wrap:anywhere]">{o.site}</p>
              </div>
            ))}
            <div className="rounded-[4px] border border-white/15 p-5">
              <span className="font-heading text-[40px] leading-none text-white/70">{data.competitorSite.answers}</span>
              <p className="mt-2 font-mono text-[12px] text-white/60">{data.competitorSite.site}</p>
            </div>
          </div>
          <p className="mt-4 font-mono text-[12px] text-white/60">
            Answers quoting each website. Crisis Communications Australia is doing most of CRC&apos;s work.
          </p>
        </div>
      </section>

      {/* the plan */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="The plan"
          title="Eight pieces, each aimed at a gap"
          line="Practical, general, no clients named. The abuse piece is checked by your legal contacts first."
        />
        <div className="mt-12">
          <Timeline items={PLAN} />
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 lg:px-8">
          <SectionHead light eyebrow="Alongside the articles" title="What others say about you counts most" />
          <div className="mt-10">
            <Alongside />
          </div>
        </div>
      </section>

      {/* measuring */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="How we'll know"
          title="The same 60 questions, every month"
          line="Asked again on the 2nd of each month, so the change is measured, not guessed."
        />
        <div className="mt-10">
          <MonthTrack hits={total.hits} answers={total.answers} />
        </div>
      </section>

      <footer className="border-t border-navy/10">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-4 py-8 font-mono text-[12px] text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            Prepared for CRC Public Relations. Live answers from {data.engines.join(", ")}, 1 December 2026.
          </span>
          <a href="https://www.3pdigital.com.au" className="text-text-secondary underline-offset-4 hover:underline">
            Proudly supported by 3P Digital
          </a>
        </div>
      </footer>
    </main>
  );
}
