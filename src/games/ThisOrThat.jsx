import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { THIS_OR_THAT } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function ThisOrThat({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState([null, null]); // [p1, p2]
  const [matches, setMatches] = useState(0);
  const [done, setDone] = useState(false);

  const pair = THIS_OR_THAT[idx];

  const pick = (player, val) => {
    sound.playPop();
    const next = picks.map((v, i) => (i === player ? val : v));
    setPicks(next);
    if (next[0] && next[1]) {
      if (next[0] === next[1]) {
        setMatches((m) => m + 1);
        sound.playWin();
        confetti({ particleCount: 45, spread: 55 });
        onScore?.(10);
      }
      setTimeout(() => {
        if (idx + 1 >= THIS_OR_THAT.length) {
          setDone(true);
          sound.playWin();
          confetti({ particleCount: 85, spread: 75 });
        } else {
          setIdx((i) => i + 1);
          setPicks([null, null]);
        }
      }, 650);
    }
  };

  const reset = () => {
    sound.playPop();
    setIdx(0);
    setPicks([null, null]);
    setMatches(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((matches / THIS_OR_THAT.length) * 100);
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">⚖️💖</div>
        <h3 className="font-display text-3xl font-bold text-pink-600">
          {pct}% Same Taste!
        </h3>
        <p className="text-sm font-semibold text-purple-700">
          Matched on {matches} out of {THIS_OR_THAT.length} picks! {pct >= 70 ? 'Literal twins!' : 'Best of both worlds!'}
        </p>
        <button onClick={reset} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-700">
          {idx + 1} / {THIS_OR_THAT.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">
          Twins: {matches} 💞
        </span>
      </div>

      <h3 className="font-display text-xl font-bold text-slate-800">Rapid-Fire: This or That?</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[0, 1].map((p) => (
          <div key={p} className={`p-4 rounded-3xl border-2 space-y-2.5 ${p === 0 ? 'bg-pink-50 border-pink-200' : 'bg-sky-50 border-sky-200'}`}>
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 block">
              Bestie {p + 1}
            </span>
            <button
              onClick={() => pick(p, 'left')}
              className={`w-full py-3 rounded-2xl font-display font-bold border-2 transition-all ${
                picks[p] === 'left' ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-transparent scale-105' : 'bg-white text-slate-800 border-white shadow-sm hover:scale-[1.02]'
              }`}
            >
              {pair.left}
            </button>
            <button
              onClick={() => pick(p, 'right')}
              className={`w-full py-3 rounded-2xl font-display font-bold border-2 transition-all ${
                picks[p] === 'right' ? 'bg-gradient-to-r from-sky-500 to-teal-400 text-white border-transparent scale-105' : 'bg-white text-slate-800 border-white shadow-sm hover:scale-[1.02]'
              }`}
            >
              {pair.right}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
