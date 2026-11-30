import Link from "next/link";

export default function Logo({ href = "/", className = "" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-foreground ${className}`}
      aria-label="git-view home"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-[18px] shrink-0"
        aria-hidden="true"
      >
        <circle cx="6" cy="5.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="18.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="12" r="2.25" stroke="var(--primary)" strokeWidth="1.5" />
        <path
          d="M6 7.75v8.5M8.25 5.5h4.25A3.5 3.5 0 0 1 16 9v.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono text-[15px] font-medium tracking-tight">
        git<span className="text-muted-foreground">-</span>view
      </span>
    </Link>
  );
}
