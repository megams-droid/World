import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Circle, Shuffle, Award, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DAILY_CHALLENGES, CHALLENGE_BADGES } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function DailyChallenges({ completedIds, onSaveCompleted }) {
  const [spotlightIdx, setSpotlightIdx] = useState(
    () => Math.floor(Math.random() * DAILY_CHALLENGES.length)
  );

  const toggle = (id) => {
    const exists = completedIds.includes(id);
    const next = exists ? completedIds.filter((c) => c !== id) : [...completedIds, id];
    onSaveCompleted(next);
    if (!exists) {
      sound.playWin();
      confetti({ particleCount: 55, spread: 60 });
    } else {
      sound.playPop();
    }
  };

  const earnedPoints = DAILY_CHALLENGES.filter((c) => completedIds.includes(c.id)).reduce(
    (sum, c) => sum + c.points,
    0
  );
  const progress = Math.round((completedIds.length / DAILY_CHALLENGES.length) * 100);
  const spot = DAILY_CHALLENGES[spotlightIdx];

  const spinSpotlight = () => {
    sound.playPop();
    setSpotlightIdx((i) => (i + 1 + Math.floor(Math.random() * (DAILY_CHALLENGES.length - 1))) % DAILY_CHALLENGES.length);
  };

  return (
    <section id="challenges" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-teal-100 text-teal-700 border border-teal-200 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Daily Friendship Challenges
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-teal-500 via-sky-500 to-purple-600 bg-clip-text text-transparent mb-3">
          Tiny Quests, Big Smiles ✨
        </h2>
        <p className="text-slate-600 text-base">
          Complete cute daily dares together, fill up the sparkle bar, and unlock adorable bestie rewards!
        </p>
      </div>

      {/* Random Spotlight Card */}
      <div className="rounded-[2.5rem] p-6 sm:p-8 bg-gradient-to-r from-pink-100 via-amber-50 to-teal-100 border-4 border-white shadow-xl mb-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-4xl shadow-md shrink-0">
            {spot.emoji}
          </div>
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-white text-pink-600 text-[10px] font-extrabold uppercase tracking-wider">
              Today's Random Challenge • +{spot.points} XP
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-800 mt-1">
              {spot.text}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => toggle(spot.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold shadow-sm transition-all ${
              completedIds.includes(spot.id)
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-pink-600 border-2 border-pink-200 hover:bg-pink-50'
            }`}
          >
            {completedIds.includes(spot.id) ? 'Completed! ✅' : 'Mark Done'}
          </button>
          <button
            onClick={spinSpotlight}
            className="px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-sky-500 text-white text-xs font-bold inline-flex items-center gap-1"
          >
            <Shuffle className="w-3.5 h-3.5" /> New
          </button>
        </div>
      </div>

      {/* Tracker + Badges */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border-2 border-white mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-display font-bold text-slate-800 text-sm sm:text-base">
            Completion Tracker: {completedIds.length} / {DAILY_CHALLENGES.length} ({progress}%)
          </span>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
              ⭐ {earnedPoints} Sparkle XP
            </span>
            {completedIds.length > 0 && (
              <button
                onClick={() => { onSaveCompleted([]); sound.playPop(); }}
                className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>
        <div className="h-4 rounded-full bg-pink-50 border border-pink-100 overflow-hidden mb-5">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #2dd4bf, #38bdf8, #a855f7, #ec4899)',
            }}
          />
        </div>

        <div className="flex items-center gap-1.5 text-xs font-extrabold text-purple-700 mb-3">
          <Award className="w-4 h-4" /> Unlockable Rewards
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {CHALLENGE_BADGES.map((b) => {
            const unlocked = completedIds.length >= b.required;
            return (
              <div
                key={b.id}
                className={`rounded-2xl p-3 text-center border-2 transition-all ${
                  unlocked
                    ? 'bg-gradient-to-br from-amber-50 to-pink-50 border-amber-300 shadow-sm'
                    : 'bg-slate-50/70 border-slate-200 opacity-55 grayscale'
                }`}
              >
                <div className="text-2xl mb-1">{b.emoji}</div>
                <p className="font-display text-xs font-bold text-slate-800">{b.name}</p>
                <p className="text-[10px] text-slate-500">{unlocked ? 'Unlocked! 🎉' : b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {DAILY_CHALLENGES.map((c) => {
          const done = completedIds.includes(c.id);
          return (
            <motion.button
              key={c.id}
              whileTap={{ scale: 0.99 }}
              onClick={() => toggle(c.id)}
              className={`rounded-2xl p-4 border-2 flex items-center gap-3 text-left transition-all ${
                done
                  ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                  : 'bg-white/90 border-pink-100 hover:border-pink-300 hover:bg-pink-50/40 text-slate-800'
              }`}
            >
              {done ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              ) : (
                <Circle className="w-6 h-6 text-pink-300 shrink-0" />
              )}
              <span className="text-2xl shrink-0">{c.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-bold leading-snug ${done ? 'line-through opacity-70' : ''}`}>
                  {c.text}
                </p>
                <span className="text-[10px] font-extrabold text-purple-600 uppercase">
                  {c.category} • +{c.points} XP
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
