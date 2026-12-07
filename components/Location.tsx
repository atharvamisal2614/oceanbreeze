import { contact, toneSoft } from "@/data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Eyebrow, btn, em } from "./ui";

export default function Location() {
  return (
    <section id="location" className="pb-32">
      <div className="mx-auto w-[min(1200px,92vw)]">
        <Reveal className="grid overflow-hidden rounded-[34px] bg-white shadow-soft lg:grid-cols-[1fr_1.25fr]">
          <div className="px-7 py-11 sm:px-12 sm:py-14">
            <Eyebrow>Find us</Eyebrow>
            <h2 className="mb-8 font-display text-[clamp(1.9rem,3.5vw,2.6rem)] leading-tight font-semibold text-deep">
              Getting to <em className={em}>Ocean Breeze</em>
            </h2>

            <Row icon="pin" tone="coral" title="Address"><span>{contact.address}</span></Row>
            <Row icon="phone" tone="lagoon" title="Call us">
              {contact.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-coral">{p.label}</a>
              ))}
            </Row>
            <Row icon="clock" tone="sun" title="Timings">
              <span>Check-in {contact.checkIn} · Check-out {contact.checkOut}<br />Front desk open 24 hours</span>
            </Row>

            <a href={contact.mapsLink} target="_blank" rel="noopener" className={btn.coral}>
              Get Directions <Icon name="arrowUpRight" className="size-[18px]" strokeWidth={2.4} />
            </a>
          </div>
          <iframe
            title="Ocean Breeze Beach Resort on Google Maps"
            src={contact.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block min-h-[460px] h-full w-full border-0 saturate-[1.15]"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Row({ icon, tone, title, children }: { icon: "pin" | "phone" | "clock"; tone: "coral" | "lagoon" | "sun"; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex gap-4">
      <div className={`grid size-12 flex-none place-items-center rounded-[15px] ${toneSoft[tone]}`}>
        <Icon name={icon} className="size-[22px]" />
      </div>
      <div className="text-[.97rem] text-muted">
        <strong className="block text-deep">{title}</strong>
        {children}
      </div>
    </div>
  );
}
