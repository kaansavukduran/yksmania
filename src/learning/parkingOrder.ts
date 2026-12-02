import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const parkingOrderTitle = "Önce araç türlerinin yerini belirle";
export const parkingOrderExampleTitle = "İki erken, dört geç çıkış";

// In each lane the early cars must occupy the cells nearest to the exit.
export const earlyCarPatterns = [
  [2, 0, 0], [0, 2, 0], [0, 0, 2], [1, 1, 0], [1, 0, 1], [0, 1, 1],
] as const;

export const parkingOrderFigure: FigureDef = {
  caption: "E erken, G geç çıkacak aracı gösterir. Duvar üstte, çıkış aşağıdadır. İki erken araç aynı şeritte veya iki farklı şeritte olabilir.",
  alt: "İki sıra ve üç şerit. Üst sıra duvara, alt sıra çıkışa yakın. Her şeritte erken çıkacak araçlar çıkış tarafından başlayarak yerleşir. Şerit başına araç sayıları aşağıda yazılıdır.",
  steps: ["İkisi 1. şeritte", "İkisi 2. şeritte", "İkisi 3. şeritte", "1. ve 2. şerit", "1. ve 3. şerit", "2. ve 3. şerit"],
  draw: (_, step) => {
    const pattern = earlyCarPatterns[step];
    return {
      els: [
        seg(v(0, 2.3), v(6, 2.3), { bold: true, tone: "muted" }),
        txt(v(3, 2.3), "Duvar", "n"),
        ...pattern.flatMap((early, i) => [0, 1].flatMap((row) => {
          const x = i * 2 + 0.16;
          const y = row + 0.12;
          const isEarly = row < early;
          return [
            poly([v(x, y), v(x + 1.68, y), v(x + 1.68, y + 0.76), v(x, y + 0.76)],
              { tone: isEarly ? "a" : "b", fill: isEarly ? "a" : "b" }),
            txt(v(x + 0.84, y + 0.38), isEarly ? "E" : "G", "c", { bold: true }),
          ];
        })),
        txt(v(3, -0.18), "↓ Çıkış", "s"),
      ],
      readout: [
        `Şeritlere göre erken araç sayısı: ${pattern.join(" / ")}.`,
        "Bu yerleşimde iki erken araç 2!, dört geç araç 4! şekilde kendi yerleri arasında sıralanır.",
      ],
    };
  },
};

const example: WorkedExample = {
  title: parkingOrderExampleTitle,
  prompt: "Üç şeridin her birinde arka arkaya iki yer var. Altı farklı aracın ikisi erken, dördü geç çıkacak. Erken çıkan aracın çıkışını geç çıkan araç kapatamaz. Kaç park düzeni vardır?",
  strategy: "Önce araçların erken veya geç çıkış türlerini yerleştir. Ardından araçların kendi türü içindeki sırasını seç.",
  steps: [
    { label: "İki erken araç aynı şeritte", explanation: "O şeridin iki yeri erken araçlara ayrılır. Şerit 3 biçimde seçilir.", figureTitle: parkingOrderTitle },
    { label: "Erken araçlar ayrı şeritlerde", explanation: "Erken araç, seçilen iki şeridin çıkışa yakın yerinde durur. İki şerit üç şerit arasından 3 biçimde seçilir.", figureTitle: parkingOrderTitle },
    { label: "Araçları kendi yerlerine dağıt", explanation: "Altı tür yerleşiminin her birinde 2! × 4! = 48 sıralama var. Toplam 6 × 48 = 288." },
  ],
  answer: "288 park düzeni.",
  check: "Her şeridin çıkışa yakın yerinden başlayınca erken araçların yolu açık kalır. İki ayrı durum birbiriyle kesişmez.",
  pitfall: "Her şeritte iki aracın sırasını bağımsız değiştirebileceğini varsaymak. Karışık şeritte erken araç çıkışa yakın olmalı.",
};

export const parkingOrderSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: parkingOrderTitle,
  figureTitle: parkingOrderTitle,
  paragraphs: [
    "Bir şeritte iki farklı çıkış zamanı varsa erken çıkacak araç çıkışa yakın durur. Önce her şeritte kaç erken araç olacağını say. Sonra bu yerleri gerçek araçlara dağıt.",
    "Şerit çiziminde altı olası düzeni sırayla aç. Düzen başına araç sayısı aynı kaldığı için önce tür düzenlerini toplayıp sonra 2! × 4! ile çarpabilirsin.",
  ],
  summary: "Erken araçları çıkışa yakın yere yaz. Aynı şeritte ve ayrı şeritlerde oldukları düzenleri ayrı say. Araç sırasını en son çarp.",
  appendSection: true,
  examples: [example],
};
