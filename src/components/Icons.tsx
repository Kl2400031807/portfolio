import type { SkillIconKey } from '@/data/portfolio';

export function ProfileIcon({ name }: { name: string }) {
  if (name === 'GitHub') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (name === 'LeetCode') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

export function SkillIcon({ icon }: { icon: SkillIconKey }) {
  const props = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (icon) {
    case 'java':
      return (
        <svg {...props}>
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <path d="M6 2v3" />
          <path d="M10 2v3" />
          <path d="M14 2v3" />
        </svg>
      );
    case 'c':
      return (
        <svg {...props}>
          <polygon points="12 2 20 7 20 17 12 22 4 17 4 7" />
          <path d="M14.5 9.5a3.5 3.5 0 1 0 0 5" />
        </svg>
      );
    case 'html5':
      return (
        <svg {...props}>
          <path d="M4 3h16l-1.6 15.2L12 21l-6.4-2.8Z" />
          <path d="M15.5 8H8.5l.4 3.5h6.2l-.5 4-2.6.8-2.6-.8-.2-1.7" />
        </svg>
      );
    case 'css3':
      return (
        <svg {...props}>
          <path d="M4 3h16l-1.6 15.2L12 21l-6.4-2.8Z" />
          <path d="M8.5 8h7l-.4 3.5H9.5" />
          <path d="M15.1 11.5 14.6 16 12 16.8 9.4 16l-.2-1.8" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5a2 2 0 0 1-2 2H7" />
          <path d="M16.5 10.5c-.4-.4-1-.6-1.7-.5-.9.1-1.5.7-1.4 1.5.1.8.8 1.1 1.7 1.3.9.2 1.6.6 1.6 1.5 0 .9-.8 1.6-1.9 1.6-.9 0-1.6-.3-2-.8" />
        </svg>
      );
    case 'spring-boot':
      return (
        <svg {...props}>
          <path d="M12 3a9 9 0 0 0-6.4 15.4" />
          <path d="M12 3c4.9 0 9 3.6 9 8.5 0 5.5-4.5 9.5-10.5 9.5-2.1 0-3.9-.6-5.3-1.6" />
          <path d="M9 15c2.5-2.5 5.5-4 8.5-4.5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
    case 'microservices':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M10 6.5h4" />
          <path d="M6.5 10v2.5L10 14" />
          <path d="M17.5 10v2.5L14 14" />
        </svg>
      );
    case 'rest-api':
      return (
        <svg {...props}>
          <path d="M7 7h10" />
          <path d="m14 4 3 3-3 3" />
          <path d="M17 17H7" />
          <path d="m10 14-3 3 3 3" />
        </svg>
      );
    case 'eureka':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="12" cy="4.5" r="1.5" />
          <circle cx="18.5" cy="16" r="1.5" />
          <circle cx="5.5" cy="16" r="1.5" />
          <path d="M12 9.5V6" />
          <path d="M14.2 13.3 17.2 15.2" />
          <path d="M9.8 13.3 6.8 15.2" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" />
          <path d="M4.5 11.5v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...props}>
          <path d="M6.5 16.5A4 4 0 0 1 6 8.7a5.5 5.5 0 0 1 10.7-1.2A3.8 3.8 0 0 1 18 15" />
          <path d="M4 18.5c4.5 2.2 11.5 2.2 16 0" />
          <path d="m18 17 2 1.5-1.3 2" />
        </svg>
      );
    case 'git':
      return (
        <svg {...props}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="8" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M6 8.5v7" />
          <path d="M18 10.5c0 4-6 3.5-12 5" />
        </svg>
      );
    case 'github':
      return (
        <svg {...props}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'copilot':
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="10" rx="5" />
          <circle cx="9" cy="12" r="1.4" />
          <circle cx="15" cy="12" r="1.4" />
          <path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" />
        </svg>
      );
  }
}
