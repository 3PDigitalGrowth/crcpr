"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { LeadMagnetKey } from "@/types";
import { LeadMagnetForm } from "@/components/altkit/forms";
import { Container } from "@/components/altkit/primitives";

/**
 * The one free resource a page may carry (Lyall, 29 Nov 2026: a download is
 * fine at the end of the home page and on industry associations, schools,
 * Pacific and crisis, and nowhere else). A single hairline row above the
 * closing invitation: what the resource is, then one quiet button. The short
 * form only appears once the reader asks for it. Wording comes from CRC's
 * approved resource copy in siteConfig, unchanged.
 */
export function PageResource({ magnet }: { magnet: LeadMagnetKey }) {
  const [open, setOpen] = useState(false);
  const meta = siteConfig.leadMagnets[magnet];

  return (
    <section className="tone-base relative py-11 md:py-14" aria-label={meta.title}>
      <Container>
        <div className="kit-r border border-line p-6 md:p-8">
          <div className="flex flex-wrap items-start gap-4 md:flex-nowrap md:items-center md:gap-6">
            <FileText className="h-7 w-7 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Free resource</p>
              <h2 className="kit-display mt-2 text-[15px] uppercase leading-snug">{meta.title}</h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">{meta.description}</p>
            </div>
            {open ? null : (
              <div className="w-full shrink-0 md:w-auto">
                <button type="button" onClick={() => setOpen(true)} className="btn btn-quiet">
                  <Download className="h-4 w-4 text-accent" aria-hidden />
                  Download
                </button>
              </div>
            )}
          </div>
          {open ? (
            <div className="mt-6 border-t border-line pt-6">
              <LeadMagnetForm magnet={magnet} layout="row" submitLabel="Send it to me" />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
