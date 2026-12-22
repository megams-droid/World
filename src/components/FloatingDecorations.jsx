import React, { useMemo } from 'react';

const SHAPES = ['💗', '✨', '🦋', '⭐', '🌸', '☁️', '💫', '💕', '🎀'];

export default function FloatingDecorations() {
  const items = useMemo(() => {
    return Array.from({ length: 24 }, (_, idx) => {
      const symbol = SHAPES[idx % SHAPES.length];
      const left = ((idx * 17 + 7) % 96) + 2;
      const delay = (idx * 1.15) % 14;
      const duration = 14 + (idx % 7) * 2.5;
      const size = symbol === '☁️' ? 28 + (idx % 3) * 10 : 14 + (idx % 4) * 5;
      return { id: idx, symbol, left, delay, duration, size };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Soft pastel light clouds / ambient blurs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-pink-200/45 blur-3xl animate-float-slow" />
      <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-sky-200/45 blur-3xl animate-float-reverse" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-purple-200/35 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl animate-float-reverse" />

      {/* Floating hearts, butterflies, stars, clouds, sparkles */}
      {items.map((item) => (
        <span
          key={item.id}
          className="floating-particle select-none opacity-65"
          style={{
            left: `${item.left}%`,
            fontSize: `${item.size}px`,
            animationDelay: `-${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
