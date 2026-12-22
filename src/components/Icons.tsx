import React from "react";

export function DoubleChevronIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 3.5L9 8l-4.5 4.5" />
      <path d="M9 3.5L13.5 8 9 12.5" />
    </svg>
  );
}

export function SearchIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function HeartIcon({
  className = "w-4 h-4",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function CartIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  );
}

export function UserIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function CloseIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function CategoryIcon({
  icon,
  className = "w-10 h-10",
}: {
  icon:
    | "bags"
    | "beauty"
    | "shoes"
    | "watches"
    | "decor"
    | "electronics"
    | "jewelry";
  className?: string;
}) {
  switch (icon) {
    case "bags":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 18h24l2.5 21H9.5L12 18Z"
            fill="#5B3D32"
          />
          <path
            d="M17.5 18v-3.5a6.5 6.5 0 0 1 13 0V18"
            stroke="#5B3D32"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="23" r="1.5" fill="#FFFFFF" />
          <circle cx="30" cy="23" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case "beauty":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="26" r="11" stroke="#5B3D32" strokeWidth="2.2" />
          <circle cx="20" cy="26" r="7.5" fill="#5B3D32" fillOpacity="0.14" stroke="#5B3D32" strokeWidth="1.5" />
          <path d="M16 24l4-4M17 28l6-6" stroke="#5B3D32" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="33" y="21" width="5" height="15" rx="1.5" fill="#5B3D32" />
          <path d="M32 14h7l-1 7h-5l-1-7Z" stroke="#5B3D32" strokeWidth="1.8" fill="#5B3D32" fillOpacity="0.2" />
        </svg>
      );
    case "shoes":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 26c3-3 5.5-7 7-10.5 2.5 2.8 6 4.5 9.5 3.8 1.5-.3 2.5 1.5 3.5 3.2 2 3.2 5.5 4.2 8.5 5 1.2.3 1.5 1.5 1.5 3v3.5H9.5v-4.5c0-1.5.5-2.5 1.5-3.5Z"
            fill="#5B3D32"
          />
          <path d="M9.5 31.5H41" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M22 20l3 2.5M25.5 18.5l2.8 2.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "watches":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="19" y="6" width="10" height="8" rx="1.5" fill="#5B3D32" />
          <rect x="19" y="34" width="10" height="8" rx="1.5" fill="#5B3D32" />
          <circle cx="24" cy="24" r="10.5" fill="#FFFFFF" stroke="#5B3D32" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="7.5" stroke="#5B3D32" strokeWidth="1.2" />
          <path d="M24 19v5l3.5 2" stroke="#5B3D32" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34.5" y="22" width="2.2" height="4" rx="0.8" fill="#5B3D32" />
        </svg>
      );
    case "decor":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Lamp */}
          <path d="M31 12h9l-1.5 8h-6L31 12Z" fill="#5B3D32" />
          <path d="M35.5 20v16M31.5 36h8" stroke="#5B3D32" strokeWidth="2" strokeLinecap="round" />
          {/* Armchair */}
          <path
            d="M11 20h15v9H11v-9Z"
            fill="#5B3D32"
          />
          <rect x="8.5" y="24" width="4" height="10" rx="1.5" fill="#5B3D32" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="24.5" y="24" width="4" height="10" rx="1.5" fill="#5B3D32" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M11 29h15v5H11v-5Z" fill="#5B3D32" />
          <path d="M12.5 34v4M24.5 34v4" stroke="#5B3D32" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "electronics":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="19" y="12" width="20" height="14" rx="2.5" fill="#5B3D32" />
          <rect x="24" y="9" width="10" height="3.5" rx="1" fill="#5B3D32" />
          <circle cx="29" cy="19" r="4" fill="#FFFFFF" />
          <circle cx="29" cy="19" r="2" fill="#5B3D32" />
          <rect x="9" y="20" width="9" height="15" rx="2" fill="#5B3D32" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M16 32c2-3 5.5-4 10-4s8 1 10 4l1.5 5c.4 1.3-.6 2.5-2 2.5h-2.5l-2-3h-10l-2 3h-2.5c-1.4 0-2.4-1.2-2-2.5L16 32Z" fill="#5B3D32" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      );
    case "jewelry":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="27" r="10.5" stroke="#5B3D32" strokeWidth="2.5" />
          <path
            d="M19 14l2.5-4h5l2.5 4-5 5-5-5Z"
            fill="#5B3D32"
          />
          <path d="M19 14h10" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="15" cy="18" r="2.2" fill="#5B3D32" />
          <circle cx="33" cy="18" r="2.2" fill="#5B3D32" />
        </svg>
      );
  }
}
