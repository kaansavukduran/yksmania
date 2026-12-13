import { evaluateConnective, truthRows, type Connective } from "./forge014Math";

export const cardRulesTitle = "Bağlacı değiştir, hangi kartların sonucu değişir?";
export const rules = {
  and: { symbol: "∧", name: "ve", accepts: "Yıldız da çizgi de olmalı." },
  or: { symbol: "∨", name: "veya", accepts: "En az bir özellik yeter. İkisi de olabilir." },
  xor: { symbol: "⊻", name: "ya da", accepts: "İki özellikten tam biri olmalı." },
  implies: { symbol: "⇒", name: "ise", accepts: "Yıldız varsa çizgi de olmalı. Yıldız yoksa çizgi şartı aranmaz." },
  iff: { symbol: "⇔", name: "ancak ve ancak", accepts: "İki özellik birden olmalı ya da ikisi de olmamalı." },
} satisfies Record<Connective, { symbol: string; name: string; accepts: string }>;
export const ruleKeys = Object.keys(rules) as Connective[];

export function cardRows(first: Connective, second: Connective) {
  return truthRows(first).map(({ p, q, value }, i) => {
    const next = evaluateConnective(p, q, second);
    const face = p ? (q ? "Yıldız ve çizgi" : "Yalnız yıldız") : (q ? "Yalnız çizgi" : "Desensiz");
    return { id: "ABCD"[i], face, p, q, before: Number(value), after: Number(next), changed: next !== value };
  });
}

export type Card = ReturnType<typeof cardRows>[number];

export function checkCards(rows: Card[], picked: string[]) {
  const missed = rows.filter(r => r.changed && !picked.includes(r.id));
  const extra = rows.filter(r => !r.changed && picked.includes(r.id));
  const changes = rows.filter(r => r.changed);
  const names = (list: Card[]) => list.map(r => r.id).join(", ");
  if (missed.length || extra.length) return [
    missed.length ? "Eksik kalan kartlar · " + names(missed) + "." : "",
    extra.length ? "Sonucu aynı kalan seçimler · " + names(extra) + "." : "",
    "İki sütunu satır satır karşılaştırıp seçimini düzelt.",
  ].filter(Boolean).join(" ");
  if (!changes.length) return "Doğru. Dört satırda da sonuç aynı. İki ifade denk.";
  return "Doğru. Sonucu değişen kartlar · " + names(changes) + ". Tek bir farklı satır bile denkliği bozar.";
}

export const signalQuestion = {
  prompt: "Bir deneyde p sol lambanın, q sağ lambanın yandığını gösteriyor. Başta yalnız iki lamba birlikte yanınca zil çalıyor. Yeni ayarda zil iki lamba sönükken de çalıyor. Diğer satırlar aynı kaldı. Yeni kural hangisi?",
  options: [
    { text: "p ⇒ q", why: "Yalnız sağ lamba yanarsa 0 ⇒ 1 doğru olur. Oysa tek lamba yanınca zil susmalı." },
    { text: "p ⇔ q", why: "Yalnız (0, 0) satırı 0’dan 1’e döndü. Zil artık (1, 1) ve (0, 0) satırlarında çalıyor. İki değer eşit." },
    { text: "p ⊻ q", why: "Bu kural yalnız bir lamba yanarken doğru olur. İki lamba birlikte yanınca da birlikte sönünce de 0 verir." },
  ],
  correct: 1,
} as const;

export const cardRulesSupplement = {
  title: cardRulesTitle, figureTitle: cardRulesTitle, appendSection: true as const,
  paragraphs: [
    "Bir baskı atölyesinde dört kart var. p, “Kartta yıldız var.” önermesi. q, “Kartta çizgi var.” önermesi. Kartları iki kuralla ayıracağız. Bir kuralın sonucu 1 ise kart seçilir, 0 ise seçilmez.",
    "Önce “veya” yerine “ya da” kullan. Yalnız yıldız olan kartın sonucu değişir mi? Peki iki deseni de taşıyan kartın? Sonra “ise” ve “ancak ve ancak” bağlaçlarını karşılaştır.",
  ],
  summary: "Her kart bir (p, q) satırını gösterir. İki sütunda aynı sayıda 1 bulunması denklik için yetmez. Dört satırın her birinde sonuçlar eşleşmeli.",
};
