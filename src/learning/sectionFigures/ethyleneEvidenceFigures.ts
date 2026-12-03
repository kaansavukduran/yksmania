import autumn from "../../assets/autumn-leaf-fall-cc-by.webp";
import rose from "../../assets/rose-abscission-ethylene-study-cc-by.webp";
import { autumnLeafFallTitle, autumnPhotoUrl, roseAbscissionTitle, roseStudyUrl } from "../ethyleneEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { A, B, C, L, T, mk } from "./biologyFigures060Kit";

type Photo = {
  figure: Extract<SourceQuestionFigureSpec, { kind: "image" }>;
  url: string;
  credit: string;
  licence: { label: string; url: string };
};

export const ethylenePhotos = new Map<string, Photo>([
  [autumnLeafFallTitle, {
    figure: {
      kind: "image", src: autumn, title: autumnLeafFallTitle, width: 638, height: 850,
      assetSHA256: "60a41305a68619636c5c9a0d9e4a27a846db5b4e33279e648c9b06e1d981132e",
      alt: "Parktaki ağaçlarda yeşil ve sarı yapraklar var. Yürüyüş yolunun iki kenarında ve yol üzerinde yere dökülmüş sarı yapraklar görülüyor.",
    },
    url: autumnPhotoUrl, credit: "Nenad Stojkovic · Wikimedia Commons · 638 × 850 WebP",
    licence: { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
  }],
  [roseAbscissionTitle, {
    figure: {
      kind: "image", src: rose, title: roseAbscissionTitle, width: 1122, height: 405,
      assetSHA256: "aa694208f17e7eecdc7251b2f4247f243e490335aab464499f6ea9612a17cbee",
      alt: "Dört gül grubunun 0 saat, 8 saat ve 1–14. gün fotoğrafları. Satırlar MOCK, STS, ETH, STS+ETH. ETH satırında taç yapraklar MOCK satırından önce kayboluyor. STS satırında çiçek yerinde kuruyor. Sağ altta 10 cm ölçek.",
    },
    url: roseStudyUrl, credit: "Han, Zhang, Wang, Zhang, Qin ve Pei · Plants, 2024 · Şekil 1A, kırpılmış WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
]);

const gasPoints = [[167, 166], [215, 160], [272, 163], [327, 168], [368, 140], [188, 119], [302, 118], [269, 130]];
export const ethyleneVentilationFigure = mk({
  h: 245,
  steps: ["Kapalı kap", "Hava değişimi"],
  alt: "Aynı meyve iki adımda kap içinde gösterilir. Kapalı durumda gaz kap içinde birikir. Açık durumda hava çıkış oku görülür ve kap içindeki gaz daha seyrektir.",
  caption: "Etilen üretimi aynı kalırken havalandırmanın gösterildiği nitel şema. Simgeler ölçüm değildir, çizim ölçekli değildir.",
  draw: (_value, step) => {
    const ventilated = step === 1;
    return {
      els: [
        T(256, 45, ventilated ? "Hava değişimi" : "Kapalı kap", "c", { bold: true }),
        L(124, 90, 124, 223), L(124, 223, 399, 223), L(399, 223, 399, 90),
        L(124, 90, ventilated ? 332 : 399, 90),
        ...B(236, 204, "Meyve", { tone: "c", fill: "c" }),
        ...gasPoints.slice(0, ventilated ? 3 : gasPoints.length).map(([x, y]) => C(x, y, 6, { tone: "warn", fill: "warn" })),
        ...(ventilated ? [A(364, 123, 427, 62, "a", { bold: true })] : []),
      ],
      readout: [ventilated
        ? "Kap içindeki hava dışarıyla değişir. Meyve hâlâ etilen üretebilir ama gazın bir bölümü uzaklaşır."
        : "Meyvenin ürettiği etilen kaptan kolayca çıkamaz. Üretim hızı aynı kalsa bile zamanla kapta birikebilir."],
    };
  },
});
