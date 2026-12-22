import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, PartyPopper, Heart, Lock, Unlock, Award, Quote, Smile, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  COMPLIMENTS,
  FUNNY_MESSAGES,
  SECRET_MESSAGES,
  FRIENDSHIP_QUOTES,
  OPEN_WHEN_LETTERS,
} from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

const GIFTS = [
  { id: 0, label: 'Pink Gift', color: 'from-pink-400 to-rose-400', ribbon: 'bg-yellow-200', prize: 'A lifetime coupon for unlimited warm bear hugs! 🤗💗' },
  { id: 1, label: 'Sky Gift', color: 'from-sky-400 to-teal-400', ribbon: 'bg-pink-200', prize: 'One spontaneous snack/ice-cream treat — redeemable anytime! 🍦✨' },
  { id: 2, label: 'Lavender Gift', color: 'from-purple-400 to-fuchsia-400', ribbon: 'bg-amber-200', prize: 'Official VIP pass to complain about anything at 2 AM! 📱💞' },
];

export default function SurpriseZone() {
  const [openedGifts, setOpenedGifts] = useState([]);
  const [generatorText, setGeneratorText] = useState('Click any button below for instant bestie happiness! ✨');
  const [generatorLabel, setGeneratorLabel] = useState('Magic Generator');
  const [openWhen, setOpenWhen] = useState(null);
  const [secretRevealed, setSecretRevealed] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const burstConfetti = () => {
    sound.playWin();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#FF4D8D', '#A855F7', '#38BDF8', '#FACC15', '#2DD4BF', '#FB923C'],
    });
  };

  const openGift = (id) => {
    if (!openedGifts.includes(id)) {
      setOpenedGifts((prev) => [...prev, id]);
    }
    burstConfetti();
  };

  const roll = (pool, label) => {
    sound.playChime();
    const item = pool[Math.floor(Math.random() * pool.length)];
    setGeneratorLabel(label);
    setGeneratorText(item);
    confetti({ particleCount: 45, spread: 55, origin: { y: 0.65 } });
  };

  return (
    <section id="surprises" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative">
      {/* Subtle hidden surprise button */}
      <button
        onClick={() => {
          sound.playWin();
          setSecretRevealed(true);
          confetti({ particleCount: 80, spread: 70 });
        }}
        title="Psst... you found a hidden button!"
        className="absolute top-10 right-6 w-8 h-8 rounded-full bg-yellow-100/80 border border-yellow-300 text-sm hover:scale-125 transition-transform shadow-sm"
      >
        ⭐
      </button>

      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-fuchsia-100 text-fuchsia-700 border border-fuchsia-200 mb-3">
          <Gift className="w-3.5 h-3.5" />
          Surprise Zone
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-500 bg-clip-text text-transparent mb-3">
          Tap, Unwrap & Smile! 🎁
        </h2>
        <p className="text-slate-600 text-base">
          Click-to-open gift boxes, hidden secrets, compliments, funny notes, confetti blasts, and "Open When..." letters!
        </p>
      </div>

      {/* 3 Click-to-open Gift Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {GIFTS.map((g) => {
          const isOpen = openedGifts.includes(g.id);
          return (
            <motion.button
              key={g.id}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openGift(g.id)}
              className={`relative rounded-[2rem] p-6 border-4 border-white shadow-xl text-center min-h-[210px] flex flex-col items-center justify-center overflow-hidden ${
                isOpen
                  ? 'bg-gradient-to-br from-amber-50 via-white to-pink-50'
                  : `bg-gradient-to-br ${g.color} text-white`
              }`}
            >
              {!isOpen ? (
                <>
                  <div className={`absolute top-0 bottom-0 w-5 ${g.ribbon} opacity-80`} />
                  <div className={`absolute left-0 right-0 h-5 ${g.ribbon} opacity-80`} />
                  <div className="relative z-10 text-5xl gift-bounce mb-3">🎁</div>
                  <span className="relative z-10 px-3 py-1 rounded-full bg-white/90 text-slate-800 text-xs font-extrabold shadow-sm">
                    Tap To Unwrap!
                  </span>
                </>
              ) : (
                <div className="animate-fadeIn space-y-2">
                  <div className="text-4xl">🎊</div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-pink-600">
                    Gift Unlocked!
                  </p>
                  <p className="font-display text-base font-bold text-slate-800">
                    {g.prize}
                  </p>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Magic Generator Box */}
      <div className="glass-panel rounded-[2.5rem] p-6 sm:p-8 border-2 border-white mb-10 text-center bg-gradient-to-r from-pink-50/80 via-white to-sky-50/80">
        <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-[11px] font-extrabold uppercase tracking-wider mb-3">
          {generatorLabel}
        </span>
        <p className="font-serif italic text-xl sm:text-2xl text-slate-800 min-h-[64px] max-w-2xl mx-auto flex items-center justify-center mb-6">
          {generatorText}
        </p>

        <div className="flex flex-wrap justify-center gap-2.5">
          <button onClick={() => roll(COMPLIMENTS, '💗 Random Compliment')} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform">
            <Heart className="w-3.5 h-3.5" /> Compliment
          </button>
          <button onClick={() => roll(FUNNY_MESSAGES, '😂 Funny Message')} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform">
            <Smile className="w-3.5 h-3.5" /> Funny Note
          </button>
          <button onClick={() => roll(FRIENDSHIP_QUOTES, '✨ Friendship Quote')} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-400 to-teal-400 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform">
            <Quote className="w-3.5 h-3.5" /> Quote
          </button>
          <button onClick={() => roll(SECRET_MESSAGES, '🤫 Secret Message')} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform">
            <Lock className="w-3.5 h-3.5" /> Secret Note
          </button>
          <button onClick={burstConfetti} className="px-5 py-2.5 rounded-full bg-white border-2 border-amber-300 text-amber-800 text-xs font-extrabold inline-flex items-center gap-1.5 hover:bg-amber-50 hover:scale-105 transition-transform">
            <PartyPopper className="w-3.5 h-3.5" /> Confetti Blast!
          </button>
          <button onClick={() => { burstConfetti(); setShowCertificate(true); }} className="px-5 py-2.5 rounded-full bg-white border-2 border-pink-300 text-pink-600 text-xs font-extrabold inline-flex items-center gap-1.5 hover:bg-pink-50 hover:scale-105 transition-transform">
            <Award className="w-3.5 h-3.5" /> BFF Certificate
          </button>
        </div>
      </div>

      {/* Hidden secret banner when star is clicked */}
      {secretRevealed && (
        <div className="mb-10 rounded-3xl p-5 bg-gradient-to-r from-yellow-100 via-amber-50 to-pink-100 border-2 border-amber-300 text-center animate-fadeIn">
          <p className="font-display font-bold text-amber-900 flex items-center justify-center gap-2">
            <Unlock className="w-4 h-4" />
            You found the hidden star surprise!
          </p>
          <p className="text-sm text-slate-700 mt-1">
            Double secret promise: we are NEVER going to let life get too busy to laugh together! 💖⭐
          </p>
        </div>
      )}

      {/* Open When Letters */}
      <div>
        <h3 className="font-display text-2xl font-bold text-center text-slate-800 mb-5 flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-pink-500" />
          Open When You Need Me... 💌
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {OPEN_WHEN_LETTERS.map((l) => (
            <motion.button
              key={l.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { sound.playChime(); setOpenWhen(l); }}
              className={`rounded-3xl p-5 bg-gradient-to-br ${l.gradient} border-2 ${l.border} shadow-md text-center flex flex-col items-center gap-2`}
            >
              <span className="text-3xl">{l.emoji}</span>
              <span className="font-display text-sm font-bold text-slate-800 leading-snug">
                {l.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Open When Modal */}
      <AnimatePresence>
        {openWhen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenWhen(null)}
            className="fixed inset-0 z-50 bg-purple-950/35 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-md w-full rounded-[2rem] p-7 bg-gradient-to-br ${openWhen.gradient} border-4 border-white shadow-2xl text-center`}
            >
              <button onClick={() => setOpenWhen(null)} className="absolute top-4 right-4 p-1.5 rounded-full bg-white/80 text-slate-700">
                <X className="w-4 h-4" />
              </button>
              <div className="text-5xl mb-3">{openWhen.emoji}</div>
              <h3 className="font-display text-2xl font-bold text-slate-800 mb-3">
                {openWhen.label}
              </h3>
              <p className="font-serif text-base sm:text-lg text-slate-700 leading-relaxed mb-5">
                {openWhen.message}
              </p>
              <button onClick={() => setOpenWhen(null)} className="px-6 py-2 rounded-full bg-white text-pink-600 font-bold text-xs shadow-sm">
                Keeping This In My Heart 💗
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BFF Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCertificate(false)}
            className="fixed inset-0 z-50 bg-purple-950/40 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-[2rem] p-8 bg-gradient-to-br from-amber-50 via-white to-pink-50 border-4 border-amber-300 shadow-2xl text-center"
            >
              <button onClick={() => setShowCertificate(false)} className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-pink-600">
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs font-extrabold uppercase tracking-widest text-amber-700 mb-2">
                ⭐ Official Lifetime Certificate ⭐
              </p>
              <h3 className="font-display text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
                Best Friends Forever 👑
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                This certifies that <strong>Two Souls with One Crazy Friendship</strong> are officially granted lifetime unlimited hugs, zero-judgment vents, endless laughs, and forever memories.
              </p>
              <p className="font-handwriting text-2xl font-bold text-pink-600">
                Nov 4 • Nov 23 • Nov 25 • Dec 13 • Dec 15 💝
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
