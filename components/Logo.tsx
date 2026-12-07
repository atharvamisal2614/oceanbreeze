export default function Logo({ className = "text-white" }: { className?: string }) {
  return (
    <a href="#home" aria-label="Ocean Breeze Beach Resort home" className={`flex items-center gap-3 transition-colors ${className}`}>
      <svg viewBox="0 0 48 48" className="size-11 flex-none" aria-hidden="true">
        <defs>
          <linearGradient id="ob-sunset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffc23d" />
            <stop offset="1" stopColor="#ff6b57" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22.5" fill="#fff" stroke="#19c3c0" strokeWidth="2" />
        <circle cx="26" cy="27" r="10" fill="url(#ob-sunset)" />
        <path d="M5 30c5-3 9-3 14 0s9 3 14 0 9-3 10-1v6c-3 8-11 12-19 12S8 41 5 33z" fill="#0f6f8f" />
        <path d="M5 34c5-2.5 9-2.5 14 0s9 2.5 14 0 8-2.5 10-1" fill="none" stroke="#8ee8e1" strokeWidth="1.6" />
        <path d="M15 29c0-6 1-11 3-15" stroke="#0a3d55" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M18 14c-3-2-7-1-9 1 3-.5 5 0 7 1-3 0-6 2-7 4 3-2 6-2 8-2-1 2-1 4 0 6 0-3 1-5 2-6 1 1 3 3 3 5 0-3-1-5-2-6 3 0 5 1 7 2-1-2-4-3-6-3 2-1 4-1 6 0-2-2-6-3-9-2z" fill="#0a3d55" />
      </svg>
      <span className="flex flex-col leading-none">
        <strong className="font-display text-[1.35rem] font-semibold tracking-wide whitespace-nowrap">Ocean Breeze</strong>
        <span className="mt-1 text-[0.68rem] uppercase tracking-[0.32em] opacity-85">Beach Resort</span>
      </span>
    </a>
  );
}
