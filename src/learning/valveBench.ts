import { poolFlow, workerStages } from "./forge012Math";

export const wallRatesTitle = "İşi ortak birimlere bölerek kesri görünür yap";
export const tankRatesTitle = "Sıfır ve negatif hız sonuçtur";
export const wallRatesNote = {
  title: wallRatesTitle, figureTitle: wallRatesTitle,
  paragraphs: ["Bir duvarı 36 m² seç. A soldan, B sağdan aynı anda başlasın. Her biri kendi hızını koruyor. Bir saatin sonunda iki boyalı alanı topla. Birlikte bitişte hangi boyacı daha geniş bir alanı boyamış olur?"],
  summary: "A tek başına 12 saatte 36 m² boyar. B aynı işi 18 saatte yapar. Bir saatte 3 + 2 = 5 m² biter. Birlikte süre 36 ÷ 5 = 7,2 saat. 0,2 saat, 0,2 × 60 = 12 dakikadır.",
};
export const tankRatesNote = {
  title: tankRatesTitle, figureTitle: tankRatesTitle,
  paragraphs: ["120 L kapasiteli depoda başlangıçta 60 L su var. Girişler dakikada 6 ve 4 L getiriyor. Dipteki çıkış dakikada en çok 6 L alıyor. Depo boşalırsa yalnız gelen suyu alabilir. Su üst kenara ulaşınca fazlası taşar. Vana ayarları denemenin başından sonuna kadar aynı kalır."],
  summary: "Dolmak için 60 L daha gerekir. İki giriş ve çıkış açıkken net hız 6 + 4 − 6 = 4 L/dk. Dolum 60 ÷ 4 = 15 dk sürer. Yalnız 6 L/dk girişle çıkış açıksa seviye sabittir. Yalnız 4 L/dk girişle çıkış açıksa depo 60 ÷ 2 = 30 dk içinde boşalır.",
};

export type Crew = { a: boolean; b: boolean };
export type Valves = Crew & { c: boolean };

export function wallAt({ a, b }: Crew, tick: number) {
  if (!Number.isInteger(tick) || tick < 0 || tick > 90) throw new RangeError("Geçersiz zaman adımı");
  const left = a ? 3 : 0, right = b ? 2 : 0;
  const rate = left + right;
  // One tick is 12 minutes. Both individual durations and 36/5 hours fit this grid.
  const end = rate ? Math.round(workerStages(12, 18, 0, a && b ? "both" : a ? "a" : "b").total * 5) : null;
  const worked = Math.min(tick, end ?? tick);
  return { left, right, rate, end, leftArea: left * worked / 5, rightArea: right * worked / 5, area: rate * worked / 5 };
}

export function tankAt({ a, b, c }: Valves, minute: number) {
  if (!Number.isInteger(minute) || minute < 0 || minute > 36) throw new RangeError("Geçersiz dakika");
  const left = a ? 6 : 0, right = b ? 4 : 0, drain = c ? 6 : 0;
  const flow = poolFlow(120, 60, left + right, drain, minute);
  const removed = drain * minute - flow.unmetOutflow;
  return { left, right, drain, removed, ...flow };
}
