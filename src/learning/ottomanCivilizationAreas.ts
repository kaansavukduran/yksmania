import type { GuideSection } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig, type Card } from "./sectionFigures/historyFigures059Kit";

export const ottomanCivilizationOverviewTitle = "Medeniyet bir eser listesi değildir";
export const ottomanCivilizationOverviewSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/1cjgg2wctnl.pdf";

const areas = [
  {
    name: "İdare", tag: "Seyfiye · Kalemiye · İlmiye", tone: "b",
    question: "Devletin hangi işi yürütülüyor?",
    what: "Seyfiye askerî ve idari yetkilerle, kalemiye yazışma ve maliye ile, ilmiye hukuk ve eğitimle öne çıkar.",
  },
  {
    name: "Bilgi", tag: "Medrese · Tekke · Kütüphane", tone: "c",
    question: "Bilgi nerede üretiliyor ve nasıl yayılıyor?",
    what: "Medrese düzenli öğretim verir. Tekke sohbet ve tasavvufi eğitimle halka ulaşır. Kütüphane yazılı kaynakları saklar ve erişime açar.",
  },
  {
    name: "Toplum", tag: "Ahilik · Vakıf · Reaya", tone: "a",
    question: "Üretim ve dayanışma nasıl örgütleniyor?",
    what: "Ahilik meslek eğitimi ve dayanışmayla ilgilidir. Vakıf geliri bir hizmete ayırır. Reaya üretim ve vergiyle şehir ve kır düzenine katılır.",
  },
  {
    name: "Kültür", tag: "Sözlü · Kitabî · Zanaat", tone: "warn",
    question: "Bir anlatı, belge veya ustalık nasıl aktarılıyor?",
    what: "Şiir ve sohbet sözle, risale veya berat yazıyla, çini ve dokuma usta eliyle aktarılır. Aynı şehirde bu yollar birlikte işler.",
  },
] satisfies (Card & { question: string })[];

export const ottomanCivilizationOverviewFigure: FigureDef = {
  ...boardFig(
    areas,
    2,
    "Bir alan seç. Osmanlı şehrinde hangi işi anlamana yardım ettiğini oku.",
    "Dört seçilebilir kutu. İdarede seyfiye, kalemiye ve ilmiye. Bilgide medrese, tekke ve kütüphane. Toplumda ahilik, vakıf ve reaya. Kültürde sözlü, kitabî aktarım ve zanaat.",
    "Bir medrese bilgi alanında çalışır. Giderlerinin bir vakıftan karşılanması onu toplumsal dayanışmaya da bağlar.",
    5.4,
  ),
  source: { label: "OGM Tarih 10 · Dördüncü ünite özeti", url: ottomanCivilizationOverviewSource },
  picks: areas.map(({ name, question, what }) => ({ label: name, title: name, detail: [question, what] })),
};

export const ottomanCivilizationOverviewSection: GuideSection & { summary: string } = {
  title: ottomanCivilizationOverviewTitle,
  figureTitle: ottomanCivilizationOverviewTitle,
  paragraphs: [],
  summary: "İdare karar ve kaydı, bilgi öğretim ve aktarımı, toplum üretim ve dayanışmayı, kültür anlatı ve zanaatı anlamaya yardım eder.",
  table: {
    headers: ["Alan", "İlk soru", "Örnekler"],
    rows: areas.map(({ name, question, tag }) => [name, question, tag.replaceAll(" · ", ", ")]),
    rowHeaders: true,
    layout: "table",
  },
};
