import type { GuideSection, WorkedExample } from "./guides/types";
import { node } from "./sectionFigures/historyFigures059Kit";
import { txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const ottomanConditionsTitle = "Bir kaydı değiştirince yorum nasıl değişir?";
export const ottomanConditionsSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=2";

const conditions = [
  {
    title: "Birliğin geliri",
    diagramLabel: "Gelir",
    labels: ["Merkezden ulufe", "Dirlik geliri ve cebelü", "Tımarlı sipahi"],
    before: "Merkez hazinesinden ulufe alan bir piyade birliği kaydı.",
    changed: "Taşrada kayıtlı dirlik geliri kullanan ve cebelü yetiştiren atlı görevli kaydı.",
    result: "İkinci kayıt tımarlı sipahiyi destekler. İlk kayıtta merkez ve piyade bilgisi tek başına belirli bir Kapıkulu ocağını kesinleştirmez.",
  },
  {
    title: "Askerin seçildiği grup",
    diagramLabel: "Asker kaynağı",
    labels: ["Savaş esirleri", "Belirli tebaa aileleri", "Devşirme"],
    before: "Savaş esirleri içinden beşte bir esasına göre ayrılan insan kaynağı.",
    changed: "Osmanlı tebaasındaki belirli Hristiyan ailelerden devşirme kurallarına göre seçim.",
    result: "İlk kayıt pençik, değişen kayıt devşirme için ayırıcı kanıt verir.",
  },
  {
    title: "Toprak üzerindeki hak",
    diagramLabel: "Toprak hakkı",
    labels: ["Hizmete bağlı gelir", "Kalıtsal özel mülkiyet", "Yetki biçimi değişir"],
    before: "Belirli gelirlerin bir görevin yerine getirilmesi karşılığında tahsisi.",
    changed: "Varsayımda hizmete bağlı tahsisin yerini satılabilen ve miras kalan özel mülkiyet alıyor.",
    result: "Bu durumda tımarın gelirle hizmeti birbirine bağlayan mekanizması kaybolur. Merkezin başka araçlarla denetim kurup kurmadığı için ayrı kanıt gerekir.",
  },
  {
    title: "Yerleşim kaydı",
    diagramLabel: "Yerleşim",
    labels: ["Konargöçer haneler", "Yerleşim ve vergi kaydı", "İskân kanıtı"],
    before: "Konargöçer grupların bölgede bulunduğunu bildiren kayıt.",
    changed: "Devletçe belirli yere yerleştirilen haneleri ve vergi yükümlülüklerini gösteren kayıt.",
    result: "Yerleşim ve vergi kaydı düzenli iskân yorumunu destekler. Tek uygulamadan bütün bölgenin aynı statüde olduğu çıkarılamaz.",
  },
];

export const ottomanConditionsFigure: FigureDef = {
  caption: "Bir kayıt seç. Üstten alta ilk bilgiyi, değişen koşulu ve bunun desteklediği yorumu oku.",
  alt: "Seçilebilir dört kayıt gelir, asker kaynağı, toprak hakkı ve yerleşimi karşılaştırır. Her kayıtta ilk bilgi, değişen koşul ve yorum üç kutuda gösterilir.",
  source: { label: "OGM Tarih 10 · Gelir, reaya ve personel kaynağı", url: ottomanConditionsSource },
  picks: conditions.map(({ title, before, changed, result }) => ({ label: title, title, detail: [before, changed, result] })),
  draw: (_value, _step, pick = -1) => {
    const item = conditions[pick] ?? conditions[0];
    return {
      els: [
        ...conditions.flatMap(({ diagramLabel }, index) => node(
          v(2.3 + (index % 2) * 4, 6.9 - Math.floor(index / 2) * 1.1),
          3.65, 0.85, diagramLabel, "muted", { pick: index, on: pick === index, small: false },
        )),
        ...node(v(4.3, 4.2), 7.2, 0.9, item.labels[0], "c", { small: false }),
        vec(v(4.3, 3.6), v(4.3, 3.08), { thin: true }),
        ...node(v(4.3, 2.5), 7.2, 0.9, item.labels[1], "b", { small: false }),
        vec(v(4.3, 1.9), v(4.3, 1.38), { thin: true }),
        ...node(v(4.3, 0.8), 7.2, 0.9, item.labels[2], "a", { small: false }),
        txt(v(0, 7.65), " ", "c"), txt(v(8.6, 0), " ", "c"),
      ],
      readout: pick < 0 ? [item.before, item.changed, item.result] : undefined,
    };
  },
};

export const ottomanConditionsExample: WorkedExample = {
  title: "Aynı ödeme bilgisi hangi sonuçlara yeter?",
  prompt: "Bir ilk kayıtta yalnız merkezden ulufe alan bir piyade birliği var. İkinci kayıtta bu bilgi, taşrada dirlik geliriyle cebelü hazırlayan atlı görevli olarak değişiyor. Hangi sonuç daha kesinleşir?",
  strategy: "Her kayıttaki ödeme, bağlılık ve görevin ne kadar ayırt edici olduğunu sırayla denetle.",
  steps: [
    { label: "İlk kaydın sınırı", explanation: "Ulufe merkezden ödemedir. Piyade olması birden fazla Kapıkulu ocağıyla uyumlu olabileceği için tek başına Yeniçeri Ocağını kesinleştirmez.", figureTitle: ottomanConditionsTitle },
    { label: "İkinci kaydın ayırıcı bilgisi", explanation: "Taşra, dirlik geliri ve cebelü hazırlama birlikte tımarlı sipahiyi destekler." },
    { label: "Kanıt değişimini açıkla", explanation: "İkinci kayıtta yalnız piyade yerine atlı yazmıyor. Gelir kaynağı ve hizmet yükümlülüğü de değişiyor." },
  ],
  answer: "İkinci kayıtta tımarlı sipahi yorumu daha güçlüdür. İlk kayıtta kesin bir ocak adı verilemez.",
  check: "İkinci kayıttan dirlik ve cebelüyü silersen atlı sözcüğü aynı sonucu verir mi?",
  pitfall: "İlk kayıtta merkezden ödeme ve piyade olma bilgisinden kesin ocak adı çıkarmak.",
};

export const ottomanConditionsSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: ottomanConditionsTitle,
  figureTitle: ottomanConditionsTitle,
  paragraphs: [
    "Bir tarih karşılaştırmasında önce ilk kaydı belirle, sonra yalnız hangi koşulun değiştiğini işaretle. Yeni yorumun hangi veriye dayandığını ve hangi sonuç için daha fazla kanıt gerektiğini açıkça yaz.",
  ],
  summary: "Gelir, kişi kaynağı, toprak yetkisi ve yerleşim kaydı farklı yorumlar için kanıt verir. Bir özelliği değiştirince yalnız ilgili çıkarımı yeniden kur.",
  table: {
    headers: ["Değişen bilgi", "İlk kayıt", "Yeni koşul", "Yeni yorum"],
    rows: conditions.map(({ title, before, changed, result }) => [title, before, changed, result]),
    layout: "table",
    rowHeaders: true,
  },
  examples: [ottomanConditionsExample],
};
