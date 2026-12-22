import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Music } from 'lucide-react';
import { GUESS_THE_SONG } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function GuessTheSong({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = GUESS_THE_SONG[idx];

  const answer = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === current.answer) {
      sound.playWin();
      setScore((s) => s + 1);
      onScore?.(10);
      confetti({ particleCount: 45, spread: 55 });
    } else {
      sound.playOops();
    }
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= GUESS_THE_SONG.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 85, spread: 75 });
    } else {
      setIdx((n) => n + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    sound.playPop();
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">🎤🎧</div>
        <h3 className="font-display text-3xl font-bold text-purple-700">
          {score} / {GUESS_THE_SONG.length} Hits!
        </h3>
        <p className="text-sm font-semibold text-pink-600">
          {score >= 5 ? 'DJ Bestie Supreme! Hand them the aux cord! 🎶' : 'Fun singalong! Now jam in our Music Zone below!'}
        </p>
        <button onClick={restart} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Replay
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center max-w-lg mx-auto">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">
          Track {idx + 1}/{GUESS_THE_SONG.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">Score: {score}</span>
      </div>

      <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-100 via-white to-pink-100 border-2 border-purple-200">
        <Music className="w-8 h-8 text-purple-500 mx-auto mb-2 animate-bounce" />
        <p className="font-serif italic text-lg sm:text-xl font-semibold text-slate-800">
          {current.clue}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {current.options.map((opt, i) => {
          let cls = 'bg-white border-purple-200 text-slate-700 hover:bg-purple-50';
          if (picked !== null) {
            if (i === current.answer) cls = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold';
            else if (i === picked) cls = 'bg-rose-100 border-rose-400 text-rose-800';
            else cls = 'bg-slate-50 border-slate-200 text-slate-400';
          }
          return (
            <button key={opt} onClick={() => answer(i)} className={`p-3 rounded-2xl border-2 text-xs sm:text-sm font-semibold transition-all ${cls}`}>
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-amber-50 border border-amber-200 rounded-2xl p-3">
          <span className="text-xs font-bold text-amber-900">{current.vibe}</span>
          <button onClick={next} className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold">
            {idx + 1 >= GUESS_THE_SONG.length ? 'Finish 🎉' : 'Next Song →'}
          </button>
        </div>
      )}
    </div>
  );
}
