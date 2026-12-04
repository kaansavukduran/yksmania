import { A, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const testisLocationTitle = "Testis ve skrotumun yeri";

const placement = "Testis, gövdenin dışında yer alan skrotumun içindedir. Örtüyü gösteren dış çizgiyle organın sınırını ayrı izle.";
const circulation = "Atardamar testise kan getirir. Çevresindeki toplardamar ağı kanı gövdeye taşır. İki damar arasındaki ısı alışverişi testisin daha serin kalmasına yardım eder.";

export const testisLocationFigure = mk({
  caption: "Bir testisin şematik kesiti. Torba ile testis ayrı sınırlarla çizilmiştir. İkinci görünüm, kanın geliş ve dönüş yönlerini gösterir.",
  alt: "Kesik gövde sınırının altında bir skrotum kesiti var. İçteki oval testistir. Damarlar yukarıdan iner. Atardamarın oku testise, toplardamar ağının oku gövdeye yönelir.",
  h: 287,
  steps: ["Testis ve skrotum", "Kan damarları"],
  draw: (_value, step) => {
    const els: El[] = [
      S([[55, 79], [152, 77], [226, 84], [303, 80]], { open: true, dash: true, tone: "muted" }),
      T(104, 37, "Gövde sınırı", "c", { tone: "muted", bold: true }),
      S([[160, 102], [114, 143], [103, 202], [133, 256], [206, 269], [258, 229], [256, 162], [226, 105]], { tone: "warn", fill: "warn", bold: true }),
      S([[151, 154], [189, 134], [229, 153], [238, 203], [207, 240], [158, 232], [132, 195]], { tone: "a", fill: "a", bold: true }),
      ...lead(226, 181, 316, 176, "Testis", "a", true),
      ...lead(244, 238, 316, 248, "Skrotum", "warn", true),
    ];
    if (step === 1) {
      els.push(
        S([[181, 22], [181, 50], [196, 83], [174, 111], [180, 137]], { open: true, tone: "warn", bold: true }),
        A(180, 130, 183, 150, "warn", { bold: true }),
        S([[214, 148], [226, 129], [210, 109], [220, 89], [207, 66], [211, 30]], { open: true, tone: "b", bold: true }),
        S([[188, 144], [202, 121], [223, 104], [203, 82], [217, 56], [211, 30]], { open: true, tone: "b", thin: true }),
        S([[200, 142], [210, 125], [197, 101], [215, 78], [204, 54], [211, 30]], { open: true, tone: "b", thin: true }),
        A(211, 43, 211, 19, "b", { bold: true }),
        ...lead(178, 112, 142, 117, "Atardamar", "warn", true, "w"),
        ...lead(215, 91, 309, 106, "Toplardamar ağı", "b", true),
      );
    }
    return { els, readout: [step === 0 ? placement : circulation] };
  },
});
