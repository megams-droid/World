import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Play, RotateCcw } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const PADS = [
  { id: 0, label: '💗', freq: 523.25, idle: 'bg-pink-200 border-pink-400', lit: 'bg-pink-500 scale-105 shadow-xl shadow-pink-400/60' },
  { id: 1, label: '⭐', freq: 659.25, idle: 'bg-amber-200 border-amber-400', lit: 'bg-amber-400 scale-105 shadow-xl shadow-amber-400/60' },
  { id: 2, label: '🦋', freq: 783.99, idle: 'bg-sky-200 border-sky-400', lit: 'bg-sky-500 scale-105 shadow-xl shadow-sky-400/60' },
  { id: 3, label: '✨', freq: 987.77, idle: 'bg-purple-200 border-purple-400', lit: 'bg-purple-500 scale-105 shadow-xl shadow-purple-400/60' },
];

export default function MemoryChallenge({ onScore }) {
  const [sequence, setSequence] = useState([]);
  const [userIdx, setUserIdx] = useState(0);
  const [lit, setLit] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | showing | playing | over
  const [best, setBest] = useState(() => Number(localStorage.getItem('ff_best_simon')) || 0);

  const flashSequence = (seq) => {
    setStatus('showing');
    seq.forEach((padId, step) => {
      setTimeout(() => {
        setLit(padId);
        sound.playTone(PADS[padId].freq, 0.28);
        setTimeout(() => setLit(null), 320);
      }, step * 580 + 250);
    });
    setTimeout(() => {
      setUserIdx(0);
      setStatus('playing');
    }, seq.length * 580 + 300);
  };

  const start = () => {
    sound.playPop();
    const first = [Math.floor(Math.random() * 4)];
    setSequence(first);
    flashSequence(first);
  };

  const press = (id) => {
    if (status !== 'playing') return;
    setLit(id);
    sound.playTone(PADS[id].freq, 0.2);
    setTimeout(() => setLit(null), 180);

    if (id !== sequence[userIdx]) {
      sound.playOops();
      const score = sequence.length - 1;
      if (score > best) {
        setBest(score);
        localStorage.setItem('ff_best_simon', String(score));
        confetti({ particleCount: 70, spread: 65 });
      }
      setStatus('over');
      return;
    }

    if (userIdx + 1 === sequence.length) {
      sound.playChime();
      onScore?.(10);
      const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
      setSequence(nextSeq);
      setTimeout(() => flashSequence(nextSeq), 650);
    } else {
      setUserIdx((i) => i + 1);
    }
  };

  const level = Math.max(0, sequence.length - (status === 'over' ? 1 : 0));

  return (
    <div className="space-y-4 text-center max-w-sm mx-auto">
      <div className="flex justify-between text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">
          Level: {level}
        </span>
        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800">
          Best: {best} 🏆
        </span>
      </div>

      <p className="text-xs font-bold text-slate-600">
        {status === 'idle' && 'Watch the glowing pastel pattern and repeat it!'}
        {status === 'showing' && '👀 Watch closely...'}
        {status === 'playing' && `🎯 Your turn! Tap ${sequence.length - userIdx} more`}
        {status === 'over' && `Oops! You reached Level ${level}!`}
      </p>

      <div className="grid grid-cols-2 gap-3.5">
        {PADS.map((p) => (
          <button
            key={p.id}
            onClick={() => press(p.id)}
            disabled={status !== 'playing'}
            className={`aspect-square rounded-3xl border-4 text-5xl flex items-center justify-center transition-all duration-150 ${
              lit === p.id ? p.lit : p.idle
            } ${status === 'playing' ? 'hover:scale-[1.03] cursor-pointer' : 'cursor-default'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {(status === 'idle' || status === 'over') && (
        <button onClick={start} className="btn-glow px-7 py-3 rounded-full text-white font-display font-bold text-sm inline-flex items-center gap-2">
          {status === 'idle' ? <Play className="w-4 h-4 fill-white" /> : <RotateCcw className="w-4 h-4" />}
          {status === 'idle' ? 'Start Pattern' : 'Try Again'}
        </button>
      )}
    </div>
  );
}
