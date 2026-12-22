import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Trophy, Play } from 'lucide-react';
import { QUIZ_LEVELS } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function FriendshipQuiz({ onScore }) {
  const [level, setLevel] = useState('Easy');
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const questions = QUIZ_LEVELS[level];
  const current = questions[idx];

  const start = (lvl = level) => {
    sound.playPop();
    setLevel(lvl);
    setStarted(true);
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  const handleAnswer = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === current.answer) {
      sound.playChime();
      setScore((s) => s + 1);
      onScore?.(10);
    } else {
      sound.playOops();
    }
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= questions.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 90, spread: 75 });
    } else {
      setIdx((n) => n + 1);
      setPicked(null);
    }
  };

  if (!started) {
    return (
      <div className="text-center py-6 space-y-5">
        <div className="text-5xl">🧠💖</div>
        <h3 className="font-display text-2xl font-bold text-pink-600">Friendship Quiz</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Pick a difficulty level and prove how well you know our crazy friendship!
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(QUIZ_LEVELS).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 transition-all ${
                level === lvl
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-transparent shadow-md scale-105'
                  : 'bg-white text-slate-700 border-pink-200 hover:bg-pink-50'
              }`}
            >
              {lvl === 'Easy' ? '🌸 Easy' : lvl === 'Chaos' ? '🤪 Chaos' : '👑 Soulmate'}
            </button>
          ))}
        </div>
        <button
          onClick={() => start(level)}
          className="btn-glow px-7 py-3 rounded-full font-display font-bold text-white inline-flex items-center gap-2"
        >
          <Play className="w-4 h-4 fill-white" /> Start Quiz
        </button>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const verdict =
      pct === 100
        ? 'Certified Soulmate Genius! You know our hearts by heart! 👑'
        : pct >= 75
        ? 'Bestie Legend! Basically sharing one brain cell! 😂💖'
        : pct >= 50
        ? 'Cute Chaos Apprentice — snacks & study session required! 🍕'
        : 'Oops! Emergency chai-and-gossip catchup scheduled immediately! ☕';
    return (
      <div className="text-center py-6 space-y-4">
        <Trophy className="w-14 h-14 text-amber-400 mx-auto animate-bounce" />
        <h3 className="font-display text-3xl font-bold text-purple-700">
          {score} / {questions.length} ({pct}%)
        </h3>
        <p className="text-sm font-semibold text-pink-600 max-w-md mx-auto bg-pink-50 rounded-2xl p-4 border border-pink-200">
          {verdict}
        </p>
        <button
          onClick={() => start(level)}
          className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">
          {level} • Q{idx + 1}/{questions.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">
          Score: {score}
        </span>
      </div>
      <h4 className="font-display text-lg sm:text-xl font-bold text-slate-800 bg-pink-50/70 p-4 rounded-2xl border border-pink-100">
        {current.q}
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.options.map((opt, i) => {
          let cls = 'bg-white border-pink-200 text-slate-700 hover:bg-pink-50';
          if (picked !== null) {
            if (i === current.answer) cls = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold';
            else if (i === picked) cls = 'bg-rose-100 border-rose-400 text-rose-800';
            else cls = 'bg-slate-50 border-slate-200 text-slate-400';
          }
          return (
            <button
              key={opt}
              onClick={() => handleAnswer(i)}
              className={`p-3.5 rounded-2xl border-2 text-left text-sm font-semibold transition-all ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
          <p className="text-xs sm:text-sm font-bold text-amber-900">{current.note}</p>
          <button
            onClick={next}
            className="shrink-0 px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold shadow-sm"
          >
            {idx + 1 >= questions.length ? 'See Results 🎉' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}
