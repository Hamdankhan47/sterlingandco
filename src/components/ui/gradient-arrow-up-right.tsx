import { useId } from "react";

type GradientArrowUpRightProps = {
  className?: string;
};

export function GradientArrowUpRight({ className }: GradientArrowUpRightProps) {
  const gradientId = useId();

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="7" y1="17" x2="17" y2="7" gradientUnits="userSpaceOnUse" className="interactive-arrow-gradient">
          <stop />
          <stop offset="1" />
        </linearGradient>
      </defs>
      <path
        d="M7 17 17 7M7 7h10v10"
        stroke={`url(#${gradientId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}
