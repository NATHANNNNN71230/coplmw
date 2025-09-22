"use client";

import { useEffect, useState } from "react";

export default function GradualBlur({
  maxBlurPx = 12,
  fadeHeightPx = 240,
}: {
  maxBlurPx?: number;
  fadeHeightPx?: number;
}) {
  const [blur, setBlur] = useState(0);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const t = Math.min(1, Math.max(0, y / fadeHeightPx));
      setBlur(t * maxBlurPx);
      setOpacity(t * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [fadeHeightPx, maxBlurPx]);

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {/* gradient top veil */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: fadeHeightPx,
          background: "linear-gradient(to bottom, rgba(10,10,15,0.9), rgba(10,10,15,0))",
          opacity,
          filter: `blur(${blur}px)`,
          willChange: "filter, opacity",
        }}
      />
    </div>
  );
}
