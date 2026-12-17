export default function BrandLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Niraj Kumar Das Logo"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        className="dark:fill-zinc-800/80 fill-zinc-100 dark:stroke-zinc-700 stroke-zinc-300"
        strokeWidth="1.5"
      />
      <path
        d="M12 28V12L24.5 28V12"
        className="dark:stroke-white stroke-zinc-900"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="12.5" r="2.6" className="fill-primary-color" />
    </svg>
  );
}
