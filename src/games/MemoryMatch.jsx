import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Play } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const EMOJI_POOL = ['💗', '🦋', '🌈', '⭐', '🍕', '🎧', '🎁', '🌸'];

const LEVELS = {
  Easy: { pairs: 4, cols: 'grid-cols-4' },
  Medium: { pairs: 6, cols: 'grid-cols-4' },
  Hard: { pairs: 8, cols: 'grid-cols-4' },
};

function buildDeck(pairCount) {
  const chosen = EMOJI_POOL.slice(0, pairCount);
  return [...chosen, ...chosen]
    .sort(() => Math.random() - 0.5)
    .map((emoji, idx) => ({ id: `${idx}-${emoji}`, emoji }));
}

export default function MemoryMatch({ onScore }) {
  const [level, setLevel] = useState('Medium');
  const [deck, setDeck] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const start = (lvl = level) => {
    sound.playPop();
    setLevel(lvl);
    setDeck(buildDeck(LEVELS[lvl].pairs));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setWon(false);
  };

  useEffect(() => {
    if (flipped.length === 2) {
      const [a, b] = flipped;
      setMoves((m) => m + 1);
      if (deck[a].emoji === deck[b].emoji) {
        sound.playChime();
        const nextMatched = [...matched, a, b];
        setMatched(nextMatched);
        setFlipped([]);
        onScore?.(10);
        if (nextMatched.length === deck.length) {
          setWon(true);
          sound.playWin();
          confetti({ particleCount: 100, spread: 80 });
        }
      } else {
        setTimeout(() => setFlipped([]), 700);
      }
    }
  }, [flipped]);

  const tapCard = (i) => {
    if (flipped.length === 2 || flipped.includes(i) || matched.includes(i)) return;
    sound.playCardFlip();
    setFlipped((f) => [...f, i]);
  };

  if (deck.length === 0) {
    return (
      <div className="text-center py-6 space-y-5">
        <div className="text-5xl">🃏✨</div>
        <h3 className="font-display text-2xl font-bold text-purple-600">Memory Match</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(LEVELS).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`px-4 py-2 rounded-full text-xs font-bold border-2 ${
                level === lvl
                  ? 'bg-gradient-to-r from-sky-400 to-purple-500 text-white border-transparent'
                  : 'bg-white text-slate-700 border-sky-200'
              }`}
            >
              {lvl} ({LEVELS[lvl].pairs} pairs)
            </button>
          ))}
        </div>
        <button onClick={() => start(level)} className="btn-glow px-7 py-3 rounded-full text-white font-display font-bold inline-flex items-center gap-2">
          <Play className="w-4 h-4 fill-white" /> Start Matching
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <div className="flex flex-wrap justify-between items-center gap-2 text-xs font-extrabold">
        <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700">{level} • Moves: {moves}</span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700">
          Matched: {matched.length / 2}/{deck.length / 2}
        </span>
        <button onClick={() => start(level)} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 inline-flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Restart
        </button>
      </div>

      <div className={`grid ${LEVELS[level].cols} gap-2.5 sm:gap-3 max-w-md mx-auto`}>
        {deck.map((card, i) => {
          const isOpen = flipped.includes(i) || matched.includes(i);
          return (
            <button
              key={card.id}
              onClick={() => tapCard(i)}
              className="aspect-square perspective-1000"
            >
              <div
                className={`relative w-full h-full transition-transform duration-300 transform-style-preserve-3d ${
                  isOpen ? 'rotate-y-180' : ''
                }`}
              >
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-pink-400 via-purple-400 to-sky-400 border-2 border-white shadow-md flex items-center justify-center text-2xl text-white font-bold">
                  ?
                </div>
                <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 shadow-md flex items-center justify-center text-3xl ${
                  matched.includes(i)
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-white border-pink-200'
                }`}>
                  {card.emoji}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {won && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 max-w-sm mx-auto animate-fadeIn">
          <p className="font-display text-lg font-bold text-emerald-700">
            🎉 Woohoo! Matched all pairs in {moves} moves!
          </p>
        </div>
      )}
    </div>
  );
}
