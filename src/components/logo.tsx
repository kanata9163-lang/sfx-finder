export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rounded square background */}
      <rect width="48" height="48" rx="12" fill="#FF0211" />
      {/* Speaker icon */}
      <path
        d="M16 19h4l6-5v20l-6-5h-4a1 1 0 01-1-1v-8a1 1 0 011-1z"
        fill="white"
      />
      {/* Sound wave 1 */}
      <path
        d="M30 18.5c1.5 1.3 2.5 3.2 2.5 5.5s-1 4.2-2.5 5.5"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Sound wave 2 */}
      <path
        d="M33.5 15c2.5 2.2 4 5.4 4 9s-1.5 6.8-4 9"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LogoText() {
  return (
    <span className="text-lg font-bold tracking-tight" style={{ color: "#FF0211" }}>
      効果音<span style={{ color: "#333" }}>.com</span>
    </span>
  );
}
