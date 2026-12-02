import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const chargeChainTitle = "İtme ve çekmeden yük işaretini bul";
export const chargeChainExampleTitle = "Ortak küreden iki işaret dizilimi çıkar";
type Sign = 1 | -1;

export function chargeChain(first: Sign) {
  const opposite = first === 1 ? -1 : 1;
  return { K: first, L: first, M: opposite } as const;
}

const glyph = (sign: Sign) => sign === 1 ? "+" : "−";

function pair(left: string, right: string, a: Sign, b: Sign, y: number): El[] {
  const repel = a === b;
  const leftArrow = repel ? [-1, -2.8] : [1, 2.6];
  const rightArrow = repel ? [8, 9.8] : [6, 4.4];
  return [
    ball(v(0, y), 0.75, "a", glyph(a)),
    ball(v(7, y), 0.75, "b", glyph(b)),
    vec(v(leftArrow[0], y), v(leftArrow[1], y), { tone: "ink", bold: true }),
    vec(v(rightArrow[0], y), v(rightArrow[1], y), { tone: "ink", bold: true }),
    txt(v(0, y - 1.05), left, "s", { bold: true }),
    txt(v(7, y - 1.05), right, "s", { bold: true }),
    txt(v(3.5, y + 1.03), repel ? "İtme" : "Çekme", "n", { bold: true }),
  ];
}

export const chargeChainFigure: FigureDef = {
  caption: "K’nin işaretini seç. Önce K–L, sonra L–M çiftinde okların hangi yöne baktığını izle.",
  alt: "K ve L arasındaki kuvvet okları dışa bakar. L ve M arasındaki oklar birbirine bakar. Üç küre birlikte işaret değiştirince kuvvet yönleri aynı kalır.",
  steps: ["K ile L", "L ile M", "İki ilişkiyi birleştir"],
  picks: [
    { label: "K pozitif", title: "Pozitif başlangıç", detail: ["Önce itme koşuluyla L’nin işaretini belirle."] },
    { label: "K negatif", title: "Negatif başlangıç", detail: ["Okların yönünü pozitif başlangıçla karşılaştır."] },
  ],
  draw: (_, step, pick) => {
    const signs = chargeChain(pick === 1 ? -1 : 1);
    const repel = pair("K", "L", signs.K, signs.L, step === 2 ? 2.8 : 0);
    const attract = pair("L", "M", signs.L, signs.M, step === 2 ? -2.8 : 0);
    return {
      els: step === 0 ? repel : step === 1 ? attract : [...repel, ...attract],
      readout: step === 0
        ? [`K (${glyph(signs.K)}) ve L (${glyph(signs.L)}) aynı işaretli. Oklar birbirinden uzaklaşır.`]
        : step === 1
          ? [`L (${glyph(signs.L)}) ve M (${glyph(signs.M)}) zıt işaretli. Oklar birbirine yaklaşır.`]
          : [`K (${glyph(signs.K)}), L (${glyph(signs.L)}), M (${glyph(signs.M)}). İki koşul aynı anda sağlanır.`],
    };
  },
};

const signTable: GuideSection["table"] = {
  layout: "table",
  headers: ["K işareti", "L işareti", "M işareti"],
  rows: ([1, -1] as const).map((first) => Object.values(chargeChain(first)).map(glyph)),
};

const chargeExample: WorkedExample = {
  title: chargeChainExampleTitle,
  prompt: "Nötr olmayan K, L ve M küçük yüklü cisimleri ayrı ayrı birbirine yaklaştırılıyor. K ile L itiyor, L ile M çekiyor. Bu iki ilişkiyi sağlayan işaret dizilimleri nelerdir?",
  strategy: "Bir kürenin işaretini geçici olarak seç. Ortak L üzerinden iki gözlemi sırayla uygula.",
  steps: [
    { label: "İtmeyi kullan", explanation: "İtme, bu modelde aynı işaret demektir. K pozitif seçilirse L de pozitif.", figureTitle: chargeChainTitle },
    { label: "Çekmeyi kullan", explanation: "Nötr olmayan L ve M’nin çekmesi zıt işaretle açıklanır. L pozitifse M negatif." },
    { label: "İşaretleri birlikte ters çevir", explanation: "K ve L negatif, M pozitif olarak seçilirse iki bağ aynı kalır. İki dizilim de uygundur.", figureTitle: chargeChainTitle },
  ],
  answer: "(+, +, −) ve (−, −, +).",
  check: "Her satırda K ve L aynı, L ve M zıt. Koşul ikisinde de sağlanır.",
  pitfall: "Sadece çekilmeyi görünce bir cismin pozitif olduğunu söyleme. Pozitif ve negatifin yeri değişince sonuç yine çekmedir.",
};

export const chargeChainSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: chargeChainTitle,
  figureTitle: chargeChainTitle,
  paragraphs: [
    "Nötr olmayan küçük yüklü cisimlerin basit etkileşim modelinde aynı işaretler iter, zıt işaretler çeker. İki ilişkiyi ortak olduğu için L üzerinden birleştir.",
    "K ile L aynı, L ile M zıtsa K ile M de zıttır. Yalnız kuvvet yönlerini biliyorsan bütün işaretler birlikte değişebilir. Çizim kuvvet büyüklüğünü ölçmez.",
    "Nötr bir iletken de yükleri yer değiştirince çekilebilir. Bu örnekte üç cismin de nötr olmadığı veriliyor.",
  ],
  table: signTable,
  summary: "K ile L itiyor, L ile M çekiyorsa iki uygun satır vardır. K ve L birlikte aynı kalır, M zıttır.",
  appendSection: true,
  examples: [chargeExample],
};
