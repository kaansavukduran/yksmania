import { factorial033, factorial033Arrangement } from "./factorialSource033Model";

export const firstRowTitle = "Ünlem işareti burada bir çarpımı kısaltır";
export const guestRowTitle = "Kısıt değişirse sayma modeli değişir";
export const pairRowTitle = "Önce sonucun ne olduğunu belirle";
export const twinRowTitle = "Özdeş kuklalarla ilk koltuğu seç";

export const puppetRows = {
  first: {
    title: firstRowTitle, stock: "ABC", seats: 3, paper: ["A", "ABC"],
    rule: "Üç farklı kuklayı soldan sağa oturt. Bir kuklayı yalnız bir kez kullan.",
    prompt: "Son koltuğa da bir kukla oturttuğunda 0! hangi düzeni sayar?",
    summary: "A, B, C için 3 × 2 × 1 = 6 sıra var. A başta olursa ABC ve ACB kalır. ABC tamamlanınca eklenecek bir şey kalmaz. Bu sırayı olduğu gibi bırakmanın tek yolu vardır. 0! = 1.",
  },
  guest: {
    title: guestRowTitle, stock: "ABCD", seats: 4, paper: ["B", "BA"],
    rule: "Dört kukla farklı. A ilk koltuk dışında her yere oturabilir.",
    prompt: "İlk koltuğa B’yi koy. İkinci koltukta A’yı da seçebildiğin için kaç seçenek kaldığına bak.",
    summary: "İlk koltuğa B, C veya D gelir. Her biri için geriye A dahil üç kukla kalır. Toplam 3 × 3! = 18. Kontrol için 24 sıradan A ile başlayan 6 sırayı çıkar.",
  },
  pair: {
    title: pairRowTitle, stock: "ABCD", seats: 2, paper: ["AB", "BA"],
    rule: "Dört farklı kukladan ikisini numaralı iki koltuğa oturt. İki koltukta aynı kukla olamaz.",
    prompt: "A ile B’nin yerlerini değiştir. Kuklalar aynı kaldığı hâlde neden iki farklı sıra saydın?",
    summary: "İlk koltuğa dört, ikinciye üç aday var. P(4, 2) = 4 × 3 = 12. AB ve BA iki farklı sıradır. Yalnız ekipleri sayarsan her ekip iki kez göründüğü için 12 ÷ 2 = 6 ekip bulursun.",
  },
  twin: {
    title: twinRowTitle, stock: "AABC", seats: 4, paper: ["A", "B"],
    rule: "İki A kuklası özdeş. Dört kuklayı da kullan. Yalnız görünen harf sırası önemli.",
    prompt: "İlk yere A gelince kalan üç kukla farklı. B gelince iki A da elde kalır. Bu iki başlangıcın neden aynı sayıda sıra vermediğini bul.",
    summary: "A ile başlayan 3! = 6 sıra var. B ile başlayan 3! ÷ 2! = 3 sıra var. C ile başlayanlar da 3 tane. Başlangıçlar ayrık olduğu için 6 + 3 + 3 = 12 sıra elde edilir.",
  },
};

export type RowKind = keyof typeof puppetRows;
export function rowNote(kind: RowKind) {
  const { title, prompt, summary } = puppetRows[kind];
  return {
    title, figureTitle: title, summary, paragraphs: [prompt], appendSection: kind === "twin" ? true as const : undefined,
    appendSheetTitle: kind === "first" ? "Üç kuklayı dizince neden 0! kalır?" : undefined,
    sheetTitle: { first: firstRowTitle, guest: "Doğrusal sıralama ve katmanlı adet", pair: "Sıralı seçim", twin: twinRowTitle }[kind],
  };
}

// Only the two A puppets can be identical, and both are used in a full row.
function ways(remaining: string, places: number) {
  const n = remaining.length;
  const divisor = remaining.includes("AA") ? 2 : n - places;
  return Number(factorial033(n) / factorial033(divisor));
}

export function puppetRow(kind: RowKind, prefix: string) {
  const { stock, seats } = puppetRows[kind];
  const free = seats - prefix.length;
  if (free < 0 || (kind === "guest" && prefix.startsWith("A"))) throw new RangeError("Geçersiz koltuk sırası");
  let remaining = stock;
  for (const letter of prefix) {
    if (!remaining.includes(letter)) throw new RangeError("Bu kukla kalmadı.");
    remaining = remaining.replace(letter, "");
  }
  const restricted = kind === "guest" && !prefix;
  const options = free ? [...new Set(remaining)].filter(letter => !restricted || letter !== "A").map(letter => ({
    letter, count: ways(remaining.replace(letter, ""), free - 1),
  })) : [];
  const total = restricted ? Number(factorial033Arrangement(stock.length, "firstForbidden").count) : ways(remaining, free);
  const n = remaining.length;
  const formula = restricted ? "3 × 3!" : kind === "pair" ? n + "! ÷ 2!" :
    n + "!" + (remaining.includes("AA") ? " ÷ 2!" : "");
  return { free, remaining, total, options, formula };
}
