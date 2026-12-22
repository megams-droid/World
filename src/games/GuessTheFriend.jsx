import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { GUESS_FRIEND_SCENARIOS } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function GuessTheFriend({ onScore }) {
  const [nameA, setNameA] = useState('Friend A');
  const [nameB, setNameB] = useState('Friend B');
  const [idx, setIdx] = useState(0);
  const [votes, setVotes] = useState([0, 0, 0]); // A, B, Both
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const vote = (choiceIdx) => {
    sound.playChime();
    setPicked(choiceIdx);
    setVotes((v) => v.map((n, i) => (i === choiceIdx ? n + 1 : n)));
    onScore?.(5);
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= GUESS_FRIEND_SCENARIOS.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 75, spread: 70 });
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const reset = () => {
    sound.playPop();
    setIdx(0);
    setVotes([0, 0, 0]);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    const winner =
      votes[0] > votes[1] ? `${nameA} wins the chaotic crown! 👑` :
      votes[1] > votes[0] ? `${nameB} takes the funny trophy! 🏆` :
      'A PERFECT TIE — Both of you are equally iconic! 💞';
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">🕵️‍♀️💖</div>
        <h3 className="font-display text-2xl font-bold text-purple-700">{winner}</h3>
        <div className="flex justify-center gap-3 text-xs font-bold">
          <span className="px-3 py-1.5 rounded-full bg-pink-100 text-pink-700">{nameA}: {votes[0]}</span>
          <span className="px-3 py-1.5 rounded-full bg-sky-100 text-sky-700">{nameB}: {votes[1]}</span>
          <span className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-800">Both: {votes[2]}</span>
        </div>
        <button onClick={reset} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
        <input
          value={nameA}
          onChange={(e) => setNameA(e.target.value)}
          placeholder="Friend A"
          className="px-3 py-1.5 rounded-xl border border-pink-200 text-xs font-bold text-pink-700 text-center bg-pink-50/50 focus:outline-none"
        />
        <input
          value={nameB}
          onChange={(e) => setNameB(e.target.value)}
          placeholder="Friend B"
          className="px-3 py-1.5 rounded-xl border border-sky-200 text-xs font-bold text-sky-700 text-center bg-sky-50/50 focus:outline-none"
        />
      </div>

      <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-extrabold">
        Clue {idx + 1} / {GUESS_FRIEND_SCENARIOS.length}
      </span>

      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-800 bg-gradient-to-r from-pink-50 via-white to-sky-50 p-5 rounded-3xl border-2 border-pink-200">
        {GUESS_FRIEND_SCENARIOS[idx]}
      </h3>

      <div className="flex flex-wrap justify-center gap-3">
        {[
          { label: nameA, idx: 0, cls: 'from-pink-500 to-rose-400' },
          { label: nameB, idx: 1, cls: 'from-sky-500 to-teal-400' },
          { label: 'Both of Us! 🤪', idx: 2, cls: 'from-purple-500 to-amber-400' },
        ].map((btn) => (
          <button
            key={btn.idx}
            onClick={() => vote(btn.idx)}
            disabled={picked !== null}
            className={`px-6 py-3 rounded-full text-white font-display font-bold text-sm bg-gradient-to-r ${btn.cls} shadow-md transition-all ${
              picked === btn.idx ? 'ring-4 ring-amber-200 scale-105' : picked !== null ? 'opacity-50' : 'hover:scale-105'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {picked !== null && (
        <button onClick={next} className="btn-glow px-6 py-2.5 rounded-full text-white text-xs font-bold">
          {idx + 1 >= GUESS_FRIEND_SCENARIOS.length ? 'Reveal Verdict 👑' : 'Next Clue →'}
        </button>
      )}
    </div>
  );
}
