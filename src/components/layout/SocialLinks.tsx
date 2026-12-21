import { social } from "@/content/site";
import { cn } from "@/lib/utils";

function SocialIcon({
  name,
  gradientId,
}: {
  name: (typeof social)[number]["name"];
  gradientId: string;
}) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f58529" />
            <stop offset="0.35" stopColor="#dd2a7b" />
            <stop offset="0.7" stopColor="#8134af" />
            <stop offset="1" stopColor="#515bd4" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${gradientId})`} />
        <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.4" fill="none" stroke="#fff" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.6" />
        <circle cx="16.3" cy="7.7" r="0.85" fill="#fff" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="3.2" fill="#0A66C2" />
        <path
          fill="#fff"
          d="M8.05 10.05H5.7V18h2.35v-7.95ZM6.88 6.15a1.38 1.38 0 1 0 0 2.76 1.38 1.38 0 0 0 0-2.76ZM18.3 13.55c0-2.55-1.36-3.74-3.18-3.74a2.74 2.74 0 0 0-2.48 1.36v-1.12H10.4c.03.64 0 7.95 0 7.95h2.24v-4.44c0-.24.02-.48.09-.65.2-.48.64-.98 1.39-.98.98 0 1.37.75 1.37 1.84V18h2.24v-4.45Z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
      <path
        fill="#FF0000"
        d="M22.1 7.05a2.8 2.8 0 0 0-1.97-1.98C18.4 4.6 12 4.6 12 4.6s-6.4 0-8.13.47A2.8 2.8 0 0 0 1.9 7.05 29.2 29.2 0 0 0 1.45 12a29.2 29.2 0 0 0 .45 4.95 2.8 2.8 0 0 0 1.97 1.98C5.6 19.4 12 19.4 12 19.4s6.4 0 8.13-.47a2.8 2.8 0 0 0 1.97-1.98A29.2 29.2 0 0 0 22.55 12a29.2 29.2 0 0 0-.45-4.95Z"
      />
      <path fill="#fff" d="M10.05 15.15V8.85L15.7 12l-5.65 3.15Z" />
    </svg>
  );
}

export function SocialLinks({
  className,
  linkClassName,
  onNavigate,
  idPrefix = "social",
}: {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
  idPrefix?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {social.map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            onClick={onNavigate}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-lg transition hover:opacity-80",
              linkClassName,
            )}
          >
            <SocialIcon name={item.name} gradientId={`${idPrefix}-instagram`} />
          </a>
        </li>
      ))}
    </ul>
  );
}
