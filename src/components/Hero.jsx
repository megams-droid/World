import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, CalendarHeart, RefreshCw, Gift, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FRIENDSHIP_QUOTES, WELCOME_SURPRISES } from '../data/friendshipData';
import { sound } from '../utils/soundEffects';

export default function Hero({ startDate }) {
  const [quoteIdx, setQuoteIdx] = useState(() => Math.floor(Math.random() * FRIENDSHIP_QUOTES.length));
  const [daysCount, setDaysCount] = useState(0);
  const [showWelcomeSurprise, setShowWelcomeSurprise] = useState(false);
  const [surpriseMsg, setSurpriseMsg] = useState(
    () => WELCOME_SURPRISES[Math.floor(Math.random() * WELCOME_SURPRISES.length)]
  );

  useEffect(() => {
    const start = new Date(startDate).getTime();
    const calc = () => {
      const diff = Date.now() - start;
      setDaysCount(diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0);
    };
    calc();
    const timer = setInterval(calc, 60000);
    return () => clearInterval(timer);
  }, [startDate]);

  const handleEnterWorld = () => {
    sound.playWin();
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#FF4D8D', '#A855F7', '#38BDF8', '#FACC15', '#2DD4BF', '#FB923C'],
    });
    const el = document.getElementById('dates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNextQuote = () => {
    sound.playPop();
    setQuoteIdx((prev) => (prev + 1) % FRIENDSHIP_QUOTES.length);
  };

  const handleOpenSurprise = () => {
    sound.playChime();
    setSurpriseMsg(WELCOME_SURPRISES[Math.floor(Math.random() * WELCOME_SURPRISES.length)]);
    setShowWelcomeSurprise(true);
    confetti({ particleCount: 55, spread: 60, origin: { y: 0.5 } });
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto text-center relative z-10 w-full">
        {/* Tagline pill */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-pink-300 shadow-sm text-pink-600 text-xs sm:text-sm font-extrabold mb-6"
        >
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
          <span>Two Souls, One Crazy Friendship!</span>
          <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-heartbeat" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-4"
        >
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
            Welcome to Our Little World
          </span>{' '}
          <span className="inline-block animate-heartbeat">💗</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="text-lg sm:text-2xl font-semibold text-purple-900/80 mb-8 max-w-2xl mx-auto"
        >
          Life is better with crazy friends! 🌈🦋
        </motion.p>

        {/* Cute Friendship Illustration (Custom Pastel SVG Scene) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="relative max-w-md mx-auto mb-8"
        >
          <div className="glass-panel rounded-[2.5rem] p-4 sm:p-5 border-2 border-white shadow-xl">
            <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Cute friendship rainbow illustration">
              <defs>
                <linearGradient id="rainbow1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF7EB6" />
                  <stop offset="33%" stopColor="#FACC15" />
                  <stop offset="66%" stopColor="#2DD4BF" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="100%" stopColor="#FFF0F6" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="420" height="185" rx="28" fill="url(#skyGrad)" />
              {/* Rainbow arcs */}
              <path d="M 75 155 A 135 120 0 0 1 345 155" fill="none" stroke="url(#rainbow1)" strokeWidth="18" strokeLinecap="round" opacity="0.65" />
              <path d="M 100 155 A 110 95 0 0 1 320 155" fill="none" stroke="#FBCFE8" strokeWidth="12" strokeLinecap="round" opacity="0.85" />
              {/* Fluffy clouds */}
              <g fill="#FFFFFF" opacity="0.95">
                <circle cx="65" cy="148" r="20" />
                <circle cx="88" cy="142" r="24" />
                <circle cx="112" cy="149" r="18" />
                <circle cx="308" cy="148" r="19" />
                <circle cx="332" cy="140" r="25" />
                <circle cx="356" cy="149" r="18" />
              </g>
              {/* Left happy bestie character */}
              <g transform="translate(152, 108)">
                <circle cx="0" cy="0" r="28" fill="#FFB3D1" stroke="#FF4D8D" strokeWidth="3" />
                <circle cx="-9" cy="-4" r="3.5" fill="#4C1D95" />
                <circle cx="9" cy="-4" r="3.5" fill="#4C1D95" />
                <circle cx="-14" cy="4" r="4.5" fill="#FF6B9D" opacity="0.55" />
                <circle cx="14" cy="4" r="4.5" fill="#FF6B9D" opacity="0.55" />
                <path d="M -9 7 Q 0 16 9 7" fill="none" stroke="#4C1D95" strokeWidth="3" strokeLinecap="round" />
                <text x="-8" y="-33" fontSize="18">👑</text>
              </g>
              {/* Right happy bestie character */}
              <g transform="translate(268, 108)">
                <circle cx="0" cy="0" r="28" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="3" />
                <circle cx="-9" cy="-4" r="3.5" fill="#4C1D95" />
                <circle cx="9" cy="-4" r="3.5" fill="#4C1D95" />
                <circle cx="-14" cy="4" r="4.5" fill="#38BDF8" opacity="0.55" />
                <circle cx="14" cy="4" r="4.5" fill="#38BDF8" opacity="0.55" />
                <path d="M -9 7 Q 0 16 9 7" fill="none" stroke="#4C1D95" strokeWidth="3" strokeLinecap="round" />
                <text x="-9" y="-32" fontSize="18">🦋</text>
              </g>
              {/* Center linking hearts */}
              <text x="195" y="114" fontSize="28">💞</text>
              <text x="38" y="48" fontSize="22">✨</text>
              <text x="360" y="54" fontSize="22">⭐</text>
              <text x="196" y="46" fontSize="24">💖</text>
              <text x="115" y="52" fontSize="16">🌸</text>
              <text x="292" y="46" fontSize="16">💫</text>
            </svg>
          </div>
          {/* Floating cute sticker badges */}
          <span className="absolute -top-3 -left-3 sm:-left-6 px-3 py-1 rounded-full bg-yellow-300 text-amber-900 font-display text-xs font-bold shadow-md -rotate-6 border-2 border-white">
            BFF Certified! ⭐
          </span>
          <span className="absolute -bottom-3 -right-3 sm:-right-6 px-3 py-1 rounded-full bg-teal-300 text-teal-950 font-display text-xs font-bold shadow-md rotate-6 border-2 border-white">
            100% Crazy Fun! 🦋
          </span>
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10"
        >
          <button
            onClick={handleEnterWorld}
            className="btn-glow px-8 py-4 rounded-full font-display font-bold text-lg text-white hover:scale-105 active:scale-95 transition-transform flex items-center gap-2"
          >
            <span>ENTER OUR WORLD ✨</span>
          </button>

          <button
            onClick={handleOpenSurprise}
            className="px-6 py-4 rounded-full font-display font-bold text-base bg-white/90 text-pink-600 border-2 border-pink-300 hover:bg-pink-50 hover:scale-105 transition-all shadow-md flex items-center gap-2"
          >
            <Gift className="w-5 h-5 text-amber-500 animate-wiggle" />
            <span>Surprise Welcome!</span>
          </button>
        </motion.div>

        {/* Stats Strip: Days Counter + Random Quote */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
          {/* Friendship Days Counter */}
          <a
            href="#countdown"
            onClick={() => sound.playPop()}
            className="md:col-span-2 glass-card rounded-3xl p-5 flex flex-col items-center justify-center text-center bg-gradient-to-br from-pink-50/90 via-white to-purple-50/90 border-2 border-pink-200"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-pink-600 mb-1">
              <CalendarHeart className="w-4 h-4" />
              Friendship Counter
            </span>
            <div className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              {daysCount.toLocaleString()}
            </div>
            <span className="text-xs font-bold text-slate-600 mt-1">
              Magical Days & Counting! 💞
            </span>
          </a>

          {/* Quote of the Visit */}
          <div className="md:col-span-3 glass-card rounded-3xl p-5 flex flex-col justify-between text-left bg-gradient-to-br from-sky-50/90 via-white to-amber-50/90 border-2 border-sky-200">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase tracking-wider">
                ✨ Friendship Quote
              </span>
              <button
                onClick={handleNextQuote}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-600 hover:text-pink-600 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Next
              </button>
            </div>
            <p className="font-serif italic text-base sm:text-lg text-slate-800 leading-relaxed">
              "{FRIENDSHIP_QUOTES[quoteIdx]}"
            </p>
          </div>
        </div>

        {/* 5 Dates quick strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs font-extrabold">
          {[
            { label: 'NOV 4 💗', cls: 'bg-pink-100 text-pink-700 border-pink-300' },
            { label: 'NOV 23 ✨', cls: 'bg-amber-100 text-amber-800 border-amber-300' },
            { label: 'NOV 25 🦋', cls: 'bg-sky-100 text-sky-700 border-sky-300' },
            { label: 'DEC 13 💞', cls: 'bg-purple-100 text-purple-700 border-purple-300' },
            { label: 'DEC 15 💝', cls: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-300' },
          ].map((d) => (
            <a
              key={d.label}
              href="#dates"
              onClick={() => sound.playPop()}
              className={`px-3 py-1 rounded-full border shadow-sm hover:scale-105 transition-transform ${d.cls}`}
            >
              {d.label}
            </a>
          ))}
        </div>
      </div>

      {/* Surprise Welcome Popup */}
      <AnimatePresence>
        {showWelcomeSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWelcomeSurprise(false)}
            className="fixed inset-0 z-50 bg-purple-900/25 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -3, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-[2rem] bg-gradient-to-br from-pink-50 via-white to-amber-50 p-7 border-4 border-white shadow-2xl text-center"
            >
              <button
                onClick={() => setShowWelcomeSurprise(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="text-5xl mb-3 animate-bounce">🎉</div>
              <h3 className="font-display text-2xl font-bold text-pink-600 mb-2">
                Welcome Bestie! 💗
              </h3>
              <p className="text-slate-700 font-medium leading-relaxed mb-5">
                {surpriseMsg}
              </p>
              <button
                onClick={() => {
                  sound.playPop();
                  setShowWelcomeSurprise(false);
                }}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-sm shadow-md hover:scale-105 transition-transform"
              >
                Aww, Thank You! 💖
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
