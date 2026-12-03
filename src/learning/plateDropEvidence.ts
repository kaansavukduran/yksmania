import type { WorkedExample } from "./guides/types";
import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const plateDropTitle = "Sabit hızla düşerken alan ve kuvvet";
export const plateDropLessonId = "duzgun-alan-paralel-levhalar";
export const plateDropSourceUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=40";

export const plateDropReference = {
  id: "2026-AYT-FEN-5",
  bookletId: "2026-ayt",
  test: "Fen Bilimleri",
  question: 5,
  page: 40,
  answerPage: 50,
  answer: "C",
  topicIds: ["detail-378"],
  title: "Sabit hızla inen damlanın kuvvet dengesi",
  connection: "Düzgün alanda hız, ivme, elektrik alan ve elektrik kuvvetinin yönleri ayrı okunur.",
  solution: [
    "Üst levha pozitif, alt levha negatiftir. Elektrik alan aşağı yönlüdür.",
    "Damla sabit hızla indiği için net kuvvet sıfırdır. Elektrik kuvveti ağırlığı dengelemek için yukarıdır. Alanın tersine kuvvet alan damla negatiftir.",
    "Gerilim artınca sabit aralıkta alan ve yukarı elektrik kuvveti büyür. İlk anda hız aşağı, ivme yukarıdır. I ve II doğru. Resmî anahtar C.",
  ],
} satisfies PastExamReference;

export function plateDropRelativeForces(voltageRatio: number) {
  // Use the initial weight as the force unit and upward as the positive direction.
  const electric = voltageRatio;
  const weight = -1;
  return { electric, weight, net: electric + weight };
}

const beadSetup: SourceQuestionFigureSpec = {
  kind: "geometry",
  title: "Levhalar arasındaki boncuk",
  alt: "Pozitif üst levha ve negatif alt levha arasında bir boncuk var. Yukarı oku boncuğun ilk hızını gösteriyor.",
  viewBox: [0, 0, 300, 170],
  segments: [
    { from: [30, 37], to: [270, 37] }, { from: [30, 132], to: [270, 132] },
    { from: [145, 83], to: [145, 52], emphasis: true },
    { from: [145, 52], to: [140, 59], emphasis: true },
    { from: [145, 52], to: [150, 59], emphasis: true },
  ],
  circles: [{ center: [145, 94], radius: 9 }],
  labels: [
    { at: [150, 22], text: "Pozitif üst levha", anchor: "middle" },
    { at: [150, 155], text: "Negatif alt levha", anchor: "middle" },
    { at: [162, 63], text: "İlk hız" },
  ],
};

export const plateDropTeachingCase: ExamTeachingCase = {
  prompt: "Hava direncinin ihmal edildiği bir deneyde yüklü boncuk, şekildeki levhaların arasında yukarı doğru sabit hızla ilerliyor. Levha aralığı ve yük sabitken gerilim eski değerinin 3/4’üne düşürülüyor. Boncuğun yükünün işaretini, yeni ivmesini ve değişimden hemen sonraki hız yönünü bul.",
  steps: [
    "Sabit hızda net kuvvet sıfırdır. Üst levhadan alt levhaya doğru alan vardır. Aşağı yönlü ağırlığı yukarı yönlü elektrik kuvveti dengeler. Kuvvet alanın tersine olduğundan boncuk negatiftir.",
    "Alan ve elektrik kuvveti eski büyüklüğünün 3/4’üne iner. Ağırlık mg kalır. Yukarı pozitifse net kuvvet 3mg/4 − mg = −mg/4 ve ivme −g/4 olur.",
    "Gerilim değiştiği anda boncuğun hızı hâlâ yukarı yönlüdür. Aşağı yönlü ivme, yukarı giden boncuğu ilk anda yavaşlatır.",
  ],
  answer: "Yük negatif. İvme aşağı yönde g/4, hız ilk anda yukarı yönde.",
  pitfall: "Yukarı hareket eden boncuğun ivmesini de yukarı sanmak, hız ile hızın değişimini karıştırır.",
  illustrations: {
    figures: [beadSetup],
    steps: [
      { kind: "table", title: "İlk durumda yönler", alt: "Alan ve ağırlık aşağı, elektrik kuvveti yukarı yönlü.", headers: ["Büyüklük", "Yön"], rows: [["Elektrik alanı", "Aşağı"], ["Ağırlık", "Aşağı"], ["Elektrik kuvveti", "Yukarı"]] },
      { kind: "table", title: "Gerilim düştüğünde kuvvetler", alt: "Yukarı pozitif. Ağırlık eksi mg, elektrik kuvveti artı üç bölü dört mg ve net kuvvet eksi mg bölü dört.", headers: ["Kuvvet", "İşaretli değer"], rows: [["Ağırlık", "−mg"], ["Elektrik kuvveti", "+3mg/4"], ["Net kuvvet", "−mg/4"]] },
      { kind: "table", title: "Aynı anda iki farklı yön", alt: "Değişimden hemen sonra hız yukarı, ivme aşağı yönlü.", headers: ["Büyüklük", "Yön"], rows: [["Hız", "Yukarı"], ["İvme", "Aşağı"]] },
    ],
  },
};

