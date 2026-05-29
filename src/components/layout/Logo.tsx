/**
 * The CLOUDYRION wordmark.
 *
 * - Letter strokes use `currentColor` so the logo inherits whatever colour
 *   the parent has set (white in dark mode, ink in light mode).
 * - The accent "O" stays the brand green (#51D0A6).
 *
 * Source: brand/logo_white.svg, with the inline <style> stripped and
 * st1/st2 fills replaced by currentColor / brand green.
 */
interface LogoProps {
  /** Render height in px. Width is computed from the 132.3:12.3 aspect ratio. */
  height?: number;
  className?: string;
  /** Override the green accent (defaults to #51D0A6). */
  accentColor?: string;
  /** Optional accessible label. Falls back to "CLOUDYRION" if omitted. */
  ariaLabel?: string;
}

export default function Logo({
  height = 16,
  className = "",
  accentColor = "#51D0A6",
  ariaLabel = "CLOUDYRION",
}: LogoProps) {
  const width = (height * 132.3) / 12.3;

  return (
    <svg
      role="img"
      aria-label={ariaLabel}
      viewBox="0 0 132.3 12.3"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="matrix(1.3333333,0,0,-1.3333333,0,26.456667)">
        {/* C */}
        <g transform="translate(7.5547,8.6377)">
          <path fill="currentColor" d="M0,5.3V5.1c0-0.9-0.3-1.3-1-1.4l-2.2-0.1c-2.2,0-2.4,0.2-2.4,2.9c0,2,0.1,2.5,0.5,2.8 c0.3,0.2,0.8,0.3,2.5,0.3c2.3,0,2.5-0.1,2.5-1.5h1.5c0,1.1-0.2,1.9-0.5,2.3c-0.4,0.6-1.3,0.8-3.7,0.8c-2.2,0-3-0.1-3.6-0.5 c-0.7-0.5-0.9-1.4-0.9-4C-7.2,5.5-7.1,4.4-7,4c0.1-0.7,0.4-1.2,0.8-1.5C-5.6,2-5.1,2-2.3,2c2.3,0,3,0.2,3.4,0.9 c0.3,0.4,0.4,1.1,0.4,2.4v0.2H0z" />
        </g>
        {/* L */}
        <g transform="translate(12.1265,7.0591)">
          <path fill="currentColor" d="M0,5.3v7.4h-1.6V3.6h6.8v1.7H0z" />
        </g>
        {/* O */}
        <g transform="translate(25.6641,7.4849)">
          <path fill="currentColor" d="M0,5.3c-0.3-0.4-0.7-0.5-2.6-0.5c-2,0-2.4,0-2.7,0.3C-5.7,5.4-5.8,6-5.8,7.8c0,2.9,0,3,3,3 c3,0,3.1,0,3.1-2.9C0.3,6.3,0.2,5.7,0,5.3 M1.9,9.6c-0.1,0.9-0.2,1.5-0.5,1.9c-0.5,0.7-1.2,0.9-3.7,0.9c-1.3,0-2.3,0-2.7-0.1 c-0.9-0.1-1.4-0.3-1.8-0.7c-0.5-0.6-0.7-1.4-0.7-3.6c0-1.5,0-2,0.1-2.6C-7.3,4.6-7,3.9-6.5,3.6c0.6-0.4,1.2-0.5,3.3-0.5 c1,0,2.3,0,2.6,0.1c0.9,0.1,1.4,0.3,1.8,0.7c0.5,0.6,0.7,1.5,0.7,3.8C1.9,8.7,1.9,9.2,1.9,9.6" />
        </g>
        {/* U */}
        <g transform="translate(36.1109,14.4995)">
          <path fill="currentColor" d="M0,5.3V0.4C0-0.9,0-0.9,0-1c-0.1-0.6-0.3-0.9-0.7-1C-1-2.2-1.8-2.2-2.8-2.2 c-2.1,0-2.5,0.2-2.6,1.2c-0.1,0.4-0.1,0.4-0.1,1.6v4.8h-1.6v-5.5C-7.1-1.8-7-2.4-6.6-3C-6.1-3.7-5.4-3.9-3-3.9 c2.5,0,3.1,0.1,3.7,0.5c0.7,0.5,0.9,1.2,0.9,3v5.8H0z" />
        </g>
        {/* D */}
        <g transform="translate(46.1895,7.3199)">
          <path fill="currentColor" d="M0,5.3C-0.3,5.1-0.7,5-1.2,5h-4v5.8h4c1.5,0,1.8-0.5,1.8-3C0.6,6.3,0.4,5.6,0,5.3 M1.6,11.5 c-0.5,0.7-1.3,1-2.7,1h-5.8V3.4h6c1.2,0,1.9,0.2,2.4,0.8C2,4.8,2.2,5.8,2.2,7.8C2.2,9.9,2.1,10.9,1.6,11.5" />
        </g>
        {/* Y */}
        <g transform="translate(56.3584,14.4995)">
          <path fill="currentColor" d="M0,5.3l-2.7-4l-2.8,4h-2.1l4-5.7v-3.4h1.6v3.4l4,5.7H0z" />
        </g>
        {/* R */}
        <g transform="translate(64.9244,9.8872)">
          <path fill="currentColor" d="M0,5.3h-3.9v2.9H0c1.2,0,1.4-0.3,1.4-1.5C1.5,5.6,1.2,5.3,0,5.3 M1.9,4.5 c0.4,0.1,0.7,0.3,0.9,0.6C3,5.5,3.1,6,3.1,7c0,1-0.1,1.8-0.5,2.2C2.3,9.8,1.7,10,0.5,10h-6V0.8h1.6v2.9h3.9 c1.1,0,1.3-0.2,1.3-1.5V0.8H3v1.8C3,4.1,2.8,4.4,1.9,4.5" />
        </g>
        {/* I */}
        <path fill="currentColor" d="M69.5,10.7h1.6v9.2h-1.6V10.7z" />
        {/* O — brand-green accent */}
        <g transform="translate(86.087,7.3648)">
          <path fill={accentColor} d="M0,5.3C-0.3,5-0.7,4.8-2,4.8c-0.2,0-0.4,0-0.7,0c-0.9,0-1.5,0-1.9,0c-0.5,0-0.7,0.1-1,0.3 C-6,5.4-6.1,6-6.1,7.9c0,2.4,0,2.9,1.5,3.1c0.4,0,1,0,1.7,0c0.3,0,0.6,0,0.9,0c2.3,0,2.4-0.3,2.4-3C0.3,6.3,0.3,5.7,0,5.3 M1.9,9.7c-0.1,0.9-0.2,1.5-0.5,1.9c-0.5,0.7-1.2,0.9-3.7,0.9c-0.2,0-0.4,0-0.6,0h-6.1c-1,0-1.8,0-2.1-0.1 c-0.9-0.1-1.4-0.3-1.8-0.7c-0.5-0.6-0.7-1.4-0.7-3.6c0-1.5,0-2,0.1-2.6c0.1-0.9,0.4-1.5,0.9-1.9c0.6-0.4,1.2-0.5,3.3-0.5 c0.4,0,0.8,0,1.3,0h6.1c0.6,0,1.2,0,1.4,0C0.4,3.3,0.9,3.6,1.3,4C1.8,4.6,2,5.5,2,7.8C2,8.8,2,9.3,1.9,9.7" />
        </g>
        {/* N */}
        <g transform="translate(97.2671,14.4995)">
          <path fill="currentColor" d="M0,5.3l0-7.6l-5.3,7.6h-2.5v-9.2h1.6l0,7.6L-1-3.8h2.5v9.2H0z" />
        </g>
      </g>
    </svg>
  );
}
