"use client"

import { useId } from "react"

/**
 * YanMail 标识：圆角方形渐变底 + 信封闭口构成的字母 Y
 * 纯 SVG，无位图依赖，任意尺寸清晰
 */
export function YanMark({ className = "w-8 h-8" }: { className?: string }) {
  const id = useId()
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill={`url(#${id})`} />
      <path
        d="M13.5 16.5 24 24.8l10.5-8.3"
        stroke="#fff"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24 24.8V33.5" stroke="#fff" strokeWidth="3.1" strokeLinecap="round" />
    </svg>
  )
}
