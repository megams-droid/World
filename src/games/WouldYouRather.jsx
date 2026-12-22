import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { WOULD_YOU_RATHER } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function WouldYouRather({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [p1, setP1] = useState(null);
  const [p2, setP2] = useState(null);
  const [matches, setMatches] = useState(0);
  const [done, setDone] = useState(false);

  const q = WOULD_YOU_RATHER[idx];
  const bothPicked = p1 !== null && p2 !== null;

  const choose = (player, side) => {
    sound.playPop();
    const nextP1 = player === 1 ? side : p1;
    const nextP2 = player === 2 ? side : p2;
    if (player === 1) setP1(side);
    else setP2(side);
    if (nextP1 && nextP2) {
      if (nextP1 === nextP2) {
        setMatches((m) => m + 1);
        sound.playWin();
        confetti({ particleCount: 55, spread: 60 });
        onScore?.(10);
      } else {
        sound.playOops();
      }
    }
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= WOULD_YOU_RATHER.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 80, spread: 70 });
    } else {
      setIdx((i) => i + 1);
      setP1(null);
      setP2(null);
    }
  };

  const restart = () => {
    sound.playPop();
    setIdx(0);
    setP1(null);
    setP2(null);
    setMatches(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((matches / WOULD_YOU_RATHER.length) * 100);
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">👯‍♀️✨</div>
        <h3 className="font-display text-3xl font-bold text-purple-700">
          {matches}/{WOULD_YOU_RATHER.length} Twin Choices ({pct}%)
        </h3>
        <p className="text-sm font-semibold text-pink-600 bg-pink-50 p-4 rounded-2xl border border-pink-200 max-w-md mx-auto">
          {pct >= 75 ? 'Whoa! You literally share one brain! 🧠💖' : pct >= 40 ? 'Cute mix of chaos & balance! 🌈' : 'Opposites attract — double the adventure! 🎉'}
        </p>
        <button onClick={restart} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <div className="flex justify-between items-center text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700">
          Round {idx + 1}/{WOULD_YOU_RATHER.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">
          Matches: {matches} 💖
        </span>
      </div>

      <h3 className="font-display text-xl font-bold text-slate-800">Would You Rather... 🤔</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { side: 'a', text: q.a, grad: 'from-pink-100 via-white to-rose-50', border: 'border-pink-300' },
          { side: 'b', text: q.b, grad: 'from-sky-100 via-white to-teal-50', border: 'border-sky-300' },
        ].map((opt) => (
          <div key={opt.side} className={`rounded-3xl p-5 bg-gradient-to-br ${opt.grad} border-2 ${opt.border} space-y-3`}>
            <p className="font-display text-base sm:text-lg font-bold text-slate-800">{opt.text}</p>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => choose(1, opt.side)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${
                  p1 === opt.side ? 'bg-pink-500 text-white border-transparent scale-105' : 'bg-white text-pink-600 border-pink-200'
                }`}
              >
                Bestie 1 {p1 === opt.side && '✓'}
              </button>
              <button
                onClick={() => choose(2, opt.side)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${
                  p2 === opt.side ? 'bg-sky-500 text-white border-transparent scale-105' : 'bg-white text-sky-600 border-sky-200'
                }`}
              >
                Bestie 2 {p2 === opt.side && '✓'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {bothPicked && (
        <div className="rounded-2xl p-4 bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left">
            <p className="text-sm font-extrabold text-purple-700">
              {p1 === p2 ? '🎉 TWIN TELEPATHY MATCH!' : '🤪 Different vibes — debate time!'}
            </p>
            <p className="text-xs text-slate-600">{q.roast}</p>
          </div>
          <button
            onClick={next}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold shrink-0"
          >
            {idx + 1 >= WOULD_YOU_RATHER.length ? 'Finish 🎊' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}
