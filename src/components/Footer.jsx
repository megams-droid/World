import React from 'react';
import { Heart, ArrowUp, Download, Upload } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export default function Footer({ onExportBackup, onImportBackup }) {
  const scrollTop = () => {
    sound.playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 border-t-2 border-white glass-panel py-12 px-4 sm:px-6 lg:px-8 relative z-10 bg-gradient-to-br from-pink-50/80 via-white/80 to-sky-50/80">
      <div className="max-w-5xl mx-auto text-center space-y-6">
        {/* Highlighted 5 dates banner */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-pink-200 shadow-sm text-[11px] sm:text-xs font-extrabold tracking-wider text-purple-700">
          <span>NOVEMBER 4</span>
          <span className="text-pink-400">|</span>
          <span>NOVEMBER 23</span>
          <span className="text-pink-400">|</span>
          <span>NOVEMBER 25</span>
          <span className="text-pink-400">|</span>
          <span>DECEMBER 13</span>
          <span className="text-pink-400">|</span>
          <span>DECEMBER 15</span>
        </div>

        {/* Core emotional closing message */}
        <p className="font-serif italic text-lg sm:text-2xl text-slate-800 max-w-3xl mx-auto leading-relaxed">
          "Five unforgettable days, countless beautiful memories, and an endless number of moments yet to come. Our friendship story is still being written! 💗"
        </p>

        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-500 flex items-center justify-center text-white shadow-sm">
            <Heart className="w-4 h-4 fill-white animate-heartbeat" />
          </div>
          <div className="text-left">
            <p className="font-display font-bold text-sm text-pink-600">
              FRIENDSHIP FOREVER – OUR LITTLE WORLD
            </p>
            <p className="text-[11px] font-semibold text-purple-600">
              Two Souls, One Crazy Friendship!
            </p>
          </div>
        </div>

        {/* Sync / Backup Controls + Back to top */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            onClick={onExportBackup}
            className="px-4 py-2 rounded-full bg-white border border-sky-200 text-sky-700 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-sky-50"
            title="Download all saved memories & notes as JSON"
          >
            <Download className="w-3.5 h-3.5" /> Export Memories
          </button>
          <label className="px-4 py-2 rounded-full bg-white border border-purple-200 text-purple-700 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-purple-50 cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> Import Backup
            <input type="file" accept="application/json" className="hidden" onChange={onImportBackup} />
          </label>
          <button
            onClick={scrollTop}
            className="px-4 py-2 rounded-full bg-pink-100 text-pink-700 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-pink-200"
          >
            Back To Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-[11px] text-slate-500 pt-2">
          All memories, photos, wall notes, challenges, and scores are saved automatically in your browser (LocalStorage). Export a backup anytime to share on another device!
        </p>
      </div>
    </footer>
  );
}
