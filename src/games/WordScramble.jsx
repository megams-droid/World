import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Shuffle, Lightbulb, RotateCcw, Play } from 'lucide-react';
import { SCRAMBLE_WORDS } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

function scramble(word) {
  const arr = word.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const res = arr.join('');
  return res === word ? scramble(word) : res;
}

export default function WordScramble({ onScore }) {
  const [level, setLevel] = useState('Easy');
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [scrambled, setScrambled] = useState('');
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [hint, setHint] = useState(false);
  const [status, setStatus] = useState('');
  const [done, setDone] = useState(false);

  const list = SCRAMBLE_WORDS[level];
  const current = list[idx];

  const start = (lvl = level) => {
    sound.playPop();
    setLevel(lvl);
    setStarted(true);
    setIdx(0);
    setScore(0);
    setInput('');
    setHint(false);
    setStatus('');
    setDone(false);
    setScrambled(scramble(SCRAMBLE_WORDS[lvl][0].word));
  };

  const check = (e) => {
    e.preventDefault();
    if (input.trim().toUpperCase() === current.word) {
      sound.playWin();
      confetti({ particleCount: 55, spread: 60 });
      setScore((s) => s + 1);
      onScore?.(15);
      setStatus('✅ Correct! Awesome brain!');
    } else {
      sound.playOops();
      setStatus('Nope! Try reshuffling the letters!');
    }
  };

  const next = () => {
    sound.playPop();
    if (idx + 1 >= list.length) {
      setDone(true);
      sound.playWin();
      confetti({ particleCount: 80, spread: 70 });
    } else {
      const nextIdx = idx + 1;
      setIdx(nextIdx);
      setScrambled(scramble(list[nextIdx].word));
      setInput('');
      setHint(false);
      setStatus('');
    }
  };

  if (!started) {
    return (
      <div className="text-center py-6 space-y-5">
        <div className="text-5xl">🔤✨</div>
        <h3 className="font-display text-2xl font-bold text-teal-600">Word Scramble</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(SCRAMBLE_WORDS).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 ${
                level === lvl ? 'bg-gradient-to-r from-teal-400 to-sky-500 text-white border-transparent' : 'bg-white text-slate-700 border-teal-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <button onClick={() => start(level)} className="btn-glow px-7 py-3 rounded-full text-white font-display font-bold inline-flex items-center gap-2">
          <Play className="w-4 h-4 fill-white" /> Start Scrambling
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center py-6 space-y-4">
        <div className="text-5xl">🌟🔤</div>
        <h3 className="font-display text-3xl font-bold text-teal-700">
          {score} / {list.length} Unscrambled!
        </h3>
        <button onClick={() => start(level)} className="btn-glow px-6 py-2.5 rounded-full text-white font-bold text-sm inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  const solved = status.startsWith('✅');

  return (
    <div className="space-y-4 text-center max-w-md mx-auto">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-700">{level} • {idx + 1}/{list.length}</span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">Score: {score}</span>
      </div>

      <div className="py-5 px-3 rounded-3xl bg-gradient-to-br from-teal-50 via-white to-sky-50 border-2 border-teal-200 flex flex-wrap justify-center gap-2">
        {scrambled.split('').map((ch, i) => (
          <span
            key={i}
            className="w-10 h-11 rounded-xl bg-white border-2 border-teal-300 shadow-sm flex items-center justify-center font-display text-xl font-bold text-teal-700"
          >
            {ch}
          </span>
        ))}
      </div>

      {hint && (
        <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-2">
          💡 {current.hint}
        </p>
      )}

      {!solved ? (
        <form onSubmit={check} className="space-y-2.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Unscramble the word..."
            className="w-full px-4 py-2.5 rounded-2xl border-2 border-teal-200 text-center uppercase tracking-wider font-bold text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <div className="flex flex-wrap justify-center gap-2">
            <button type="submit" className="px-5 py-2 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 text-white text-xs font-bold">
              Submit
            </button>
            <button type="button" onClick={() => setScrambled(scramble(current.word))} className="px-3.5 py-2 rounded-full bg-purple-100 text-purple-700 text-xs font-bold inline-flex items-center gap-1">
              <Shuffle className="w-3.5 h-3.5" /> Shuffle
            </button>
            <button type="button" onClick={() => setHint(true)} className="px-3.5 py-2 rounded-full bg-amber-100 text-amber-800 text-xs font-bold inline-flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5" /> Hint
            </button>
          </div>
        </form>
      ) : (
        <button onClick={next} className="btn-glow px-6 py-2.5 rounded-full text-white text-xs font-bold">
          {idx + 1 >= list.length ? 'Finish 🎉' : 'Next Word →'}
        </button>
      )}
      {status && <p className={`text-xs font-bold ${solved ? 'text-emerald-600' : 'text-rose-500'}`}>{status}</p>}
    </div>
  );
}
