import { explore, toneBorder, toneText } from "@/data/site";
import Reveal from "./Reveal";
import { SectionHead, em } from "./ui";

export default function Explore() {
  return (
    <section className="py-32">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal>
          <SectionHead
            eyebrow="Around the resort"
            title={<>Explore the <em className={em}>Konkan</em> coast</>}
            text="Ocean Breeze is the perfect base for Dapoli's best beaches, temples and dolphin trips."
          />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((e, i) => (
            <Reveal key={e.title} delay={i * 100}>
              <div className={`h-full rounded-[22px] border-t-[6px] bg-white px-6 py-7 shadow-card transition duration-400 ease-breeze hover:-translate-y-1.5 hover:-rotate-[.6deg] ${toneBorder[e.tone]}`}>
                <div className={`font-display text-[2.2rem] leading-none ${toneText[e.tone]}`}>
                  {e.dist}<small className="ml-1 font-sans text-sm text-muted">min</small>
                </div>
                <h3 className="mt-3 mb-1.5 font-display text-xl font-semibold text-deep">{e.title}</h3>
                <p className="text-[.93rem] text-muted">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
