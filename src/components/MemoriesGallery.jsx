import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Plus,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Upload,
  LayoutGrid,
  List,
  FolderPlus,
  Calendar,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatDisplayDate, sortByChronological } from '../utils/dateUtils';
import { sound } from '../utils/soundEffects';

const TAPE_COLORS = ['bg-pink-200/80', 'bg-amber-200/80', 'bg-sky-200/80', 'bg-purple-200/80', 'bg-teal-200/80'];
const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];
const STICKERS = ['💖', '🦋', '✨', '🌸', '😂', '🌈', '🎀', '⭐'];

export default function MemoriesGallery({ memories, onSaveMemories, albums, onSaveAlbums }) {
  const [activeAlbum, setActiveAlbum] = useState('All');
  const [viewMode, setViewMode] = useState('polaroid'); // polaroid | timeline
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState('');
  const [showNewAlbum, setShowNewAlbum] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    title: '',
    date: '',
    album: 'Besties',
    image: '',
    caption: '',
    sticker: '💖',
  });

  const filtered = useMemo(() => {
    const base =
      activeAlbum === 'All'
        ? memories
        : memories.filter((m) => (m.album || m.tag) === activeAlbum);
    return sortByChronological(base);
  }, [memories, activeAlbum]);

  const handleLike = (e, id) => {
    e.stopPropagation();
    sound.playPop();
    onSaveMemories(
      memories.map((m) => (m.id === id ? { ...m, likes: (m.likes || 0) + 1 } : m))
    );
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Remove this polaroid from the scrapbook?')) return;
    sound.playPop();
    onSaveMemories(memories.filter((m) => m.id !== id));
    setLightboxIdx(null);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setFormError('Image should be smaller than 3 MB for LocalStorage saving.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormError('');
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.image.trim()) {
      setFormError('Please add a title and upload a photo (or paste an image URL).');
      return;
    }
    const entry = {
      id: `mem-${Date.now()}`,
      title: form.title.trim(),
      date: form.date || new Date().toISOString().slice(0, 10),
      album: form.album,
      image: form.image.trim(),
      caption: form.caption.trim() || 'Captured forever in our scrapbook!',
      sticker: form.sticker,
      likes: 1,
    };
    onSaveMemories([entry, ...memories]);
    sound.playWin();
    confetti({ particleCount: 70, spread: 65 });
    setForm({ title: '', date: '', album: albums[0] || 'Besties', image: '', caption: '', sticker: '💖' });
    setFormError('');
    setIsAddOpen(false);
  };

  const handleCreateAlbum = (e) => {
    e.preventDefault();
    const trimmed = newAlbumName.trim();
    if (!trimmed || albums.includes(trimmed)) return;
    sound.playPop();
    onSaveAlbums([...albums, trimmed]);
    setActiveAlbum(trimmed);
    setNewAlbumName('');
    setShowNewAlbum(false);
  };

  return (
    <section id="memories" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-sky-100 text-sky-700 border border-sky-200 mb-3">
          <Camera className="w-3.5 h-3.5" />
          Friendship Scrapbook
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-sky-500 via-pink-500 to-amber-500 bg-clip-text text-transparent mb-3">
          Our Memories Scrapbook 📸
        </h2>
        <p className="text-slate-600 text-base">
          Polaroid frames, washi tape, cute stickers, custom photo albums, and heart reactions for every priceless snapshot!
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['All', ...albums].map((alb) => (
            <button
              key={alb}
              onClick={() => { sound.playPop(); setActiveAlbum(alb); }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeAlbum === alb
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md scale-105'
                  : 'bg-white border border-pink-200 text-slate-700 hover:bg-pink-50'
              }`}
            >
              {alb}
            </button>
          ))}
          <button
            onClick={() => setShowNewAlbum((s) => !s)}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-sky-100 text-sky-700 border border-sky-200 inline-flex items-center gap-1 hover:bg-sky-200"
          >
            <FolderPlus className="w-3.5 h-3.5" /> Album
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex bg-white border border-pink-200 rounded-full p-1">
            <button
              onClick={() => { sound.playPop(); setViewMode('polaroid'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                viewMode === 'polaroid' ? 'bg-pink-500 text-white' : 'text-slate-600'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Polaroids
            </button>
            <button
              onClick={() => { sound.playPop(); setViewMode('timeline'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                viewMode === 'timeline' ? 'bg-purple-500 text-white' : 'text-slate-600'
              }`}
            >
              <List className="w-3.5 h-3.5" /> Timeline
            </button>
          </div>
          <button
            onClick={() => { sound.playPop(); setIsAddOpen(true); }}
            className="btn-glow px-5 py-2.5 rounded-full text-white text-xs font-display font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Upload Photo
          </button>
        </div>
      </div>

      {showNewAlbum && (
        <form onSubmit={handleCreateAlbum} className="max-w-sm mx-auto mb-8 flex gap-2">
          <input
            value={newAlbumName}
            onChange={(e) => setNewAlbumName(e.target.value)}
            placeholder="New album name (e.g. Road Trips)"
            className="flex-1 px-4 py-2 rounded-full border-2 border-sky-200 bg-white text-xs font-semibold focus:outline-none"
          />
          <button type="submit" className="px-4 py-2 rounded-full bg-sky-500 text-white text-xs font-bold">
            Create
          </button>
        </form>
      )}

      {/* Polaroid Grid OR Chronological Timeline */}
      {filtered.length === 0 ? (
        <div className="text-center py-14 px-6 rounded-[2rem] bg-gradient-to-br from-pink-50/80 via-white to-sky-50/80 border-2 border-dashed border-pink-300 shadow-sm space-y-3">
          <p className="text-5xl">📸💖</p>
          <h3 className="font-display text-xl font-bold text-pink-600">
            Ready for Your First Snapshot!
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Your scrapbook is clean and ready — upload photos anytime to create cute polaroid cards with stickers, captions, and heart reactions!
          </p>
          <button
            onClick={() => { sound.playPop(); setIsAddOpen(true); }}
            className="btn-glow mt-2 px-6 py-2.5 rounded-full text-white text-xs font-display font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Upload First Photo
          </button>
        </div>
      ) : viewMode === 'polaroid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((mem, idx) => (
            <motion.div
              key={mem.id}
              whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
              onClick={() => { sound.playPop(); setLightboxIdx(idx); }}
              className={`relative bg-white p-3.5 pb-5 rounded-2xl shadow-xl border border-pink-100 cursor-pointer transition-all ${TILTS[idx % TILTS.length]}`}
            >
              {/* Washi tape top */}
              <div className={`washi-tape -top-2.5 left-1/2 -translate-x-1/2 ${TAPE_COLORS[idx % TAPE_COLORS.length]} -rotate-2`} />
              {/* Cute sticker */}
              <span className="absolute -bottom-3 -right-2 text-2xl drop-shadow-sm select-none">
                {mem.sticker || '💖'}
              </span>

              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-pink-50 mb-3 relative">
                <img
                  src={mem.image}
                  alt={mem.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-extrabold text-pink-600 shadow-sm">
                  {mem.album || mem.tag || 'Memory'}
                </span>
              </div>

              <div className="text-center px-1">
                <h4 className="font-handwriting text-2xl font-bold text-slate-800 leading-tight line-clamp-1">
                  {mem.title}
                </h4>
                <p className="text-[11px] font-semibold text-purple-600 mt-0.5">
                  {formatDisplayDate(mem.date)}
                </p>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                  {mem.caption || mem.description}
                </p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <button
                    onClick={(e) => handleLike(e, mem.id)}
                    className="px-3 py-1 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-600 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
                    {mem.likes || 0}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-4 max-w-3xl mx-auto">
          {filtered.map((mem, idx) => (
            <div
              key={mem.id}
              onClick={() => { sound.playPop(); setLightboxIdx(idx); }}
              className="glass-card rounded-3xl p-4 flex flex-col sm:flex-row gap-4 cursor-pointer border-2 border-white items-center"
            >
              <img src={mem.image} alt={mem.title} className="w-full sm:w-28 h-40 sm:h-28 rounded-2xl object-cover border-2 border-pink-100 shrink-0" />
              <div className="flex-1 text-left w-full">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-purple-600">
                    <Calendar className="w-3 h-3" /> {formatDisplayDate(mem.date)}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 text-[10px] font-bold">
                    {mem.album || mem.tag} {mem.sticker}
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-slate-800">{mem.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600">{mem.caption || mem.description}</p>
              </div>
              <button
                onClick={(e) => handleLike(e, mem.id)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-pink-50 text-pink-600 text-xs font-bold inline-flex items-center gap-1"
              >
                <Heart className="w-3.5 h-3.5 fill-pink-500" /> {mem.likes || 0}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-purple-950/50 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-[2rem] overflow-hidden shadow-2xl border-4 border-pink-100 grid grid-cols-1 md:grid-cols-5"
            >
              <button onClick={() => setLightboxIdx(null)} className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 text-pink-600 shadow-md">
                <X className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 text-slate-800 shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                className="absolute right-3 md:right-auto md:left-[55%] top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 text-slate-800 shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="md:col-span-3 bg-pink-50 flex items-center justify-center p-3">
                <img src={filtered[lightboxIdx].image} alt={filtered[lightboxIdx].title} className="max-h-[65vh] w-auto object-contain rounded-xl" />
              </div>
              <div className="md:col-span-2 p-6 flex flex-col justify-between">
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold">
                    {filtered[lightboxIdx].album || filtered[lightboxIdx].tag} {filtered[lightboxIdx].sticker}
                  </span>
                  <h3 className="font-handwriting text-3xl font-bold text-slate-800 mt-3">
                    {filtered[lightboxIdx].title}
                  </h3>
                  <p className="text-xs font-bold text-purple-600 mb-3">
                    {formatDisplayDate(filtered[lightboxIdx].date)}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {filtered[lightboxIdx].caption || filtered[lightboxIdx].description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-pink-100">
                  <button
                    onClick={(e) => handleLike(e, filtered[lightboxIdx].id)}
                    className="px-4 py-1.5 rounded-full bg-pink-100 text-pink-600 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Heart className="w-3.5 h-3.5 fill-pink-500" /> {filtered[lightboxIdx].likes || 0}
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, filtered[lightboxIdx].id)}
                    className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-bold inline-flex items-center gap-1 hover:bg-rose-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Photo Modal */}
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
              onSubmit={handleAddMemory}
              className="relative max-w-md w-full bg-white rounded-[2rem] border-4 border-pink-100 shadow-2xl p-6 space-y-3"
            >
              <button type="button" onClick={() => setIsAddOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 text-pink-600">
                <X className="w-4 h-4" />
              </button>
              <h3 className="font-display text-2xl font-bold text-pink-600">Add Polaroid Memory 📸</h3>
              {formError && <p className="text-xs font-bold text-rose-600 bg-rose-50 p-2 rounded-xl">{formError}</p>}
              <input
                required
                placeholder="Photo title..."
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-pink-200 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-xl border border-pink-200 text-xs" />
                <select value={form.album} onChange={(e) => setForm({ ...form, album: e.target.value })} className="px-3 py-2 rounded-xl border border-pink-200 text-xs font-semibold">
                  {albums.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <textarea
                rows={2}
                placeholder="Sweet caption..."
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-pink-200 text-sm"
              />
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-xs font-bold text-slate-600 mr-1">Sticker:</span>
                {STICKERS.map((st) => (
                  <button
                    type="button"
                    key={st}
                    onClick={() => setForm({ ...form, sticker: st })}
                    className={`text-lg p-1 rounded-lg ${form.sticker === st ? 'bg-pink-100 ring-2 ring-pink-400' : ''}`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold cursor-pointer mb-2">
                  <Upload className="w-3.5 h-3.5" /> Choose Photo
                  <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
                </label>
                <input
                  placeholder="Or paste photo URL..."
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 text-xs"
                />
              </div>
              <button type="submit" className="w-full py-3 rounded-full btn-glow text-white font-display font-bold text-sm">
                Pin To Scrapbook ✨
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
