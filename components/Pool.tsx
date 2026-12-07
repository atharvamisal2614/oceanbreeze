"use client";

import { useEffect, useState } from "react";
import { contact } from "@/data/site";
import Reveal from "./Reveal";
import { Eyebrow, btn, h2 } from "./ui";

type Bubble = { size: number; left: number; dur: number; delay: number };

export default function Pool() {
  // Random bubbles are generated on the client only, to avoid hydration mismatches
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  useEffect(() => {
    setBubbles(Array.from({ length: 14 }, () => ({
      size: 6 + Math.random() * 18, left: Math.random() * 100, dur: 6 + Math.random() * 8, delay: -Math.random() * 10,
    })));
  }, []);

  const stats = [
    { v: contact.checkIn.replace(":00", ""), l: "Check-in" },
    { v: contact.checkOut.replace(" AM", ""), l: "Check-out" },
    { v: "24/7", l: "Assistance" },
  ];

  return (
    <section className="py-32">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal className="grid overflow-hidden rounded-[34px] bg-[linear-gradient(135deg,#19c3c0,#12a6b8)] text-white shadow-soft lg:grid-cols-2">
          <div className="relative overflow-hidden px-7 py-11 sm:px-16 sm:py-[4.5rem]">
            <div aria-hidden="true">
              {bubbles.map((b, i) => (
                <span key={i} className="absolute -bottom-5 animate-rise rounded-full bg-white/25"
                  style={{ width: b.size, height: b.size, left: `${b.left}%`, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }} />
              ))}
            </div>
            <Eyebrow className="text-sun">Dive right in</Eyebrow>
            <h2 className={`${h2} !text-white`}>Sun, palms &amp; a <em className="font-medium text-sun italic">poolside</em> afternoon</h2>
            <p className="text-lg text-white/90">
              When the beach sun gets strong, our pool is the place to be. Little ones splash, grown-ups unwind, and the
              coconut palms keep it breezy all day long.
            </p>
            <div className="my-8 flex gap-6 sm:gap-10">
              {stats.map((s) => (
                <div key={s.l}>
                  <strong className="block font-display text-[2rem] leading-none whitespace-nowrap sm:text-[2.6rem]">{s.v}</strong>
                  <span className="text-sm opacity-85">{s.l}</span>
                </div>
              ))}
            </div>
            <a href="#book" className={btn.deep}>Plan Your Stay</a>
          </div>

          {/* Illustrated pool water — swap for a real photo with <Image src="/images/your-pool-photo.jpg" fill className="object-cover" alt="..." /> */}
          <div
            aria-hidden="true"
            className="relative min-h-[320px] overflow-hidden border-t-[14px] border-sand bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,.35),transparent_45%),linear-gradient(160deg,#6fe3e8_0%,#22b8cf_45%,#0d7fa5_100%)] shadow-[inset_0_0_0_10px_#8ee8e1,inset_0_0_60px_rgba(6,42,59,.35)] lg:min-h-[480px] lg:border-t-0 lg:border-l-[14px]"
          >
            <div className="absolute -inset-1/2 animate-caustic bg-[repeating-radial-gradient(circle_at_20%_30%,rgba(255,255,255,.22)_0_2px,transparent_3px_34px),repeating-radial-gradient(circle_at_70%_60%,rgba(255,255,255,.18)_0_2px,transparent_3px_46px)] blur-[1.5px]" />
            {["left-[30%]", "left-[55%]", "left-[80%]"].map((l) => (
              <div key={l} className={`absolute top-[8%] bottom-[8%] border-l-[3px] border-dashed border-white/55 ${l}`} />
            ))}
            <div className="absolute top-[46%] left-[42%] size-[92px] animate-float rounded-full bg-[repeating-conic-gradient(#ff6b57_0_45deg,#fff_45deg_90deg)] shadow-[0_20px_30px_-12px_rgba(6,42,59,.5)]">
              <span className="absolute inset-[26px] rounded-full bg-[#22b8cf] shadow-[inset_0_4px_8px_rgba(6,42,59,.3)]" />
            </div>
            <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-deep">Pool &amp; Garden</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
