"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { offerings } from "@/content/offerings";
import { cn } from "@/lib/utils";

export function ServiceSlider() {
  const scroller = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  function readActive() {
    const list = scroller.current;
    if (!list) return;
    const edge = list.getBoundingClientRect().left;
    let next = 0;
    let nearest = Number.POSITIVE_INFINITY;
    Array.from(list.children).forEach((child, index) => {
      const distance = Math.abs(child.getBoundingClientRect().left - edge);
      if (distance < nearest) {
        nearest = distance;
        next = index;
      }
    });
    setActive(next);
  }

  function goTo(index: number) {
    const list = scroller.current;
    const card = list?.children[index] as HTMLElement | undefined;
    if (!list || !card) return;
    const left =
      card.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
    list.scrollTo({ left, behavior: "smooth" });
  }

  return (
    <div className="mt-8 md:hidden">
      <div className="flex items-end justify-between gap-4">
        <p className="font-heading text-3xl tracking-tight text-[#071a33]" aria-live="polite">
          {String(active + 1).padStart(2, "0")}
          <span className="text-lg text-muted-foreground"> / {String(offerings.length).padStart(2, "0")}</span>
        </p>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Services">
          {offerings.map((offering, index) => (
            <button
              key={offering.slug}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={offering.name}
              onClick={() => goTo(index)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === active ? "w-6 bg-[#0e7c86]" : "w-1.5 bg-[#071a33]/20",
              )}
            />
          ))}
        </div>
      </div>
      <div className="relative -mx-5 mt-5">
        <ul
          ref={scroller}
          onScroll={readActive}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {offerings.map((offering) => (
            <li key={offering.slug} className="w-[84%] shrink-0 snap-start">
              <Link
                href={`/services/${offering.slug}`}
                className="flex h-full min-h-64 flex-col rounded-3xl border border-[#071a33]/10 bg-card p-6 shadow-[0_22px_50px_-32px_rgba(7,26,51,0.55)]"
              >
                <p className="text-sm tracking-[0.18em] text-brass">{offering.index}</p>
                <h3 className="mt-3 font-heading text-3xl leading-tight tracking-tight">{offering.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{offering.short}</p>
                <p className="mt-4 text-sm leading-6">{offering.promise}</p>
                <span className="mt-auto pt-6 text-sm underline decoration-brass underline-offset-4">
                  Read {offering.name.toLowerCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
