"use client";
import { useLanguage } from "@/context/LanguageContext";

export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={t("logoAlt")}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="pakcompress-p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A6B33" />
          <stop offset="100%" stopColor="#01411C" />
        </linearGradient>
      </defs>
      <path
        fill="url(#pakcompress-p)"
        fillRule="evenodd"
        d="M15 56 V8 h19 c11.6 0 20 8 20 18 s-8.4 18-20 18 H27 v12 Z M27 18.5 h6.5 c5 0 8.5 3.2 8.5 7.5 s-3.5 7.5-8.5 7.5 H27 Z M15 47 L27 43 v4.5 L15 51.5 Z"
      />
    </svg>
  );
}
