import type { El } from "./figureKit";
import { A, C, L, S, T, mk } from "./biologyFigures060Kit";

const stages = [
  {
    label: "Mast hücresi sinyal verir",
    text: "Hasar sinyalleri yakındaki mast hücrelerini uyarabilir. Histamin yerel değişikliklere katkı veren haberci maddelerden biridir.",
  },
  {
    label: "Damar genişler",
    text: "Yerel damar genişlemesi kan akımının artmasına katkı verebilir. Kızarıklık ve ısı artışı bu değişimle ilişkili olabilir.",
  },
  {
    label: "Sıvı dokuya çıkar",
    text: "Damar duvarı daha geçirgen hâle gelir. Doku aralığına geçen sıvı şişmeye katkı verebilir.",
  },
  {
    label: "Fagosit bölgeye geçer",
    text: "Çağırıcı sinyaller bazı akyuvarları bölgeye yönlendirir. Fagositler hücre kalıntılarını çevreleyip içeri alabilir.",
  },
];

export const inflammationFigure = mk({
  caption:
    "Yerel yangı şeması. Damarın biçimini, çıkan sıvıyı ve fagositin geçişini ayrı adımlarda izle.",
  alt: "Doku aralığı üstte, yatay damar altta. Mast hücresi histamin gönderir. Damar genişler, sıvı üstteki aralığa çıkar ve bir fagosit dokuya geçer.",
  h: 372,
  steps: stages.map(({ label }) => label),
  draw: (_value, step) => {
    const upper = step === 0 ? 203 : 183;
    const els: El[] = [
      T(80, 44, "Doku aralığı", "e", { bold: true }),
      S(
        [
          [70, upper + 12],
          [179, upper],
          [339, upper],
          [466, upper + 12],
        ],
        { tone: "warn", open: true, bold: true },
      ),
      L(70, 265, 465, 265, { tone: "warn", bold: true }),
      A(101, 230, 427, 230, "warn"),
      T(114, 307, "Kan damarı", "e", { tone: "warn", bold: true }),
      T(266, 349, stages[step].label, "c", { bold: true }),
    ];
    if (step === 0) {
      els.push(
        C(297, 91, 31, { tone: "b", fill: "b", bold: true }),
        C(299, 90, 10, { tone: "c", fill: "c" }),
        T(298, 46, "Mast hücresi", "c", { tone: "b" }),
        A(298, 128, 298, 185, "a", { bold: true }),
        T(320, 155, "Histamin", "e", { tone: "a", bold: true }),
      );
    } else if (step === 1) {
      els.push(
        A(277, 177, 277, 121, "ink"),
        T(277, 97, "Damar genişler", "c", { tone: "warn", bold: true }),
      );
    } else if (step === 2) {
      for (const x of [224, 272, 320])
        els.push(A(x, 208, x, 121, "c", { bold: true }));
      els.push(T(272, 95, "Dokuya sıvı", "c", { tone: "c", bold: true }));
    } else {
      els.push(
        C(321, 100, 34, { tone: "a", fill: "a", bold: true }),
        C(321, 100, 13, { tone: "b", fill: "b" }),
        A(301, 211, 308, 142, "a", { bold: true }),
        T(371, 106, "Fagosit", "e", { tone: "a", bold: true }),
      );
    }
    return { els, readout: [stages[step].text] };
  },
});

const signalStages = [
  {
    label: "İnterferon salınır",
    detail: "Soldaki hücre haberci proteini hücreler arasındaki aralığa salar.",
  },
  {
    label: "Komşu hücre sinyali algılar",
    detail: "İnterferon komşu hücrenin yüzeyindeki uygun alıcıya bağlanır.",
  },
  {
    label: "Savunma yanıtı başlar",
    detail:
      "Yüzeyde alınan sinyal, komşu hücrenin içinde kendi savunma yanıtını başlatabilir.",
  },
];

export const interferonSignalFigure = mk({
  caption:
    "Hücreler arası interferon sinyalinin şeması. Aynı iki hücrede mesajın nereden çıktığını ve nerede yanıtı başlattığını izle.",
  alt: "Soldaki hücre interferon molekülleri salar. Sağdaki komşu hücre sinyali algılar ve hücre içi savunma yanıtı başlatır.",
  h: 291,
  steps: signalStages.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [
      C(120, 141, 54, { tone: "b", fill: "b", bold: true }),
      C(412, 141, 54, { tone: "c", fill: "c", bold: true }),
      T(120, 67, "Sinyal veren hücre", "c", { tone: "b", bold: true }),
      T(412, 67, "Komşu hücre", "c", { tone: "c", bold: true }),
      T(266, 254, signalStages[step].label, "c", { bold: true }),
    ];
    if (step === 0) {
      for (const x of [194, 220, 250])
        els.push(C(x, 141, 5, { tone: "a", fill: "a" }));
      els.push(A(255, 141, 288, 141, "a"));
    } else {
      els.push(
        A(214, 141, 332, 141, "a"),
        C(358, 141, 7, { tone: "a", fill: "a", bold: true }),
      );
      if (step === 2)
        els.push(
          A(368, 141, 414, 141, "c", { bold: true }),
          C(423, 141, 8, { tone: "c", fill: "c" }),
        );
    }
    return { els, readout: [signalStages[step].detail] };
  },
});
