import Icon from "./Icon";

/** Shared button styles */
const base =
  "inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-semibold tracking-wide transition duration-300 ease-breeze hover:-translate-y-0.5 cursor-pointer";
export const btn = {
  coral: `${base} bg-coral text-white shadow-[0_12px_28px_-12px_#ff6b57] hover:shadow-[0_18px_34px_-12px_#ff6b57]`,
  ghost: `${base} border-[1.5px] border-white/55 bg-white/15 text-white backdrop-blur-md hover:bg-white/25`,
  deep: `${base} bg-deep text-white hover:bg-sea`,
};

export function ArrowIcon() {
  return <Icon name="arrow" className="size-[18px]" strokeWidth={2.4} />;
}

/** Handwritten eyebrow label with a little wave squiggle */
export function Eyebrow({ children, className = "text-coral" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`mb-2.5 inline-flex items-center gap-2 font-fun text-[1.6rem] leading-none ${className}`}>
      <svg viewBox="0 0 34 10" className="h-2.5 w-[34px]" aria-hidden="true">
        <path d="M1 5c4-5 8-5 12 0s8 5 12 0 6-4 8-2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      {children}
    </span>
  );
}

export const h2 = "font-display text-[clamp(2.1rem,4.5vw,3.4rem)] font-semibold leading-[1.08] tracking-tight text-deep mb-4";
export const em = "italic font-medium text-coral";
export const lead = "text-lg text-muted max-w-[60ch]";

export function SectionHead({
  eyebrow, title, text, dark = false,
}: { eyebrow: string; title: React.ReactNode; text?: string; dark?: boolean }) {
  return (
    <div className="mb-14 text-center">
      <Eyebrow className={dark ? "text-sun" : "text-coral"}>{eyebrow}</Eyebrow>
      <h2 className={`${h2} ${dark ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`${lead} mx-auto ${dark ? "text-white/75" : ""}`}>{text}</p>}
    </div>
  );
}
