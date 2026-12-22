import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Zap, RotateCcw } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export default function ReactionChallenge({ onScore }) {
  const [phase, setPhase] = useState('idle'); // idle | wait | go | early | result
  const [player, setPlayer] = useState(0); // 0 or 1
  const [times, setTimes] = useState([null, null]);
  const [best, setBest] = useState(() => Number(localStorage.getItem('ff_best_reaction')) || null);
  const startRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const begin = (p = player) => {
    sound.playPop();
    setPlayer(p);
    setPhase('wait');
    clearTimeout(timerRef.current);
    const delay = 1400 + Math.random() * 2600;
    timerRef.current = setTimeout(() => {
      startRef.current = performance.now();
      setPhase('go');
      sound.playTone(880, 0.14);
    }, delay);
  };

  const tapPad = () => {
    if (phase === 'wait') {
      clearTimeout(timerRef.current);
      sound.playOops();
      setPhase('early');
      return;
    }
    if (phase === 'go') {
      const ms = Math.round(performance.now() - startRef.current);
      sound.playWin();
      setTimes((prev) => prev.map((v, i) => (i === player ? ms : v)));
      if (!best || ms < best) {
        setBest(ms);
        localStorage.setItem('ff_best_reaction', String(ms));
        confetti({ particleCount: 70, spread: 65 });
      }
      onScore?.(ms < 300 ? 20 : 10);
      setPhase('result');
    }
  };

  const padStyles = {
    idle: 'from-pink-100 via-purple-50 to-sky-100 border-pink-300 text-purple-800',
    wait: 'from-amber-200 to-orange-200 border-amber-400 text-amber-950',
    go: 'from-emerald-400 to-teal-400 border-white text-white scale-[1.02]',
    early: 'from-rose-200 to-pink-200 border-rose-400 text-rose-900',
    result: 'from-sky-100 to-purple-100 border-sky-300 text-purple-900',
  };

  const verdict =
    times[0] !== null && times[1] !== null
      ? times[0] < times[1]
        ? '🏆 Bestie 1 has lightning reflexes!'
        : times[1] < times[0]
        ? '🏆 Bestie 2 is a certified ninja!'
        : '🤝 EXACT TIE!!'
      : null;

  return (
    <div className="space-y-4 text-center max-w-lg mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-2 text-xs font-extrabold">
        <div className="flex gap-1.5">
          {[0, 1].map((p) => (
            <button
              key={p}
              onClick={() => begin(p)}
              className={`px-3 py-1 rounded-full border-2 ${
                player === p ? 'bg-pink-500 text-white border-transparent' : 'bg-white text-slate-600 border-pink-200'
              }`}
            >
              Bestie {p + 1}: {times[p] !== null ? `${times[p]}ms` : '—'}
            </button>
          ))}
        </div>
        {best && (
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800">
            Best: {best}ms ⚡
          </span>
        )}
      </div>

      <button
        onClick={phase === 'wait' || phase === 'go' ? tapPad : () => begin(player)}
        className={`w-full h-48 rounded-[2rem] bg-gradient-to-br border-4 shadow-lg flex flex-col items-center justify-center transition-all select-none ${padStyles[phase]}`}
      >
        <Zap className="w-10 h-10 mb-2" />
        <span className="font-display text-2xl font-bold">
          {phase === 'idle' && `Tap to Start (Bestie ${player + 1})`}
          {phase === 'wait' && 'Wait for GREEN... 🫣'}
          {phase === 'go' && 'TAP NOW! ⚡'}
          {phase === 'early' && 'Too early! Tap to retry 😅'}
          {phase === 'result' && `${times[player]} ms!`}
        </span>
        {phase === 'result' && (
          <span className="text-xs font-bold mt-2 opacity-80">
            {times[player] < 240 ? 'Lightning fast! Cheetah energy!' : times[player] < 360 ? 'Quick & snappy!' : 'Chilled turtle vibes! 🐢'}
          </span>
        )}
      </button>

      {verdict && (
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-700">
          {verdict}
        </div>
      )}

      <div className="flex justify-center gap-2">
        <button
          onClick={() => begin(player === 0 ? 1 : 0)}
          className="px-5 py-2 rounded-full bg-gradient-to-r from-sky-400 to-purple-500 text-white text-xs font-bold"
        >
          Switch to Bestie {player === 0 ? 2 : 1}
        </button>
        <button
          onClick={() => { setTimes([null, null]); setPhase('idle'); sound.playPop(); }}
          className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-bold inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}
