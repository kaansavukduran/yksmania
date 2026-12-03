import neriumPit from "../../assets/nerium-stomatal-pit-cc0.webp";
import { stomaClosureSteps, sunkenPoreTitle } from "../stomaClosureEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { A, L, T, mk } from "./biologyFigures060Kit";
import { guardCellPair } from "./stomaFormFigure";

export const stomaClosureFigure = mk({
  caption: "Kapanma modeli, açık gözenekten kapalı duruma geçişi dört adımda gösterir.",
  alt: "İki bekçi hücresinin arasındaki boşluk önce geniştir. İyon ve su okları hücrelerden dışarı doğru çizilir. Son durumda bekçi hücrelerinin iç çeperleri ortada birbirine yaklaşır.",
  h: 316,
  steps: stomaClosureSteps.map(({ title }) => title),
  draw: (_v, step) => {
    const current = stomaClosureSteps[step];
    const els = guardCellPair(current.opening, false);
    if (step === 1 || step === 2) {
      const ion = step === 1;
      const y = ion ? 150 : 198;
      const tone = ion ? "warn" : "b";
      els.push(A(267, y, 339, y, tone, { dash: !ion, bold: true }));
      els.push(T(352, y, ion ? "İyon çıkışı" : "Su çıkışı", "e", { tone, bold: true }));
    } else {
      els.push(L(167, 247, 167, 280, { tone: "muted", thin: true }));
      els.push(T(167, 299, step === 0 ? "Açık gözenek" : "Kapalı gözenek", "c", { tone: "b", bold: true }));
    }
    return { els, readout: [current.detail] };
  },
});

const observedPit: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: sunkenPoreTitle, src: neriumPit, width: 1200, height: 676,
  assetSHA256: "c69467cd4d9cbecbfc2d840d27b6cf0915c5e93b24c7649e683298af6ee75efa",
  alt: "Zakkum yaprağının 400 kat büyütülmüş enine kesiti. Açık renkli bir boşluk alt yüzeyden dokuya doğru giriyor. Boşluğu çevreleyen mavi hücrelerin iç tarafına ince tüyler uzanıyor.",
};

export const sunkenPorePhoto = {
  figure: observedPit,
  url: "https://commons.wikimedia.org/wiki/File:Angiosperm_Leaf_Stomatal_Pits_in_Nerium_(24010130808).jpg",
  credit: "Berkshire Community College Bioscience Image Library · Wikimedia Commons · 1200 px WebP",
  licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
};
