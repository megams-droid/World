import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, Heart, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/soundEffects';

const LETTER_TEXT =
  'Thank you for being part of my life. No matter how crazy life gets, some friendships will always remain special. We have so many memories behind us and so many more waiting ahead. Forever and always! 💗';

export default function SecretLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setTyped('');
      return;
    }
    let idx = 0;
    const timer = setInterval(() => {
      idx++;
      setTyped(LETTER_TEXT.slice(0, idx));
      if (idx >= LETTER_TEXT.length) {
        clearInterval(timer);
      }
    }, 32);
    return () => clearInterval(timer);
  }, [isOpen]);

  const handleOpen = () => {
    sound.playChime();
    setIsOpen(true);
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#FF4D8D', '#FFB3D1', '#C4B5FD', '#FACC15'],
    });
  };

  return (
    <section id="letter" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
      <div className="mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-200 mb-3">
          <Mail className="w-3.5 h-3.5" />
          Secret Friendship Letter
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
          A Letter Sealed With Love 💝
        </h2>
        <p className="text-slate-600 text-base">
          {isOpen
            ? 'Read every word slowly — straight from the heart!'
            : 'Tap the wax heart seal or press the button below to open your secret envelope.'}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="sealed"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: 25 }}
            className="flex flex-col items-center"
          >
            <button
              onClick={handleOpen}
              className="group relative w-72 sm:w-96 h-48 sm:h-60 rounded-3xl bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 border-4 border-white shadow-2xl shadow-pink-300/50 hover:scale-105 transition-transform overflow-hidden"
            >
              {/* Envelope flap triangle */}
              <div
                className="absolute top-0 left-0 right-0 h-28 sm:h-36 bg-gradient-to-b from-pink-300 to-pink-200 border-b-2 border-white/70 group-hover:-translate-y-2 transition-transform"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 95%)' }}
              />
              {/* Bottom fold lines */}
              <div
                className="absolute bottom-0 left-0 right-0 h-28 sm:h-36 bg-white/35"
                style={{ clipPath: 'polygon(0 100%, 50% 20%, 100% 100%)' }}
              />
              {/* Wax heart seal */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 border-4 border-white shadow-lg mx-auto flex items-center justify-center group-hover:scale-110 transition-transform animate-heartbeat">
                <Heart className="w-7 h-7 fill-white text-white" />
              </div>
              <span className="relative z-10 block mt-5 font-display text-xs sm:text-sm font-bold text-pink-700">
                To My Forever Bestie 💌
              </span>
            </button>

            <button
              onClick={handleOpen}
              className="mt-7 btn-glow px-8 py-4 rounded-full font-display font-bold text-white text-base sm:text-lg flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <MailOpen className="w-5 h-5" />
              Open Your Letter
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="opened"
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="relative max-w-2xl mx-auto rounded-[2.5rem] bg-gradient-to-br from-amber-50 via-white to-pink-50 border-4 border-white shadow-2xl shadow-pink-200/70 p-8 sm:p-12 text-left overflow-hidden"
          >
            {/* Floating subtle hearts inside letter */}
            <span className="absolute top-5 right-6 text-3xl opacity-50 animate-float-slow">💗</span>
            <span className="absolute bottom-6 left-6 text-2xl opacity-45 animate-float-reverse">🦋</span>
            <span className="absolute top-12 left-8 text-xl opacity-40 animate-pulse">✨</span>

            <div className="flex items-center gap-2 text-pink-600 text-xs font-extrabold uppercase tracking-widest mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Forever & Always Note</span>
            </div>

            <p className="font-handwriting text-3xl font-bold text-pink-600 mb-4">
              Dear Bestest Friend,
            </p>

            <p className="font-serif text-lg sm:text-2xl text-slate-800 leading-relaxed min-h-[140px]">
              {typed}
              {typed.length < LETTER_TEXT.length && (
                <span className="inline-block w-0.5 h-6 bg-pink-500 ml-1 animate-pulse align-middle" />
              )}
            </p>

            <div className="mt-8 pt-5 border-t border-pink-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-handwriting text-2xl font-bold text-purple-600">
                  With all my heart, Your Crazy Bestie 💖
                </p>
                <p className="text-[11px] font-bold text-slate-500">
                  Nov 4 • Nov 23 • Nov 25 • Dec 13 • Dec 15
                </p>
              </div>
              <button
                onClick={() => {
                  sound.playPop();
                  setIsOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pink-100 text-pink-700 font-bold text-xs hover:bg-pink-200"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Seal Envelope
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
