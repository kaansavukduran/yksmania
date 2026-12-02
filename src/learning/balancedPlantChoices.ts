import { choose } from "./countingDepth200";
import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const balancedPlantChoicesTitle = "Yasak çifti her seçim boyutunda çıkar";
export const balancedPlantChoicesExampleTitle = "İki bahçede eşit sayıda tür";

const gardens = [["Fasulye", "Nane", "Salatalık"], ["Elma", "Böğürtlen", "Armut"]] as const;

export function balancedPlantCounts(left: number, right: number, count: number) {
  const all = choose(left, count) * choose(right, count);
  const excluded = choose(left - 1, count - 1) * choose(right - 1, count - 1);
  return { all, excluded, allowed: all - excluded };
}

const caseCounts = [1, 2, 3].map((count) => balancedPlantCounts(gardens[0].length, gardens[1].length, count));

export const balancedPlantChoicesFigure: FigureDef = {
  caption: "Her kare bir eşit boyutlu seçimdir. İzinli kareler dolu, yasak çifti içeren kareler çarpıyla işaretli.",
  alt: "Toplam seçimler karelerle gösterilir. Nane ve böğürtleni birlikte içeren seçimlerin karelerinde çarpı var. Sayılar şeklin altında okunur.",
  steps: ["Birer tür", "İkişer tür", "Üçer tür"],
  draw: (_, step) => {
    const { all, excluded, allowed } = caseCounts[step];
    return {
      els: [
        seg(v(0, 1), v(4.83, 1), { tone: "muted", thin: true }),
        seg(v(0, -1.18), v(4.83, -1.18), { tone: "muted", thin: true }),
        ...Array.from({ length: all }, (_, i) => {
          const x = i % 5;
          const y = -Math.floor(i / 5);
          const invalid = i >= allowed;
          return [
            poly([v(x, y), v(x + 0.83, y), v(x + 0.83, y + 0.83), v(x, y + 0.83)],
              { tone: invalid ? "warn" : "c", fill: invalid ? undefined : "c" }),
            ...(invalid ? [txt(v(x + 0.415, y + 0.415), "×", "c", { bold: true })] : []),
          ];
        }).flat(),
      ],
      readout: [
        `Her bahçeden ${step + 1} tür. Toplam ${all}, yasak çiftli ${excluded}, geçerli ${allowed} düzen.`,
        "Yasak çifti çıkarırken iki bahçede de birer yerin dolduğunu hesaba kat.",
      ],
    };
  },
};

const example: WorkedExample = {
  title: balancedPlantChoicesExampleTitle,
  prompt: "Birinci bahçeden fasulye, nane, salatalık, ikinciden elma, böğürtlen, armut seçilebilir. Her bahçede en az bir ve aynı sayıda tür yetişsin. Nane ile böğürtlen birlikte seçilmesin. Kaç geçerli düzen vardır?",
  strategy: "Her bahçeden aynı sayıda seçim yap. Yasak iki türü seçilmiş sayıp kalan türlerin sayısını ayrı hesapla.",
  steps: [
    { label: "Birer tür seç", explanation: "3 × 3 = 9 çift var. Nane ile böğürtlenin birlikte olduğu tek çifti çıkar. 8 kalır.", figureTitle: balancedPlantChoicesTitle },
    { label: "İkişer tür seç", explanation: "Her bahçe için üç ikili var ve 3 × 3 = 9 düzen çıkar. Nane ve böğürtlen seçilmişse her bahçede öteki iki türden biri seçilir. 9 − 2 × 2 = 5.", figureTitle: balancedPlantChoicesTitle },
    { label: "Üçer tür seç", explanation: "Bütün türler alınırsa yasak ikili de gelir. Bu durumda 0 geçerli düzen vardır.", figureTitle: balancedPlantChoicesTitle },
  ],
  answer: "8 + 5 + 0 = 13 düzen.",
  check: "İlk iki durumda izinli kareleri say. Son durumda tek karenin çarpıyla işaretlendiğini gör.",
  pitfall: "Yasak çifti yalnız birer tür seçildiğinde çıkarmak. İkişer seçimde yasak iki türün yanına farklı türler gelebilir.",
};

export const balancedPlantChoicesSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: balancedPlantChoicesTitle,
  figureTitle: balancedPlantChoicesTitle,
  paragraphs: [
    "Bir seçim iki bağımsız listeden geliyorsa her listenin seçenek sayısını çarp. İki yasak öğe birlikte seçilmiş kabul edildiğinde iki listede de birer yer dolmuş olur.",
    "Birer, ikişer ve üçer tür için ayrı fark bul. Farklı seçim boyutlarının ortak düzeni yoktur ve izinli sayılarını toplayabilirsin.",
  ],
  table: {
    headers: ["Birinci bahçe", "İkinci bahçe"],
    rows: gardens[0].map((plant, index) => [plant, gardens[1][index]]),
    layout: "table",
  },
  summary: "Her seçim boyutunda önce bütün düzenleri say. Birlikte seçilemeyen iki türü sabitle ve bu düzenleri çıkar. Kalanları topla.",
  appendSection: true,
  examples: [example],
};
