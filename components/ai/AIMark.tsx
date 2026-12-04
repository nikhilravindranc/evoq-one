"use client";

import Image from "next/image";

/** The EVOQ AI symbol (the star mark). */
export function AIMark({ size = 20 }: { size?: number; stroke?: string; className?: string }) {
  return <Image src="/ai/evi-symbol.png" alt="" aria-hidden width={size} height={size} style={{ width: size, height: size, flexShrink: 0 }} />;
}

/** Rounded-square app-icon badge — the real EVOQ AI logo asset. */
export function AIBadge({ size = 96 }: { size?: number }) {
  return (
    <Image
      src="/ai/ai-logo-icon.png"
      alt="EVOQ AI"
      width={size}
      height={size}
      priority
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: size * 0.22,
        boxShadow: "0 20px 50px -18px rgba(92,92,255,0.55)",
      }}
    />
  );
}
