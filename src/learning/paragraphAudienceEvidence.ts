import type { GuideSection, WorkedExample } from "./guides/types";
import { v, type FigureDef } from "./sectionFigures/figureKit";
import { flowEls } from "./sectionFigures/historyFigures061TytKit";

export const paragraphAudienceTitle = "Aynı konuyu farklı okurlara anlatma";
export const paragraphAudienceExampleTitle = "Aynı raf hakkında iki metin";

const topic = "Kitap takas rafı";
const readings = [
  {
    label: "Öğrenci duyurusu",
    audience: "Okul öğrencileri",
    purpose: "Katılıma çağırmak",
    clue: "Okuduğun kitabı getir",
    text: "Okuduğun kitabı perşembe öğle arasında takas rafına getir. Raftan merak ettiğin bir kitabı seç.",
  },
  {
    label: "Görevli yönergesi",
    audience: "Kütüphane görevlileri",
    purpose: "Rafı hazırlatmak",
    clue: "Rafı türlere göre etiketleyin",
    text: "Takas başlamadan önce rafı türlere göre etiketleyin. Teslim edilen kitapları sınıf listesine yazın.",
  },
] as const;

export const paragraphAudienceFigure: FigureDef = {
  caption: "İki kısa metni sırayla seç. Yazara okur ve amaç hakkında kanıt veren sözcükleri bul.",
  alt: "İki metinden biri seçildiğinde, üstte ortak konu ve altta seçilen metnin hedef kitlesi ile amacı ayrı kutularda görünür. Her metin ve kanıtı metin olarak okunabilir.",
  picks: readings.map(({ label }) => ({ label, title: label, detail: [] })),
  draw: (_value, _step, selected) => {
    const reading = readings[selected ?? 0] ?? readings[0];
    return {
      els: flowEls([
        { c: v(0, 4.85), w: 7.1, s: `Konu · ${topic}`, tone: "b" },
        { c: v(0, 2.3), w: 7.1, s: `Hedef kitle · ${reading.audience}`, tone: "c" },
        { c: v(0, -0.25), w: 7.1, s: `Amaç · ${reading.purpose}`, tone: "a" },
      ], []),
      readout: [reading.text, `Metindeki kanıt “${reading.clue}”.`],
    };
  },
};

const example: WorkedExample = {
  title: paragraphAudienceExampleTitle,
  prompt: `Öğrenci duyurusunu ve görevli yönergesini karşılaştır. “${readings[0].text}” “${readings[1].text}”`,
  strategy: "Önce ikisinin hangi olaydan söz ettiğini belirle. Ardından her metnin kimden hangi davranışı istediğini gösteren ifadesini bul.",
  steps: [
    { label: "Ortak konuyu belirle", explanation: "İki metinde de kitapların el değiştirdiği takas rafı var. Konu aynı.", figureTitle: paragraphAudienceTitle },
    { label: "Okur ve amacı kanıtla", explanation: "‘Okuduğun kitabı getir’ öğrenciyi takasa davet eder. ‘Rafı türlere göre etiketleyin’ kütüphane görevlilerine hazırlık işi verir.", figureTitle: paragraphAudienceTitle },
  ],
  answer: "Ortak konu kitap takas rafı. İlk metin öğrencileri takasa çağırıyor. İkinci metin görevlilere hazırlık adımlarını bildiriyor.",
  check: "Her iki amacın yanına kendi metninden bir eylem yaz. Birinde getir ve seç, diğerinde etiketleyin ve yazın.",
  pitfall: "Konu ortak diye metinlerin aynı okura seslendiğini düşünmek.",
};

export const paragraphAudienceSupplement: GuideSection & { summary: string; examples: WorkedExample[]; appendSection: true } = {
  title: paragraphAudienceTitle,
  figureTitle: paragraphAudienceTitle,
  appendSection: true,
  paragraphs: [
    "Konu metinde neyin ele alındığını söyler. Amaç yazanın okura neyi bildirmek veya yaptırmak istediğini anlatır. Hedef kitle, metnin seslendiği okurdur.",
    "Aynı konuda iki metni okurken her metnin eylemlerini ve hitabını ayrı çiz. Ulaştığın okur ve amaç için o metinden bir ifade göster.",
  ],
  summary: "Konu ortaktır. Her metnin okurunu ve amacını, kendi hitabı ve eylemlerinden çıkar.",
  table: {
    layout: "table",
    headers: ["Metin", "Hedef kitle", "Amaç", "Kanıt"],
    rows: readings.map(({ label, audience, purpose, clue }) => [label, audience, purpose, clue]),
  },
  examples: [example],
};
