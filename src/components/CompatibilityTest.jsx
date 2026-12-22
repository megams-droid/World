import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Copy, Check, Download, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/soundEffects';

const RESULT_TIERS = [
  { min: 95, title: 'Unbreakable Bond 👑', desc: 'Literal soulmates stitched together by stars, laughter, and telepathic eye contact! Distance can never dent this bond.' },
  { min: 88, title: 'Besties Forever 💖', desc: 'Certified lifetime partners! Equal parts warm hugs, secret gossip, and cheering each other on from the front row.' },
  { min: 80, title: 'Partners in Crime 🕵️‍♀️', desc: 'Warning: leaving you two unsupervised causes spontaneous road trips, uncontrollable giggles, and iconic memories!' },
  { min: 70, title: 'Crazy Duo 🤪', desc: 'Pure chaotic sunshine energy! You share snacks, questionable ideas, and the very best inside jokes in history.' },
];

export default function CompatibilityTest() {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [error, setError] = useState('');
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const calculate = (e) => {
    e.preventDefault();
    if (!name1.trim() || !name2.trim()) {
      setError('Please enter both friends\' names to reveal the magic! 💗');
      return;
    }
    setError('');
    setResult(null);
    setTesting(true);
    sound.playPop();

    setTimeout(() => {
      const pct = 72 + Math.floor(Math.random() * 29); // fun 72–100%
      const tier = RESULT_TIERS.find((t) => pct >= t.min) || RESULT_TIERS[RESULT_TIERS.length - 1];
      setResult({ name1: name1.trim(), name2: name2.trim(), pct, ...tier });
      setTesting(false);
      sound.playWin();
      confetti({
        particleCount: 100,
        spread: 80,
        colors: ['#FF4D8D', '#A855F7', '#38BDF8', '#FACC15'],
      });
    }, 900);
  };

  const copyCard = async () => {
    if (!result) return;
    const text = `💞 ${result.name1} + ${result.name2} = ${result.pct}% — ${result.title}\n"${result.desc}"\n— Friendship Forever: Our Little World 💖`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      sound.playPop();
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const downloadCard = () => {
    if (!result) return;
    sound.playChime();
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 900, 520);
    grad.addColorStop(0, '#FFE4F0');
    grad.addColorStop(0.5, '#F3E8FF');
    grad.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 520);

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, 852, 472);

    ctx.fillStyle = '#DB2777';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FRIENDSHIP COMPATIBILITY CARD', 450, 95);

    ctx.fillStyle = '#3B0764';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText(`${result.name1}  +  ${result.name2}`, 450, 175);

    ctx.fillStyle = '#EC4899';
    ctx.font = 'bold 92px sans-serif';
    ctx.fillText(`${result.pct}%`, 450, 290);

    ctx.fillStyle = '#7E22CE';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(result.title.replace(/[^\w\s&]/g, '').trim(), 450, 355);

    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText('Two Souls, One Crazy Friendship! • Our Little World', 450, 435);

    const link = document.createElement('a');
    link.download = `friendship-${result.name1}-${result.name2}.png`.toLowerCase().replace(/\s+/g, '-');
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section id="compatibility" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-pink-100 text-pink-700 border border-pink-200 mb-3">
          <Heart className="w-3.5 h-3.5 fill-pink-500" />
          Friendship Compatibility Test
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 bg-clip-text text-transparent mb-3">
          How Iconic Is Your Duo? 💞
        </h2>
        <p className="text-slate-600 text-base">
          Type two besties' names and generate your sparkling friendship percentage + shareable result card!
        </p>
      </div>

      <div className="glass-panel rounded-[2.5rem] p-6 sm:p-10 border-2 border-white shadow-xl bg-gradient-to-br from-pink-50/80 via-white to-sky-50/80">
        <form onSubmit={calculate} className="grid grid-cols-1 sm:grid-cols-7 gap-3 items-center mb-5">
          <input
            type="text"
            placeholder="Friend 1 name..."
            value={name1}
            onChange={(e) => setName1(e.target.value)}
            className="sm:col-span-3 px-4 py-3.5 rounded-2xl border-2 border-pink-200 bg-white font-bold text-slate-800 text-center focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <div className="sm:col-span-1 text-center text-3xl animate-heartbeat">💞</div>
          <input
            type="text"
            placeholder="Friend 2 name..."
            value={name2}
            onChange={(e) => setName2(e.target.value)}
            className="sm:col-span-3 px-4 py-3.5 rounded-2xl border-2 border-sky-200 bg-white font-bold text-slate-800 text-center focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <div className="sm:col-span-7 text-center mt-2">
            {error && <p className="text-xs font-bold text-rose-600 mb-2">{error}</p>}
            <button
              type="submit"
              disabled={testing}
              className="btn-glow px-8 py-3.5 rounded-full text-white font-display font-bold text-base inline-flex items-center gap-2 hover:scale-105 transition-transform disabled:opacity-60"
            >
              <Sparkles className={`w-4 h-4 ${testing ? 'animate-spin' : ''}`} />
              {testing ? 'Calculating Bestie Magic...' : 'Test Our Friendship! ✨'}
            </button>
          </div>
        </form>

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 rounded-[2rem] p-6 sm:p-8 bg-gradient-to-br from-pink-100 via-purple-50 to-sky-100 border-4 border-white shadow-xl text-center"
          >
            <p className="text-xs font-extrabold uppercase tracking-widest text-purple-600 mb-1">
              Official Shareable Result Card
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
              {result.name1} <span className="text-pink-500">×</span> {result.name2}
            </h3>

            <div className="font-display text-6xl sm:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500 bg-clip-text text-transparent my-3">
              {result.pct}%
            </div>

            {/* Animated rainbow progress bar */}
            <div className="max-w-md mx-auto h-5 rounded-full bg-white/90 p-1 shadow-inner border border-pink-200 mb-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.pct}%` }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #ec4899, #fbbf24, #2dd4bf, #a855f7)' }}
              />
            </div>

            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-pink-600 font-display font-bold text-lg shadow-sm mb-3">
              {result.title}
            </span>
            <p className="text-sm sm:text-base text-slate-700 max-w-lg mx-auto leading-relaxed mb-6">
              {result.desc}
            </p>

            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                onClick={copyCard}
                className="px-5 py-2.5 rounded-full bg-white border-2 border-pink-200 text-pink-600 font-bold text-xs inline-flex items-center gap-1.5 hover:bg-pink-50"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy Share Text'}
              </button>
              <button
                onClick={downloadCard}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-purple-500 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform"
              >
                <Download className="w-3.5 h-3.5" /> Download Card PNG
              </button>
              <button
                onClick={calculate}
                className="px-4 py-2.5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs inline-flex items-center gap-1.5 hover:bg-amber-200"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-roll
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
