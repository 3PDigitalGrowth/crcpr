import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/components/altkit/format";
import { Section } from "@/components/altkit/primitives";
import { APIBC_ARTICLE, APIBC_CLOSING, APIBC_SOURCE } from "@/components/pacific/apibc/article";

/*
 * The Australia Pacific Islands Business Council's member story about CRC, as
 * a plain article that follows APIBC's original: headline, date and credit
 * line, the same photo, the story. It matches the WordPress version at
 * crcpr.com.au/pacific/apibc-article/ that CRC approved (19 Nov 2026), so the
 * page reads the same when the domain moves to this site.
 *
 * Lyall, 18 Nov 2026, on the first version: "ads and links everywhere", varied
 * font sizes, "looks nothing like an article". So: one text size, no buttons,
 * no forms, no downloads, no pull quotes, nothing beside the text.
 */

const published = formatDate(APIBC_SOURCE.published);
const PHOTO = "/images/pacific/apibc-member-story.jpg";

/*
 * The share image needs a full address on whichever domain is serving the site.
 * The layout's metadataBase is crcpr.com.au, which is still the old WordPress
 * site, so until the domain moves the picture is served from the Vercel address.
 */
const shareHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : siteConfig.crcPrUrl;

export const metadata: Metadata = {
  title: { absolute: "Effective communication critical to business success in the Pacific | CRC Public Relations" },
  description: `The ${APIBC_SOURCE.publisher}'s member story on CRC Public Relations and its work across the Pacific, published ${published}.`,
  // The original is the version search engines should credit.
  alternates: { canonical: APIBC_SOURCE.url },
  openGraph: {
    title: APIBC_SOURCE.headline,
    description: `Published by the ${APIBC_SOURCE.publisher}, ${published}.`,
    type: "article",
    images: [{ url: `${shareHost}${PHOTO}`, width: 770, height: 470 }],
  },
};

/** One paragraph per paragraph in the original. The first is bold there too. */
const paragraphs = APIBC_ARTICLE.flatMap((block) => {
  switch (block.kind) {
    case "lead":
    case "p":
      return [block.text];
    case "quote":
      return block.paras;
    case "peak":
      return [`${block.quote} ${block.tail}`];
  }
});

export default function ApibcArticlePage() {
  return (
    <Section tone="deep" className="py-8 md:py-14">
      <div className="mx-auto w-full max-w-[49rem] px-3 sm:px-6">
        <article className="kit-r border border-line bg-card px-5 py-7 sm:px-8 md:py-10" aria-label={APIBC_SOURCE.headline}>
          <h1 className="kit-display text-[clamp(1.35rem,2.5vw,1.75rem)] leading-[1.2] text-accent">
            {APIBC_SOURCE.headline}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <time dateTime={APIBC_SOURCE.published}>{published}</time> | First published by the{" "}
            <a
              href={APIBC_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-[3px] hover:underline"
            >
              {APIBC_SOURCE.publisher}
            </a>
          </p>

          <figure className="mb-7 mt-4">
            <Image
              src={PHOTO}
              alt="The CRC Public Relations team, pictured for the Australia Pacific Islands Business Council member story"
              width={770}
              height={470}
              priority
              quality={90}
              sizes="(min-width: 768px) 687px, calc(100vw - 4rem)"
              className="h-auto w-full"
            />
          </figure>

          <div className="space-y-4 text-base leading-[1.6]">
            {paragraphs.map((text, i) => (
              <p key={i} className={i === 0 ? "font-bold" : undefined}>
                {text}
              </p>
            ))}
            <p>
              {APIBC_CLOSING.before}
              <Link href={APIBC_CLOSING.href} className="text-accent underline-offset-[3px] hover:underline">
                {APIBC_CLOSING.label}
              </Link>
              {APIBC_CLOSING.after}
            </p>
          </div>
        </article>
      </div>
    </Section>
  );
}
