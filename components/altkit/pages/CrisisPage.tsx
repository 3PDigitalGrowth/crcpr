import Image from "next/image";
import Link from "next/link";
import { Check, Phone, Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PAGE_HERO_ASIDES } from "@/config/pageHeroAsides";
import { ClosingCTA } from "../blocks";
import { CONCEPTS, type ConceptId } from "../concepts";
import { MEDIA, PHOTOS } from "../data";
import { FramedPhoto } from "../media";
import { EnquiryForm } from "../forms";
import { getA1Posts, toCard } from "../insights";
import { Reveal } from "../motion";
import { PostCard } from "../PostCard";
import { BlueRule, Container, Eyebrow, GhostWord, H2, Section } from "../primitives";
import { ResourceCard } from "../ResourceCard";
import { PageResource } from "@/components/shared/PageResource";

/* Copy is carried over verbatim from /services/crisis-communications. */

export const crisisMetadata = (id: ConceptId) => ({
  robots: { index: false, follow: false },
  title: `Crisis Communications | ${CONCEPTS[id].name} | CRC Public Relations`,
  description:
    "Crisis communications counsel and 24/7 crisis response for organisations across Australia. Crisis plans, simulation exercises, spokesperson preparation, and immediate support. Call 1300 182 186.",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Crisis Communications",
  provider: { "@type": "ProfessionalService", name: "CRC Public Relations", url: "https://crcpr.com.au" },
  description:
    "24/7 crisis communications response, crisis planning, simulation exercises, and post-crisis recovery for organisations across Australia.",
  areaServed: "AU",
  serviceType: "Crisis Communications Consulting",
};

const proofItems = [
  {
    label: "Urgent support",
    value: "24/7 access",
    detail:
      "Active crisis matters are handled by experienced advisers, not passed through a generic agency support model.",
  },
  {
    label: "Preparation",
    value: "Plan, train, test",
    detail:
      "Prepared organisations respond faster because their plans, spokespeople, and escalation pathways have already been tested.",
  },
  {
    label: "Recovery",
    value: "Opportunity",
    detail:
      "We focus not only on the present, but turning the challenge into an opportunity to build greater stakeholder trust moving forward.",
  },
];

const failures = [
  {
    title: "Waiting for certainty",
    body: "By the time every detail is confirmed, the narrative is often already moving without you.",
  },
  {
    title: "Using the wrong channel",
    body: "Staff, stakeholders, regulators, and media rarely need the same message in the same order.",
  },
  {
    title: "Saying too much too soon",
    body: "Early overstatement creates contradictions later and makes recovery materially harder.",
  },
];

const expectations = [
  {
    title: "Speed with discipline",
    body: "Fast advice matters, but this doesn't mean reacting without thought and strategy.",
  },
  {
    title: "Message authenticity",
    body: "Your statements, staff updates, media responses, and other communication must connect on an emotional level.",
  },
  {
    title: "Wise guidance",
    body: "Crises are not the time to learn on the job. They require experienced judgement built from previous high-stakes situations.",
  },
];

const supportWays = [
  {
    title: "Crisis preparedness, before it happens",
    body: [
      "The best crisis response begins well before the crisis occurs. We work with organisations to develop crisis communications plans, conduct vulnerability assessments that identify the specific scenarios most likely to threaten your reputation, run crisis simulation exercises that test your people and your process under pressure, and train your spokespeople to perform at their best when the stakes are highest.",
      "Organisations whose people are emotionally prepared and have a tested crisis plan respond faster, with greater discipline, and with measurably better outcomes than those without one. This is not an opinion. It is documented consistently across every major crisis communications study and played out in real-life situations.",
    ],
  },
  {
    title: "Active crisis response, when it is happening now",
    body: [
      "When a crisis is live, CRC Public Relations provides immediate counsel that brings order to a chaotic situation. We join your crisis team, establish media protocols, prepare spokespeople, coordinate communications across stakeholder groups, manage media enquiries, and provide the strategic direction that keeps your organisation ahead of the story.",
      "We are available 24 hours a day, seven days a week. We do not pass crisis calls to juniors. Your situation is managed by advisers with the experience and judgment to make difficult calls under pressure.",
    ],
  },
  {
    title: "Post-crisis recovery, rebuilding what matters",
    body: [
      "The crisis itself is rarely the whole story. How an organisation is perceived after a crisis, whether it is seen as having handled itself with integrity, transparency, and accountability, shapes its reputation for years. We provide post-crisis communications strategy that rebuilds stakeholder trust, addresses the narrative established during the event, and positions your organisation for long-term recovery.",
    ],
  },
];

const faqs = [
  {
    question: "Do you only get involved when the crisis is already public?",
    answer:
      "No. Many organisations engage CRC Public Relations before a crisis becomes public so their plans, spokespeople, and escalation pathways are properly tested. Others call when the matter is already live and immediate support is required.",
  },
  {
    question: "What does a crisis communications engagement usually include?",
    answer:
      "Depending on the situation, it can include planning, simulations, spokesperson preparation, first-response messaging, media management, stakeholder communications, and post-crisis recovery advice. The exact mix changes by client and pressure point.",
  },
  {
    question: "Who handles the work during a high-pressure matter?",
    answer:
      "Experienced advisers. CRC Public Relations does not route crisis matters through a junior account structure. Active situations are handled directly by experienced advisers with crisis judgement and newsroom understanding.",
  },
];

export function CrisisPage({ id }: { id: ConceptId }) {
  // Live site: a media photo from CRC's past work, not another photo of Lyall
  // (Lyall, 18 Nov 2026). The concept pages keep the version they were shown with.
  const site = id === "site";
  // Lyall, 29 Nov 2026: someone with a crisis wants to reach us, not collect things. On the
  // live site the page keeps the call line at the top, one checklist near the end, and the
  // confidential enquiry form as its closing block. The hero button, the second call box
  // and the closing panel are gone. The concept pages keep the version they were shown with.
  // "The first 15 minutes" body copy: beside the heading on the review concepts, under it on the live site.
  const firstFifteenBody = (
    <div className="space-y-5 text-base leading-relaxed text-muted">
      <p>
        When a crisis becomes public, in this age of digital and social media, the first 15 minutes is a key
        timeframe. Too many organisations don&apos;t understand this and make predictable mistakes: they wait too
        long for more information, or respond through the wrong channel, or say more than they should before the
        facts are established. Each mistake compounds the one prior.
      </p>
      <p>We help prepare you to be crisis-ready.</p>
    </div>
  );
  const enquiry = (
    <Section tone="base" className="py-16 md:py-24" ariaLabel="Confidential enquiry">
      <div className="orb -right-40 top-10 h-[36rem] w-[36rem]" aria-hidden />
      <Container className="grid gap-10 lg:grid-cols-[0.85fr,1.15fr] lg:gap-14">
        <div>
          <Eyebrow>Confidential enquiry</Eyebrow>
          <H2 className="mt-4">Need crisis communications support or preparedness advice?</H2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Use this form for confidential advice on crisis planning, simulation exercises, spokesperson preparation, or
            post-crisis recovery. If the matter is already active, call us immediately instead.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Crisis plans, simulation exercises, and spokesperson preparation",
              "Support for active incidents and board-facing matters",
              "Post-crisis recovery and stakeholder trust rebuilding",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-strong kit-r p-6 md:p-8">
          <EnquiryForm
            defaultMessage="We need confidential crisis communications advice."
            submitLabel="Send confidential enquiry"
            disclaimer="Confidential and reviewed by a crisis adviser."
          />
        </div>
      </Container>
    </Section>
  );
  const aside = PAGE_HERO_ASIDES.crisisTrust;
  const readingFor = getA1Posts(CONCEPTS[id].base)
    .filter((p) => p.category === "Crisis Communications")
    .slice(0, 2)
    .map(toCard);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <a
        href={siteConfig.phone.href}
        className="block bg-[#1c74bc] px-4 py-2.5 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#155e9a]"
      >
        Need immediate crisis support? Call {siteConfig.phone.display} | Available 24/7
      </a>

      {/* ---------- HERO ---------- */}
      <Section tone="deep" className="pb-16 md:pb-20">
        <div className="orb -left-64 -top-40 h-[44rem] w-[44rem]" aria-hidden />
        <Container className="grid gap-10 pt-12 md:pt-16 lg:grid-cols-[1.1fr,0.9fr] lg:items-center lg:gap-14">
          <Reveal>
            <Eyebrow>Crisis communications</Eyebrow>
            <h1 className="kit-display kit-h1 mt-5">When a crisis breaks, experience is everything.</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              24/7 crisis response, crisis communications planning, and simulation exercises. When you need experienced
              counsel, we are available immediately.
            </p>
            {site ? null : (
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link href="/contact" className="btn btn-primary">
                  Book a consultation
                </Link>
                <a href={siteConfig.phone.href} className="flex items-center gap-2 text-sm font-semibold">
                  <Phone className="h-4 w-4 text-accent" aria-hidden />
                  Or call {siteConfig.phone.display}
                </a>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="kit-r relative aspect-[4/3] overflow-hidden">
              <Image
                src={site ? MEDIA.mediaDoorstop : PHOTOS.lyallPhoneLaptop}
                alt={site ? "Television crews at a media doorstop" : "Lyall Mercer taking a call in the CRC Public Relations office"}
                quality={site ? 85 : undefined}
                fill
                priority
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="glass-strong kit-r relative z-10 mx-4 -mt-10 p-5 sm:ml-auto sm:mr-6 sm:w-80 lg:absolute lg:-bottom-8 lg:-left-10 lg:m-0">
              <p className="text-xs text-muted">Direct strategic counsel</p>
              <p className="kit-display mt-2 text-3xl leading-none text-accent">{siteConfig.stats.yearsTrading}</p>
              <p className="mt-1.5 text-sm text-muted">Years serving organisations across Australia and the Pacific</p>
              <div className="my-3 h-px bg-[var(--line)]" />
              <p className="text-sm font-bold">{aside.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{aside.body}</p>
            </div>
          </Reveal>
        </Container>

        <Container className="mt-16 md:mt-20">
          <div className="border-t border-line pt-12">
            <Eyebrow>Why CRC Public Relations</Eyebrow>
            <H2 className="mt-4 max-w-3xl">The first decisions in a crisis shape everything that follows.</H2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {proofItems.map((item, i) => (
                <Reveal key={item.label} delay={i * 0.06} className="h-full">
                  <div className="glass kit-r h-full p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{item.label}</p>
                    <p className="kit-display mt-3 text-xl md:text-2xl">{item.value}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- BEING CRISIS-READY ---------- */}
      <Section tone="base" className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:gap-16">
          <div>
            <Eyebrow>Being crisis-ready</Eyebrow>
            <H2 className="mt-4">What does it mean to be crisis-ready?</H2>
            <p className="kit-display mt-5 text-xl leading-snug text-accent">Crisis planning is a mindset, not a document.</p>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
              <p>
                A tailored and tested crisis communications plan is essential for every organisation, but it must be
                accompanied by a readiness, logistical and emotional, to respond to any issue or crisis.
              </p>
              <p>
                CRC Public Relations believes that readiness means understanding the value of effective, transparent
                communication that connects with your stakeholders as soon as a major issue or crisis hits, and backing
                this up with a tested plan, prepared spokespeople, and the guidance of outside crisis communications
                counsel.
              </p>
              <p>
                If you don&apos;t, there can be major ramifications. Melissa Agnes, CEO of the Crisis Ready Institute in
                the USA (who we partner with to present the Crisis Masterclass for crisis leaders) defines these
                ramifications as the &quot;Crisis Response Penalty&quot;.
              </p>
            </div>
          </div>
          <div className="lg:pt-10">
            <aside className="glass kit-r p-6 md:p-8">
              <Eyebrow>The Crisis Response Penalty</Eyebrow>
              <blockquote className="mt-4 border-l-[3px] border-[#1c74bc] pl-5 text-lg font-semibold leading-snug">
                &quot;When organisations fail to respond effectively in the right timeline, the longer you wait, the more
                you lose ownership of the narrative, the more trust erodes, and the greater the material impact
                becomes.&quot;
              </blockquote>
              <p className="mt-3 pl-5 text-sm text-muted">
                Melissa Agnes, CEO of the Crisis Ready Institute (presenter of our Crisis Masterclass for crisis leaders)
              </p>
            </aside>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
              <p>
                But as Melissa also notes: &quot;The Crisis Response Penalty is preventable... when you have the right
                mindset, skillset, and capabilities in place&quot;.
              </p>
              <p>
                In a crisis, hesitation and overreaction can be equally costly. That&apos;s why preparation and the right
                guidance not only helps to navigate through a crisis, but to turn them into opportunities to build even
                greater trust.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- THE FIRST 15 MINUTES (as on the live page, no emphasis added) ---------- */}
      <Section tone="deep" className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr,1fr] lg:gap-16">
            <div>
              <Eyebrow>Urgent timeframe</Eyebrow>
              <H2 className="mt-4">The first 15 minutes</H2>
              <p className="mt-5 text-lg leading-relaxed">
                The best scenario when a crisis hits is to have the time to respond. But usually this isn&apos;t possible.
              </p>
              {site ? <div className="mt-6">{firstFifteenBody}</div> : null}
            </div>
            {site ? (
              // Live site: text left, the media scrum right, stretched to the text block's height.
              <FramedPhoto
                src={MEDIA.mediaScrum}
                alt="Reporters and camera crews pressing microphones towards a spokesperson"
                ratio="aspect-[3/2] lg:aspect-auto"
                position="30% 50%"
                className="lg:h-full lg:min-h-[20rem]"
              />
            ) : (
              <div className="lg:pt-10">{firstFifteenBody}</div>
            )}
          </div>
          <p className="mt-14 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            Common first-response failures
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {failures.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06} className="h-full">
                <div className="glass kit-r h-full p-6">
                  <BlueRule width="1.75rem" />
                  <p className="mt-4 text-base font-bold">{f.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 border-t border-line pt-6 md:flex md:items-baseline md:gap-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent md:shrink-0">What better looks like</p>
            <p className="mt-2 text-base font-semibold leading-relaxed md:mt-0">
              A tested plan, prepared spokespeople, and guidance from experienced, external crisis communications counsel.
            </p>
          </div>
        </Container>
      </Section>

      {/* ---------- CONFIDENTIAL ENQUIRY (mid-page on the concepts, last on the live site) ---------- */}
      {site ? null : enquiry}

      {/* ---------- WHAT TO EXPECT ---------- */}
      <Section tone="deep" className="py-16 md:py-24">
        <GhostWord align="right">COUNSEL</GhostWord>
        <Container>
          <Eyebrow>What serious organisations expect</Eyebrow>
          <H2 className="mt-4 max-w-3xl">What serious organisations expect from crisis communications counsel</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {expectations.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.06} className="h-full">
                <div className="glass kit-r h-full p-6">
                  <p className="kit-display text-xl">{e.title}</p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="base" className="py-16 md:py-24">
        <Container>
          <H2 className="max-w-3xl">Three ways we support you through crisis</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {supportWays.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06} className="h-full">
                <div className="kit-r h-full border border-line p-6">
                  <p className="kit-display text-[1.65rem] leading-none text-accent">{`0${i + 1}`}</p>
                  <h3 className="mt-4 text-lg font-bold leading-snug">{w.title}</h3>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
                    {w.body.map((b) => (
                      <p key={b.slice(0, 24)}>{b}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {site ? null : (
          <div
            className={`glass kit-r mt-14 border-2 !border-[#1c74bc] p-7 md:p-8 ${
              site ? "flex flex-col gap-6 md:flex-row md:items-center md:justify-between" : "mx-auto max-w-2xl text-center"
            }`}
          >
            <div>
              <h3 className="kit-display text-2xl">Facing a crisis right now?</h3>
              <p className={`mt-3 text-[15px] leading-relaxed text-muted ${site ? "max-w-2xl" : "mx-auto max-w-xl"}`}>
                Call us directly, available 7 days. Every call is treated with absolute confidentiality. You will speak to
                a CRC Public Relations adviser, not a receptionist.
              </p>
            </div>
            <a
              href={siteConfig.phone.href}
              className={`btn btn-primary w-full shrink-0 sm:w-auto ${site ? "self-start md:self-center" : "mt-6"}`}
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call {siteConfig.phone.display} now
            </a>
          </div>
          )}
        </Container>
      </Section>

      {/* ---------- CHECKLIST (concepts) ---------- */}
      {site ? null : (
      <Section tone="deep" className="py-16 md:py-20">
        <div className="orb -left-40 top-0 h-[36rem] w-[36rem]" aria-hidden />
        <Container className="grid items-stretch gap-5 lg:grid-cols-[1.35fr,0.65fr]">
          <ResourceCard magnet="crisisReadinessChecklist" featured wide />
          <ul className="grid gap-3">
            {["30 questions across readiness areas", "Action plan guidance for every gap", "Used by Australian leadership teams"].map(
              (h) => (
                <li key={h} className="kit-r-sm flex items-center gap-3 border border-line p-4 text-sm font-semibold">
                  <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {h}
                </li>
              ),
            )}
          </ul>
        </Container>
      </Section>
      )}

      {/* ---------- FAQ + READING ---------- */}
      <Section tone="base" className="py-16 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr,1fr] lg:gap-16">
          <div>
            <H2>Common questions about crisis communications support</H2>
            <div className="mt-8 border-t border-line">
              {faqs.map((f) => (
                <details key={f.question} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-bold [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-muted">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <H2>Related insights</H2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {readingFor.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {site ? (
        <>
          <PageResource magnet="crisisReadinessChecklist" />
          {enquiry}
        </>
      ) : (
      <ClosingCTA
        title="Preparation now is worth far more than an ad hoc response later."
        body="A tested crisis communications capability costs a fraction of a poorly handled incident. If your organisation needs a plan, crisis simulation, or requires other support before the next high-pressure event, talk to us."
        primaryLabel="Book a crisis preparedness consultation"
      />
      )}
    </>
  );
}
