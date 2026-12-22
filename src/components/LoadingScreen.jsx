import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center palette-candy px-6 text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.18, 1], rotate: [0, 6, -6, 0] }}
            transition={{ duration: 1.1, repeat: Infinity }}
            className="w-24 h-24 rounded-[2rem] bg-gradient-to-tr from-pink-500 via-purple-500 to-sky-400 flex items-center justify-center text-5xl shadow-2xl shadow-pink-300/60 border-4 border-white mb-6"
          >
            💖
          </motion.div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-sky-500 bg-clip-text text-transparent mb-2">
            FRIENDSHIP FOREVER
          </h1>
          <p className="text-sm sm:text-base font-semibold text-purple-700/80 mb-5">
            Opening Our Little World... ✨🦋
          </p>
          <div className="flex gap-2">
            {['bg-pink-400', 'bg-purple-400', 'bg-sky-400', 'bg-amber-400'].map((c, i) => (
              <motion.span
                key={c}
                className={`w-3 h-3 rounded-full ${c}`}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
