"use client";

import { useEffect, useState } from "react";
import { contact, rooms } from "@/data/site";
import { SELECT_ROOM_EVENT } from "./Rooms";
import Reveal from "./Reveal";
import { Eyebrow, btn } from "./ui";

const field =
  "rounded-[14px] border-[1.5px] border-[#e6dccb] bg-sand px-4 py-3 text-base font-normal tracking-normal normal-case text-ink outline-none transition focus:border-lagoon focus:bg-white";
const label = "flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted";

export default function Booking() {
  const [room, setRoom] = useState(rooms[0].name);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
    const onSelect = (e: Event) => setRoom((e as CustomEvent<string>).detail);
    window.addEventListener(SELECT_ROOM_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_ROOM_EVENT, onSelect);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const msg = [
      "Hello Ocean Breeze Beach Resort! I'd like to enquire about a stay.",
      `Name: ${d.name}`,
      `Check-in: ${d.checkin}`,
      `Check-out: ${d.checkout}`,
      `Guests: ${d.guests}`,
      `Room: ${d.room}`,
    ].join("\n");
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }

  return (
    <section id="book" className="pb-32">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal className="relative grid items-center gap-12 overflow-hidden rounded-[34px] bg-[linear-gradient(120deg,#ff6b57_0%,#ff8a5b_45%,#ffc23d_100%)] px-6 py-11 text-white sm:px-16 sm:py-[4.5rem] lg:grid-cols-2">
          <span className="absolute -bottom-48 -left-28 size-[380px] rounded-full bg-white/15" />
          <span className="absolute -top-28 right-[38%] size-[220px] rounded-full bg-white/15" />

          <div className="relative">
            <Eyebrow className="text-white">Your beach break awaits</Eyebrow>
            <h2 className="mb-4 font-display text-[clamp(2.1rem,4.5vw,3.4rem)] leading-[1.08] font-semibold">
              Ready to feel the <em className="font-medium text-deep italic">ocean breeze?</em>
            </h2>
            <p className="text-lg opacity-95">
              Send us your dates and we&apos;ll get back on WhatsApp with availability and the best rates — no booking fees,
              no fuss.
            </p>
          </div>

          <form onSubmit={onSubmit} className="relative grid gap-4 rounded-[22px] bg-white p-6 text-ink shadow-soft sm:grid-cols-2 sm:p-8">
            <label className={`${label} sm:col-span-2`}>Your name<input name="name" required placeholder="Full name" className={field} /></label>
            <label className={label}>Check-in<input type="date" name="checkin" required min={today} className={field} /></label>
            <label className={label}>Check-out<input type="date" name="checkout" required min={today} className={field} /></label>
            <label className={label}>
              Guests
              <select name="guests" defaultValue="2" className={field}>
                {["1", "2", "3", "4", "5", "6+"].map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>
            <label className={label}>
              Room
              <select name="room" value={room} onChange={(e) => setRoom(e.target.value)} className={field}>
                {rooms.map((r) => <option key={r.name}>{r.name}</option>)}
              </select>
            </label>
            <button type="submit" className={`${btn.coral} justify-center sm:col-span-2`}>Enquire on WhatsApp</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
