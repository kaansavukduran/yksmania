import type { GuideSection } from "./guides/types";

export const chameleonResponseTitle = "Bukalemunda aynı bireyin renk tepkisi";
export const waterLilyLeafTitle = "Nilüfer yaprağının havayla temas eden yüzü";
export const aloeWaterStorageTitle = "Aloenin etli yaprakları";
export const adaptationEvidenceTitle = "Gözlem, işlev ve kalıtsal uyum";

const evidence: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek", "Gözlem", "İşlevi araştırmak için"],
  rows: [
    ["Panter bukalemunu", "Aynı yetişkin bireyde geri dönebilen renk değişimi", "Bireyin tepkisini ve bu tepkiye izin veren kalıtsal yapıyı ayrı değerlendir."],
    ["Nilüfer", "Yüzeye yayılan, üst tarafı havaya açık yapraklar", "Yüzen yaprağın havayla temasını ve stoma konumunu karşılaştır."],
    ["Aloe", "Kalın yapraklar", "İç dokuyu ve su miktarını uygun yöntemle incele."],
  ],
};

export const adaptationObservationSupplements = [
  {
    title: chameleonResponseTitle, figureTitle: chameleonResponseTitle, appendSection: true as const,
    paragraphs: [
      "Her sırada aynı erkek panter bukalemununun iki durumu görülür. Sol fotoğraf sakin, sağ fotoğraf sosyal uyarana tepki anıdır. Yeşil alanların sarı ve turuncuya kayışına bak.",
      "Deride ışığı yansıtan nanokristallerin aralığı değişince yansıyan renk de değişebilir. Bu hızlı ve geri dönebilen bireysel tepki, kuşaklar boyunca popülasyondaki kalıtsal özellik oranının değişmesinden farklı bir olaydır.",
    ],
    summary: "Her sırada aynı bireyi karşılaştır. Renk değiştirme kapasitesi ile o anda görülen rengi ayrı düşün.",
  },
  {
    title: waterLilyLeafTitle, figureTitle: waterLilyLeafTitle, appendSection: true as const,
    paragraphs: ["Geniş nilüfer yaprakları su yüzeyine yayılmıştır. Yüzen yaprağın üst tarafı havayla temas eder. Bu tip yapraklarda üst yüzeydeki stomalar havayla gaz alışverişine katkı verir. Fotoğrafta tek tek stomalar görünmez."],
    summary: "Su çizgisini bul. Üst yüzeyin havayla temas etmesi gaz alışverişi için uygun bir konum sağlar.",
  },
  {
    title: aloeWaterStorageTitle, figureTitle: aloeWaterStorageTitle, appendSection: true as const,
    paragraphs: ["Aloenin kalın yaprakları bir merkezden dışarı açılıyor. Bu yaprakların içindeki su depolayan doku, kurak dönemlerde suyun kullanılabileceği bir depo oluşturur. Fotoğraftan depodaki su miktarı ölçülemez. Sukulentlerde su yaprak, gövde veya başka bir organda depolanabilir."],
    summary: "Önce depo organını belirle. Kalın yaprak ile bitkinin içinde saklanan su aynı ölçü değildir.",
  },
  {
    title: adaptationEvidenceTitle, appendSection: true as const, table: evidence,
    paragraphs: ["Bir özelliğin belirli ortamda üreme başarısına katkı vermesi ve kalıtsal olarak aktarılabilmesi, adaptasyon açıklaması için önemlidir. Yapısal, fizyolojik ve davranışsal örnekler olabilir. İnsanın ebeveynleri seçerek kuşakları yönlendirdiği durumda yapay seçilimden söz ederiz."],
    summary: "Bireyde gözlenen değişim, özelliğin işlevi ve kuşaklar arasındaki aktarım ayrı kanıt ister.",
  },
];
