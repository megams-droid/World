import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/soundEffects';

const SECRET_PASSWORD = 'boomakutty';

export default function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === SECRET_PASSWORD) {
      sound.playWin();
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#FF4D8D', '#A855F7', '#38BDF8', '#FACC15', '#2DD4BF'],
      });
      onUnlock();
    } else {
      sound.playOops();
      setError('Oops! Wrong secret password — try again, bestie! 🙈💗');
      setShake((n) => n + 1);
      setValue('');
    }
  };

  return (
    <div className="fixed inset-0 z-[90] palette-candy flex items-center justify-center p-4 overflow-hidden">
      {/* Soft pastel floating shapes */}
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-pink-200/50 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-sky-200/50 blur-3xl animate-float-reverse pointer-events-none" />
      <span className="absolute top-12 left-10 text-3xl opacity-60 animate-float-slow pointer-events-none">💗</span>
      <span className="absolute top-20 right-12 text-3xl opacity-60 animate-float-reverse pointer-events-none">🦋</span>
      <span className="absolute bottom-14 left-14 text-2xl opacity-60 animate-float-reverse pointer-events-none">✨</span>
      <span className="absolute bottom-16 right-16 text-3xl opacity-60 animate-float-slow pointer-events-none">🌸</span>

      <motion.div
        key={shake}
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={
          shake > 0
            ? { opacity: 1, scale: 1, y: 0, x: [0, -10, 10, -8, 8, 0] }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: shake > 0 ? 0.45 : 0.5 }}
        className="relative z-10 w-full max-w-md glass-panel rounded-[2.5rem] p-7 sm:p-9 border-4 border-white shadow-2xl text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-500 to-sky-400 flex items-center justify-center text-white shadow-xl shadow-pink-300/60 mx-auto mb-5 border-4 border-white">
          <Lock className="w-9 h-9" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-100 text-pink-700 text-[11px] font-extrabold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Private Friendship World
          <Heart className="w-3 h-3 fill-pink-500 text-pink-500" />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-sky-500 bg-clip-text text-transparent mb-2">
          FRIENDSHIP FOREVER
        </h1>
        <p className="text-sm font-semibold text-purple-800/80 mb-6">
          Enter our secret password to unlock Our Little World! 💖
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              autoFocus
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter secret password..."
              aria-label="Secret password"
              className="w-full pl-5 pr-12 py-3.5 rounded-full bg-white border-2 border-pink-200 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 text-center font-bold text-slate-800 placeholder:text-slate-400 shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Hide password' : 'Show password'}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-purple-500 hover:bg-pink-50"
            >
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <p className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-2xl px-3.5 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-glow w-full py-3.5 rounded-full font-display font-bold text-base text-white hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <span>Unlock Our World ✨</span>
          </button>
        </form>

        <p className="mt-5 text-[11px] font-bold text-purple-500/80">
          Two Souls, One Crazy Friendship! 🦋
        </p>
      </motion.div>
    </div>
  );
}
