import { digitSetMembership, digitSetMax, digitSetMin } from "../digitSets";
import { circle, poly, pt, seg, txt, v, type FigureDef } from "./figureKit";

const left = -4.6;
const right = 5;
const low = -3.65;
const high = 3.65;
const boundary = poly([v(left, low), v(right, low), v(right, high), v(left, high)], { tone: "muted" });
const evenCenter = v(-1.3, 0);
const primeCenter = v(2.1, 0);
const fourCenter = v(-2.3, -0.45);

export const digitSetsFigure: FigureDef = {
  caption: "Evren 1’den 49’a kadar olan sayılar. Sayıyı değiştir. İlk görünümde çiftler, asallar ve sonu 4 olanlar arasındaki ilişkiyi oku. İkinci görünüm basamak sayısını ayırır.",
  alt: "Çift sayı ve asal sayı bölgeleri yalnız 2 için kesişir. Sonu 4 olan sayılar bütünüyle çift sayı bölgesinin içindedir. Adımlar basamak sayısını ayrıca gösterir.",
  steps: ["Çift, asal ve sonu 4 olanlar", "Bir ve iki basamaklılar"],
  param: { label: "İncelenen sayı", min: digitSetMin, max: digitSetMax, step: 1, init: 14, plain: true },
  draw: (n, step) => {
    const { even, prime, endsInFour, twoDigits } = digitSetMembership(n);
    const status = [
      even ? "çift" : "tek",
      prime ? "asal" : "asal değil",
      endsInFour ? "sonu 4" : "sonu 4 değil",
      twoDigits ? "iki basamaklı" : "bir basamaklı",
    ];
    if (step === 1) {
      const position = twoDigits ? v(2.6, -0.42) : v(-2.3, -0.42);
      return {
        els: [
          boundary,
          seg(v(0, low), v(0, high), { tone: "muted", dash: true }),
          txt(v(-2.3, 2.25), "1–9", "c"),
          txt(v(2.6, 2.25), "10–49", "c"),
          txt(v(-2.3, 0.95), "Bir basamaklı", "c", { small: true }),
          txt(v(2.6, 0.95), "İki basamaklı", "c", { small: true }),
          pt(position, String(n), "s", "a"),
        ],
        readout: [
          `${n}: ${status.join(" · ")}.`,
          "Sonu 4 olan 4, 14, 24, 34 ve 44’ten 4 sol grupta, diğerleri sağ grupta. Son rakam basamak sayısını belirlemez.",
        ],
      };
    }
    const position = endsInFour ? fourCenter
      : even && prime ? v(0.42, -0.42)
      : even ? v(-0.92, -1.44)
      : prime ? v(2.65, -0.6)
      : v(-2.5, -3.24);
    return {
      els: [
        boundary,
        circle(evenCenter, 2.8, { tone: "a" }),
        circle(primeCenter, 2.5, { tone: "b" }),
        circle(fourCenter, 1, { tone: "c" }),
        txt(v(-2.1, 1.79), "Çiftler", "c", { small: true, tone: "a" }),
        txt(v(2.5, 1.71), "Asallar", "c", { small: true, tone: "b" }),
        txt(v(-2.3, 0.16), "Sonu 4", "c", { small: true, tone: "c" }),
        pt(position, String(n), even || prime ? "s" : "n", "ink"),
      ],
      readout: [
        `${n}: ${status.join(" · ")}.`,
        "Sonu 4 olan her sayı çifttir. Çift ve asal olan tek sayı 2’dir.",
      ],
    };
  },
};
