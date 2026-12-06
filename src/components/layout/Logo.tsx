export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="17" cy="7" r="3.2" fill="var(--ink)" />
      <path d="M3 14c3-5 8-6 12-3l-3 3" stroke="var(--ink)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 19c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7 0" stroke="var(--sea-500)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
