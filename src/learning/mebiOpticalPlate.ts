import { snellState } from "./forge014Physics";
import type { GuideSection, WorkedExample } from "./guides/types";

export const opticalPlateTitle = "Paralel levhada ışının yana kayması";
export const opticalPlateSolutionTitle = "Dik geçişte iki ışın yolu çakışır";
export const opticalPlateThickness = [1, 2, 3] as const;

export function opticalPlatePath(incident: number, thickness: number) {
  const i = incident * Math.PI / 180;
  const refracted = snellState(1, 1.5, incident).angle!;
  const r = refracted * Math.PI / 180;
  const exit = { x: thickness * Math.tan(r), y: thickness };
  const perpendicularShift = thickness * Math.sin(i - r) / Math.cos(r);
  const borderShift = thickness * (Math.tan(i) - Math.tan(r));
  return { i, refracted, exit, perpendicularShift, borderShift };
}

export const opticalPlateSection: GuideSection = {
  title: opticalPlateTitle,
  figureTitle: opticalPlateTitle,
  paragraphs: [
    "Paralel yüzlü cam levhaya havadan eğik ışın gönder. İlk yüzeyde ışın normale yaklaşır, ikinci yüzeyde normalden uzaklaşır. İki dış ortam hava olduğundan çıkan ışın gelen ışınla aynı açıyı yapar.",
    "Açının aynı kalması yolun üst üste kaldığı anlamına gelmez. Kesikli çizgi levha yokken izlenecek doğrultuyu gösterir. Yana kayma bu doğrultu ile çıkan ışının doğrultusu arasındaki en kısa, yani dik uzaklıktır.",
    "Aynı geliş açısında levha kalınlığı artarsa kayma da artar. Dik girişte ışın camda yavaşlar ama ne yönü ne de izlediği çizgi değişir.",
  ],
};

export const opticalPlateExample: WorkedExample = {
  title: "Cam levhaya dik giren ışın kayar mı?",
  prompt: "Havada başlayan ışın 3 cm kalınlığındaki paralel yüzlü cam levhaya dik geliyor ve tekrar havaya çıkıyor. Çıkış yönü ve yana kayma nedir?",
  strategy: "İki yüzeyin normalleri paralel. İlk yüzeyde i=0° koy.",
  steps: [
    { label: "Cam içinde", expression: "i = r = 0°", explanation: "Işın hız değiştirir ve normalin üzerinde kalır." },
    { label: "Çıkış", expression: "Yana kayma = 0 cm", explanation: "İkinci yüzeye yine dik geldiği için ilk doğrultuyla çakışır.", figureTitle: opticalPlateSolutionTitle },
  ],
  answer: "İlk doğrultusu üzerinde devam eder, yana kayma 0 cm.",
  check: "Geliş ve çıkış ışınları hem paralel hem aynı çizgi üzerinde.",
  pitfall: "Ortam değiştiği için her koşulda yön veya yana kayma oluşacağını düşünmek.",
};
