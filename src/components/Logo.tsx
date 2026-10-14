import { site } from "@/data/site";

export function Logo() {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--brand)" />
        <path d="M8 16.5 16 9l8 7.5V24a1 1 0 0 1-1 1h-4.5v-5h-5v5H9a1 1 0 0 1-1-1z" fill="#fff" />
        <circle cx="23.5" cy="9.5" r="3" fill="var(--gold)" />
      </svg>
      <span className="logo__name">{site.name}</span>
    </span>
  );
}
