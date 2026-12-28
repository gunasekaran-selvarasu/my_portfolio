import { useId } from 'react';

/** Cube GS: the left face is the G, the right face is the S. Same shape as design/logo/final/cube-gs-*.svg. */
export default function LogoMark({ className }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg viewBox="24 8 208 237" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="28" y1="28" x2="228" y2="228" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--text-from)" />
          <stop offset="0.5" stopColor="var(--text-via)" />
          <stop offset="1" stopColor="var(--text-to)" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`}>
        <path d="M128 122.23L223.46 67.11L128 12L32.54 67.11Z" />
        <path d="M27.54 75.77L123 130.89V155.69L49.02 112.97V173.6L101.52 203.91V186L71.45 168.64V143.84L123 173.6V241.11L27.54 186Z" />
        <path d="M133 130.89L228.46 75.77V100.57L154.48 143.29V161.2L228.46 118.49V186L133 241.11V216.31L206.98 173.6V155.69L133 198.4Z" />
      </g>
    </svg>
  );
}
