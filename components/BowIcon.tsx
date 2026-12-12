interface BowIconProps {
  className?: string;
  color?: string;
}

/**
 * Small decorative bow/ribbon icon used throughout the game to match the
 * Christmas-edition branding from the original design.
 */
export default function BowIcon({ className = "w-10 h-10", color = "#8B1E3F" }: BowIconProps) {
  return (
    <svg
      viewBox="0 0 64 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 22c-3-6-11-14-19-14-6 0-9 4-9 8 0 6 7 9 13 9"
        stroke={color}
        strokeWidth="0"
        fill={color}
      />
      <path
        d="M32 22C29 14 20 6 11 6 5 6 1 10 1 15c0 8 9 12 17 12 6 0 11-2 14-5z"
        fill={color}
      />
      <path
        d="M32 22c3-6 11-14 19-14 6 0 9 4 9 8 0 6-7 9-13 9"
        stroke={color}
        strokeWidth="0"
        fill={color}
      />
      <path
        d="M32 22c3-8 12-16 21-16 6 0 10 4 10 9 0 8-9 12-17 12-6 0-11-2-14-5z"
        fill={color}
      />
      <path
        d="M32 22c-1.5 1.5-1.5 4 0 6s3.5 1.5 5 0"
        fill={color}
      />
      <circle cx="32" cy="22" r="5" fill={color} />
      <path d="M26 27l-7 15M38 27l7 15" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
