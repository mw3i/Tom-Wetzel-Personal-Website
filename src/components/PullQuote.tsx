"use client";

import { useEffect, useState } from "react";

import type { Book } from "@/lib/types";

function ExternalLinkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="ml-0.5 inline-block h-[0.6em] w-[0.6em] align-super"
    >
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ROTATE_MS = 8000;

/** The book's pull-quotes, fading from one to the next on a timer (paused
 * on hover/focus, and off entirely for reduced-motion users), with dots to
 * jump between them. Each author is credited alongside any other books of
 * theirs (each linking out, marked with a small external-link icon). All
 * quotes stack in one grid cell so the section stays the height of the
 * tallest one. Shared by the Home and Book pages. */
export function PullQuote({ book }: { book: Book }) {
  const quotes = book.quotes;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (quotes.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setActive((index) => (index + 1) % quotes.length),
      ROTATE_MS,
    );
    return () => clearInterval(timer);
  }, [quotes.length, paused, active]);

  if (quotes.length === 0) return null;

  return (
    <div
      className="border-b border-line bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-3xl px-6 py-10 text-center sm:py-12">
        <div className="grid" aria-live={paused ? "polite" : "off"}>
          {quotes.map((quote, index) => {
            const works = quote.authorWorks ?? [];
            const isActive = index === active;
            return (
              <figure
                key={quote.author}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 transition-opacity duration-700 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <blockquote className="font-display text-2xl italic leading-snug text-ink sm:text-3xl">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm uppercase tracking-[0.15em] text-steel">
                  {quote.author}
                  {works.length > 0 && (
                    <>
                      , author of{" "}
                      {works.map((work, workIndex) => (
                        <span key={work.title}>
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={isActive ? 0 : -1}
                            className="italic normal-case tracking-normal text-badge-light transition-colors hover:text-ink"
                          >
                            {work.title}
                            <ExternalLinkIcon />
                          </a>
                          {workIndex < works.length - 2 && ", "}
                          {workIndex === works.length - 2 && " and "}
                        </span>
                      ))}
                    </>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {quotes.length > 1 && (
          <div className="mt-8 flex justify-center gap-3">
            {quotes.map((quote, index) => (
              <button
                key={quote.author}
                type="button"
                aria-label={`Show quote from ${quote.author}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  index === active
                    ? "bg-badge-light"
                    : "bg-steel/40 hover:bg-steel"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
