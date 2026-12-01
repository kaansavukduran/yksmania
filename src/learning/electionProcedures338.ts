import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const electionProceduresTitle = "1946 ve 1950 seçimlerinde iki ayrı aşama";

// TTKB 2026, physical page 107, İnk. 6.1(a–b). MEB OGM Çalışma Defteri 7 and
// the TBMM parliamentary album supply the procedure and dates respectively.
export const electionProcedures = [
  { year: "1946", date: "21 Temmuz 1946", vote: "Açık", count: "Gizli", law: "4918", outcome: "CHP çoğunluğu korudu." },
  { year: "1950", date: "14 Mayıs 1950", vote: "Gizli", count: "Açık", law: "5545", outcome: "DP çoğunluğu kazandı ve iktidar değişti." },
] as const;

export const electionProceduresFigure: FigureDef = {
  caption: "Sütunlar oy vermenin, satırlar sayımın nasıl yapıldığını gösterir. Yılı değiştir ve aynı iki soruyu sor. Seçmenin tercihi görülebiliyor mu? Oylar sayılırken süreç izlenebiliyor mu?",
  alt: "İki sütun ve iki satırdan oluşan seçim çizelgesi. Sütunlar açık ya da gizli oyu, satırlar açık ya da gizli sayımı gösteriyor. Seçilen yılın hücresi belirginleşiyor.",
  steps: electionProcedures.map(({ year }) => year),
  draw: (_value, step) => {
    const selected = electionProcedures[step];
    return {
      els: [
        txt(v(5.8, 5.7), "Oy verme", "c", { bold: true }),
        txt(v(3.7, 4.75), "Açık", "c", { small: true }),
        txt(v(7.9, 4.75), "Gizli", "c", { small: true }),
        txt(v(0.35, 5.15), "Sayım", "c", { small: true, bold: true }),
        txt(v(0.35, 3.1), "Açık", "c", { small: true }),
        txt(v(0.35, 1.05), "Gizli", "c", { small: true }),
        poly([v(1.6, 0), v(10, 0), v(10, 4.2), v(1.6, 4.2)], { tone: "ink" }),
        seg(v(5.8, 0), v(5.8, 4.2), { tone: "ink" }),
        seg(v(1.6, 2.1), v(10, 2.1), { tone: "ink" }),
        ...electionProcedures.flatMap((event) => {
          const x = event.vote === "Açık" ? 3.7 : 7.9;
          const y = event.count === "Açık" ? 3.15 : 1.05;
          const tone = event === selected ? "a" : "muted";
          return [
            poly([v(x - 1.75, y - 0.68), v(x + 1.75, y - 0.68), v(x + 1.75, y + 0.68), v(x - 1.75, y + 0.68)], { tone, fill: tone, thin: true }),
            txt(v(x, y), event.year, "c", { tone, bold: event === selected }),
          ];
        }),
        txt(v(-0.65, -0.6), "", "c"),
        txt(v(10.35, 6.2), "", "c"),
      ],
      readout: [`${selected.date}. Oy verme: ${selected.vote.toLocaleLowerCase("tr-TR")}. Sayım: ${selected.count.toLocaleLowerCase("tr-TR")}. ${selected.outcome}`],
    };
  },
};

const electionTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Tarih", "Oy verme", "Sayım", "Kanun", "Seçim sonucu"],
  rows: electionProcedures.map(({ date, vote, count, law, outcome }) => [date, vote, count, law, outcome]),
};

const procedureExample: WorkedExample = {
  title: "Oy vermeyi ve sayımı ayrı ayrı karşılaştır",
  prompt: "Bir seçimde seçmen oyunu kimse görmeden verir. Oylar daha sonra başkalarının izleyebildiği biçimde sayılır. Bu iki özellik 1946 veya 1950 seçimlerinden hangisine uyar?",
  strategy: "Kimin oy verdiğini değil, tercihin ve sayımın görülüp görülemediğini ayrı oku.",
  steps: [
    { label: "Oy vermeyi oku", explanation: "Seçmenin tercihini başkaları görmüyor. Bu, gizli oy demektir." },
    { label: "Sayımı oku", explanation: "Başkaları toplamın nasıl çıkarıldığını izleyebiliyor. Bu, açık sayım demektir." },
    { label: "İki koşulu aynı hücrede bul", explanation: "Gizli oy sütunu ile açık sayım satırı 1950’de birleşir.", figureTitle: electionProceduresTitle },
  ],
  answer: "14 Mayıs 1950 milletvekili genel seçimi.",
  check: "1946’da iki özellik tersidir. Oy verme açık, sayım gizlidir.",
  pitfall: "Gizli oy denince sayımın da gizli olduğunu varsayma.",
};

export const electionProceduresSupplement = {
  title: electionProceduresTitle,
  figureTitle: electionProceduresTitle,
  paragraphs: [
    "II. Dünya Savaşı sonrasında farklı siyasi partiler seçim rekabetine katıldı. 1946’da kurulan Demokrat Parti (DP), aynı yıl yapılan seçime katıldı. 1946’da seçmenler milletvekili seçimi için doğrudan oy verdi. Seçim tek dereceliydi ve CHP çoğunluğu korudu.",
    "Bir seçimin tek dereceli olması, seçmenin aracı bir seçici yerine milletvekili seçimi için doğrudan oy vermesidir. Bu özellik, tercihin ne ölçüde gizli tutulduğundan ve sayımın nasıl izlendiğinden ayrıdır. 1950’de tek dereceli seçim korundu. Yeni kanun gizli oy ve açık sayım esasını getirdi. Seçimden sonra TBMM’de çoğunluk DP’ye geçti ve iktidar seçim yoluyla değişti.",
  ],
  summary: "1946 ve 1950 seçimleri tek dereceliydi. 1946’da oy açık, sayım gizliydi. 1950’de gizli oy ve açık sayım uygulandı, iktidar seçim yoluyla değişti.",
  appendSection: true as const,
  table: electionTable,
  examples: [procedureExample],
};
