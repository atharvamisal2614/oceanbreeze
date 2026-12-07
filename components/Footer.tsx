import { contact, navLinks } from "@/data/site";
import { WhatsAppIcon } from "./Icon";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="relative bg-deep-2 pt-20 pb-8 text-white/75">
        <svg className="absolute -top-[79px] left-0 h-20 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50c240-40 480-40 720-10s480 30 720 0v40H0z" fill="#062a3b" />
        </svg>
        <div className="mx-auto w-[min(1200px,92vw)]">
          <div className="mb-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <div className="mb-5"><Logo /></div>
              <p>A colourful, all-in-one beach resort in Murud, Dapoli — pool, garden, restaurant and sea-view rooms, minutes from the shore.</p>
            </div>
            <Col title="Explore">
              {navLinks.slice(0, 4).map((l) => <li key={l.href}><a href={l.href} className="hover:text-sun">{l.label}</a></li>)}
            </Col>
            <Col title="Stay">
              <li>Check-in {contact.checkIn}</li>
              <li>Check-out {contact.checkOut}</li>
              <li>Free parking</li>
              <li>24h front desk</li>
            </Col>
            <Col title="Contact">
              {contact.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="hover:text-sun">{p.label}</a></li>)}
              <li>Murud, Dapoli 415713</li>
            </Col>
          </div>
          <div className="flex flex-wrap justify-between gap-4 border-t border-white/12 pt-6 text-sm">
            <span>© {year} Ocean Breeze Beach Resort, Murud. All rights reserved.</span>
            <span>Made with sea breeze &amp; sunshine ☀️</span>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-[60] grid size-[60px] place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,.8)] transition-transform duration-300 ease-breeze hover:scale-110 hover:-rotate-8"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 font-display text-lg font-semibold text-white">{title}</h4>
      <ul className="grid gap-2.5">{children}</ul>
    </div>
  );
}
