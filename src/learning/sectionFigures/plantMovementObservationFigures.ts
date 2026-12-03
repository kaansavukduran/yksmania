import grape from "../../assets/grape-tendril-wire-cc-by-sa.webp";
import early from "../../assets/mirabilis-opening-start-cc-by-sa.webp";
import late from "../../assets/mirabilis-opening-later-cc-by-sa.webp";
import oak from "../../assets/oak-wound-callus-cc-by-sa.webp";
import { grapeTendrilTitle, mirabilisEarlyTitle, mirabilisLateTitle, oakWoundTitle, rootStimuli } from "../plantMovementObservations";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { L, R, S, T, mk } from "./biologyFigures060Kit";

const licence = { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };
const oakUrl = "https://commons.wikimedia.org/wiki/File:Oak_bark_%26_callus.jpg";
const vineUrl = "https://commons.wikimedia.org/wiki/File:Dried_grapevine_(Vitis_vinifera)_tendrils_on_trellis,_Ponte_de_Sor,_Portugal_(approx._GPS_location)_julesvernex2.jpg";
const mirabilisUrl = "https://commons.wikimedia.org/wiki/File:4%27o_clock_plant_or_mirabilis_jalapa_flower_blossoming_time_lapse.webm";
type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: typeof licence;
};

export const plantMovementPhotos = new Map<string, Photo>([
  [oakWoundTitle, {
    figure: {
      kind: "image", src: oak, title: oakWoundTitle, width: 900, height: 817,
      assetSHA256: "e9c4a85547d40db147b84ffa7e4440136080902febc251a40a85769cab0a8f39",
      alt: "Meşe gövdesinde oval bir yara. Merkezde açık odun, özellikle yan ve alt kenarlarda kabarmış yeni doku görülüyor.",
    },
    url: oakUrl, credit: "Rosser1954 · Wikimedia Commons · 900 px WebP", licence,
  }],
  [grapeTendrilTitle, {
    figure: {
      kind: "image", src: grape, title: grapeTendrilTitle, width: 900, height: 569,
      assetSHA256: "33754a27cd22a70ab7501c129633939287cca53b6260b6a87a86e051a9fbe958",
      alt: "Yatay bağ telini çevreleyen kuru asma sülüğünün kahverengi sarmalları. Bir sülük ucu telin altında halka yapıyor.",
    },
    url: vineUrl, credit: "© Jules Verne Times Two / julesvernex2.com · Wikimedia Commons · kırpılmış 900 px WebP", licence,
  }],
  [mirabilisEarlyTitle, {
    figure: {
      kind: "image", src: early, title: mirabilisEarlyTitle, width: 900, height: 506,
      assetSHA256: "ce9bfd8a93a3986702dfc357a9e992c10cdab913a48f6e155a7517e31268de66",
      alt: "Yeşil yapraklar arasında kısmen açılmış kırmızı akşamsefası çiçeği. Renkli örtü kıvrımlı ve orta açıklık dar.",
    },
    url: mirabilisUrl, credit: "Athulvis · Wikimedia Commons · zaman atlamalı videonun 0,2. saniyesinden kare, WebP", licence,
  }],
  [mirabilisLateTitle, {
    figure: {
      kind: "image", src: late, title: mirabilisLateTitle, width: 900, height: 506,
      assetSHA256: "1c6047ecd3243998004589c8f0ca5644361a1d8acc6f1906aef59c14b34f853b",
      alt: "Aynı kırmızı akşamsefası daha açık. Renkli örtü geniş bir huni oluşturuyor ve ortasında sarı başçıklar seçiliyor.",
    },
    url: mirabilisUrl, credit: "Athulvis · Wikimedia Commons · zaman atlamalı videonun 31. saniyesinden kare, WebP", licence,
  }],
]);

export const rootStimuliFigure = mk({
  h: 325,
  steps: rootStimuli.map(item => item.label),
  alt: "Bir saksının sağ bölümünde nem, uygun mineral veya aşırı tuz işaretlenmiş. Kök ilk iki adımda sağa, aşırı tuz adımında sola yöneliyor.",
  caption: "Kök yönelimlerini karşılaştıran öğretim şeması. Çizim ölçekli değildir. Sağdaki koşul değiştirilirken diğer değişkenlerin denetlendiği kabul edilir.",
  draw: (_value, step) => {
    const item = rootStimuli[step];
    const x = 266;
    return {
      els: [
        R(93, 112, 439, 262, { tone: "muted", bold: true }),
        R(316, 112, 439, 262, { tone: "warn", fill: "warn", dash: true }),
        T(377, 91, item.gradient, "c", { tone: "warn", bold: true }),
        L(x, 112, x, 40, { tone: "c", bold: true }),
        S([[265, 70], [240, 51], [213, 55], [227, 73], [247, 80]], { tone: "c", fill: "c" }),
        S([[266, 54], [288, 35], [314, 38], [306, 55], [287, 62]], { tone: "c", fill: "c" }),
        S([[x, 113], [x, 150], [x + 30 * item.bend, 188], [x + 71 * item.bend, 217]], { tone: "a", open: true, bold: true }),
        T(266, 294, item.kind, "c", { tone: "a", bold: true }),
      ],
      readout: [item.evidence],
    };
  },
});
