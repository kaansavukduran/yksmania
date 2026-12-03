import maize from "../../assets/maize-gibberellin-study-cc-by.webp";
import { cytokininBudTitle, gibberellinStudyUrl, maizeGibberellinTitle } from "../plantHormoneEvidence";
import { axillaryBudTitle } from "../stemBudEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { stemBudPhotos } from "./stemBudPhotos";

const maizePhoto: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", src: maize, title: maizeGibberellinTitle, width: 622, height: 321,
  assetSHA256: "374e41fbb3081dd3d5a50c763543f80408fc00f776ae021e7d7d58c137e961ae",
  alt: "Soldan sağa dört mısır grubu: CK kontrolü, PP333 verilen grup, 20 mg/L GA₃ ve 50 mg/L GA₃. Kontrolün fideleri PP333 grubundakilerden daha uzun görünüyor. İki GA₃ grubunda daha uzun fideler var. Sağ alttaki sarı ölçek 5 cm.",
};

export const plantHormonePhotos = new Map([
  [maizePhoto.title, {
    figure: maizePhoto, url: gibberellinStudyUrl,
    credit: "Leng, Li, Mu, Yan, Yao, Kong, Ma, Zhang ve Liu · Curr. Issues Mol. Biol., 2023 · Şekil 4A, kırpılmış WebP",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  }],
]);

const bud = stemBudPhotos.get(axillaryBudTitle);
if (bud) plantHormonePhotos.set(cytokininBudTitle, { ...bud, figure: { ...bud.figure, title: cytokininBudTitle } });
