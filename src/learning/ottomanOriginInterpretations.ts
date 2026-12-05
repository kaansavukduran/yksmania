import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const originInterpretationsTitle = "Kuruluşta olay, belge ve tarihçi yorumu";
export const originInterpretationsSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=54";

const approaches = [
  {
    name: "Paul Wittek",
    label: "Gaza vurgusu",
    detail: "Wittek, gaza anlayışını beyliğin yükselişini açıklayan temel etken olarak öne çıkarır.",
    limit: "Bir kitabede gazi unvanını görmek, o ifadenin kullanıldığını gösterir. Bütün seferlerin hangi nedenle yapıldığını anlamak için başka belgeler de gerekir.",
  },
  {
    name: "Mehmet Fuad Köprülü",
    label: "Anadolu’da kurumlar",
    detail: "Köprülü, kuruluşu Anadolu’nun Türk-İslam birikimi içinde ele alır. Uç bölgesini, siyasi şartları ve toplumsal grupları birlikte değerlendirir.",
    limit: "Bir vakıf kaydı bir kurumun işleyişini gösterebilir. Beyliğin bütün büyümesini açıklamak için coğrafya, toplumsal yapı ve diğer siyasi ilişkiler de incelenir.",
  },
  {
    name: "Halil İnalcık",
    label: "Uç toplumu ve göç",
    detail: "İnalcık gaza anlayışına yer verir. Türkmen göçlerini, nüfus hareketini ve uç toplumundaki değişimleri de hesaba katar.",
    limit: "Göç kaydı bir nüfus hareketini gösterir. Bu hareketin siyasi sonuca hangi yoldan bağlandığı ayrıca sorulur.",
  },
] as const;

export const originInterpretationsSection: GuideSection & { summary: string } = {
  title: originInterpretationsTitle,
  figureTitle: originInterpretationsTitle,
  paragraphs: [
    "Olay, geçmişte gerçekleşen gelişmedir. Belge, o gelişmeden kalan bir izdir. Tarihçi birden çok izden yola çıkarak olayın nedenlerini açıklamaya çalışır. Açıklama yeni kanıtla değişebilir.",
    "1302 Koyunhisar Savaşı kronolojide bir olay örneğidir. Wittek’in gazayı öne çıkarması, Köprülü’nün Anadolu’daki birikimi incelemesi ve İnalcık’ın uç toplumundaki değişimleri vurgulaması birer tarihçi yaklaşımıdır.",
  ],
  summary: "Kuruluş tartışmasında önce tarih ve olayı tanı. Sonra her tarihçinin hangi kanıtı kullandığını ve hangi nedene ağırlık verdiğini sor.",
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Tarihçi", "Açıklamadaki ağırlık"],
    rows: approaches.map(({ name, label }) => [name, label]),
  },
};

export const originInterpretationsFigure: FigureDef = {
  caption: "1302’deki olay aynı kalır. Bir tarihçi seç ve açıklamada hangi etkenin öne çıktığını incele.",
  alt: "1302 Koyunhisar Savaşı bir olay olarak solda sabit. Sağda seçilen tarihçinin vurgusu değişir. Üç seçim gaza, Anadolu’daki kurumlar ve uç toplumudur.",
  source: { label: "OGM Tarih 10, s. 53–54", url: originInterpretationsSource },
  steps: approaches.map(({ name }) => name),
  draw: (_value, step) => {
    const selected = approaches[step];
    return {
      els: [
        seg(v(1.8, 2.25), v(8.1, 2.25), { thin: true }),
        circle(v(1.8, 2.25), 0.15, { tone: "ink", fill: "ink" }),
        circle(v(8.1, 2.25), 0.15, { tone: "a", fill: "a" }),
        txt(v(1.8, 3.45), "Olay", "c", { bold: true }),
        txt(v(8.1, 3.45), "Yorum", "c", { bold: true }),
        txt(v(1.8, 1.42), "1302", "c", { bold: true }),
        txt(v(1.8, 0.72), "Koyunhisar", "c", { small: true }),
        txt(v(8.1, 1.42), selected.name, "c", { small: true, bold: true }),
        txt(v(8.1, 0.72), selected.label, "c", { small: true }),
        txt(v(0.1, 4.1), " ", "c"),
        txt(v(10.3, 0.25), " ", "c"),
      ],
      readout: [selected.detail, selected.limit],
    };
  },
};

export const originInterpretationsExample: WorkedExample = {
  title: "Unvanı görmek bir açıklamayı tek başına kanıtlar mı?",
  prompt: "Bir temsili kitabe beyi gazi unvanıyla anıyor. Bir araştırmacı kuruluşu açıklarken gaza anlayışını öne çıkarıyor. Hangisi belgeden doğrudan bilinir? Araştırmacının yorumu kimin yaklaşımına daha yakındır?",
  strategy: "Önce kitabede okunanı söyle. Sonra bunun üzerine yapılan açıklamayı ayrı değerlendir.",
  steps: [
    { label: "Belgeyi oku", explanation: "Unvanın kullanıldığını kitabeden biliriz. Kitabede yer alan ifade ile beyliğin bütün kuruluş nedenleri farklı kapsamda bilgilerdir." },
    { label: "Vurguyu eşleştir", explanation: "Gaza anlayışını temel açıklama yapmak Wittek’in yaklaşımına yakındır.", figureTitle: originInterpretationsTitle },
    { label: "Başka kanıt ara", explanation: "Toplumsal kurumlar, göç ve yerel anlaşmalar için başka belgeler incelenir. Bu kaynaklar açıklamanın kapsamını değiştirebilir." },
  ],
  answer: "Belge unvanı gösterir. Kuruluşu gazayla açıklayan görüş Wittek’e yakındır.",
  check: "Belgede bulunan sözcük ile tarihçinin neden açıklamasını iki cümle olarak yaz.",
  pitfall: "Bir unvanı okuyunca kuruluşun yalnız bir nedene dayandığını varsaymak.",
};
