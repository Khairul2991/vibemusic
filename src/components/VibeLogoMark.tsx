interface VibeLogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * Canonical Studio V-Groove geometric brand mark matching lib/ui/core/widgets/vibe_logo.dart.
 * Uses CSS custom properties so the dial stroke and telemetry dot adapt cleanly across themes.
 */
export function VibeLogoMark({ size = 24, className }: VibeLogoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 70.13 20.15 A 36 36 0 1 1 29.87 20.15"
        fill="none"
        stroke="currentColor"
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      <path
        d="M 34.5 36.5 L 50 66.5 L 65.5 36.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="7.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="14" r="5.4" fill="var(--accent)" />
    </svg>
  );
}
