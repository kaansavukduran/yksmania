import { lensPower } from "./forge014Physics";
import type { GuideSection, WorkedExample } from "./guides/types";

export const lensPowerTitle = "Bağıl indis odağı gerçekten değiştirir";
export const lensPowerSolutionTitle = "Aynı eğrilikte odak uzaklığı iki katına çıkar";
export const lensIndex = 1.5;
export const lensPowerModes = [
  { label: "İnce kenarlı, hava", shape: 1, medium: 1 },
  { label: "İnce kenarlı, daha kırıcı çevre", shape: 1, medium: 1.2 },
  { label: "Mercekle aynı indisli çevre", shape: 1, medium: 1.5 },
  { label: "İnce kenarlı, mercekten daha kırıcı çevre", shape: 1, medium: 2 },
  { label: "Kalın kenarlı, hava", shape: -1, medium: 1 },
] as const;

export function lensPowerAt(radius: number, step: number) {
  const { shape, medium } = lensPowerModes[step] ?? lensPowerModes[0];
  const { focal } = lensPower(shape === 1 ? "convex" : "concave", lensIndex, medium, radius);
  return { shape, medium, focus: focal };
}

export const lensPowerSection: GuideSection = {
  title: lensPowerTitle,
  figureTitle: lensPowerTitle,
  paragraphs: [
    "Bir merceğin ışına etkisini iki yüzeyin eğriliği, mercek ve çevrenin indisleri belirler. Havadaki cam örneğinde ortası kalın mercek paralel ışınları toplar. Ortası ince mercek ışınları dağıtır, geri uzantılarıysa geliş tarafındaki odakta kesişir.",
    "İki tarafında aynı ortam olan ince merceğin iki odağı, optik merkeze eşit uzaklıktadır. Yarıçap küçüldükçe yüzey belirgin biçimde eğrilir, aynı iki indiste odak uzaklığının büyüklüğü azalır.",
    "Mercek ile çevrenin indisleri aynıysa ışınlar yön değiştirmez, sonlu odak yoktur. Çevrenin indisi merceğinkinden büyük olursa yaklaştırıcı veya uzaklaştırıcı davranış yer değiştirir. Eğrilik merkezleri çakışan bir cam küre de ışınları kırar. Buradaki ince mercek hesabı kalın cam kürenin odağını hesaplamak için kullanılmaz.",
  ],
};

export const lensPowerExample: WorkedExample = {
  title: "Aynı cam merceğin odağı neden iki katına çıkar?",
  prompt: "Simetrik ince kenarlı cam merceğin indisi 1,5 ve iki eğrilik yarıçapının büyüklüğü 12 cm. Çevrenin indisi 1’den 1,2’ye çıkarsa odak uzaklığı nasıl değişir?",
  strategy: "Eğrilikler sabit. Önce bağıl indis etkisinin nasıl değiştiğini karşılaştır.",
  steps: [
    { label: "Hava", expression: "1/f = (1,5/1 − 1) × 2/12 = 1/12", explanation: "Odak uzaklığı 12 cm." },
    { label: "İndis 1,2", expression: "1/f = (1,5/1,2 − 1) × 2/12 = 1/24", explanation: "Pozitif kırma gücü yarıya iner, odak 24 cm olur.", figureTitle: lensPowerSolutionTitle },
  ],
  answer: "Odak uzaklığı 12 cm’den 24 cm’ye çıkar. Merceğin toplama etkisi zayıflar.",
  check: "Camın indisiyle çevreninki birbirine yaklaşınca aynı merceğin gücü küçülür.",
  pitfall: "Çevre değiştiği hâlde bağıl indisi sabit almak.",
};
