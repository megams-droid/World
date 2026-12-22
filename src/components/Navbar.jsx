import React, { useState, useEffect } from 'react';
import { Menu, X, Volume2, VolumeX, Music, Palette, Heart, Lock } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const NAV_LINKS = [
  { label: 'Home', emoji: '🏠', href: '#home' },
  { label: 'Unforgettable Days', emoji: '📅', href: '#dates' },
  { label: 'Games', emoji: '🎮', href: '#games' },
  { label: 'Quiz', emoji: '💞', href: '#compatibility' },
  { label: 'Memories', emoji: '📸', href: '#memories' },
  { label: 'Wall', emoji: '💌', href: '#wall' },
  { label: 'Challenges', emoji: '✨', href: '#challenges' },
  { label: 'Music', emoji: '🎧', href: '#music' },
  { label: 'Surprises', emoji: '🎁', href: '#surprises' },
];

const PALETTES = [
  { id: 'candy', label: 'Cotton Candy', swatch: 'from-pink-400 via-purple-400 to-sky-400' },
  { id: 'peach', label: 'Sunshine Peach', swatch: 'from-orange-300 via-pink-300 to-yellow-300' },
  { id: 'sky', label: 'Dreamy Sky', swatch: 'from-sky-400 via-teal-300 to-purple-300' },
];

export default function Navbar({ isMuted, onToggleMute, palette, onChangePalette, onLock }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [melodyOn, setMelodyOn] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [showPalettes, setShowPalettes] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMelody = () => {
    sound.playPop();
    setMelodyOn(sound.toggleMusic());
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-pink-200/70">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <a
          href="#home"
          onClick={() => sound.playPop()}
          className="flex items-center gap-2 shrink-0 group"
        >
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-pink-300/50 group-hover:scale-105 transition-transform">
            <Heart className="w-4 h-4 fill-white animate-heartbeat" />
          </div>
          <div className="leading-tight">
            <span className="block font-display font-bold text-sm sm:text-base bg-gradient-to-r from-pink-600 via-purple-600 to-sky-600 bg-clip-text text-transparent">
              Friendship Forever
            </span>
            <span className="hidden sm:block text-[10px] font-bold text-purple-500 tracking-wide">
              OUR LITTLE WORLD
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-0.5 bg-white/60 border border-pink-100 rounded-full p-1">
          {NAV_LINKS.map((item) => {
            const active = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  sound.playPop();
                  setActiveHref(item.href);
                }}
                className={`px-2.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                  active
                    ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 text-white shadow-sm'
                    : 'text-slate-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleMelody}
            title={melodyOn ? 'Pause Ambient Chimes' : 'Play Soft Chimes'}
            className={`p-2 rounded-full border text-xs font-bold flex items-center gap-1 transition-all ${
              melodyOn
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-transparent shadow-sm'
                : 'bg-white/90 text-purple-600 border-pink-200 hover:bg-pink-50'
            }`}
          >
            <Music className={`w-4 h-4 ${melodyOn ? 'animate-bounce' : ''}`} />
          </button>

          <button
            onClick={() => {
              onToggleMute();
            }}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            className="p-2 rounded-full bg-white/90 border border-pink-200 text-slate-700 hover:text-pink-600 hover:bg-pink-50 transition-all"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-teal-600" />}
          </button>

          {/* Light Mode Palette Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                sound.playPop();
                setShowPalettes((s) => !s);
              }}
              title="Light Theme Palette"
              className="p-2 rounded-full bg-white/90 border border-pink-200 text-purple-600 hover:bg-purple-50 transition-all"
            >
              <Palette className="w-4 h-4" />
            </button>
            {showPalettes && (
              <div className="absolute right-0 top-12 w-44 p-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-pink-200 shadow-xl z-50">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-purple-500 px-2 pb-1.5">
                  Light Mode Mood
                </p>
                {PALETTES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      sound.playPop();
                      onChangePalette(p.id);
                      setShowPalettes(false);
                    }}
                    className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      palette === p.id ? 'bg-pink-50 text-pink-700' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-gradient-to-tr ${p.swatch} border border-white shadow-sm`} />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Lock Website Button */}
          <button
            onClick={() => {
              sound.playPop();
              onLock?.();
            }}
            title="Lock Website"
            className="p-2 rounded-full bg-white/90 border border-pink-200 text-pink-600 hover:bg-pink-50 transition-all"
          >
            <Lock className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              sound.playPop();
              setMobileOpen((v) => !v);
            }}
            aria-label="Toggle Menu"
            className="xl:hidden p-2 rounded-xl bg-white/90 border border-pink-200 text-slate-700 hover:bg-pink-50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white/95 backdrop-blur-xl border-b border-pink-200 px-4 py-4 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  sound.playPop();
                  setActiveHref(item.href);
                  setMobileOpen(false);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                  activeHref === item.href
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-transparent shadow-sm'
                    : 'bg-pink-50/50 text-slate-700 border-pink-100 hover:bg-pink-100/70'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
