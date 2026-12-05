import type { WorkedExample } from "./guides/types";

export const hydraulicMachinesTitle = "Bir piston dört farklı düzeneği nasıl hareket ettirir?";
export const hydraulicMachinesExampleTitle = "Makasın açısı platform yüksekliğini nasıl değiştirir?";
export const scissorArmMetres = 2;

function trig(degrees: number) {
  const angle = degrees * Math.PI / 180;
  return { sin: Math.sin(angle), cos: Math.cos(angle) };
}

export function hydraulicScissor(position: number, tiers: number) {
  const degrees = 20 + 0.4 * position;
  const { sin, cos } = trig(degrees);
  const spread = scissorArmMetres * cos;
  const tierHeight = scissorArmMetres * sin;
  return { degrees, spread, tierHeight, height: tiers * tierHeight };
}

export function hydraulicFork(position: number) {
  return { rise: 1.2 * position / 100 };
}

export function hydraulicTipper(position: number) {
  const angle = 45 * position / 100;
  const { sin, cos } = trig(angle);
  const bed = { x: 5.3, y: 1.55 };
  const base = { x: 2.55, y: .72 };
  const lever = 2.2;
  const joint = { x: bed.x - lever * cos, y: bed.y + lever * sin };
  return { angle, sin, cos, bed, base, joint, length: Math.hypot(joint.x - base.x, joint.y - base.y) };
}

const scissorExample: WorkedExample = {
  title: hydraulicMachinesExampleTitle,
  prompt: "Tek katlı ideal bir motosiklet liftinde her makas kolu 2 m. Kollar yatayla 30° açı yapıyor. Açı 60° olunca platformun tabana göre yüksekliği ne olur? İlk ve son konumu karşılaştır.",
  strategy: "Her kolu dik üçgenin hipotenüsü olarak düşün. Düşey kenarın kola oranı açının sinüsüdür. Çaprazlanan iki kol aynı katta, bu yüzden boyları toplanmaz.",
  steps: [
    { label: "İlk yükseklik", expression: "2 · sin 30° = 1 m", explanation: "İlk durumda tek kat 1 m yüksekliğinde." },
    { label: "Yeni yükseklik", expression: "2 · sin 60° = √3 m ≈ 1,73 m", explanation: "Aynı kol dönerek dikleşir. Eğik uzunluğu 2 m kalır.", figureTitle: hydraulicMachinesTitle },
    { label: "Yükselme", expression: "√3 − 1 ≈ 0,73 m", explanation: "Düşey yükselme yaklaşık 73 cm. Bu mesafe, silindirin uzamasıyla aynı olmak zorunda değil." },
  ],
  answer: "Platform 1 m’den yaklaşık 1,73 m’ye çıkar. Yükselme yaklaşık 0,73 m.",
  check: "Açı artınca makasın açıklığı azalırken düşey bileşeni artar.",
  pitfall: "Silindirin hareketi, makasın düşey platform hareketi ve taşıma kapasitesi üç ayrı bilgidir.",
};

export const hydraulicMachinesSupplement = {
  title: hydraulicMachinesTitle,
  figureTitle: hydraulicMachinesTitle,
  appendSection: true as const,
  paragraphs: [
    "Sıvıdaki basınç artışı silindir pistonunda kuvvete dönüşür. Aynı kuvvetin yaptığı hareket, silindirin hangi parçaya bağlandığına göre değişir.",
    "Motosiklet lifti ve makaslı platformda kollar dikleştikçe tabla yükselir. Forklift çiziminde yük ray boyunca taşınır. Damperde ise kasa, arka mafsalının çevresinde dönerek ön taraftan yükselir.",
    "Konum sürgüsü bu dört sadeleştirilmiş düzeneğin geometrisini değiştirir. Alan, basınç, ağırlık ve dönme kolu verilmedikçe gerçek makinenin taşıyacağı yükü çıkarmayız.",
  ],
  summary: "Basınç pistona kuvvet verir. Makas açılır, raylı taşıyıcı doğrusal yükselir, damper mafsal çevresinde döner.",
  examples: [scissorExample],
};
