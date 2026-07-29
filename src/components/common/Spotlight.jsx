"use client";

import { useRef, useState } from "react";

// Drop inside any `relative` card. Renders a soft radial glow that follows the
// cursor and fades out when it leaves — the Linear/Vercel-style card effect.
export default function Spotlight({ className = "", size = 340, color = "rgba(139,92,246,0.16)" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  const [visible, setVisible] = useState(false);

  function handleMove(e) {
    const rect = ref.current?.parentElement?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div
      ref={ref}
      aria-hidden
      onMouseMove={handleMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className={`absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      } ${className}`}
      style={{
        background: `radial-gradient(${size}px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 70%)`,
      }}
    />
  );
}
