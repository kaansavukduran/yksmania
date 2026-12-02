import type { GuideSection, WorkedExample } from "./guides/types";
import { ang, dist, fmt, mid, pol, poly, rad, right, seg, ticks, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const triangleCornerFoldTitle = "Kat izi neden orta dikmedir?";
export const triangleCornerFoldExampleTitle = "Sekiz birimlik hipotenüsü olan kâğıt";

export function triangleCornerFold(angle: number) {
  const b = v(0, 0);
  const c = v(8, 0);
  const a = pol(8 * Math.cos(rad(angle)), angle);
  const e = mid(a, b);
  const d = mid(b, c);
  return { a, b, c, d, e, ae: dist(a, e), bd: dist(b, d), ac: dist(a, c) };
}

export const triangleCornerFoldFigure: FigureDef = {
  caption: "B köşesi A’nın üzerine gelir. E yerinde kalır. D hem A’ya hem B’ye eşit uzaklıktadır.",
  alt: "A’da dik olan ABC üçgeninde E, AB’nin ve D, BC’nin orta noktası. ED kat izi AB’ye diktir. Katlanınca BED parçası AED’nin üstüne gelir. Açı ve kenar ölçüleri metinde okunur.",
  param: { label: "B açısı (°)", min: 25, max: 40, step: 5, init: 35 },
  steps: ["Açık kâğıt", "B, A’ya katlandı"],
  draw: (angle, step) => {
    const { a, b, c, d, e, ae, bd, ac } = triangleCornerFold(angle);
    return {
      els: [
        poly([a, b, c], { tone: step === 0 ? "c" : "muted", fill: step === 0 ? "c" : undefined, dash: step === 1 }),
        ...(step === 1 ? [poly([e, a, d], { tone: "b", fill: "b" }), poly([a, d, c], { tone: "c", fill: "c" })] : []),
        seg(e, d, { tone: "a", bold: true, dash: step === 0 }),
        right(e, a, d, "a"),
        ...(step === 0 ? [right(a, b, c), ang(b, c, a, `${angle}°`)] : [
          ticks(b, d, 2, "b"), ticks(d, a, 2, "b"),
        ]),
        txt(a, "A", "n", { bold: true }), txt(b, "B", "w"), txt(c, "C", "e"),
        txt(e, "E", "nw"), txt(d, "D", "s"),
      ],
      readout: [
        `B açısı ${angle}°. ${step === 0 ? "ED, AB’yi E’de dik keser." : "B, A’ya geldi. |BD| = |AD|."}`,
        `|AE| = ${fmt(ae, 2)}, |BD| = ${fmt(bd, 2)}, |AC| = ${fmt(ac, 2)} birim.`,
      ],
    };
  },
};

const example: WorkedExample = {
  title: triangleCornerFoldExampleTitle,
  prompt: "A açısı 90°, B açısı 30° ve |BC| = 8 birim. B köşesi A üzerine katlanıyor. Kat izi AB’yi E’de, BC’yi D’de kesiyor. |AE|, |BD| ve |AC|’yi karşılaştır.",
  strategy: "Önce kat izindeki noktaların A ve B’ye eşit uzaklıkta olduğunu kullan. Sonra 30° açının karşısına bak.",
  steps: [
    { label: "Kat izini bul", explanation: "E kat izi üzerinde ve AB’nin ortasındadır. D de kat izi üzerindedir, bu yüzden |AD| = |BD|.", figureTitle: triangleCornerFoldTitle },
    { label: "D’nin yerini belirle", explanation: "Dik üçgenin hipotenüsünün orta noktası A, B ve C’ye eşit uzaklıktadır. Bu nokta AB’nin orta dikmesinde ve BC üzerinde olduğu için D’dir. |BD| = |BC|/2 = 4 birim.", figureTitle: triangleCornerFoldTitle },
    { label: "Üç uzunluğu karşılaştır", explanation: "30° karşısındaki |AC| hipotenüsün yarısıdır, yani 4 birim. Pisagor ile |AB| = 4√3, dolayısıyla |AE| = 2√3 birim." },
  ],
  answer: "|AE| = 2√3 < |BD| = |AC| = 4 birim.",
  check: "B açısını 30° seçince çizimde |BD| ve |AC| aynı okunur. 25° ve 35°’de |AC| sırasıyla 4’ün altına ve üstüne geçer.",
  pitfall: "Her üçgende D’yi BC’nin ortası sanmak. Buradaki sonuç A açısının 90° olmasına bağlıdır.",
};

export const triangleCornerFoldSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: triangleCornerFoldTitle,
  figureTitle: triangleCornerFoldTitle,
  paragraphs: [
    "Bir B noktası A üzerine katlandığında iki nokta kat izine göre yansımadır. Kat izi AB’nin orta noktasından dik geçer. Bu çizgideki her D noktası için |DB| = |DA|.",
    "Açık çizimden katlanmış çizime geç. Aynı A ve B’nin neden aynı kat izini verdiğini E’deki dik açıyla izle. A açısı sabitken B açısını değiştirip |AC|’nin |BD|’ye göre nasıl değiştiğini oku.",
  ],
  summary: "Kat izi AB’nin orta dikmesidir. İzin üzerindeki D noktası için |DA| = |DB|. D’nin BC’nin ortasında olması bu modeldeki dik açıdan gelir.",
  appendSection: true,
  examples: [example],
};
