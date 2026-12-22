import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, CalendarHeart, Sparkles, PartyPopper } from 'lucide-react';
import { daysUntilAnnual, daysUntilDate, getNextAnniversary } from '../utils/dateUtils';
import { sound } from '../utils/soundEffects';

export default function FriendshipCountdown({ startDate, onChangeStartDate, specialDates }) {
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const start = new Date(startDate).getTime();
    const tick = () => {
      const diff = Math.max(0, Date.now() - start);
      setElapsed({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [startDate]);

  const anniversary = getNextAnniversary(startDate);

  const upcomingCards = specialDates
    .map((d) => {
      const daysLeft =
        d.isCore && d.month && d.day
          ? daysUntilAnnual(d.month, d.day)
          : daysUntilDate(d.date);
      return { ...d, daysLeft };
    })
    .filter((d) => d.daysLeft !== null && d.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 6);

  return (
    <section id="countdown" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300 mb-3">
          <Clock className="w-3.5 h-3.5" />
          Friendship Countdown
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
          Counting Every Happy Second ⏳
        </h2>
        <p className="text-slate-600 text-base">
          Set your friendship starting date and watch our total days, anniversary, and special-date countdowns sparkle live!
        </p>
      </div>

      {/* Main Live Counter */}
      <div className="glass-panel rounded-[2.5rem] p-6 sm:p-9 border-2 border-amber-200 mb-8 bg-gradient-to-br from-amber-50/70 via-white to-pink-50/70">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-pink-100">
          <div className="flex items-center gap-2 text-pink-600 font-display font-bold text-lg">
            <CalendarHeart className="w-6 h-6 animate-heartbeat" />
            <span>Total Friendship Time</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full border border-pink-200 shadow-sm">
            <label className="text-xs font-bold text-slate-600">Start Date:</label>
            <input
              type="date"
              value={(startDate || '').slice(0, 10)}
              onChange={(e) => {
                sound.playPop();
                if (e.target.value) onChangeStartDate(e.target.value);
              }}
              className="text-xs font-bold text-pink-600 focus:outline-none bg-transparent cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Days', value: elapsed.days, bg: 'from-pink-500 to-rose-400', emoji: '💖' },
            { label: 'Hours', value: elapsed.hours, bg: 'from-purple-500 to-violet-400', emoji: '✨' },
            { label: 'Minutes', value: elapsed.mins, bg: 'from-sky-500 to-teal-400', emoji: '🦋' },
            { label: 'Seconds', value: elapsed.secs, bg: 'from-amber-400 to-orange-400', emoji: '⭐' },
          ].map((box) => (
            <motion.div
              key={box.label}
              whileHover={{ scale: 1.04 }}
              className={`rounded-3xl p-5 text-center bg-gradient-to-br ${box.bg} text-white shadow-lg`}
            >
              <span className="text-xl block mb-1">{box.emoji}</span>
              <div className="font-display text-3xl sm:text-5xl font-bold tabular-nums">
                {box.value.toLocaleString()}
              </div>
              <div className="text-xs font-extrabold uppercase tracking-widest opacity-90 mt-1">
                {box.label}
              </div>
            </motion.div>
          ))}
        </div>

        {anniversary && (
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-pink-100 via-amber-100 to-purple-100 p-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <div className="flex items-center gap-2 font-display font-bold text-purple-900">
              <PartyPopper className="w-5 h-5 text-pink-600" />
              <span>
                Next Friendship Anniversary (#{anniversary.years} Year{anniversary.years > 1 ? 's' : ''})
              </span>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-white text-pink-600 font-display font-bold text-sm shadow-sm">
              {anniversary.daysLeft === 0
                ? 'HAPPY ANNIVERSARY TODAY! 🎉'
                : `${anniversary.daysLeft} days to go! 🎈`}
            </span>
          </div>
        )}
      </div>

      {/* Special Dates Countdowns */}
      <h3 className="font-display text-xl sm:text-2xl font-bold text-center text-slate-800 mb-5 flex items-center justify-center gap-2">
        <Sparkles className="w-5 h-5 text-amber-500" />
        Upcoming Special Date Countdowns
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {upcomingCards.map((d) => (
          <motion.div
            key={d.id}
            whileHover={{ y: -3 }}
            className="glass-card rounded-3xl p-5 flex items-center justify-between gap-3 border-2 border-white"
          >
            <div>
              <span className="text-xs font-extrabold text-purple-600 uppercase tracking-wider block">
                {d.isCore ? d.displayLabel : d.date}
              </span>
              <h4 className="font-display font-bold text-slate-800 text-base">
                {d.title} {d.emoji}
              </h4>
            </div>
            <div className="shrink-0 px-3.5 py-2 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 text-center border border-pink-200">
              <span className="font-display text-xl font-bold text-pink-600 block leading-none">
                {d.daysLeft === 0 ? '🎉' : d.daysLeft}
              </span>
              <span className="text-[10px] font-extrabold text-purple-700 uppercase">
                {d.daysLeft === 0 ? 'Today!' : 'Days'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
