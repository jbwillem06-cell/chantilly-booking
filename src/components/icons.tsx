import { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export function PadelIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M44 6c7 7 8 18 1 25L24 52c-5 5-13 5-18 0s-5-13 0-18L37 6c7-7 18-6 25 1z" fill="currentColor" opacity="0.1" />
      <circle cx="20" cy="44" r="4" />
      <circle cx="28" cy="36" r="3" />
      <circle cx="36" cy="28" r="3" />
      <circle cx="44" cy="20" r="3" />
      <line x1="22" y1="48" x2="40" y2="62" />
    </svg>
  );
}

export function ClockIcon({ size = 30, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="32" cy="32" r="24" opacity="0.15" fill="currentColor" />
      <circle cx="32" cy="32" r="24" />
      <path d="M32 16v16l10 6" />
    </svg>
  );
}

export function CourtIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="8" y="12" width="48" height="40" rx="6" opacity="0.1" fill="currentColor" />
      <rect x="8" y="12" width="48" height="40" rx="6" />
      <line x1="32" y1="12" x2="32" y2="52" />
      <line x1="8" y1="32" x2="56" y2="32" />
      <circle cx="32" cy="32" r="6" />
    </svg>
  );
}
