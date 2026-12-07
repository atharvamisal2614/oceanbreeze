"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { gallery, galleryFilters, type GalleryCat } from "@/data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHead, btn, em } from "./ui";

const INITIAL = 16;

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | GalleryCat>("all");
  const [showAll, setShowAll] = useState(false);
  const [lb, setLb] = useState<number | null>(null); // index into `visible`

  const visible = useMemo(() => {
    const list = filter === "all" ? gallery : gallery.filter((g) => g.cat === filter);
    return filter === "all" && !showAll ? list.slice(0, INITIAL) : list;
  }, [filter, showAll]);

  const step = useCallback((d: number) => setLb((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (lb === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [lb, step]);

  const lbBtn = "absolute grid size-[54px] place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-coral";

  return (
    <section id="gallery" className="bg-sand-2 pt-28 pb-32">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal>
          <SectionHead eyebrow="Take a look around" title={<>Life at <em className={em}>Ocean Breeze</em></>} />
        </Reveal>

        <Reveal className="-mt-6 mb-10 flex flex-wrap justify-center gap-2.5">
          {galleryFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full border-[1.5px] border-deep px-5 py-2 font-medium transition-colors ${
                filter === f.key ? "bg-deep text-white" : "text-deep hover:bg-deep hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {visible.map((g, i) => (
            <figure
              key={g.src}
              onClick={() => setLb(i)}
              className="group relative mb-4 cursor-zoom-in break-inside-avoid overflow-hidden rounded-[18px] bg-[#e8dcc6]"
            >
              <Image
                src={`/images/${g.src}`}
                alt={g.alt}
                width={1800}
                height={2400}
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className={`h-auto w-full transition duration-700 ease-breeze group-hover:scale-105 group-hover:saturate-[1.15] ${i % 3 === 1 ? "aspect-[3/4]" : i % 3 === 2 ? "aspect-square object-cover" : "aspect-[4/5] object-cover"}`}
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-b from-transparent from-50% to-deep-2/70 p-4 text-sm text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                {g.alt}
              </figcaption>
            </figure>
          ))}
        </div>

        {filter === "all" && !showAll && (
          <div className="mt-10 text-center">
            <button onClick={() => setShowAll(true)} className={btn.deep}>Show all {gallery.length} photos</button>
          </div>
        )}
      </div>

      {lb !== null && (
        <div
          role="dialog"
          aria-label="Photo viewer"
          onClick={(e) => e.target === e.currentTarget && setLb(null)}
          className="fixed inset-0 z-[100] grid place-items-center bg-[rgba(4,24,34,.94)]"
        >
          <Image
            key={visible[lb].src}
            src={`/images/${visible[lb].src}`}
            alt={visible[lb].alt}
            width={1800}
            height={2400}
            sizes="90vw"
            className="h-auto max-h-[84vh] w-auto max-w-[90vw] rounded-[14px] shadow-[0_30px_80px_rgba(0,0,0,.5)]"
          />
          <button aria-label="Close" onClick={() => setLb(null)} className={`${lbBtn} top-[3vh] right-[3vw]`}><Icon name="close" strokeWidth={2.4} /></button>
          <button aria-label="Previous photo" onClick={() => step(-1)} className={`${lbBtn} left-[3vw]`}><Icon name="chevL" strokeWidth={2.4} /></button>
          <button aria-label="Next photo" onClick={() => step(1)} className={`${lbBtn} right-[3vw]`}><Icon name="chevR" strokeWidth={2.4} /></button>
          <span className="absolute bottom-[3vh] text-sm tracking-widest text-white/70">{lb + 1} / {visible.length}</span>
        </div>
      )}
    </section>
  );
}
