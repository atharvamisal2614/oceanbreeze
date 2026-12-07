"use client";

import Image from "next/image";
import { rooms, toneSolid } from "@/data/site";
import Reveal from "./Reveal";
import { SectionHead, btn, em } from "./ui";

export const SELECT_ROOM_EVENT = "ob:select-room";

export default function Rooms() {
  return (
    <section id="rooms" className="pt-8 pb-32">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal>
          <SectionHead
            eyebrow="Stay with us"
            title={<>Rooms dipped in <em className={em}>sunshine</em></>}
            text="Every room opens onto palms, colour and the sound of the sea. Pick the one that fits your crew."
          />
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((r, i) => (
            <Reveal as="article" key={r.name} delay={i * 100}
              className="group flex flex-col overflow-hidden rounded-[34px] bg-white shadow-card transition duration-500 ease-breeze hover:-translate-y-2.5 hover:shadow-soft">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={r.img} alt={r.alt} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 92vw"
                  className="object-cover transition-transform duration-1000 ease-breeze group-hover:scale-110" />
                <span className={`absolute top-4 left-4 rounded-full px-3.5 py-1 text-xs font-semibold text-deep ${toneSolid[r.tone]}`}>{r.tag}</span>
              </div>
              <div className="flex flex-1 flex-col px-7 pt-6 pb-7">
                <h3 className="mb-2 font-display text-[1.45rem] font-semibold text-deep">{r.name}</h3>
                <p className="mb-5 text-[.97rem] text-muted">{r.text}</p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {r.features.map((f) => (
                    <span key={f} className="rounded-full bg-sand px-3 py-1 text-[.82rem]">{f}</span>
                  ))}
                </div>
                <a
                  href="#book"
                  onClick={() => window.dispatchEvent(new CustomEvent(SELECT_ROOM_EVENT, { detail: r.name }))}
                  className={`${btn.coral} mt-auto self-start !px-6 !py-3`}
                >
                  Enquire
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