const example: WorkedExample = {
  title: "Damla aşağı giderken alanı artır",
  prompt: "Üst levha pozitif, alt levha negatif. Hava direnci yok. Damla ilk gerilimde aşağı sabit hızla ilerliyor. Aralık ve damlanın yükü değişmeden gerilim 1,5 katına çıkıyor. Damlanın işaretini, yeni ivmenin yönünü ve ilk anda hızın yönünü bul.",
  strategy: "Alanı levhalardan, elektrik kuvvetini sıfır ivmenin gerektirdiği dengeden, yeni ivmeyi değişen kuvvetten oku.",
  steps: [
    { label: "Yükün işareti", expression: "E aşağı, mg aşağı, Fₑ yukarı ⇒ q < 0", explanation: "Sabit hız sıfır ivme demektir. Elektrik kuvveti ağırlığı dengelediğine göre alanın ters yönündedir." },
    { label: "Yeni bileşke", expression: "Fₙₑₜ = 1,5mg − mg = 0,5mg", explanation: "Aralık sabitken alan gerilimle birlikte 1,5 katına çıkar. Ağırlık değişmez.", figureTitle: plateDropTitle },
    { label: "İvme ile hız", expression: "a = 0,5g yukarı, ilk anda v aşağı", explanation: "Kuvvet değişince ivme hemen değişir. Hız süreklidir. Damla ilk anda aşağı gitmeyi sürdürürken yavaşlar." },
  ],
  answer: "Negatif yük. İvme yukarı, ilk anda hız aşağı.",
  check: "Gerilim ilk değerine dönerse Fₑ = mg ve net kuvvet sıfır olur.",
  pitfall: "İvmeyi hızın yönü sanmak veya ağırlığın da gerilimle büyüdüğünü düşünmek.",
};

export const plateDropSupplement = {
  title: plateDropTitle,
  figureTitle: plateDropTitle,
  appendSection: true as const,
  paragraphs: [
    "Sabit hızla aşağı ilerleyen damlanın ivmesi sıfırdır. Yalnız ağırlık ve elektrik kuvveti varsa bu iki kuvvet eşit büyüklükte ve zıt yönlüdür. Üst levha pozitif ve alt levha negatif olduğunda elektrik alan aşağıdır. Denge için elektrik kuvveti yukarı olduğundan damlanın yükü negatiftir.",
    "Levhaların aralığı ve damlanın yükü aynı tutulduğunda gerilim büyürse yukarı elektrik kuvveti artar. İlk anda hız hâlâ aşağıdır, ivme ise yukarıdır. Yerçekimi alanı, damlanın yükü ve levha aralığı bu karşılaştırmada sabittir.",
  ],
  summary: "Sabit hız sıfır ivme demektir. Alanın ve elektrik kuvvetinin yönleri negatif yükte terstir. Gerilim artınca hız ilk anda aynı kalır, ivme yukarı olur.",
  examples: [example],
};
