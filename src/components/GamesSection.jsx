import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { sound } from '../utils/soundEffects';

import FriendshipQuiz from '../games/FriendshipQuiz';
import TruthOrDare from '../games/TruthOrDare';
import WouldYouRather from '../games/WouldYouRather';
import SpinWheel from '../games/SpinWheel';
import MemoryMatch from '../games/MemoryMatch';
import GuessTheFriend from '../games/GuessTheFriend';
import EmojiPuzzle from '../games/EmojiPuzzle';
import NeverHaveIEver from '../games/NeverHaveIEver';
import WordScramble from '../games/WordScramble';
import ReactionChallenge from '../games/ReactionChallenge';
import ThisOrThat from '../games/ThisOrThat';
import FriendshipBingo from '../games/FriendshipBingo';
import WhoIsMoreLikely from '../games/WhoIsMoreLikely';
import GuessTheSong from '../games/GuessTheSong';
import MemoryChallenge from '../games/MemoryChallenge';

const GAMES = [
  { id: 'quiz', name: 'Friendship Quiz', emoji: '🧠', tag: 'Levels', color: 'from-pink-100 to-rose-100 border-pink-300', comp: FriendshipQuiz },
  { id: 'tod', name: 'Truth or Dare', emoji: '🔥', tag: '2 Players', color: 'from-orange-100 to-pink-100 border-orange-300', comp: TruthOrDare },
  { id: 'wyr', name: 'Would You Rather?', emoji: '🤔', tag: '2 Players', color: 'from-sky-100 to-teal-100 border-sky-300', comp: WouldYouRather },
  { id: 'wheel', name: 'Spin the Wheel', emoji: '🎡', tag: 'Party', color: 'from-purple-100 to-pink-100 border-purple-300', comp: SpinWheel },
  { id: 'match', name: 'Memory Match', emoji: '🃏', tag: 'Levels', color: 'from-teal-100 to-sky-100 border-teal-300', comp: MemoryMatch },
  { id: 'guess', name: 'Guess the Friend', emoji: '🕵️', tag: 'Custom Names', color: 'from-amber-100 to-rose-100 border-amber-300', comp: GuessTheFriend },
  { id: 'emoji', name: 'Emoji Puzzle', emoji: '🧩', tag: 'Levels', color: 'from-yellow-100 to-amber-100 border-yellow-300', comp: EmojiPuzzle },
  { id: 'nhie', name: 'Never Have I Ever', emoji: '🙈', tag: '2 Players', color: 'from-rose-100 to-purple-100 border-rose-300', comp: NeverHaveIEver },
  { id: 'scramble', name: 'Word Scramble', emoji: '🔤', tag: 'Levels', color: 'from-emerald-100 to-teal-100 border-emerald-300', comp: WordScramble },
  { id: 'reaction', name: 'Reaction Challenge', emoji: '⚡', tag: '2 Players', color: 'from-lime-100 to-emerald-100 border-lime-300', comp: ReactionChallenge },
  { id: 'tot', name: 'This or That', emoji: '⚖️', tag: '2 Players', color: 'from-fuchsia-100 to-pink-100 border-fuchsia-300', comp: ThisOrThat },
  { id: 'bingo', name: 'Friendship Bingo', emoji: '🎯', tag: '5×5 Card', color: 'from-indigo-100 to-sky-100 border-indigo-300', comp: FriendshipBingo },
  { id: 'likely', name: 'Who Is More Likely To?', emoji: '👉', tag: 'Voting', color: 'from-amber-100 to-orange-100 border-amber-300', comp: WhoIsMoreLikely },
  { id: 'song', name: 'Guess the Song', emoji: '🎧', tag: 'Music', color: 'from-violet-100 to-fuchsia-100 border-violet-300', comp: GuessTheSong },
  { id: 'simon', name: 'Memory Challenge', emoji: '🎵', tag: 'Sequence', color: 'from-cyan-100 to-purple-100 border-cyan-300', comp: MemoryChallenge },
];

export default function GamesSection({ isMuted, onToggleMute, totalPoints, onAddPoints }) {
  const [activeId, setActiveId] = useState(null);
  const activeGame = GAMES.find((g) => g.id === activeId);
  const ActiveComp = activeGame?.comp;

  return (
    <section id="games" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-purple-100 text-purple-700 border border-purple-200 mb-3">
          <Gamepad2 className="w-3.5 h-3.5" />
          15 Playable Friendship Games
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-sky-500 bg-clip-text text-transparent mb-3">
          Friendship Games Zone 🎮
        </h2>
        <p className="text-slate-600 text-base">
          Pick any game below — complete with scores, levels, 2-player modes, sound effects, and confetti explosions!
        </p>

        {/* Arcade Score + Sound Controls */}
        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2">
          <span className="px-4 py-2 rounded-full bg-white border-2 border-amber-300 shadow-sm text-xs font-extrabold text-amber-800 inline-flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-500" />
            Arcade XP: {totalPoints}
          </span>
          <button
            onClick={onToggleMute}
            className="px-4 py-2 rounded-full bg-white border-2 border-pink-200 shadow-sm text-xs font-extrabold text-slate-700 hover:bg-pink-50 inline-flex items-center gap-1.5"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-teal-600" />}
            {isMuted ? 'Sound Off' : 'Sound On'}
          </button>
        </div>
      </div>

      {/* Quick horizontal game switcher when playing */}
      <AnimatePresence mode="wait">
        {!activeGame ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
          >
            {GAMES.map((g, i) => (
              <motion.button
                key={g.id}
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  sound.playPop();
                  setActiveId(g.id);
                }}
                className={`rounded-3xl p-4 sm:p-5 bg-gradient-to-br ${g.color} border-2 shadow-md text-center flex flex-col items-center justify-between gap-2 transition-shadow hover:shadow-xl`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 text-slate-700">
                  #{i + 1} • {g.tag}
                </span>
                <span className="text-4xl my-1">{g.emoji}</span>
                <span className="font-display font-bold text-xs sm:text-sm text-slate-800 leading-tight">
                  {g.name}
                </span>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={activeGame.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-panel rounded-[2.5rem] p-5 sm:p-8 border-2 border-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-pink-100">
              <button
                onClick={() => {
                  sound.playPop();
                  setActiveId(null);
                }}
                className="px-4 py-2 rounded-full bg-pink-100 text-pink-700 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-pink-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> All 15 Games
              </button>
              <div className="flex items-center gap-2 font-display font-bold text-lg sm:text-xl text-purple-800">
                <span>{activeGame.emoji}</span>
                <span>{activeGame.name}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-[11px] font-extrabold">
                {activeGame.tag}
              </span>
            </div>

            <ActiveComp onScore={onAddPoints} />

            {/* Quick jump bar */}
            <div className="mt-7 pt-4 border-t border-pink-100 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {GAMES.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    sound.playPop();
                    setActiveId(g.id);
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    g.id === activeId
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm'
                      : 'bg-white border border-pink-200 text-slate-600 hover:bg-pink-50'
                  }`}
                >
                  {g.emoji} {g.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
