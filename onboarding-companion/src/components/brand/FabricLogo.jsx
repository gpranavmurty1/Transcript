// Fabric brand marks, taken from the Fabric presentation template.
// `onDark` picks the white-wordmark version for navy/dark backgrounds.
import React from 'react';

const LOGO_ASPECT = 877 / 209; // full lockup (ring + "Fabric")
const MARK_ASPECT = 238 / 209; // ring only — left part of the lockup

export function FabricLogo({ height = 28, onDark = false, className = '' }) {
  return (
    <img
      src={onDark ? '/brand/fabric-logo-on-dark.png' : '/brand/fabric-logo-on-light.png'}
      alt="Fabric"
      height={height}
      width={Math.round(height * LOGO_ASPECT)}
      className={className}
      style={{ height, width: 'auto' }}
    />
  );
}

// The ring on its own, cropped from the lockup so it stays pixel-identical.
export function FabricMark({ size = 32, className = '' }) {
  return (
    <span
      role="img"
      aria-label="Fabric"
      className={`inline-block overflow-hidden shrink-0 ${className}`}
      style={{ height: size, width: Math.round(size * MARK_ASPECT) }}
    >
      <img
        src="/brand/fabric-logo-on-light.png"
        alt=""
        style={{ height: size, width: Math.round(size * LOGO_ASPECT), maxWidth: 'none' }}
      />
    </span>
  );
}
