import { digitParts } from "./narrativeCalculations";

export const beadExchangeTitle = "Bir boncuğu taşı, on boncuğu grupla";
export const places = [
  { name: "Birler", unit: "birlik", weight: 1 },
  { name: "Onlar", unit: "onluk", weight: 10 },
  { name: "Yüzler", unit: "yüzlük", weight: 100 },
] as const;
export type Place = 0 | 1 | 2;
export const rods = [2, 1, 0] as const;
export type Bead = { id: number; place: Place };
export type Board = { beads: Bead[]; note: string };
type Change = { kind: "move"; from: Place; to: Place } | { kind: "add" } | { kind: "group" };

export function boardFor(number: number): Board {
  if (number > 999) throw new RangeError("BEAD_BOARD_CAPACITY");
  const beads: Bead[] = [];
  for (const { digit, power } of digitParts(number)) {
    for (let i = 0; i < digit; i++) beads.push({ id: beads.length, place: power as Place });
  }
  return { beads, note: "" };
}

export function readBoard({ beads }: Board) {
  const counts = [0, 0, 0];
  for (const bead of beads) counts[bead.place]++;
  const total = rods.reduce<number>((sum, place) => sum + counts[place] * places[place].weight, 0);
  const expression = rods.map(p => counts[p] + " × " + places[p].weight).join(" + ") + " = " + total;
  const pending: 0 | 1 | null = counts[0] === 10 ? 0 : counts[1] === 10 ? 1 : null;
  return { counts, total, expression, pending };
}

export function groupLabel(pending: 0 | 1) {
  return pending === 0 ? "10 birliği 1 onluk yap" : "10 onluğu 1 yüzlük yap";
}

export function changeBoard(board: Board, change: Change): Board {
  const { beads } = board;
  const { pending, total } = readBoard(board);
  if (pending !== null) {
    if (change.kind !== "group") return board;
    const target = pending === 0 ? 1 : 2;
    const group = beads.filter(b => b.place === pending);
    return {
      beads: [...beads.filter(b => b.place !== pending), { ...group[0], place: target }],
      note: `10 ${places[pending].unit} yerine 1 ${places[target].unit} koydun. Sayı ${total} olarak kaldı. Boncuk sayısı 9 azaldı.`,
    };
  }
  if (change.kind === "group") return board;
  if (change.kind === "add") {
    if (total === 999) return board;
    const id = Math.max(-1, ...beads.map(b => b.id)) + 1;
    return { beads: [...beads, { id, place: 0 }], note: `Bir birlik ekledin. ${total} + 1 = ${total + 1}.` };
  }
  const { from, to } = change;
  const moved = beads.filter(b => b.place === from).at(-1);
  const loss = places[from].weight;
  const gain = places[to].weight;
  const result = total - loss + gain;
  if (!moved || from === to || result > 999) return board;
  return {
    beads: [...beads.filter(b => b !== moved), { ...moved, place: to }],
    note: `${total} − ${loss} + ${gain} = ${result}. Boncuk sayısı aynı kaldı. Sayı ${Math.abs(gain - loss)} ${gain > loss ? "arttı" : "azaldı"}.`,
  };
}

export const transfer = {
  prompt: "296 için yüzlerden onlara bir boncuk taşı. Onluklar çubuğundaki 10 boncuğu da grupla. Sonunda hangi sayı ve kaç boncuk kalır?",
  choices: [
    { label: "306 ve 18 boncuk", why: "Onlara bir boncuk eklerken yüzlerden çıkardığın boncuğun değerini de hesaba kat." },
    { label: "296 ve 17 boncuk", why: "Bir boncuğu taşımakla on boncuğu gruplamak farklı işlemler. İlk adımda hangi değeri çıkardın?" },
    { label: "206 ve 8 boncuk", why: "296 − 100 + 10 = 206. On onluk bir yüzlük olur. İki yüzlük ve altı birlik için 8 boncuk kalır." },
    { label: "206 ve 17 boncuk", why: "Sayı doğru. İkinci adımda 10 boncuğu kaldırıp yerine kaç boncuk koyduğunu düşün." },
  ],
  correct: 2,
} as const;

export const beadExchangeSupplement = {
  title: beadExchangeTitle, figureTitle: beadExchangeTitle, appendSection: true as const,
  paragraphs: [
    "Çubuktaki her boncuk bulunduğu basamağın ağırlığı kadar değer taşır. Bir boncuğu taşırken eski değerini çıkar, yeni değerini ekle. Önce 189 sayısında birlerden onlara bir boncuk taşı.",
    "Ardından 199 ile başla ve bir birlik ekle. Bir çubukta 10 boncuk biriktiğinde bunları solundaki çubuğun tek boncuğuyla değiştir. Elde bir sonraki basamağa da geçebilir. Her adımda sayıyı ve boncuk sayısını ayrı ayrı izle.",
  ],
  summary: "Tek boncuğu taşırken değeri değişir. On eş boncuğu bir üst basamakta bir boncukla değiştirirken toplam değer korunur. Bir çubuktaki 10 boncuk geçici bir gruptur, rakam olarak yazılmaz.",
  recall: [{
    prompt: "482 sayısında onlardan birlere bir boncuk taşırsan sayı nasıl değişir?",
    answer: "Bir onluk çıkar, bir birlik eklenir. 482 − 10 + 1 = 473. Sayı 9 azalır, boncuk sayısı aynı kalır.",
  }],
};
