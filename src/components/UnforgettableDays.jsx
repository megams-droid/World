import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Heart,
  Sparkles,
  Plus,
  X,
  Edit3,
  Trash2,
  Upload,
  Star,
  Clock,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DATE_COLOR_PRESETS } from '../data/friendshipData';
import {
  sortByChronological,
  getMonthDayShort,
  daysUntilDate,
  daysUntilAnnual,
  formatDisplayDate,
} from '../utils/dateUtils';
import { sound } from '../utils/soundEffects';

export default function UnforgettableDays({ specialDates, onSaveDates }) {
  const [selected, setSelected] = useState(null);
  const [burstKey, setBurstKey] = useState(0);
  const [isEditingInModal, setIsEditingInModal] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [formError, setFormError] = useState('');

  const [form, setForm] = useState({
    id: null,
    date: '',
    displayLabel: '',
    title: '',
    emoji: '💖',
    caption: '',
    story: '',
    photo: '',
    presetId: 'pink',
  });

  const sortedDates = useMemo(() => sortByChronological(specialDates), [specialDates]);

  const handleOpenMemory = (item) => {
    sound.playChime();
    setSelected(item);
    setIsEditingInModal(false);
    setBurstKey((k) => k + 1);
  };

  const getCountdownBadge = (item) => {
    if (item.isCore && item.month && item.day) {
      const days = daysUntilAnnual(item.month, item.day);
      if (days === 0) return { label: 'TODAY! 🎉', urgent: true };
      if (days <= 30) return { label: `In ${days}d ✨`, urgent: true };
      return { label: `Next in ${days}d`, urgent: false };
    }
    const diff = daysUntilDate(item.date);
    if (diff === null) return null;
    if (diff === 0) return { label: 'TODAY! 🎉', urgent: true };
    if (diff > 0) return { label: `Upcoming • ${diff}d`, urgent: true };
    return null;
  };

  const handlePhotoUpload = (e, target = 'add') => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setFormError('Please pick an image smaller than 3 MB for LocalStorage saving.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormError('');
      if (target === 'modal') {
        setSelected((prev) => ({ ...prev, photo: reader.result }));
      } else {
        setForm((prev) => ({ ...prev, photo: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const openAddModal = () => {
    sound.playPop();
    setFormError('');
    setForm({
      id: null,
      date: '',
      displayLabel: '',
      title: '',
      emoji: '🌈',
      caption: '',
      story: '',
      photo: '',
      presetId: 'sky',
    });
    setIsAddOpen(true);
  };

  const handleSaveAdd = (e) => {
    e.preventDefault();
    if (!form.date || !form.title.trim()) {
      setFormError('Please enter both a date and a title!');
      return;
    }
    const preset = DATE_COLOR_PRESETS.find((p) => p.id === form.presetId) || DATE_COLOR_PRESETS[0];
    const parsed = new Date(form.date + 'T00:00:00');
    const newItem = {
      id: `date-${Date.now()}`,
      date: form.date,
      displayLabel: formatDisplayDate(form.date),
      title: form.title.trim(),
      emoji: form.emoji || '💖',
      month: parsed.getMonth() + 1,
      day: parsed.getDate(),
      isCore: false,
      theme: preset,
      caption: form.caption.trim() || 'Another unforgettable chapter in our story!',
      story: form.story.trim() || 'Write the story behind this amazing day anytime.',
      photo: form.photo.trim(),
      sticker: '✨',
      animation: 'float',
    };
    sound.playWin();
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    onSaveDates([...specialDates, newItem]);
    setIsAddOpen(false);
  };

  const handleSaveModalEdit = (e) => {
    e.preventDefault();
    if (!selected.title.trim()) {
      setFormError('Title cannot be empty!');
      return;
    }
    const updated = specialDates.map((d) =>
      d.id === selected.id
        ? {
            ...d,
            date: selected.date,
            displayLabel: d.isCore ? d.displayLabel : formatDisplayDate(selected.date),
            title: selected.title.trim(),
            caption: selected.caption,
            story: selected.story,
            photo: selected.photo,
            emoji: selected.emoji || d.emoji,
          }
        : d
    );
    onSaveDates(updated);
    sound.playChime();
    confetti({ particleCount: 45, spread: 55 });
    setIsEditingInModal(false);
    setFormError('');
  };

  const handleDelete = (item) => {
    if (item.isCore) {
      return;
    }
    if (!window.confirm(`Delete "${item.title}" from our diary?`)) return;
    sound.playPop();
    onSaveDates(specialDates.filter((d) => d.id !== item.id));
    setSelected(null);
  };

  return (
    <section id="dates" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-pink-100 text-pink-700 border border-pink-200 mb-3">
          <Calendar className="w-3.5 h-3.5" />
          Our Friendship Diary
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500 bg-clip-text text-transparent mb-4">
          THE DAYS WE WILL NEVER FORGET 💖
        </h2>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
          Five unforgettable dates glowing at the heart of our friendship — tap any memory card to open its story, upload a photo, and feel the love!
        </p>
      </div>

      {/* Animated Vertical Timeline */}
      <div className="relative">
        {/* Gradient center line */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 rounded-full opacity-75"
          style={{ background: 'linear-gradient(180deg, #f472b6, #fcd34d, #38bdf8, #a855f7, #e879f9)' }}
        />
        <div
          className="md:hidden absolute left-6 top-0 bottom-0 w-1 rounded-full opacity-75"
          style={{ background: 'linear-gradient(180deg, #f472b6, #fcd34d, #38bdf8, #a855f7)' }}
        />

        <div className="space-y-8">
          {sortedDates.map((item, idx) => {
            const { mon, day } = getMonthDayShort(item.date);
            const countdown = getCountdownBadge(item);
            const isLeft = idx % 2 === 0;
            const theme = item.theme || DATE_COLOR_PRESETS[idx % DATE_COLOR_PRESETS.length];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
                className={`relative flex flex-col md:flex-row items-stretch md:items-center ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-6 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 w-5 h-5 rounded-full ${theme.dot} border-4 border-white shadow-md z-10`}
                />

                {/* Card Column */}
                <div className={`w-full md:w-[46%] pl-14 md:pl-0 ${isLeft ? 'md:pr-6' : 'md:pl-6'}`}>
                  <motion.button
                    whileHover={{ y: -5, scale: 1.015 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleOpenMemory(item)}
                    className={`w-full text-left rounded-[2rem] p-5 sm:p-6 bg-gradient-to-br ${theme.card} border-2 ${theme.border} shadow-lg ${theme.glow} relative overflow-hidden group transition-all`}
                  >
                    {/* Corner decorations */}
                    <span className="absolute -right-2 -top-2 text-3xl opacity-25 group-hover:opacity-60 group-hover:rotate-12 transition-all">
                      {item.sticker || '✨'}
                    </span>

                    <div className="flex items-start gap-4">
                      {/* Attractive Date Badge */}
                      <div
                        className={`shrink-0 w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-2xl bg-gradient-to-br ${theme.badge} text-white flex flex-col items-center justify-center shadow-md border-2 border-white`}
                      >
                        <span className="text-[10px] font-extrabold tracking-widest opacity-90">
                          {mon}
                        </span>
                        <span className="font-display text-2xl font-bold leading-none">
                          {day}
                        </span>
                      </div>

                      {/* Text Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          {item.isCore && (
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${theme.pill}`}>
                              ⭐ Unforgettable
                            </span>
                          )}
                          {countdown && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 ${
                                countdown.urgent
                                  ? 'bg-amber-200 text-amber-900 animate-pulse'
                                  : 'bg-white text-slate-600 border border-slate-200'
                              }`}
                            >
                              <Clock className="w-2.5 h-2.5" />
                              {countdown.label}
                            </span>
                          )}
                        </div>

                        <h3 className={`font-display text-lg sm:text-xl font-bold ${theme.text} leading-snug`}>
                          {item.isCore ? item.displayLabel : formatDisplayDate(item.date)} – {item.title}{' '}
                          <span>{item.emoji}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">
                          {item.caption}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 group-hover:text-pink-600 transition-colors">
                            <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-500" />
                            Tap to open memory popup
                          </span>
                          {item.photo && (
                            <img
                              src={item.photo}
                              alt=""
                              className="w-9 h-9 rounded-xl object-cover border-2 border-white shadow-sm -rotate-3 group-hover:rotate-3 transition-transform"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* AND OUR STORY IS NOT OVER YET... */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 rounded-[2.5rem] p-7 sm:p-10 bg-gradient-to-br from-pink-50 via-white to-sky-50 border-2 border-dashed border-pink-300 text-center relative overflow-hidden shadow-lg"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-4 animate-pulse-subtle">
          <Sparkles className="w-4 h-4" />
          More Memories Coming Soon!
        </div>

        <h3 className="font-display text-2xl sm:text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-teal-500 bg-clip-text text-transparent mb-2">
          AND OUR STORY IS NOT OVER YET... 💗
        </h3>
        <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-7">
          Many more unforgettable days are waiting to be created! Add unlimited future dates, stories, and photos — saved automatically in your friendship diary.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={openAddModal}
            className="btn-glow px-7 py-3.5 rounded-full font-display font-bold text-white flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5" />
            Add New Memory
          </button>
          <span className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-700">
            📖 {sortedDates.length} Memories Saved in Diary
          </span>
        </div>
      </motion.div>

      {/* Memory Popup Modal with Heart Burst Animation */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-purple-950/35 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              key={`${selected.id}-${burstKey}`}
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-[2rem] bg-white border-4 border-pink-100 shadow-2xl p-6 sm:p-7"
            >
              {/* Floating heart burst on open */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                {[
                  { tx: '-80px', ty: '-110px', e: '💗' },
                  { tx: '85px', ty: '-95px', e: '✨' },
                  { tx: '-110px', ty: '-30px', e: '💕' },
                  { tx: '105px', ty: '-25px', e: '🦋' },
                  { tx: '0px', ty: '-125px', e: '💖' },
                  { tx: '-45px', ty: '-130px', e: '🌸' },
                  { tx: '50px', ty: '-120px', e: '⭐' },
                ].map((h, i) => (
                  <span
                    key={`${burstKey}-${i}`}
                    className="heart-burst absolute left-1/2 top-1/2 text-2xl"
                    style={{ '--tx': h.tx, '--ty': h.ty, animationDelay: `${i * 0.05}s` }}
                  >
                    {h.e}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200"
              >
                <X className="w-4 h-4" />
              </button>

              {!isEditingInModal ? (
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-extrabold mb-3">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    {selected.isCore ? selected.displayLabel : formatDisplayDate(selected.date)}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
                    {selected.title} {selected.emoji}
                  </h3>
                  <p className="text-sm font-semibold text-purple-600 mb-4 italic">
                    "{selected.caption}"
                  </p>

                  {selected.photo ? (
                    <div className="rounded-2xl overflow-hidden border-4 border-pink-100 shadow-md mb-4 bg-pink-50">
                      <img
                        src={selected.photo}
                        alt={selected.title}
                        className="w-full max-h-64 object-cover"
                      />
                    </div>
                  ) : (
                    <div className="rounded-2xl border-2 border-dashed border-pink-200 bg-pink-50/50 py-8 px-4 text-center mb-4">
                      <p className="text-3xl mb-1">📷</p>
                      <p className="text-xs font-bold text-pink-600">
                        No photo yet — click Edit Story to add a special picture!
                      </p>
                    </div>
                  )}

                  <div className="rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 p-4 text-sm text-slate-700 leading-relaxed mb-5">
                    {selected.story}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        sound.playPop();
                        setFormError('');
                        setIsEditingInModal(true);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-xs shadow-md hover:scale-105 transition-transform"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Story & Photo
                    </button>
                    {!selected.isCore && (
                      <button
                        onClick={() => handleDelete(selected)}
                        className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-rose-100 text-rose-600 font-bold text-xs hover:bg-rose-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveModalEdit} className="relative z-10 space-y-3">
                  <h3 className="font-display text-xl font-bold text-pink-600">
                    Edit Memory ✨
                  </h3>
                  {formError && (
                    <p className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                      {formError}
                    </p>
                  )}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="text-[11px] font-bold text-slate-600">Title</label>
                      <input
                        type="text"
                        value={selected.title}
                        onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">Emoji</label>
                      <input
                        type="text"
                        value={selected.emoji}
                        onChange={(e) => setSelected({ ...selected, emoji: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm text-center"
                      />
                    </div>
                  </div>
                  {!selected.isCore && (
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">Date</label>
                      <input
                        type="date"
                        value={selected.date}
                        onChange={(e) => setSelected({ ...selected, date: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm"
                      />
                    </div>
                  )}
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">Caption</label>
                    <input
                      type="text"
                      value={selected.caption}
                      onChange={(e) => setSelected({ ...selected, caption: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">Personal Story</label>
                    <textarea
                      rows={3}
                      value={selected.story}
                      onChange={(e) => setSelected({ ...selected, story: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      Photograph (Upload or URL)
                    </label>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold cursor-pointer hover:bg-pink-200 mb-2">
                      <Upload className="w-3.5 h-3.5" /> Upload Photo
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(e, 'modal')} />
                    </label>
                    <input
                      type="text"
                      placeholder="Or paste image URL..."
                      value={selected.photo || ''}
                      onChange={(e) => setSelected({ ...selected, photo: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-pink-200 text-xs"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-xs shadow-md"
                    >
                      Save Memory 💖
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingInModal(false)}
                      className="px-4 py-2.5 rounded-full bg-slate-100 text-slate-600 font-bold text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add New Memory Modal */}
      <AnimatePresence>
        {isAddOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAddOpen(false)}
            className="fixed inset-0 z-50 bg-purple-950/35 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveAdd}
              className="relative max-w-md w-full max-h-[90vh] overflow-y-auto rounded-[2rem] bg-white border-4 border-sky-100 shadow-2xl p-6 space-y-3"
            >
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 text-pink-600"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="font-display text-2xl font-bold text-purple-600">
                Add Unforgettable Date 🌈
              </h3>
              {formError && (
                <p className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                  {formError}
                </p>
              )}
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="text-[11px] font-bold text-slate-600">Date *</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">Emoji</label>
                  <input
                    type="text"
                    value={form.emoji}
                    onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm text-center"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Beach Sunset Madness!"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Caption</label>
                <input
                  type="text"
                  placeholder="One cute line about this day..."
                  value={form.caption}
                  onChange={(e) => setForm({ ...form, caption: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Description / Story</label>
                <textarea
                  rows={2}
                  placeholder="What makes or will make this day unforgettable?"
                  value={form.story}
                  onChange={(e) => setForm({ ...form, story: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Colour Theme</label>
                <div className="flex flex-wrap gap-1.5">
                  {DATE_COLOR_PRESETS.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setForm({ ...form, presetId: p.id })}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r ${p.badge} text-white ${
                        form.presetId === p.id ? 'ring-2 ring-offset-1 ring-slate-700 scale-105' : 'opacity-75'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Photo (Optional)</label>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-100 text-sky-700 text-xs font-bold cursor-pointer hover:bg-sky-200 mb-2">
                  <Upload className="w-3.5 h-3.5" /> Upload Image
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(e, 'add')} />
                </label>
                <input
                  type="text"
                  placeholder="Or paste image URL..."
                  value={form.photo}
                  onChange={(e) => setForm({ ...form, photo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full btn-glow text-white font-display font-bold text-sm mt-2"
              >
                Add To Our Diary ✨
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
