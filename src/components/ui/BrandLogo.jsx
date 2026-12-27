import React from "react";

/**
 * Architectural Monoline AG monogram — crisp theme-adaptive vector mark
 * derived from the selected brand logo concept.
 */
export function BrandLogo({ size = 34, className = "" }) {
  return (
    <span
      className={`brand-mark ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="64" height="64" rx="14" fill="var(--inverse-bg)" />
        {/* A left diagonal → apex → interlocking crossing → G bottom → G right hook */}
        <path
          d="M12.5 43.5L22.5 21L34.5 43.5H48.5V32H39.5"
          stroke="var(--inverse-text)"
          strokeWidth="4.6"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        {/* A crossbar curving seamlessly up into G top bar */}
        <path
          d="M16 36.2H26.4L34.5 21H48.5"
          stroke="var(--inverse-text)"
          strokeWidth="4.6"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        {/* Cobalt precision node inside G */}
        <rect x="40" y="35.3" width="4.6" height="4.6" fill="var(--accent)" />
      </svg>
    </span>
  );
}
