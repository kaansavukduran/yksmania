import type { GuideSection } from "./guides/types";

export const communityInteractionTitle = "Yarar ve zararı kontrol grubuna göre tanımla";

export const communityInteractionRows = [
  ["Rekabet", "−", "−", "İki canlı aynı sınırlı kaynağı kullandığında her biri kaynaktan daha az yararlanabilir."],
  ["Avcılık", "+", "−", "Avcı besin elde eder, av zarar görür."],
  ["Parazitlik", "+", "−", "Parazit konaktan kaynak alır, konak zarar görür."],
  ["Amensalizm", "0", "−", "İlk canlıda ölçülen net fark yoktur, ikinci canlı zarar görür."],
  ["Mutualizm", "+", "+", "Her iki canlıda seçilen ölçüt iyileşir."],
  ["Kommensalizm", "+", "0", "İlk canlı yarar görür, ikinci canlıda ölçülen net fark yoktur."],
] as const;

const interactionTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["İlişki", "İlk canlı", "İkinci canlı", "Nasıl ayırt edilir?"],
  rows: communityInteractionRows.map(row => [...row]),
};

export const communityInteractionsSupplements = [
  {
    title: communityInteractionTitle,
    figureTitle: communityInteractionTitle,
    table: interactionTable,
    paragraphs: [
      "İşaretlerin sırası önemlidir. Amensalizm satırında belirgin etki ölçülmeyen canlı ilk sırada, zarar gören canlı ikinci sıradadır. İki canlıyı ters yazarsan işaretleri de ters yaz.",
      "Ortak kaynağı kullanan iki komşuyu incele. Işık sınırlıyken aynı türden iki mısır bireyinin gölgelemesi tür içi rekabet, farklı türlerden iki bitkinin gölgelemesi türler arası rekabet örneği olabilir. Ortak kaynak, sınırlılık ve kontrolle karşılaştırılan etkiyi ayrı belirt.",
    ],
    summary: "İki canlıyı ve ölçütü önce adlandır. Her işareti o canlının kendi kontrol koşuluna göre ver.",
  },
  {
    title: "Geçiş alanı ve gösterge tür hangi bilgiyi verir?",
    appendSection: true as const,
    paragraphs: [
      "Bir göl kıyısındaki sazlık, su ve kara koşullarının karşılaştığı bir ekoton olabilir. Komşu bölgelerin bazı türleri burada birlikte bulunabilir. Ekotonun tür zenginliği, birey sayısı ve rekabet şiddeti alana ve örnekleme koşuluna göre değişir.",
      "Bazı alabalıkların varlığı serin ve oksijence elverişli suyla uyumludur. Alabalık gözlemine su sıcaklığı, çözünmüş oksijen ölçümü ve örnekleme zamanı eşlik ederse yorum daha güçlü olur.",
      "Besin ağındaki ok, madde ve enerjinin kaynaktan tüketiciye geçişini gösterir. Ot → çekirge oku, çekirgenin besini ottan aldığını söyler.",
    ],
    summary: "Geçiş alanını koşullarıyla tanı. Bir gösterge gözlemini doğrudan ölçümle destekle.",
  },
];
