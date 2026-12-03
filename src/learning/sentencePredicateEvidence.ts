import type { GuideSection, WorkedExample } from "./guides/types";
import { v, type FigureDef } from "./sectionFigures/figureKit";
import { flowEls, type FlowNode } from "./sectionFigures/historyFigures061TytKit";

export const fullPredicateTitle = "Uzun yüklemi bütün olarak ayır";
export const fullPredicateExampleTitle = "Aynı yükleme açık özne eklenince";

const predicateLines = ["koridorun bir ucundan", "öbür ucuna yayılan", "ince bir yankıydı"];
const predicate = predicateLines.join(" ");
const sentences = [
  { label: "Yazılı özne yok", subject: null, full: "Koridorun bir ucundan öbür ucuna yayılan ince bir yankıydı." },
  { label: "Açık özne var", subject: "Bu", full: `Bu, ${predicate}.` },
] as const;

export const fullPredicateFigure: FigureDef = {
  caption: "İkinci cümleye geç. Yeni eklenen özneyi ve yüklemin aynı kalan sınırlarını karşılaştır.",
  alt: "İlk adımda bütün söz bir yüklem kutusundadır. İkinci adımda önce Bu öznesi, ardından aynı uzun yüklem gösterilir.",
  source: {
    label: "2026 TYT Türkçe · 10. soru",
    url: "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=6",
  },
  steps: sentences.map(({ label }) => label),
  draw: (_value, step) => {
    const { subject, full } = sentences[step] ?? sentences[0];
    const predicateNode: FlowNode = { c: v(0, 0), w: 7.1, s: [...predicateLines, "Yüklem"].join(" · "), tone: "b" };
    const subjectNode: FlowNode = { c: v(0, 3.4), w: 7.1, s: "Bu · Özne", tone: "c" };
    const order = subject ? "Özne → yüklem" : "Yüklem";
    return {
      els: flowEls(subject ? [subjectNode, predicateNode] : [predicateNode], subject ? [{ a: 0, b: 1 }] : []),
      readout: [full, `Yazılan ögelerin sırası ${order}.`, "Yayılan sözü yüklemin içindeki yankıyı niteler."],
    };
  },
};

const example: WorkedExample = {
  title: fullPredicateExampleTitle,
  prompt: `İki cümledeki yazılı ögeleri karşılaştır. “${sentences[0].full}” ve “${sentences[1].full}”`,
  strategy: "Önce tam yüklemi işaretle. Sonra bu grubun dışında ayrı bir özne sözcüğü bulunup bulunmadığına bak.",
  steps: [
    { label: "Yüklemi bütünüyle bul", explanation: "İlk cümlede ad soylu yargı, yankıydı ile çekimlenir. Yankıyı niteleyen sözler, yüklem öbeğinin içinde kalır.", figureTitle: fullPredicateTitle },
    { label: "Özneyi ve dizilişi karşılaştır", explanation: "İkinci cümle Bu sözcüğüyle başlıyor. Bu, açık öznedir. Sonraki ad öbeğinin sınırları ilk cümledekiyle aynıdır.", figureTitle: fullPredicateTitle },
  ],
  answer: "Birinci cümlede görünür öge yüklem. İkinci cümlede görünür sıra özne ve yüklem.",
  check: "Yayılan sözü hangi adı niteliyor? İki cümlede de yankı.",
  pitfall: "Yankıydı önündeki niteleyicileri birer ayrı cümle ögesi saymak.",
};

export const fullPredicateSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: fullPredicateTitle,
  figureTitle: fullPredicateTitle,
  paragraphs: [
    "İsim cümlesinde yargının çekimlendiği sözcüğü bul. Onu tamamlayan ve niteleyen sözcükleri aynı öbek içinde izle. Bu öbek, cümlede tek bir yüklem görevi üstlenebilir.",
    "İlk örnekte yayılan bir sıfat-fiildir ve yankıyı niteler. Öge sırası belirlenirken söz diziminde açıkça yazılan gruplar sayılır. İkinci örnekte özne olarak yazılan Bu eklenir.",
  ],
  summary: "Tam yüklemi koru. Yüklem öbeğinin dışındaki yazılı özneyi, öge sırasına ayrı ekle.",
  appendSection: true,
  table: {
    layout: "table",
    headers: ["Örnek", "Yazılı özne", "Yazılı öge sırası"],
    rows: sentences.map(({ full, subject }) => [full, subject ?? "Yok", subject ? "Özne → yüklem" : "Yüklem"]),
  },
  examples: [example],
};
