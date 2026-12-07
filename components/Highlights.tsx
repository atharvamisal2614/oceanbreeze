import { highlights, toneSoft } from "@/data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Highlights() {
  return (
    <section className="relative z-[3] -mt-16">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal className="grid grid-cols-1 gap-4 rounded-[34px] bg-white p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="flex items-center gap-4 rounded-[22px] px-4 py-3 transition-colors hover:bg-sand">
              <div className={`grid size-[54px] flex-none place-items-center rounded-[18px] ${toneSoft[h.tone]}`}>
                <Icon name={h.icon} className="size-[26px]" />
              </div>
              <div>
                <strong className="block font-display text-[1.35rem] leading-tight font-semibold text-deep">{h.title}</strong>
                <span className="text-sm text-muted">{h.text}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
