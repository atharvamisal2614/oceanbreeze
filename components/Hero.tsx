"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { heroSlides } from "@/data/site";
import { ArrowIcon, btn } from "./ui";

function Waves() {
  const wave = "absolute bottom-0 h-full w-[200%]";
  return (
    <div className="absolute inset-x-0 -bottom-px z-[1] h-[120px]" aria-hidden="true">
      <svg className={`${wave} animate-drift-slow`} viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 60c240 40 480 40 720 0s480-40 720 0 480 40 720 0 480-40 720 0v60H0z" fill="#19c3c0" opacity=".35" />
      </svg>
      <svg className={`${wave} animate-drift-fast opacity-70`} viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 80c180-30 360-30 540 0s360 30 540 0 360-30 540 0 360 30 540 0 360-30 720 0v40H0z" fill="#8ee8e1" opacity=".5" />
      </svg>
      <svg className={`${wave} animate-drift`} viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 90c240 25 480 25 720 0s480-25 720 0 480 25 720 0 480-25 720 0v30H0z" fill="#fff7ea" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const [cur, setCur] = useState(0);
  const [tick, setTick] = useState(0); // bump to restart the timer after a manual click

  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, [tick]);

  const go = useCallback((i: number) => { setCur(i); setTick((t) => t + 1); }, []);

  return (
    <section id="home" className="relative isolate grid min-h-svh items-center overflow-hidden text-white">
      <div className="absolute inset-0 -z-20">
        {heroSlides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-[opacity,transform] ease-linear ${
              i === cur ? "scale-100 opacity-100 duration-[1600ms,7000ms]" : "scale-[1.08] opacity-0 duration-[1600ms,0ms]"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,42,59,.55)_0%,rgba(6,42,59,.15)_40%,rgba(10,61,85,.75)_100%),linear-gradient(90deg,rgba(6,42,59,.55)_0%,transparent_65%)]" />

      <div className="mx-auto w-[min(1200px,92vw)]">
        <div className="max-w-[760px] pt-36 pb-44">
          <div className="animate-fade-up">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 py-1.5 pr-4 pl-2 text-sm backdrop-blur-md">
              <b className="rounded-full bg-sun px-2.5 py-0.5 text-xs text-deep">Murud · Dapoli</b>
              Steps from the Konkan coast
            </span>
          </div>
          <div className="animate-fade-up [animation-delay:100ms]">
            <h1 className="mb-6 font-display text-[clamp(2.9rem,7.2vw,5.8rem)] leading-[1.05] font-semibold tracking-tight">
              Where the sea breeze <em className="font-medium text-sun">paints</em> your holiday.
            </h1>
          </div>
          <div className="animate-fade-up [animation-delay:200ms]">
            <p className="mb-9 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.25rem)] opacity-90">
              A colourful beach escape on Murud Road — sea-view rooms, a sparkling pool, a palm-shaded garden and real
              Konkan flavours, just a short stroll from Murud Beach.
            </p>
          </div>
          <div className="flex animate-fade-up flex-wrap gap-4 [animation-delay:300ms]">
            <a href="#book" className={btn.coral}>Check Availability <ArrowIcon /></a>
            <a href="#gallery" className={btn.ghost}>Explore the Resort</a>
          </div>
        </div>
      </div>

      <div className="absolute right-[4vw] bottom-44 hidden flex-col gap-2.5 md:flex">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            aria-label={`Show photo ${i + 1}`}
            onClick={() => go(i)}
            className={`w-2.5 rounded-full transition-all duration-400 ease-breeze ${i === cur ? "h-9 bg-sun" : "h-2.5 bg-white/45"}`}
          />
        ))}
      </div>

      <Waves />
    </section>
  );
}
