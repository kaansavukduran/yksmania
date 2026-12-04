import type { GuideSection } from "./guides/types";

export const oogenesisTimelineTitle = "Oositin mayozu ve folikülün gelişimi";

export const oogenesisStages = [
  {
    name: "Doğumdan önce", follicle: "İlk folikül", cell: "Birincil oosit", count: "2n, 4C", arrest: "Profaz I",
    detail: "Oogonyumlar doğumdan önce mitozla çoğalır. Mayoz I’e giren birincil oosit profaz I’de durur ve folikül hücreleriyle çevrilir.",
  },
  {
    name: "Folikül büyür", follicle: "Büyüyen folikül", cell: "Birincil oosit", count: "2n, 4C", arrest: "Profaz I",
    detail: "Folikül büyürken içindeki oosit ilk bekleme evresindedir. Yumurtlamadan önce LH artışı, seçilen oositin mayoz I’e devam etmesine katkı verir.",
  },
  {
    name: "Mayoz I tamamlanır", follicle: "Olgun folikül", cell: "İkincil oosit", count: "n, 2C", arrest: "Mayoz II başlar",
    detail: "Homolog kromozomlar ayrılır. Sitoplazmanın çoğu ikincil oositte kalır. Küçük birinci kutup hücresi de haploittir.",
  },
  {
    name: "Yumurtlama", follicle: "Sarı cisim gelişir", cell: "İkincil oosit", count: "n, 2C", arrest: "Metafaz II",
    detail: "Yumurtlamada serbestleşen hücre metafaz II’de bekleyen ikincil oosittir. Yumurtalıkta kalan folikül dokusu sarı cisme dönüşür.",
  },
  {
    name: "Döllenme başlar", follicle: "Sarı cisim", cell: "Ovum", count: "n, 1C", arrest: "Mayoz II tamam",
    detail: "Döllenme sırasında oositin etkinleşmesi mayoz II’nin tamamlanmasını tetikler. Büyük ovum ve ikinci kutup hücresi oluşur.",
  },
  {
    name: "Zigot oluşur", follicle: "Sarı cisim", cell: "Zigot", count: "2n, 2C", arrest: "DNA eşlenmesinden önce",
    detail: "Yumurta ve spermin haploit kromozom katkıları aynı hücrede bulunur. DNA yeniden eşlenmeden önce zigotta iki kromozom takımı ve toplam 2C DNA vardır.",
  },
] as const;

const comparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Hücre", "Kromozom takımı ve DNA", "Mayoz durumu"],
  rows: [
    ["Birincil oosit", "2n, 4C", "Profaz I’de bekleyebilir"],
    ["Yumurtlanan ikincil oosit", "n, 2C", "Metafaz II’de bekler"],
    ["Ovum", "n, 1C", "Mayoz II tamamlandı"],
    ["Zigot, ilk DNA eşlenmesinden önce", "2n, 2C", "Anne ve babadan gelen iki takım"],
  ],
};

export const oogenesisTimelineSupplements = [
  { title: "Kutup hücresi sayısını varsayımıyla söyle", figureTitle: "Kutup hücresi sayısını varsayımıyla söyle", paragraphs: [] },
  {
    title: oogenesisTimelineTitle, figureTitle: oogenesisTimelineTitle, appendSection: true as const, table: comparison,
    paragraphs: [
      "Oogenezde ilk bekleme doğumdan önce başlar. Profaz I’de bekleyen birincil oosit çevresindeki folikül hücreleriyle birlikte gelişir. Her adet döngüsünde yumurtlama kesin olarak gerçekleşmez.",
      "Yumurtlamayla atılan hücre ikincil oosittir. Bir kromozom takımı taşır, fakat kromozomların kardeş kromatitleri hâlâ birliktedir. Bu yüzden n ve 2C birlikte yazılır. Döllenme başlamazsa oosit normalde mayoz II’yi tamamlamaz.",
      "Kutup hücreleri sitoplazmadan daha küçük bir pay alır. Bu şema ilk kutup hücresi ayrıca bölünmediğinde görülen iki kutup hücresini izler. Oosit ve onu çevreleyen folikül, bağlantılı ama farklı iki yapıdır.",
    ],
    summary: "Profaz I’de birincil oosit, metafaz II’de ikincil oosit bekler. Mayoz II’nin bitişi ile zigotun iki takım taşıması ayrı basamaklardır.",
  },
];
