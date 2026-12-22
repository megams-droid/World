import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Shuffle, RotateCcw } from 'lucide-react';
import { BINGO_PROMPTS } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

const WIN_LINES = [
  [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],
  [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
  [0,6,12,18,24],[4,8,12,16,20],
];

function makeBoard() {
  const others = BINGO_PROMPTS.filter((p) => !p.startsWith('FREE')).sort(() => Math.random() - 0.5);
  const cells = [...others.slice(0, 12), 'FREE 💖 BESTIES', ...others.slice(12, 24)];
  return cells;
}

export default function FriendshipBingo({ onScore }) {
  const [board, setBoard] = useState(() => makeBoard());
  const [marked, setMarked] = useState(() => new Set([12]));
  const [bingo, setBingo] = useState(false);

  const toggle = (i) => {
    if (i === 12) return;
    sound.playPop();
    const next = new Set(marked);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setMarked(next);

    const hasLine = WIN_LINES.some((line) => line.every((idx) => next.has(idx)));
    if (hasLine && !bingo) {
      setBingo(true);
      sound.playWin();
      onScore?.(25);
      confetti({ particleCount: 120, spread: 90 });
    } else if (!hasLine) {
      setBingo(false);
    }
  };

  const shuffle = () => {
    sound.playPop();
    setBoard(makeBoard());
    setMarked(new Set([12]));
    setBingo(false);
  };

  return (
    <div className="space-y-4 text-center">
      <div className="flex flex-wrap justify-between items-center gap-2 text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">
          Marked: {marked.size} / 25
        </span>
        <div className="flex gap-2">
          <button onClick={shuffle} className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 inline-flex items-center gap-1">
            <Shuffle className="w-3 h-3" /> New Card
          </button>
          <button onClick={() => { setMarked(new Set([12])); setBingo(false); sound.playPop(); }} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 inline-flex items-center gap-1">
            <RotateCcw className="w-3 h-3" /> Clear
          </button>
        </div>
      </div>

      {bingo && (
        <div className="rounded-2xl p-3 bg-gradient-to-r from-amber-200 via-pink-200 to-purple-200 font-display font-bold text-purple-900 animate-bounce">
          🎉 B-I-N-G-O!! Certified Unstoppable Friendship! 👑
        </div>
      )}

      <div className="grid grid-cols-5 gap-1.5 sm:gap-2 max-w-lg mx-auto">
        {board.map((cell, i) => {
          const isOn = marked.has(i);
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`aspect-square p-1 rounded-xl border-2 text-[9px] sm:text-[10.5px] font-bold leading-tight flex items-center justify-center transition-all ${
                isOn
                  ? 'bg-gradient-to-br from-pink-500 to-purple-500 text-white border-white shadow-md scale-[1.02]'
                  : 'bg-white text-slate-700 border-pink-200 hover:bg-pink-50'
              }`}
            >
              {cell}
            </button>
          );
        })}
      </div>
    </div>
  );
}
