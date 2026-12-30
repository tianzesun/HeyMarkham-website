import { useId } from 'react';

// The AydenAIT Solutions lock-up, the same as on aydenait.com (src/components/Wordmark.tsx there): the logo's own A
// (two strokes and the checkpoint dot, no tile) at the capital height in the company's accent-to-glow gradient, then
// "ydenAIT", with "Solutions" in small mono beneath. Drawn for the night stage (the footer). Screen readers hear
// "AydenAIT Solutions".
export function CompanyWordmark({ className = '' }: { className?: string }) {
  const id = `${useId()}-a`;
  return (
    <span className={`inline-grid gap-1 ${className}`}>
      <span aria-hidden="true" className="inline-flex items-baseline font-display font-semibold leading-none tracking-[-0.035em] text-slate-50">
        <svg viewBox="16 14 32 36.5" className="mr-[0.02em] block h-[0.72em] w-auto shrink-0 overflow-visible" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="16" y1="14" x2="48" y2="50">
              <stop offset="0" className="[stop-color:theme(colors.primary.300)]" />
              <stop offset="1" className="[stop-color:theme(colors.glow)]" />
            </linearGradient>
          </defs>
          <path d="M19.5 47 L32 17.5 L44.5 47" fill="none" stroke={`url(#${id})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="38" r="4.6" fill={`url(#${id})`} />
        </svg>
        <span>ydenAIT</span>
      </span>
      <span aria-hidden="true" className="font-mono text-[10px] uppercase leading-none tracking-[0.26em] text-slate-400">
        Solutions
      </span>
      <span className="sr-only">AydenAIT Solutions</span>
    </span>
  );
}
