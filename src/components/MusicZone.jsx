import React from 'react';
import { motion } from 'framer-motion';
import { Headphones, ExternalLink, Music2, Sparkles } from 'lucide-react';
import { SPOTIFY_TRACKS } from '../data/friendshipData';

export default function MusicZone() {
  return (
    <section id="music" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative overflow-hidden">
      {/* Decorative floating music notes */}
      <span className="hidden sm:block absolute top-14 left-6 text-3xl opacity-35 animate-float-slow pointer-events-none">🎵</span>
      <span className="hidden sm:block absolute top-24 right-8 text-3xl opacity-35 animate-float-reverse pointer-events-none">🎶</span>
      <span className="hidden sm:block absolute bottom-10 left-12 text-2xl opacity-30 animate-float-reverse pointer-events-none">🎧</span>

      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-purple-100 text-purple-700 border border-purple-200 mb-3">
          <Headphones className="w-3.5 h-3.5" />
          Friendship Music Zone
        </span>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500 bg-clip-text text-transparent mb-3 leading-tight">
          OUR FRIENDSHIP PLAYLIST – EVERY SONG REMINDS ME OF YOU
        </h2>
        <p className="text-slate-600 text-base sm:text-lg font-medium">
          Some friendships have their own background music. 🎧💗
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 relative z-10">
        {SPOTIFY_TRACKS.map((track, idx) => (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            className={`rounded-[2.25rem] p-5 sm:p-6 bg-gradient-to-br ${track.gradient} border-2 ${track.border} shadow-xl flex flex-col justify-between`}
          >
            {/* Card header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${track.accent} text-white flex items-center justify-center shadow-md shrink-0`}>
                  <Music2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-white/85 text-[10px] font-extrabold text-purple-700 mb-1">
                    {track.badge}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-800 leading-tight">
                    {track.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-600">{track.subtitle}</p>
                </div>
              </div>

              {/* Animated Equalizer Bars */}
              <div className="flex items-end gap-1 h-8 px-2.5 py-1.5 rounded-xl bg-white/75 border border-white shrink-0" aria-hidden="true">
                <span className={`w-1.5 h-full rounded-full ${track.barColors[0]} origin-bottom animate-eq-1`} />
                <span className={`w-1.5 h-full rounded-full ${track.barColors[1]} origin-bottom animate-eq-2`} />
                <span className={`w-1.5 h-full rounded-full ${track.barColors[2]} origin-bottom animate-eq-3`} />
                <span className={`w-1.5 h-full rounded-full ${track.barColors[3]} origin-bottom animate-eq-4`} />
              </div>
            </div>

            {/* Official Spotify Embed — No autoplay, bright card styling (theme=1) */}
            <div className="rounded-2xl overflow-hidden bg-white shadow-inner border border-white">
              <iframe
                style={{ borderRadius: '14px' }}
                src={`https://open.spotify.com/embed/track/${track.id}?utm_source=generator&theme=1`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={track.title}
                className="w-full block"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{track.note}</span>
              </p>
              <a
                href={track.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803d] bg-white/90 px-3 py-1 rounded-full border border-emerald-200 hover:bg-emerald-50 transition-colors shrink-0"
              >
                Open Spotify <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-center text-xs font-bold text-purple-600/80 mt-6">
        🎧 Both songs are permanently saved here — press Play whenever you want to vibe together (no autoplay!).
      </p>
    </section>
  );
}
