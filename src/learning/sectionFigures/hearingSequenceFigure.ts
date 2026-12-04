import { chain, mk } from "./biologyFigures060Kit";
import { cochlearSectionFigure } from "./cochlearSectionFigure";
import { earOverviewFigure } from "./earOverviewFigure";
import type { FigureDef } from "./figureKit";

const auditoryRelay = mk({
  caption: "İşitmenin sinirsel aktarım zinciri. Çizim ana durakları gösterir.",
  alt: "Yukarıdan aşağı işitme siniri, beyin sapı, talamus ve işitme korteksi.",
  h: 290,
  draw: () => ({
    els: chain(["İşitme siniri", "Beyin sapı", "Talamus", "İşitme korteksi"].map(label => ({ label, tone: "b", fill: "b" })), { cx: 266, w: 230, y0: 23, gap: 23 }).els,
    readout: [],
  }),
});

const sequence = [
  { title: "Hava", detail: "Kepçe ses dalgasını dış kulak yoluna yöneltir. Bu aşamada titreşim havada ilerler.", figure: earOverviewFigure, step: 0, label: "Dış kulak yolu" },
  { title: "Kulak zarı", detail: "Havadaki basınç değişimi kulak zarını titreştirir.", figure: earOverviewFigure, step: 0, label: "Kulak zarı" },
  { title: "Kemikçikler", detail: "Çekiç, örs ve üzengi titreşimi orta kulakta iletir. Mekanik düzenek iç kulağa basınç aktarımına yardım eder.", figure: earOverviewFigure, step: 0, label: "Kemikçikler" },
  { title: "Oval pencere ve sıvı", detail: "Üzengi oval pencereye hareket aktarır. Kokleanın perilenfindeki basınç değişimini yuvarlak pencerenin hareketi karşılar.", figure: earOverviewFigure, step: 0, label: "Oval pencere" },
  { title: "Temel zar", detail: "Kokleadaki basınç farkı temel zarı hareket ettirir. Korti organı bu zarın üzerindedir.", figure: cochlearSectionFigure, step: 0 },
  { title: "Tüylü hücreler", detail: "Göreli hareketle tüylü hücrenin uzantıları eğilir. Hücrede dereceli elektriksel yanıt oluşur.", figure: cochlearSectionFigure, step: 2 },
  { title: "İşitme siniri", detail: "Tüylü hücrenin kimyasal iletisi duyu nöronuna aktarılır. Aksiyon potansiyeli duyu nöronunun işitme siniri lifinde taşınır.", figure: cochlearSectionFigure, step: 2 },
  { title: "İşitme korteksi", detail: "Sinyal, beyin sapındaki duraklardan ve talamusun işitme bağlantısından geçerek işitme korteksine ulaşır.", figure: auditoryRelay, step: 0 },
] as const;

export const hearingSequenceFigure: FigureDef = {
  caption: "İşitme sırasını sekiz adımda izle. Havadaki ses, mekanik titreşim ve sinirsel sinyal farklı aşamalardır.",
  alt: "Adımlarda kulak kesiti, koklea ve Korti organı yakın görünümü, ardından sinirsel aktarım şeması gösterilir.",
  maxHeight: 480,
  steps: sequence.map(({ title }) => title),
  draw: (value, step) => {
    const stage = sequence[step];
    const label = "label" in stage ? stage.label : undefined;
    const pick = stage.figure.picks?.findIndex(item => item.label === label) ?? -1;
    const scene = stage.figure.draw(value, stage.step, pick);
    const els = scene.els.map(element => element.k === "text" && element.pick !== undefined
      ? { ...element, pick: undefined }
      : element);
    return { ...scene, els, readout: [`${step + 1}. ${stage.title}`, stage.detail] };
  },
};
