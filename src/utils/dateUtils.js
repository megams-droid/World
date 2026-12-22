// Date utilities for chronological sorting & upcoming countdowns

export function getNextOccurrence(month, day, now = new Date()) {
  const year = now.getFullYear();
  const todayStart = new Date(year, now.getMonth(), now.getDate()).getTime();
  let target = new Date(year, month - 1, day);
  if (target.getTime() < todayStart) {
    target = new Date(year + 1, month - 1, day);
  }
  return target;
}

export function daysUntilDate(isoDate) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return null;
  const targetStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((targetStart - todayStart) / (1000 * 60 * 60 * 24));
}

export function daysUntilAnnual(month, day) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const next = getNextOccurrence(month, day, now);
  return Math.round((next.getTime() - todayStart) / (1000 * 60 * 60 * 24));
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return 'Special Day';
  const d = new Date(isoDate.length === 10 ? isoDate + 'T00:00:00' : isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: d.getFullYear() !== 2000 ? 'numeric' : undefined,
  });
}

export function formatMonthDay(isoDate) {
  const d = new Date(isoDate.length === 10 ? isoDate + 'T00:00:00' : isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
}

export function getMonthDayShort(isoDate) {
  const d = new Date(isoDate.length === 10 ? isoDate + 'T00:00:00' : isoDate);
  if (Number.isNaN(d.getTime())) return { mon: 'DAY', day: '★' };
  return {
    mon: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    day: d.getDate(),
  };
}

export function sortByChronological(items) {
  return [...items].sort((a, b) => {
    const da = new Date((a.date || '2099-12-31') + (a.date?.length === 10 ? 'T00:00:00' : '')).getTime();
    const db = new Date((b.date || '2099-12-31') + (b.date?.length === 10 ? 'T00:00:00' : '')).getTime();
    if (Number.isNaN(da) && Number.isNaN(db)) return 0;
    if (Number.isNaN(da)) return 1;
    if (Number.isNaN(db)) return -1;
    return da - db;
  });
}

export function getNextAnniversary(startDateIso) {
  const start = new Date(startDateIso);
  if (Number.isNaN(start.getTime())) return null;
  const now = new Date();
  const month = start.getMonth();
  const day = start.getDate();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  let next = new Date(now.getFullYear(), month, day);
  if (next.getTime() < todayStart) {
    next = new Date(now.getFullYear() + 1, month, day);
  }
  const years = next.getFullYear() - start.getFullYear();
  const daysLeft = Math.round((next.getTime() - todayStart) / (1000 * 60 * 60 * 24));
  return { date: next, years: Math.max(1, years), daysLeft };
}
