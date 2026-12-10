import { useId, type ReactNode } from "react";

export type SocialPlatformId =
  "linkedin" | "github" | "x" | "instagram" | "vsco" | "letterboxd" | "linktree";

export interface SocialLink {
  id: SocialPlatformId;
  label: string;
  href: string;
}

export const SOCIALS: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yash-nemala-8bbb2028a/",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/yashraj2408",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/home",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/yash_nemala/",
  },
  {
    id: "vsco",
    label: "VSCO",
    href: "https://vsco.co/laddu24/gallery",
  },
  {
    id: "letterboxd",
    label: "Letterboxd",
    href: "https://letterboxd.com/_yash_raj_/",
  },
  {
    id: "linktree",
    label: "Linktree",
    href: "https://linktr.ee/yr2408",
  },
];

export function SocialLogo({
  id,
  className = "h-5 w-5",
}: {
  id: SocialPlatformId;
  className?: string;
}): ReactNode {
  const gradId = useId();
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#0A66C2"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="5.5"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
          />
          <circle
            cx="12"
            cy="12"
            r="4.3"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
          />
          <circle cx="17.5" cy="6.5" r="1.4" fill={`url(#${gradId})`} />
        </svg>
      );
    case "vsco":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.75" />
          <circle cx="12" cy="12" r="5.25" />
          <circle cx="12" cy="12" r="1.75" />
          <line x1="12" y1="2.25" x2="12" y2="6.75" />
          <line x1="12" y1="17.25" x2="12" y2="21.75" />
          <line x1="2.25" y1="12" x2="6.75" y2="12" />
          <line x1="17.25" y1="12" x2="21.75" y2="12" />
          <line x1="5.1" y1="5.1" x2="8.28" y2="8.28" />
          <line x1="15.72" y1="15.72" x2="18.9" y2="18.9" />
          <line x1="18.9" y1="5.1" x2="15.72" y2="8.28" />
          <line x1="8.28" y1="15.72" x2="5.1" y2="18.9" />
        </svg>
      );
    case "letterboxd":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="6.2" cy="12" r="4.3" fill="#FF8000" />
          <circle cx="12" cy="12" r="4.3" fill="#00E054" />
          <circle cx="17.8" cy="12" r="4.3" fill="#40BCF4" />
        </svg>
      );
    case "linktree":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#43E55E"
            d="M13.736 5.853l4.005-4.117 2.325 2.381-4.201 4.005h5.909v3.305h-5.937l4.229 4.108-2.325 2.334-5.741-5.769-5.741 5.769-2.325-2.325 4.229-4.108H2.226V8.122h5.909L3.934 4.117l2.325-2.381 4.005 4.117V0h3.472v5.853zM10.264 16.16h3.472V24h-3.472v-7.84z"
          />
        </svg>
      );
  }
}
