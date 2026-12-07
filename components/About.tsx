import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { ArrowIcon, Eyebrow, btn, em, h2, lead } from "./ui";

const points = [
  "Sea view rooms",
  "Swimming pool",
  "Lush garden lawns",
  "Konkan-style restaurant",
  "Free on-site parking",
  "Daily housekeeping",
];

export default function About() {
  return (
    <section id="about" className="pt-32 pb-28">
      <div className="mx-auto grid w-[min(1200px,92vw)] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal className="relative h-[480px] lg:h-[600px]">
          <div className="group absolute inset-[0_22%_14%_0] overflow-hidden rounded-[34px] shadow-soft">
            <Image src="/images/IMG_9380.jpg" alt="Rainbow-coloured resort blocks among coconut palms" fill sizes="(min-width:1024px) 45vw, 80vw"
              className="object-cover transition-transform duration-[1200ms] ease-breeze group-hover:scale-105" />
          </div>
          <div className="group absolute right-0 bottom-0 h-1/2 w-[52%] overflow-hidden rounded-[34px] border-8 border-sand shadow-soft">
            <Image src="/images/IMG_9394.jpg" alt="Hand-painted bird mural on a garden cottage" fill sizes="(min-width:1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-[1200ms] ease-breeze group-hover:scale-105" />
          </div>
          <div className="absolute top-8 right-[4%] z-[2] grid size-[104px] animate-bob place-items-center rounded-full bg-sun text-center text-deep shadow-card sm:size-[132px]">
            <div>
              <strong className="block font-display text-[1.9rem] leading-none sm:text-[2.4rem]">24/7</strong>
              <span className="text-xs font-semibold tracking-wider uppercase">Front desk</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <Eyebrow>Welcome to Ocean Breeze</Eyebrow>
          <h2 className={h2}>A splash of <em className={em}>colour</em> on the Konkan coast</h2>
          <p className={`${lead} mb-4`}>
            Tucked among swaying coconut palms in Bhandrawada, Murud, Ocean Breeze Beach Resort is a cheerful,
            family-friendly hideaway with everything under one roof. Rainbow-painted palms, hand-drawn murals and bright
            cottages set the mood — the Arabian Sea does the rest.
          </p>
          <p className={lead}>
            Spend mornings on the golden sands of Murud and Karde, afternoons by the pool and evenings in our garden with a
            plate of fresh Malvani seafood and a glass of solkadhi.
          </p>
          <ul className="my-8 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 font-medium">
                <span className="grid size-[26px] flex-none place-items-center rounded-full bg-lagoon text-white">
                  <Icon name="check" className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#rooms" className={btn.deep}>View Rooms <ArrowIcon /></a>
        </Reveal>
      </div>
    </section>
  );
}
