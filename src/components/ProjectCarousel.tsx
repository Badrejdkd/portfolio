"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowIcon } from "./icons";

type Slide = { src: string; caption?: string };

export default function ProjectCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (i: number) => setIndex(((i % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, slides.length]);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className="absolute inset-0 transition-opacity duration-700 ease-out"
            style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
          >
            <Image
              src={s.src}
              alt={s.caption ?? ""}
              fill
              priority={i === 0}
              className="object-contain"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
        ))}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Image précédente"
              onClick={() => go(index - 1)}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 hover:bg-ink/60"
            >
              <ArrowIcon className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Image suivante"
              onClick={() => go(index + 1)}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 hover:bg-ink/60"
            >
              <ArrowIcon className="h-4 w-4" />
            </button>
          </>
        )}

        {slides[index]?.caption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-5 pb-4 pt-10">
            <p className="text-xs font-medium text-white/90">{slides[index].caption}</p>
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <div className="flex items-center justify-center gap-2 border-t border-border-soft py-4">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Aller à l'image ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-gold" : "w-2 bg-border hover:bg-gold-dim"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
