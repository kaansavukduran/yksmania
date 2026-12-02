import { landRings } from "./geo/geoRings";
import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const mediterraneanCoastsTitle = "İki yarım kürede yaz kuraklığı";
export const mediterraneanCoastsExampleTitle = "Dört kıyıdan aynı iklimi taşıyan ikisini bul";

export const coastSites = [
  {
    id: "A", name: "Monterey çevresi", lon: -121.89, lat: 36.6,
    climate: "Akdeniz", drySeason: "Yaz (haziran–ağustos)", vegetation: "Sert yapraklı çalı toplulukları",
  },
  {
    id: "B", name: "Belém çevresi", lon: -48.49, lat: -1.46,
    climate: "Ekvatoral", drySeason: "Belirgin yaz kuraklığı yok", vegetation: "Geniş yapraklı yağmur ormanı",
  },
  {
    id: "C", name: "Antofagasta çevresi", lon: -70.4, lat: -23.65,
    climate: "Çöl", drySeason: "Yıl boyunca çok az yağış", vegetation: "Seyrek çöl bitkileri",
  },
  {
    id: "D", name: "Perth çevresi", lon: 115.86, lat: -31.95,
    climate: "Akdeniz", drySeason: "Yaz (aralık–şubat)", vegetation: "Sert yapraklı çalı toplulukları",
  },
] as const;

const outlines = landRings().filter((ring) => ring.length >= 12)
  .map((ring) => poly(ring, { tone: "muted", fill: "muted", thin: true }));

export const mediterraneanCoastsFigure: FigureDef = {
  caption: "Bir kıyı seç ve ekvatora göre yerini incele. Sıcak mevsimdeki yağış durumunu ve bitki yapısını karşılaştır.",
  alt: "Dünya haritası ve kesikli ekvator çizgisi. A Kaliforniya’da ekvatorun kuzeyinde. B Güney Amerika’nın doğusunda ekvatorun hemen güneyinde. C Güney Amerika’nın batı kıyısında. D Avustralya’nın güneybatısında. Seçili noktanın iklimini ve bitki örtüsünü metin verir.",
  steps: coastSites.map(({ id, name }) => `${id} · ${name}`),
  draw: (_, step) => {
    const selected = coastSites[step];
    const markers = coastSites.flatMap(({ id, lon, lat }, index) => {
      const point = v(lon, lat);
      return [
        circle(point, step === index ? 4.4 : 3, { tone: step === index ? "a" : "ink", fill: step === index ? "a" : "ink" }),
        txt(point, id, index === 1 ? "ne" : "nw", { bold: true }),
      ];
    });
    return {
      els: [...outlines, seg(v(-180, 0), v(180, 0), { dash: true, tone: "muted" }), ...markers],
      readout: [
        `${selected.id} · ${selected.name} · ${selected.lat > 0 ? "Kuzey" : "Güney"} Yarım Küre`,
        `${selected.climate} iklimi. ${selected.drySeason}. ${selected.vegetation}.`,
      ],
    };
  },
};

const siteTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Nokta ve kıyı", "Kuraklık", "Bitki topluluğu"],
  rows: coastSites.map(({ id, name, drySeason, vegetation }) => [`${id} · ${name}`, drySeason, vegetation]),
};

const coastsExample: WorkedExample = {
  title: mediterraneanCoastsExampleTitle,
  prompt: "A’da haziran–ağustos, D’de aralık–şubat kurak. B’de yıl boyu yağmur, C’de yıl boyu çok az yağış var. Haritadaki hangi iki kıyıda benzer çalı toplulukları beklenir?",
  strategy: "Her kıyının sıcak mevsimini önce ekvatora göre belirle. Kurak ayları takvimdeki ada göre değil, o yerdeki mevsime göre karşılaştır.",
  steps: [
    { label: "Ekvatoru bul", explanation: "A ekvatorun kuzeyinde, D güneyindedir. Sıcak mevsimleri yılın karşıt yarılarına denk gelir.", figureTitle: mediterraneanCoastsTitle },
    { label: "Kurak ayları mevsime çevir", explanation: "A’da haziran–ağustos, D’de aralık–şubat yazdır. İkisinde de sıcak mevsim kurak geçer.", figureTitle: mediterraneanCoastsTitle },
    { label: "Diğer kıyıları denetle", explanation: "B’de belirgin yaz kuraklığı görülmez. C’nin çok az yağışlı koşulları yıl boyunca sürer." },
  ],
  answer: "A ve D. İki kıyıda da Akdeniz iklimine uyumlu sert yapraklı çalı toplulukları beklenir.",
  check: "Bitkilerin benzer yapısı iki kıyının ortak yaz kuraklığıyla uyumludur. Türler kıtalar arasında değişebilir.",
  pitfall: "Her iki kıyıda aynı ayları aramak. Güneyde yaz ayları kuzeydekilerden farklıdır.",
};

export const mediterraneanCoastsSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: mediterraneanCoastsTitle,
  figureTitle: mediterraneanCoastsTitle,
  paragraphs: [
    "Kaliforniya ve güneybatı Avustralya’nın bazı kıyıları, farklı yarım kürelerde benzer mevsimlik yağış düzeni gösterir. Yazları sıcak ve kurak, kışları daha yağışlıdır. Haritadaki noktalar bölgesel örnektir.",
    "Yaz kuraklığı, sert yapraklı çalıların su kaybını sınırlayan özelliklerini anlamaya yardım eder. Toprak, yükselti ve yerel koşullar bitkilerin alan içinde değişmesine yol açar.",
  ],
  table: siteTable,
  summary: "Ayları önce o kıyıdaki mevsime çevir. Kuzey ve güneyde yaz kuraklığı farklı aylarda görülür.",
  appendSection: true,
  examples: [coastsExample],
};
