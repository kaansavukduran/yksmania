/*
 * F6 · XP seviyesi (6 Aralık 2026). XP saklanmaz (scheduler.ts xp()), seviye
 * de saklanmaz: toplamdan hesaplanır.
 *
 * Eğri: L. seviyeden L+1'e geçmek 50·L XP ister. L. seviyenin başladığı toplam
 * 25·L·(L−1) XP'dir: 1 → 0, 2 → 50, 3 → 150, 4 → 300, 5 → 500, 6 → 750.
 * Bir ders (25 XP) ya da bir tekrar (10 XP) ilk seviyelerde görünür ilerleme
 * verir; sonraki seviyeler yavaşça uzar, hiçbir seviye geri alınmaz.
 */
export const LEVEL_STEP = 50;

/** L. seviyenin başladığı toplam XP. */
export const levelStart = (level: number) => (LEVEL_STEP / 2) * level * (level - 1);

export type Level = {
  level: number;
  /** Bu seviyede toplanan XP. */
  into: number;
  /** Bu seviyeden sonrakine gereken toplam XP aralığı. */
  span: number;
  /** Sonraki seviyenin başladığı toplam XP. */
  nextAt: number;
  /** 0–1 arası ilerleme. */
  progress: number;
};

export function levelOf(xp: number): Level {
  const total = Math.max(0, Math.floor(xp));
  let level = 1;
  while (levelStart(level + 1) <= total) level++;
  const start = levelStart(level);
  const span = LEVEL_STEP * level;
  return { level, into: total - start, span, nextAt: start + span, progress: (total - start) / span };
}
