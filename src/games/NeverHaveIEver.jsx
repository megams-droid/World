import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { NEVER_HAVE_I_EVER } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function NeverHaveIEver({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState([5, 5]);
  const [answered, setAnswered] = useState([false, false]);
  const [done, setDone] = useState(false);

  const act = (player, didIt) => {
    if (answered[player]) return;
    sound.playPop();
    const nextHearts = hearts.map((h, i) => (i === player && didIt ? Math.max(0, h - 1) : h));
    const nextAnswered = answered.map((a, i) => (i === player ? true : a));
    setHearts(nextHearts);
    setAnswered(nextAnswered);
    if (nextAnswered[0] && nextAnswered[1]) {
      onScore?.(5);
    }
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= NEVER_HAVE_I_EVER.length || hearts.includes(0)) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 80, spread: 70 });
    } else {
      setIdx((i) => i + 1);
      setAnswered([false, false]);
    }
  };

  const reset = () => {
    sound.playPop();
    setIdx(0);
    setHearts([5, 5]);
    setAnswered([false, false]);
    setDone(false);
  };

  if (done) {
    const verdict =
      hearts[0] > hearts[1] ? 'Bestie 1 is the Sweet Angel! 😇' :
      hearts[1] > hearts[0] ? 'Bestie 2 kept the most hearts! 🌸' :
      'Both equally chaotic & iconic! 🤪💖';
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">🙈💖</div>
        <h3 className="font-display text-2xl font-bold text-purple-700">{verdict}</h3>
        <div className="flex justify-center gap-4 text-sm font-bold">
          <span className="px-4 py-1.5 rounded-full bg-pink-100 text-pink-700">Bestie 1: {'💗'.repeat(hearts[0]) || '0'}</span>
          <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-700">Bestie 2: {'💙'.repeat(hearts[1]) || '0'}</span>
        </div>
        <button onClick={reset} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">
          Card {idx + 1}/{NEVER_HAVE_I_EVER.length}
        </span>
        <button onClick={reset} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 inline-flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Restart
        </button>
      </div>

      <div className="rounded-3xl p-6 bg-gradient-to-br from-rose-50 via-white to-purple-50 border-2 border-rose-200">
        <p className="font-display text-lg sm:text-xl font-bold text-slate-800">
          "{NEVER_HAVE_I_EVER[idx]}"
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
        {[0, 1].map((p) => (
          <div key={p} className={`p-4 rounded-2xl border-2 ${p === 0 ? 'bg-pink-50/70 border-pink-200' : 'bg-sky-50/70 border-sky-200'}`}>
            <p className="text-xs font-extrabold text-slate-700 mb-1">
              Bestie {p + 1}: {p === 0 ? '💗'.repeat(hearts[p]) : '💙'.repeat(hearts[p])}
            </p>
            <div className="flex justify-center gap-2 mt-2">
              <button
                disabled={answered[p]}
                onClick={() => act(p, true)}
                className="px-3 py-1.5 rounded-full bg-rose-500 text-white text-xs font-bold disabled:opacity-40"
              >
                I Have! 😅
              </button>
              <button
                disabled={answered[p]}
                onClick={() => act(p, false)}
                className="px-3 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold disabled:opacity-40"
              >
                Never! 😇
              </button>
            </div>
          </div>
        ))}
      </div>

      {answered[0] && answered[1] && (
        <button onClick={next} className="btn-glow px-6 py-2.5 rounded-full text-white text-xs font-bold">
          Next Card →
        </button>
      )}
    </div>
  );
}
