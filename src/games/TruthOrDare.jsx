import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Users, Sparkles } from 'lucide-react';
import { TRUTH_OR_DARE } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function TruthOrDare({ onScore }) {
  const [level, setLevel] = useState('Cute');
  const [turn, setTurn] = useState(0);
  const [players, setPlayers] = useState(['Bestie 1', 'Bestie 2']);
  const [scores, setScores] = useState([0, 0]);
  const [prompt, setPrompt] = useState(null);
  const [type, setType] = useState('');

  const pick = (chosenType) => {
    sound.playChime();
    const realType = chosenType === 'wildcard' ? (Math.random() > 0.5 ? 'truth' : 'dare') : chosenType;
    const pool = TRUTH_OR_DARE[level][realType];
    const item = pool[Math.floor(Math.random() * pool.length)];
    setType(realType);
    setPrompt(item);
  };

  const complete = (didIt) => {
    if (didIt) {
      sound.playWin();
      confetti({ particleCount: 55, spread: 60 });
      setScores((prev) => prev.map((s, i) => (i === turn ? s + 10 : s)));
      onScore?.(10);
    } else {
      sound.playOops();
    }
    setPrompt(null);
    setTurn((t) => (t === 0 ? 1 : 0));
  };

  const reset = () => {
    sound.playPop();
    setScores([0, 0]);
    setPrompt(null);
    setTurn(0);
  };

  return (
    <div className="space-y-4 text-center">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {['Cute', 'Crazy'].map((lvl) => (
          <button
            key={lvl}
            onClick={() => { sound.playPop(); setLevel(lvl); setPrompt(null); }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border-2 ${
              level === lvl
                ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-white border-transparent'
                : 'bg-white text-slate-700 border-pink-200'
            }`}
          >
            {lvl === 'Cute' ? '🌸 Cute Mode' : '🔥 Crazy Mode'}
          </button>
        ))}
        <button onClick={reset} className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 inline-flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* 2-Player Scoreboard */}
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        {players.map((name, i) => (
          <div
            key={i}
            className={`p-3 rounded-2xl border-2 transition-all ${
              turn === i
                ? 'bg-pink-50 border-pink-400 shadow-md scale-105'
                : 'bg-white border-slate-200 opacity-80'
            }`}
          >
            <input
              value={name}
              onChange={(e) => setPlayers((p) => p.map((v, idx) => (idx === i ? e.target.value : v)))}
              className="w-full text-center text-xs font-extrabold text-purple-700 bg-transparent focus:outline-none"
            />
            <div className="font-display text-2xl font-bold text-pink-600">{scores[i]} pts</div>
            {turn === i && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                <Users className="w-2.5 h-2.5" /> Your Turn!
              </span>
            )}
          </div>
        ))}
      </div>

      {!prompt ? (
        <div className="flex flex-wrap justify-center gap-3 py-4">
          <button
            onClick={() => pick('truth')}
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-sky-400 to-teal-400 text-white font-display font-bold shadow-md hover:scale-105 transition-transform"
          >
            💙 TRUTH
          </button>
          <button
            onClick={() => pick('dare')}
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-display font-bold shadow-md hover:scale-105 transition-transform"
          >
            🔥 DARE
          </button>
          <button
            onClick={() => pick('wildcard')}
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-purple-500 to-amber-400 text-white font-display font-bold shadow-md hover:scale-105 transition-transform inline-flex items-center gap-1"
          >
            <Sparkles className="w-4 h-4" /> Random!
          </button>
        </div>
      ) : (
        <div className="max-w-lg mx-auto rounded-3xl p-6 bg-gradient-to-br from-pink-50 via-white to-sky-50 border-2 border-pink-300 shadow-lg space-y-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
            type === 'truth' ? 'bg-sky-100 text-sky-700' : 'bg-rose-100 text-rose-700'
          }`}>
            {type === 'truth' ? '💙 Truth' : '🔥 Dare'} for {players[turn]}
          </span>
          <p className="font-display text-xl font-bold text-slate-800">{prompt}</p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => complete(true)}
              className="px-6 py-2.5 rounded-full bg-emerald-500 text-white font-bold text-xs shadow-sm hover:scale-105 transition-transform"
            >
              ✅ Completed! (+10 pts)
            </button>
            <button
              onClick={() => complete(false)}
              className="px-5 py-2.5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs hover:bg-amber-200"
            >
              🐔 Chicken Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
