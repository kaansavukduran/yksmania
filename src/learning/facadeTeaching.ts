import type { WorkedExample } from "./guides/types";

export const facadeFigureTitle = "İki okuma salonunun cephesini karşılaştır";
export const facadeSectionTitle = "Kent, mimari ve duyarlılık";

export const readingRoomFacades = [
  {
    name: "A cephesi",
    width: 10,
    door: 4.3,
    windows: [{ start: 0.7, width: 1.4 }, { start: 2.5, width: 1.4 }, { start: 6.1, width: 1.4 }, { start: 7.9, width: 1.4 }],
    observation: "Dört pencere eş genişlikte. Ortadaki kapının iki yanında ikişer pencere var.",
    interpretation: "Eş genişlikteki çiftleri düzenli bir ritim olarak yorumlayan kişi A cephesini sakin bulabilir.",
  },
  {
    name: "B cephesi",
    width: 10,
    door: 1.1,
    windows: [{ start: 3.5, width: 4.1 }, { start: 8.0, width: 1.3 }],
    observation: "Kapı solda. Geniş pencere ortaya yakın, dar pencere sağda.",
    interpretation: "Nereye bakacağını hemen seçmek isteyen kişi geniş pencereyi güçlü bir odak noktası sayabilir.",
  },
] as const;

export const facadeExample: WorkedExample = {
  title: "Cepheden yargıya hangi ayrıntıyla geçtin?",
  prompt: "Bir öğrenci A cephesini düzenli buluyor. Bir başkası B cephesindeki büyük pencereyi etkileyici buluyor. Şemada hangi ayrıntı hangi yargıya dayanak verir?",
  strategy: "Önce çizimde kontrol edebileceğin özelliği söyle. Ardından onu hangi ölçütle değerlendirdiğini yaz.",
  steps: [
    {
      label: "Tekrarı gözle",
      explanation: readingRoomFacades[0].observation + " Pencerelerin kapı çevresinde tekrarlanması, düzen ve ritim yorumunu destekler.",
      figureTitle: facadeFigureTitle,
    },
    {
      label: "Vurguyu gerekçelendir",
      explanation: readingRoomFacades[1].observation + " Bu farkı odak ölçütü olarak kullanabilirsin. Gerçek iç mekân aydınlığını öğrenmek için yön, gölge ve cam özellikleri de gerekir.",
      figureTitle: facadeFigureTitle,
    },
  ],
  answer: "A için eş boyut ve tekrar, B için geniş pencerenin diğer açıklıklardan ayrılması gözlenebilir. Düzen ve vurgu bu gözlemlere dayanarak seçilen estetik ölçütlerdir.",
  check: "Kendi çevrenden bildiğin bir yapıyı düşün. Bir gözlem ve o gözleme dayanan bir estetik yorum yaz.",
  pitfall: "Kişisel yorumu çizimde ölçülmüş bir olgu gibi sunma.",
};
