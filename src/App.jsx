import React, { useState, useEffect } from 'react';
import FloatingDecorations from './components/FloatingDecorations';
import LoadingScreen from './components/LoadingScreen';
import PasswordGate from './components/PasswordGate';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UnforgettableDays from './components/UnforgettableDays';
import GamesSection from './components/GamesSection';
import CompatibilityTest from './components/CompatibilityTest';
import MemoriesGallery from './components/MemoriesGallery';
import FriendshipWall from './components/FriendshipWall';
import DailyChallenges from './components/DailyChallenges';
import SurpriseZone from './components/SurpriseZone';
import MusicZone from './components/MusicZone';
import FriendshipCountdown from './components/FriendshipCountdown';
import SecretLetter from './components/SecretLetter';
import Footer from './components/Footer';
import {
  CORE_UNFORGETTABLE_DATES,
  DEFAULT_MEMORIES,
  DEFAULT_WALL_MESSAGES,
} from './data/friendshipData';
import { sound } from './utils/soundEffects';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('ff_unlocked') === 'true');
  const [palette, setPalette] = useState(() => localStorage.getItem('ff_palette') || 'candy');
  const [isMuted, setIsMuted] = useState(() => localStorage.getItem('ff_muted') === 'true');
  const [startDate, setStartDate] = useState(() => localStorage.getItem('ff_start_date') || '2024-11-04');

  const [specialDates, setSpecialDates] = useState(() => {
    const saved = loadJSON('ff_special_dates', null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved.map((d) =>
        typeof d.photo === 'string' && d.photo.startsWith('/memories/')
          ? { ...d, photo: '' }
          : d
      );
    }
    return CORE_UNFORGETTABLE_DATES;
  });

  const [memories, setMemories] = useState(() => {
    const saved = loadJSON('ff_memories', null);
    if (Array.isArray(saved)) {
      return saved.filter(
        (m) => !(typeof m.image === 'string' && m.image.startsWith('/memories/'))
      );
    }
    return DEFAULT_MEMORIES;
  });

  const [albums, setAlbums] = useState(() =>
    loadJSON('ff_albums', ['Besties', 'Funny', 'Together', 'Peaceful'])
  );

  const [wallMessages, setWallMessages] = useState(() =>
    loadJSON('ff_wall', DEFAULT_WALL_MESSAGES)
  );

  const [completedChallenges, setCompletedChallenges] = useState(() =>
    loadJSON('ff_challenges_done', [])
  );

  const [arcadePoints, setArcadePoints] = useState(
    () => Number(localStorage.getItem('ff_arcade_xp')) || 0
  );

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1050);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    sound.setMuted(isMuted);
    localStorage.setItem('ff_muted', String(isMuted));
  }, [isMuted]);

  useEffect(() => {
    localStorage.setItem('ff_palette', palette);
  }, [palette]);

  useEffect(() => {
    localStorage.setItem('ff_start_date', startDate);
  }, [startDate]);

  // Ensure light mode always active on document
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const saveSpecialDates = (next) => {
    setSpecialDates(next);
    try { localStorage.setItem('ff_special_dates', JSON.stringify(next)); } catch {}
  };

  const saveMemories = (next) => {
    setMemories(next);
    try { localStorage.setItem('ff_memories', JSON.stringify(next)); } catch {}
  };

  const saveAlbums = (next) => {
    setAlbums(next);
    try { localStorage.setItem('ff_albums', JSON.stringify(next)); } catch {}
  };

  const saveWall = (next) => {
    setWallMessages(next);
    try { localStorage.setItem('ff_wall', JSON.stringify(next)); } catch {}
  };

  const saveChallenges = (next) => {
    setCompletedChallenges(next);
    try { localStorage.setItem('ff_challenges_done', JSON.stringify(next)); } catch {}
  };

  const addArcadePoints = (pts) => {
    setArcadePoints((prev) => {
      const next = prev + pts;
      localStorage.setItem('ff_arcade_xp', String(next));
      return next;
    });
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleExportBackup = () => {
    sound.playPop();
    const payload = {
      startDate,
      specialDates,
      memories,
      albums,
      wallMessages,
      completedChallenges,
      arcadePoints,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'friendship-forever-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.startDate) setStartDate(data.startDate);
        if (Array.isArray(data.specialDates)) saveSpecialDates(data.specialDates);
        if (Array.isArray(data.memories)) saveMemories(data.memories);
        if (Array.isArray(data.albums)) saveAlbums(data.albums);
        if (Array.isArray(data.wallMessages)) saveWall(data.wallMessages);
        if (Array.isArray(data.completedChallenges)) saveChallenges(data.completedChallenges);
        if (typeof data.arcadePoints === 'number') {
          setArcadePoints(data.arcadePoints);
          localStorage.setItem('ff_arcade_xp', String(data.arcadePoints));
        }
        sound.playWin();
        alert('Backup imported! Welcome back to Our Little World 💖');
      } catch {
        alert('Could not read that backup file. Please choose a valid JSON export.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleUnlock = () => {
    sessionStorage.setItem('ff_unlocked', 'true');
    setUnlocked(true);
  };

  const handleLock = () => {
    sessionStorage.removeItem('ff_unlocked');
    setUnlocked(false);
  };

  const paletteClass =
    palette === 'peach' ? 'palette-peach' : palette === 'sky' ? 'palette-sky' : 'palette-candy';

  if (!unlocked) {
    return (
      <>
        <LoadingScreen visible={loading} />
        <PasswordGate onUnlock={handleUnlock} />
      </>
    );
  }

  return (
    <div className={`relative min-h-screen ${paletteClass} text-slate-800 overflow-x-hidden transition-colors duration-700`}>
      <LoadingScreen visible={loading} />
      <FloatingDecorations />

      <Navbar
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        palette={palette}
        onChangePalette={setPalette}
        onLock={handleLock}
      />

      <main className="relative z-10">
        <Hero startDate={startDate} />

        <UnforgettableDays
          specialDates={specialDates}
          onSaveDates={saveSpecialDates}
        />

        <GamesSection
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          totalPoints={arcadePoints}
          onAddPoints={addArcadePoints}
        />

        <CompatibilityTest />

        <MemoriesGallery
          memories={memories}
          onSaveMemories={saveMemories}
          albums={albums}
          onSaveAlbums={saveAlbums}
        />

        <FriendshipWall
          messages={wallMessages}
          onSaveMessages={saveWall}
        />

        <DailyChallenges
          completedIds={completedChallenges}
          onSaveCompleted={saveChallenges}
        />

        <SurpriseZone />

        <MusicZone />

        <FriendshipCountdown
          startDate={startDate}
          onChangeStartDate={setStartDate}
          specialDates={specialDates}
        />

        <SecretLetter />
      </main>

      <Footer
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />
    </div>
  );
}
