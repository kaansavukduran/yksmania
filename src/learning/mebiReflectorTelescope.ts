import type { GuideSection, WorkedExample } from "./guides/types";

export type Point = readonly [x: number, y: number];

export const telescopePhotoTitle = "Newton’un aynalı teleskobunun gövdesi";
export const telescopeMirrorTitle = "Çukur aynadan yan göz merceğine";
export const telescopeSolutionTitle = "Düz aynanın taşıdığı odak";
export const secondaryDistance = 3;
export const secondaryHalfHeight = 0.94;
export const rayHeights = [-1.32, 1.32] as const;

export function primaryMirrorPoint(height: number, focalLength: number): Point {
  return [-(height ** 2) / (4 * focalLength), height];
}

export function telescopePaths(focalLength: number) {
  const primaryFocus: Point = [-focalLength, 0];
  const sideFocus: Point = [-secondaryDistance, focalLength - secondaryDistance];
  const rays = rayHeights.map(height => {
    const primary = primaryMirrorPoint(height, focalLength);
    const dx = primaryFocus[0] - primary[0];
    const dy = primaryFocus[1] - primary[1];
    const t = (-secondaryDistance - primary[0] - primary[1]) / (dx + dy);
    const fold: Point = [primary[0] + t * dx, primary[1] + t * dy];
    return { height, primary, fold };
  });
  return { primaryFocus, sideFocus, rays };
}

export const telescopePhotoSection: GuideSection = {
  title: telescopePhotoTitle,
  figureTitle: telescopePhotoTitle,
  paragraphs: [
    "1924’te üretilen bu tarihî kopya, Newton’un ilk aynalı teleskobunu gösterir. Göz merceği tüpün yanındadır. Gözün neden yandan baktığını aşağıdaki ışın çiziminde izle.",
  ],
};

export const telescopeMirrorSection: GuideSection = {
  title: telescopeMirrorTitle,
  figureTitle: telescopeMirrorTitle,
  paragraphs: [
    "Uzak bir noktadan gelen ışınlar bu modelde asal eksene paraleldir. Arkadaki çukur ana ayna ışınları odağa yöneltir. Çizimde eksene paralel ışınları tek bir noktada toplayan parabol biçimli ana ayna kullanılır.",
    "Küçük düz ayna, ışınları daha ana odağa varamadan karşılar. Aynanın 45° eğimi ışın demetinin eksenini tüpün yanına doğru 90° döndürür. İki kenar ışını da düz ayna olmasaydı ulaşacakları odağın aynadaki karşılığında buluşur.",
    "Ana aynanın odak uzaklığını değiştir. Düz aynanın yeri aynı kalırken demetin buluştuğu yerin yana ne kadar kaydığını gör. Göz merceği bu yeni odak çevresine yerleştirilir.",
  ],
};

export const telescopeMirrorExample: WorkedExample = {
  title: "Teleskobun yan odağını bul",
  prompt: "Ana aynanın odağı tepe noktasından 5 birim uzakta. 45° eğimli düz ayna eksen üzerindeki 3 birim noktasında. Düz ayna odağı tüpün yanına taşıdığında, eski eksenden kaç birim uzaklaşır?",
  strategy: "Önce düz aynanın ekseni kestiği yerden ana odağa kalan uzaklığı bul. Düz ayna, bu uzaklığı çizimde yana taşır.",
  steps: [
    { label: "Kalan yol", expression: "5 − 3 = 2 birim", explanation: "Ana odak düz aynanın ekseni kestiği yerden 2 birim ileridedir." },
    { label: "Yana katlanan yol", expression: "2 birim yana", explanation: "Düz aynanın 45° yerleşimi bu ekseni 90° çevirir. Kenar ışınları aynı yeni odakta buluşur.", figureTitle: telescopeSolutionTitle },
  ],
  answer: "Yeni odak asal eksenden 2 birim yandadır.",
  check: "Ana odak ile taşınan odak düz aynaya göre simetriktir.",
  pitfall: "Işık ana aynada ilk kez yansıdığında hemen göz merceğine ulaştığını düşünmek.",
};
