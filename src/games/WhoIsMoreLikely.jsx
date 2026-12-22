import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { MORE_LIKELY_TO } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function WhoIsMoreLikely({ onScore }) {
  const [name1, setName1] = useState('Me');
  const [name2, setName2] = useState('My Bestie');
  const [idx, setIdx] = useState(0);
  const [tally, setTally] = useState([0, 0]);
  const [done, setDone] = useState(false);

  const vote = (p) => {
    sound.playChime();
    setTally((t) => t.map((v, i) => (i === p ? v + 1 : v)));
    onScore?.(5);
    if (idx + 1 >= MORE_LIKELY_TO.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 85, spread: 75 });
    } else {
      setIdx((i) => i + 1);
    }
  };

  const reset = () => {
    sound.playPop();
    setIdx(0);
    setTally([0, 0]);
    setDone(false);
  };

  const max = Math.max(1, tally[0] + tally[1]);

  if (done) {
    return (
      <div className="text-center py-6 space-y-4 max-w-md mx-auto">
        <div className="text-5xl">👉😂👈</div>
        <h3 className="font-display text-2xl font-bold text-purple-700">
          Final Chaos Leaderboard!
        </h3>
        <div className="space-y-3 text-left">
          {[
            { name: name1, score: tally[0], bar: 'from-pink-500 to-rose-400' },
            { name: name2, score: tally[1], bar: 'from-sky-500 to-teal-400' },
          ].map((row) => (
            <div key={row.name}>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>{row.name}</span>
                <span>{row.score} votes</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${row.bar} transition-all duration-700`}
                  style={{ width: `${Math.round((row.score / max) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <button onClick={reset} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Vote Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center max-w-lg mx-auto">
      <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto">
        <input value={name1} onChange={(e) => setName1(e.target.value)} className="px-3 py-1.5 rounded-xl border border-pink-200 text-xs font-bold text-center text-pink-700 bg-pink-50/60" />
        <input value={name2} onChange={(e) => setName2(e.target.value)} className="px-3 py-1.5 rounded-xl border border-sky-200 text-xs font-bold text-center text-sky-700 bg-sky-50/60" />
      </div>

      <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
        {idx + 1} / {MORE_LIKELY_TO.length}
      </span>

      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-800 p-5 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-pink-50 border-2 border-amber-200">
        {MORE_LIKELY_TO[idx]}
      </h3>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => vote(0)}
          className="px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 text-white font-display font-bold shadow-md hover:scale-105 transition-transform"
        >
          {name1} ({tally[0]})
        </button>
        <button
          onClick={() => vote(1)}
          className="px-7 py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-400 text-white font-display font-bold shadow-md hover:scale-105 transition-transform"
        >
          {name2} ({tally[1]})
        </button>
      </div>
    </div>
  );
}
