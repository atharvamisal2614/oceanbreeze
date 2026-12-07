"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";
import Logo from "./Logo";
import { btn } from "./ui";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
        solid ? "bg-sand/90 py-2.5 shadow-[0_6px_30px_-18px_rgba(6,42,59,.45)] backdrop-blur-xl" : "py-4"
      }`}
    >
      <div className="mx-auto flex w-[min(1200px,92vw)] items-center justify-between gap-4">
        <Logo className={solid ? "text-deep" : "text-white"} />

        <ul className="hidden gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`group relative font-medium transition-colors ${solid ? "text-ink" : "text-white"}`}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-[3px] w-full origin-left scale-x-0 rounded bg-sun transition-transform duration-300 ease-breeze group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a href="#book" className={`${btn.coral} !px-5 !py-2.5`}>Book Your Stay</a>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex size-11 flex-col justify-center gap-[5px] p-2.5 md:hidden"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[2.5px] rounded transition-all duration-300 ${solid ? "bg-deep" : "bg-white"} ${
                open && i === 0 ? "translate-y-[7.5px] rotate-45" : ""
              } ${open && i === 1 ? "opacity-0" : ""} ${open && i === 2 ? "-translate-y-[7.5px] -rotate-45" : ""}`}
            />
          ))}
        </button>
      </div>

      {open && (
        <ul className="absolute inset-x-0 top-full bg-sand px-[4vw] pt-2 pb-6 shadow-[0_20px_30px_-20px_rgba(6,42,59,.4)] md:hidden">
          {[...navLinks, { href: "#book", label: "Book Your Stay" }].map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-[#eadfcb] py-3.5 text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
