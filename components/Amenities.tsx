import { amenities, toneSolid } from "@/data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHead } from "./ui";

const hoverBorder: Record<string, string> = {
  lagoon: "hover:border-lagoon", coral: "hover:border-coral", sun: "hover:border-sun", pink: "hover:border-pink", aqua: "hover:border-aqua",
};

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_12%_18%,rgba(25,195,192,.35),transparent_40%),radial-gradient(circle_at_88%_80%,rgba(255,107,87,.25),transparent_42%),linear-gradient(160deg,#0a3d55_0%,#062a3b_100%)] pt-32 pb-36 text-white"
    >
      <svg className="absolute -top-px left-0 h-20 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h1440v30c-240 40-480 40-720 10S240 0 0 40z" fill="#fff7ea" />
      </svg>

      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal>
          <SectionHead
            dark
            eyebrow="Everything you need"
            title={<>All-in-one <em className="font-medium text-sun italic">beach</em> holiday</>}
            text="From the moment you arrive to the last sunset, Ocean Breeze takes care of it all — so you can simply slow down."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((a, i) => (
            <Reveal key={a.title} delay={(i % 4) * 100}>
              <div
                className={`group relative h-full overflow-hidden rounded-[22px] border border-white/12 bg-white/[.06] px-6 py-8 backdrop-blur-sm transition duration-500 ease-breeze hover:-translate-y-2 hover:bg-white/10 ${hoverBorder[a.tone]}`}
              >
                <span className={`absolute -top-16 -right-16 size-40 rounded-full opacity-15 transition duration-700 ease-breeze group-hover:scale-150 group-hover:opacity-25 ${toneSolid[a.tone]}`} />
                <div className={`mb-5 grid size-[58px] place-items-center rounded-[18px] text-deep-2 ${toneSolid[a.tone]}`}>
                  <Icon name={a.icon} className="size-7" />
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold">{a.title}</h3>
                <p className="text-[.95rem] text-white/70">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <svg className="absolute -bottom-px left-0 h-20 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40c240-40 480-40 720-10s480 30 720 0v50H0z" fill="#fff7ea" />
      </svg>
    </section>
  );
}
