import { countNuclei, freeLines, measuredStanza, poetryLessonId } from "../poetryRhythm";
import { seg, txt, v, type El, type FigureDef } from "./figureKit";

const compareVerse: FigureDef = {
  caption: "Her kısa çizgi bir hece. Aynı hizadan başlayan dizelerin uzunluklarını karşılaştır.",
  alt: "Yukarıdan aşağı her satır bir dizeyi gösterir. Sözcük sınırlarında hece çizgileri arasında boşluk bırakılmıştır. Dize metinleri ve hece sayıları çizimin altında okunur.",
  source: { label: "OGM Materyal · Ahenk Unsurları, s. 1", url: "https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/qed5epchmrd.pdf" },
  steps: ["Yedi heceli dörtlük", "Serbest dizeler"],
  draw: (_, step) => {
    const lines = step === 0 ? measuredStanza.map((line) => line.words) : freeLines.map((line) => line.split(" "));
    const els: El[] = [];
    const readout = lines.map((words, i) => {
      let cursor = 0;
      const y = -i * 2;
      els.push(txt(v(-1.4, y), String(i + 1)));
      for (const word of words) {
        const count = countNuclei(word);
        for (let j = 0; j < count; j++) {
          els.push(seg(v(cursor + 0.1, y - 0.35), v(cursor + 0.1, y + 0.35), { tone: "a" }));
          cursor += 1;
        }
        cursor += 0.2;
      }
      return `${i + 1}. ${words.join(" ")} · ${countNuclei(words.join(" "))} hece.`;
    });
    return { els, readout };
  },
};

export const poetryMeasureFigures = { [poetryLessonId]: { "Serbest şiirde ritim": compareVerse } };
