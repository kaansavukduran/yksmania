import type { GuideSection } from "./guides/types";
import { v, type FigureDef, type Tone } from "./sectionFigures/figureKit";
import { flowEls } from "./sectionFigures/historyFigures061TytKit";

export const intentEvidenceTitle = "Eylem aynıyken niyet kanıtını karşılaştır";
const action = "Sahilde çöp topluyor";
const cases = [
  {
    label: "Yalnız eylem veriliyor",
    evidence: "Amaç belirtilmiyor",
    conclusion: "Niyet hakkında bilgi eksik",
    explanation: "İlk metin eylemi gösterir. Kişinin Allah’ın rızasını mı, insanların övgüsünü mü amaçladığı hakkında bilgi vermez.",
  },
  {
    label: "Amaç cümlesi ekleniyor",
    evidence: "Amaç beyan ediliyor",
    conclusion: "Metinde niyet dayanağı var",
    explanation: "İkinci metinde aynı kişi eylemi Allah’ın rızası için yaptığını söylüyor. Yorumda bu beyanı kullanabilirsin.",
  },
] as const;

export const intentEvidenceTable: NonNullable<GuideSection["table"]> = {
  headers: ["Görülen eylem", "Niyet konusunda verilen", "Metinden çıkarılabilen"],
  rows: cases.map(({ evidence, conclusion }) => [action, evidence, conclusion]),
};

export const intentEvidenceFigure: FigureDef = {
  caption: "İleri ile ikinci metni aç. Üstteki eylem aynıyken amaç ve çıkarım kutularının nasıl değiştiğini izle.",
  alt: "Alt alta üç kutu, eylemden niyet bilgisini ve metinden çıkarımı ayırır. Sahilde çöp toplama iki adımda da sabittir. Yalnız ikinci adımda amaç beyanı eklenir.",
  source: {
    label: "TTKB 2026 · 9.3.4",
    url: "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=55",
  },
  steps: cases.map(({ label }) => label),
  draw: (_value, step) => {
    const { evidence, conclusion, explanation } = cases[step] ?? cases[0];
    const tones: Tone[] = ["b", "a", "c"];
    const nodes = [action, evidence, conclusion].map((label, index) => ({
      c: v(0, 5 - index * 2.4), w: 7.4, h: 1.12, s: label, tone: tones[index],
    }));
    return {
      els: flowEls(nodes, [{ a: 0, b: 1 }, { a: 1, b: 2 }]).map(el =>
        el.k === "text" ? { ...el, small: false } : el,
      ),
      readout: [`${action} → ${evidence} → ${conclusion}`, explanation],
    };
  },
};
