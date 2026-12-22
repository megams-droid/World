import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareHeart, Plus, Edit3, Trash2, Heart, Check, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/soundEffects';

const NOTE_STYLES = {
  pink: { bg: 'bg-pink-100/95', border: 'border-pink-300', pin: 'bg-rose-500', text: 'text-pink-950' },
  yellow: { bg: 'bg-yellow-100/95', border: 'border-yellow-300', pin: 'bg-amber-500', text: 'text-amber-950' },
  sky: { bg: 'bg-sky-100/95', border: 'border-sky-300', pin: 'bg-sky-500', text: 'text-sky-950' },
  lavender: { bg: 'bg-purple-100/95', border: 'border-purple-300', pin: 'bg-purple-500', text: 'text-purple-950' },
  peach: { bg: 'bg-orange-100/95', border: 'border-orange-300', pin: 'bg-orange-500', text: 'text-orange-950' },
  mint: { bg: 'bg-teal-100/95', border: 'border-teal-300', pin: 'bg-teal-500', text: 'text-teal-950' },
};

const CATEGORIES = ['Friendship Message', 'Funny Memory', 'Inside Joke', 'Quote'];
const ROTATIONS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-0'];

export default function FriendshipWall({ messages, onSaveMessages }) {
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [color, setColor] = useState('pink');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addNote = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sound.playWin();
    confetti({ particleCount: 55, spread: 60 });
    const note = {
      id: `wall-${Date.now()}`,
      category,
      author: author.trim() || 'Bestie',
      text: text.trim(),
      color,
      date: new Date().toISOString().slice(0, 10),
      likes: 0,
    };
    onSaveMessages([note, ...messages]);
    setText('');
    setAuthor('');
  };

  const likeNote = (id) => {
    sound.playPop();
    onSaveMessages(messages.map((m) => (m.id === id ? { ...m, likes: (m.likes || 0) + 1 } : m)));
  };

  const deleteNote = (id) => {
    if (!window.confirm('Peel this note off the Friendship Wall?')) return;
    sound.playPop();
    onSaveMessages(messages.filter((m) => m.id !== id));
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    sound.playChime();
    onSaveMessages(messages.map((m) => (m.id === id ? { ...m, text: editText.trim() } : m)));
    setEditingId(null);
  };

  return (
    <section id="wall" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-yellow-100 text-amber-800 border border-yellow-300 mb-3">
          <MessageSquareHeart className="w-3.5 h-3.5" />
          Friendship Wall
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
          Little Messages, Big Memories 💗
        </h2>
        <p className="text-slate-600 text-base">
          Pin colourful sticky notes, inside jokes, funny moments, and sweet quotes onto our forever board!
        </p>
      </div>

      {/* Add Sticky Note Form */}
      <form
        onSubmit={addNote}
        className="glass-panel rounded-[2rem] p-5 sm:p-7 border-2 border-white mb-12 max-w-3xl mx-auto space-y-4"
      >
        <textarea
          rows={2}
          required
          placeholder="Write a sweet message, funny memory, inside joke, or quote..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl border-2 border-pink-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              placeholder="Your name..."
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="px-3.5 py-2 rounded-full border border-pink-200 bg-white text-xs font-semibold w-32 focus:outline-none"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-full border border-pink-200 bg-white text-xs font-semibold"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="flex items-center gap-1.5 pl-1">
              {Object.keys(NOTE_STYLES).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  aria-label={c}
                  className={`w-6 h-6 rounded-full border-2 ${NOTE_STYLES[c].bg} ${
                    color === c ? 'border-slate-800 scale-110' : 'border-white shadow-sm'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn-glow px-5 py-2.5 rounded-full text-white font-display font-bold text-xs inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Pin Note
          </button>
        </div>
      </form>

      {/* Sticky Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {messages.map((note, idx) => {
          const st = NOTE_STYLES[note.color] || NOTE_STYLES.pink;
          return (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`sticky-note relative rounded-2xl p-6 border-2 ${st.bg} ${st.border} ${st.text} ${ROTATIONS[idx % ROTATIONS.length]} flex flex-col justify-between min-h-[190px]`}
            >
              {/* Pin dot */}
              <div className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full ${st.pin} border-2 border-white shadow-md`} />

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/75 text-[10px] font-extrabold uppercase tracking-wider">
                    {note.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => { setEditingId(note.id); setEditText(note.text); }}
                      className="p-1.5 rounded-full bg-white/70 hover:bg-white transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="p-1.5 rounded-full bg-white/70 hover:bg-rose-100 text-rose-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {editingId === note.id ? (
                  <div className="space-y-2">
                    <textarea
                      rows={3}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full p-2 rounded-xl bg-white text-xs font-medium focus:outline-none"
                    />
                    <div className="flex gap-1.5">
                      <button onClick={() => saveEdit(note.id)} className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1">
                        <Check className="w-3 h-3" /> Save
                      </button>
                      <button onClick={() => setEditingId(null)} className="px-3 py-1 rounded-full bg-white text-slate-600 text-xs font-bold inline-flex items-center gap-1">
                        <X className="w-3 h-3" /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="font-handwriting text-2xl font-bold leading-snug">
                    {note.text}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-2 border-t border-black/5 flex items-center justify-between text-xs font-bold">
                <span>— {note.author}</span>
                <button
                  onClick={() => likeNote(note.id)}
                  className="px-2.5 py-1 rounded-full bg-white/75 hover:bg-white inline-flex items-center gap-1 text-pink-600"
                >
                  <Heart className="w-3 h-3 fill-pink-500" /> {note.likes || 0}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
