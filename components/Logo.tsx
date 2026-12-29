/** Gavixoo mark: an open "G" drawn as a circuit trace that ends in a connection node. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="gx" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563EB" /><stop offset="1" stopColor="#0891B2" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#gx)" />
      <path d="M33 15.5A12.5 12.5 0 1 0 36.5 25H26" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26" cy="25" r="4" fill="#fff" />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-xl font-extrabold tracking-tight">Gavixoo</span>
    </span>
  );
}
