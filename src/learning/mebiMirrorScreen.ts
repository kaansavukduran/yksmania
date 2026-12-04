import type { GuideSection, WorkedExample } from "./guides/types";
import { mirrorImage213 } from "./depth213";

export const mirrorScreenTitle = "Küresel aynada görüntüyü perdede ara";
export const mirrorScreenSolutionTitle = "Perdedeki iki izin buluşması";
export const mirrorScreenFocus = 6;
export const mirrorScreenHeight = 2;

export const mirrorScreenPositions = [
  { label: "Çok uzakta", distance: null },
  { label: "Merkezin ötesinde", distance: 30 },
  { label: "Merkezde", distance: 12 },
  { label: "Odakla merkez arasında", distance: 9 },
  { label: "Odakta", distance: 6 },
  { label: "Odak içinde", distance: 3 },
] as const;

export function mirrorScreenAt(distance: number | null, screen: number) {
  const f = mirrorScreenFocus;
  const h = mirrorScreenHeight;
  const fromFocus = distance === null ? h / 2 : h;
  const fromVertex = distance === null ? -h / 2 : 0;
  const slopeA = fromFocus / f;
  const slopeB = distance === null ? fromVertex / f : h / distance;
  const hits = [fromFocus - screen * slopeA, fromVertex - screen * slopeB] as const;
  const image = distance === null ? { distance: f, height: 0 } : (() => {
    const point = mirrorImage213(distance, f);
    return point ? { distance: point.v.n / point.v.d, height: h * point.m.n / point.m.d } : null;
  })();
  return { fromFocus, fromVertex, slopeA, slopeB, hits, image, focused: Math.abs(hits[0] - hits[1]) < 1e-8 };
}

export const mirrorScreenSection: GuideSection = {
  title: mirrorScreenTitle,
  figureTitle: mirrorScreenTitle,
  paragraphs: [
    "Aynanın önündeki perdeyi kaydır. Model, iki yansıyan ışının perdede ulaştığı noktaları gösterir. Cisim okun ucu, seçtiğimiz iki ışının ortak başlangıcıdır. Ayna, küçük açı çiziminde tepeyi geçen model düzlemiyle gösterilir.",
    "Merkezin dışındayken cisim küçülen, merkezde eş boylu, odakla merkez arasında büyüyen gerçek ve ters görüntü verir. Bu üç durumda perdeyi doğru yere getirince iki ışın aynı noktaya ulaşır. Çok uzaktaki eksenel bir noktadan gelen paralel ışınların görüntüsü yaklaşık F’dedir.",
    "Cisim odaktaysa iki yansıyan ışın paralel kalır. Odak içindeyse ışınlar önde dağılır ve yalnız geri uzantıları arkada kesişir. Bu iki durumda aynanın önündeki hiçbir perde konumu net bir görüntü vermez.",
  ],
};

export const mirrorScreenExample: WorkedExample = {
  title: "Perdeyi 12 cm’den nereye taşımalı?",
  prompt: "Çukur aynanın odağı 6 cm, cismin uzaklığı 9 cm. Aynanın önünde 12 cm’ye konan perdede ışınlar ayrı noktalara ulaşıyor. Görüntüyü yakalamak için perde kaç santimetre kaymalı?",
  strategy: "Önce v’yi bul. Sonra perdenin ilk uzaklığını çıkar.",
  steps: [
    { label: "Görüntü", expression: "v = 6·9/(9−6) = 18 cm", explanation: "Uzaklık pozitif. Yansıyan ışınlar aynanın önünde buluşur." },
    { label: "Perde", expression: "18−12 = 6 cm", explanation: "Perdeyi aynadan 6 cm uzaklaştır.", figureTitle: mirrorScreenSolutionTitle },
  ],
  answer: "Perdeyi aynadan 6 cm uzaklaştır, ayna ile perde arasını 18 cm yap.",
  check: "Cisim F–M arasında, görüntü 12 cm’deki M’nin ötesinde olmalı.",
  pitfall: "Görüntü uzaklığı 18 cm ile perdenin yer değiştirmesi 6 cm’yi karıştırmak.",
};
