import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { RotateCw, RotateCcw } from 'lucide-react';
import { WHEEL_ITEMS } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function SpinWheel({ onScore }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [spins, setSpins] = useState(0);
  const tickRef = useRef(null);

  const count = WHEEL_ITEMS.length;
  const sliceAngle = 360 / count;

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    sound.playPop();

    const extra = 1440 + Math.floor(Math.random() * 360);
    const nextRot = rotation + extra;
    setRotation(nextRot);

    tickRef.current = setInterval(() => sound.playWheelTick(), 150);

    setTimeout(() => {
      clearInterval(tickRef.current);
      const normalized = (360 - (nextRot % 360)) % 360;
      const winIndex = Math.floor(normalized / sliceAngle) % count;
      setResult(WHEEL_ITEMS[winIndex]);
      setSpins((s) => s + 1);
      setSpinning(false);
      onScore?.(10);
      sound.playWin();
      confetti({ particleCount: 90, spread: 75 });
    }, 3600);
  };

  const buildPath = (i) => {
    const startAngle = ((i * sliceAngle - 90) * Math.PI) / 180;
    const endAngle = (((i + 1) * sliceAngle - 90) * Math.PI) / 180;
    const r = 138;
    const x1 = 150 + r * Math.cos(startAngle);
    const y1 = 150 + r * Math.sin(startAngle);
    const x2 = 150 + r * Math.cos(endAngle);
    const y2 = 150 + r * Math.sin(endAngle);
    return `M 150 150 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="flex flex-col items-center space-y-5">
      <div className="flex items-center gap-3 text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">Spins: {spins}</span>
        <button
          onClick={() => { setResult(null); setSpins(0); sound.playPop(); }}
          className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div className="relative">
        {/* Pointer arrow */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[24px] border-l-transparent border-r-transparent border-t-pink-600 drop-shadow-md" />
        <div
          className="w-72 h-72 sm:w-80 sm:h-80 rounded-full border-8 border-white shadow-2xl overflow-hidden"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 3.6s cubic-bezier(0.18, 0.88, 0.2, 1)' : 'none',
          }}
        >
          <svg viewBox="0 0 300 300" className="w-full h-full">
            {WHEEL_ITEMS.map((item, i) => {
              const mid = i * sliceAngle + sliceAngle / 2 - 90;
              const rad = (mid * Math.PI) / 180;
              const tx = 150 + 92 * Math.cos(rad);
              const ty = 150 + 92 * Math.sin(rad);
              return (
                <g key={item.label}>
                  <path d={buildPath(i)} fill={item.color} stroke="#fff" strokeWidth="2.5" />
                  <text
                    x={tx}
                    y={ty}
                    fill="#fff"
                    fontSize="10.5"
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${mid + 90}, ${tx}, ${ty})`}
                  >
                    {item.label.length > 16 ? item.label.slice(0, 15) + '…' : item.label}
                  </text>
                </g>
              );
            })}
            <circle cx="150" cy="150" r="24" fill="#fff" stroke="#FF4D8D" strokeWidth="4" />
            <text x="150" y="154" textAnchor="middle" fontSize="16">💖</text>
          </svg>
        </div>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className="btn-glow px-8 py-3.5 rounded-full text-white font-display font-bold text-base inline-flex items-center gap-2 disabled:opacity-60"
      >
        <RotateCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
        {spinning ? 'Spinning...' : 'SPIN THE WHEEL!'}
      </button>

      {result && (
        <div className="max-w-md w-full rounded-3xl p-5 bg-gradient-to-br from-amber-50 via-white to-pink-50 border-2 border-amber-300 text-center shadow-md animate-fadeIn">
          <p className="text-[11px] font-extrabold uppercase text-amber-700 mb-1">🎉 You Landed On</p>
          <h4 className="font-display text-2xl font-bold text-pink-600">{result.label}</h4>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">{result.text}</p>
        </div>
      )}
    </div>
  );
}
