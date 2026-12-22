import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Lightbulb, RotateCcw, Play } from 'lucide-react';
import { EMOJI_PUZZLES } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function EmojiPuzzle({ onScore }) {
  const [level, setLevel] = useState('Easy');
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [done, setDone] = useState(false);

  const list = EMOJI_PUZZLES[level];
  const current = list[idx];

  const start = (lvl = level) => {
    sound.playPop();
    setLevel(lvl);
    setStarted(true);
    setIdx(0);
    setGuess('');
    setShowHint(false);
    setScore(0);
    setFeedback('');
    setDone(false);
  };

  const check = (e) => {
    e.preventDefault();
    if (!guess.trim()) return;
    if (guess.trim().toLowerCase() === current.answer.toLowerCase()) {
      sound.playWin();
      confetti({ particleCount: 55, spread: 60 });
      setScore((s) => s + 1);
      onScore?.(15);
      setFeedback(`✅ Nailed it! "${current.answer}"`);
    } else {
      sound.playOops();
      setFeedback('Almost! Try another guess or peek at the hint.');
    }
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= list.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 85, spread: 75 });
    } else {
      setIdx((i) => i + 1);
      setGuess('');
      setShowHint(false);
      setFeedback('');
    }
  };

  if (!started) {
    return (
      <div className="text-center py-6 space-y-5">
        <div className="text-5xl">🧩😍✨</div>
        <h3 className="font-display text-2xl font-bold text-amber-600">Emoji Puzzle</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(EMOJI_PUZZLES).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 ${
                level === lvl ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white border-transparent' : 'bg-white text-slate-700 border-amber-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <button onClick={() => start(level)} className="btn-glow px-7 py-3 rounded-full text-white font-display font-bold inline-flex items-center gap-2">
          <Play className="w-4 h-4 fill-white" /> Start Puzzle
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">🏆🧩</div>
        <h3 className="font-display text-3xl font-bold text-purple-700">
          {score} / {list.length} Solved!
        </h3>
        <p className="text-sm font-semibold text-pink-600">
          {score === list.length ? 'Fluent in Emoji! Certified Gen-Z Icon! 😂' : 'Super fun run — try Hard level next!'}
        </p>
        <button onClick={() => start(level)} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  const solved = feedback.startsWith('✅');

  return (
    <div className="space-y-4 text-center max-w-md mx-auto">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800">{level} • {idx + 1}/{list.length}</span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">Score: {score}</span>
      </div>

      <div className="text-5xl sm:text-6xl py-6 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-pink-50 border-2 border-amber-200 tracking-widest">
        {current.emojis}
      </div>

      {showHint && (
        <p className="text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 rounded-xl p-2.5">
          💡 Hint: {current.hint}
        </p>
      )}

      {!solved ? (
        <form onSubmit={check} className="space-y-2">
          <input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Type the phrase..."
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-pink-200 text-center font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <div className="flex justify-center gap-2">
            <button type="submit" className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold">
              Check ✨
            </button>
            <button
              type="button"
              onClick={() => { sound.playPop(); setShowHint(true); }}
              className="px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-xs font-bold inline-flex items-center gap-1"
            >
              <Lightbulb className="w-3.5 h-3.5" /> Hint
            </button>
            <button type="button" onClick={next} className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
              Skip →
            </button>
          </div>
        </form>
      ) : (
        <button onClick={next} className="btn-glow px-6 py-2.5 rounded-full text-white text-xs font-bold">
          {idx + 1 >= list.length ? 'Finish 🎉' : 'Next Puzzle →'}
        </button>
      )}

      {feedback && (
        <p className={`text-xs font-bold ${solved ? 'text-emerald-600' : 'text-rose-500'}`}>
          {feedback}
        </p>
      )}
    </div>
  );
}
