import dionaea from "../../assets/dionaea-closing-cc-by-sa.webp";
import mimosa from "../../assets/mimosa-folding-cc-by.webp";
import closed from "../../assets/tulip-closed-cc0.webp";
import open from "../../assets/tulip-open-cc-by-sa.webp";
import { flytrapObservationTitle, mimosaObservationTitle, tulipClosedTitle, tulipOpenTitle, tulipTemperatureStages } from "../nastiObservationEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { L, S, T, mk } from "./biologyFigures060Kit";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

const bySa = { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" };

export const nastiObservationPhotos = new Map<string, Photo>([
  [tulipClosedTitle, {
    figure: {
      kind: "image", src: closed, title: tulipClosedTitle, width: 720, height: 480,
      assetSHA256: "78ff45da7d778c806e9fd0eb5c11889379cef5fe501e9b852f34be9d1ee75891",
      alt: "Sarı lalelerin çiçek örtüleri yukarı doğru dik ve açıklıkları dar. Çiçek merkezleri bu açıdan görünmüyor.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Yellow_tulips_in_close-up_(Unsplash).jpg",
    credit: "Mari Helin-Tuominen · Wikimedia Commons · 720 px WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  }],
  [tulipOpenTitle, {
    figure: {
      kind: "image", src: open, title: tulipOpenTitle, width: 720, height: 720,
      assetSHA256: "5212a4bd289a2c16de4b0ff6c4ac0ea5e4374b3e9a2a52311b06f811f9ac069e",
      alt: "Üstten görülen açık sarı lalenin merkezinde açık renk dişi organ ve çevresinde altı koyu başçık var.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Tulip-inside-yellow.jpg",
    credit: "Arz · Wikimedia Commons · 720 px WebP", licence: bySa,
  }],
  [mimosaObservationTitle, {
    figure: {
      kind: "image", src: mimosa, title: mimosaObservationTitle, width: 640, height: 960,
      assetSHA256: "3eb376d8da57c2479a1380cfcff7c665477dcfd2c063313a16e6e8deaeafedf3",
      alt: "Üstte küstüm otunun orta bölümünde açık yeşil yaprakçıklar. Altta bir parmağın yanında temas edilen yaprakçıklar birbirine yaklaşmış.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Mimosa_pudica_leaves_folding_when_touched_2.ogv",
    credit: "Brandizzi · Wikimedia Commons · videonun 0,2. ve 3,4. saniyelerinden iki kare, birleştirilmiş WebP",
    licence: { label: "CC BY 2.5", url: "https://creativecommons.org/licenses/by/2.5/" },
  }],
  [flytrapObservationTitle, {
    figure: {
      kind: "image", src: dionaea, title: flytrapObservationTitle, width: 480, height: 720,
      assetSHA256: "a0a4ea8f4a52ec91be5a5693829e23c555d62dc662aeb7056e4829ce1f355436",
      alt: "Üstte böcekkapanın iki kırmızımsı yaprak yanı açık. Altta aynı kapanın yanları birbirine kavuşmuş ve kenardaki ince çıkıntılar iç içe geçmiş.",
    },
    url: "https://commons.wikimedia.org/wiki/File:Dionaea_muscipula_closing_trap_animation.gif",
    credit: "Mnolf · Wikimedia Commons · dizinin birinci ve dördüncü karesi, birleştirilmiş WebP", licence: bySa,
  }],
]);

export const tulipThermonastyFigure = mk({
  h: 278,
  steps: tulipTemperatureStages.map(stage => stage.label),
  alt: "Aynı lalenin karanlıktaki üç sıcaklık adımı. İlk 5 °C’de çiçek örtüsü dar, 20 °C’de açık ve yeniden 5 °C’de tekrar dar.",
  caption: "Azad ve arkadaşlarının karanlıkta lale deneyinin ölçekli olmayan çizimi. Gösterilen açıklık ve adım süreleri sayısal ölçüm değildir.",
  draw: (_value, step) => {
    const stage = tulipTemperatureStages[step];
    const width = stage.open ? 80 : 29;
    const top = stage.open ? 116 : 88;
    const plants = [
      L(266, 190, 266, 241, { tone: "c", bold: true }),
      S([[266, 201], [291, 183], [317, 187], [294, 203]], { tone: "c", fill: "c" }),
      ...[-1, 1].map(side => S([
        [266, 190], [266 + side * width * 0.74, 171], [266 + side * width, 140],
        [266 + side * (width + 10), top], [266 + side * 7, top + 28], [266, 179],
      ], { tone: "warn", fill: "warn", bold: true })),
    ];
    return {
      els: [T(266, 41, "Karanlık ortam", "c", { tone: "muted" }), ...plants, T(266, 257, stage.label, "c", { bold: true })],
      readout: [stage.readout],
    };
  },
});
