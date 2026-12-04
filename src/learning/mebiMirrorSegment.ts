import type { GuideSection, WorkedExample } from "./guides/types";

export const mirrorSegmentTitle = "Eğik cismin uçlarını sırayla yansıt";
export const mirrorSegmentSolutionTitle = "A′ ve B′ arasındaki uzaklığı denetle";

export const mirrorSegmentEnds = [
  { name: "A", distance: 2, height: 0 },
  { name: "B", distance: 3.5, height: 2 },
] as const;
export const mirrorSegmentLength = Math.hypot(
  mirrorSegmentEnds[1].distance - mirrorSegmentEnds[0].distance,
  mirrorSegmentEnds[1].height - mirrorSegmentEnds[0].height,
);

export const mirrorSegmentSection: GuideSection = {
  title: mirrorSegmentTitle,
  figureTitle: mirrorSegmentTitle,
  paragraphs: [
    "Önce A ucundan aynaya ulaşan iki ışını çiz. Düzlem aynada, seçilen her ışın normalle yaptığı gelme açısıyla geri döner. Yansıyan ışınların aynanın arkasına çizilen iki kesikli uzantısı A′ noktasında kesişir.",
    "Aynı adımı B ucu için uygula. A′ ile B′’yi birleştir. Her uç kendi yatay doğrultusunda aynaya eşit dik uzaklıktadır. Uçların düşey konumları aynı kalır ve yatay konumları ayna düzlemine göre simetriktir.",
    "Aynanın iki tarafında aynı yatay ve düşey uzaklık farkları bulunur. Görüntü parçası bu yüzden cisimle aynı uzunluktadır. Aynanın arkasındaki kesikli çizgiler gerçek ışık yolları değildir.",
  ],
};

export const mirrorSegmentExample: WorkedExample = {
  title: "Aynadaki eğik parçanın boyu değişir mi?",
  prompt: "AB parçasının uçları düşey aynadan 2 m ve 3,5 m uzakta. Uçların yükseklik farkı 2 m. Aynadaki A′B′ görüntü parçasının boyu kaç metredir?",
  strategy: "Önce uçların yatay ve düşey farklarını çıkar. Aynada aynı farklar kaldığı için Pisagor’u görüntüye uygula.",
  steps: [
    { label: "Dik uzaklık farkı", expression: "3,5 − 2 = 1,5 m", explanation: "Her uç aynanın arkasına kendi uzaklığı kadar geçer. İki görüntü ucu arasında yine 1,5 m yatay fark vardır." },
    { label: "Görüntü parçası", expression: "√(1,5² + 2²) = 2,5 m", explanation: "Yükseklik farkı aynı kaldığı için A′ ile B′ arasındaki uzaklık 2,5 m’dir.", figureTitle: mirrorSegmentSolutionTitle },
  ],
  answer: "Görüntü parçası 2,5 m uzunluğundadır.",
  check: "A′ 2 m, B′ 3,5 m uzaktadır. Bunlar aynaya uzaklıklardır. İki uç arasındaki uzunluk 2,5 m’dir.",
  pitfall: "Uçların aynaya uzaklıklarını toplayıp görüntünün uzunluğu sanmak.",
};
