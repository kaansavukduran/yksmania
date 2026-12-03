import type { GuideSection } from "./guides/types";

export const germinationComparisonTitle = "Çimlenmede çenek toprağın neresinde kalır?";
export const navyBeanSeriesTitle = "Fasulyenin kökten yaprağa gelişim evreleri";
export const maizeSheathTitle = "Mısır sürgününü saran kın";
export const maizeLeavesTitle = "Mısırın sürgün kınından çıkan yaprakları";
export const peaSevenDaysTitle = "Bezelye kökü ve sürgünü, yedinci gün";
export const peaFourteenDaysTitle = "Bezelyede gelişen kök ve sürgün, on dördüncü gün";

export const germinationExamples = [
  { name: "Fasulye", storage: "Çenekler", aboveSoil: true, detail: "Hipokotil uzar ve fasulyenin depo çeneklerini toprak üstüne taşır." },
  { name: "Mısır", storage: "Tane ve endosperm", aboveSoil: false, detail: "Mısırın tanesi, tek çeneği ve endospermi toprak altında kalır. Sürgün, kınla korunarak yukarı çıkar." },
  { name: "Bezelye", storage: "Depo çenekleri", aboveSoil: false, detail: "Bezelyede çenekler toprak altında kalırken çeneklerin üstündeki gövde parçası uzar." },
] as const;

const comparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Bitki", "Başlıca depo", "Çeneğin konumu"],
  rows: [
    ["Fasulye", "İki çenek", "Toprak üstüne çıkar"],
    ["Mısır", "Endosperm", "Tek çenek tanede, toprak altında kalır"],
    ["Bezelye", "İki çenek", "Toprak altında kalır"],
  ],
};

export const germinationObservationSupplements = [
  {
    title: germinationComparisonTitle, figureTitle: germinationComparisonTitle, appendSection: true as const,
    paragraphs: [
      "Çimlenme uygun sıcaklık, su ve oksijen varsa başlayabilir. Tohumun canlı olması ve varsa dormansinin aşılması da gerekir. Su alan tohumda metabolizma etkinleşir. Radikula, yani embriyonik kök, bu örneklerde kabuktan ilk çıkan yapıdır.",
      "Yeşil yapraklar gelişinceye kadar büyüme büyük ölçüde depolanmış besinle sürer. Fasulye ve bezelye bu besini başlıca çeneklerinde, mısır endosperminde depolar. Depo yeri ile çeneğin toprağın üstüne çıkması ayrı özelliklerdir.",
      "Hipokotil, embriyonik gövdenin çeneklerin altındaki bölümüdür. Fasulyede bu parçanın uzaması çenekleri kaldırır. Bezelyede çeneklerin üstündeki bölüm uzar. Böylece iki çift çenekli örneğin çenekleri farklı konumda kalır.",
    ],
    table: comparison,
    summary: "İlk çıkan embriyonik kökü bul. Sonra toprak çizgisine bakarak çeneğin ve sürgünün konumunu ayrı ayrı izle.",
  },
  {
    title: navyBeanSeriesTitle, figureTitle: navyBeanSeriesTitle, appendSection: true as const,
    paragraphs: ["Soldan sağa tohumdan çıkan ilk kökü, uzayan eğri gövdeyi, yükselen açık renkli çenekleri ve en sonda yeşil yaprakları izle. Fotoğraf farklı gelişim evrelerindeki örnekleri yan yana gösterir."],
    summary: "Fasulyede kök aşağı doğru büyürken, uzayan gövde çenekleri yukarı taşır.",
  },
  {
    title: maizeSheathTitle, figureTitle: maizeSheathTitle, appendSection: true as const,
    paragraphs: ["Toprak çizgisini aşan açık renkli ince yapı koleoptildir. Bu kın genç mısır sürgününü sarar. Fotoğrafta tanenin gömülü konumu görünmez. Modelde tane ve ilk sürgünü ayrı izle."],
    summary: "Mısırda ilk görülen kın sürgünü korur. Tane ve başlıca besin deposu aşağıda kalır.",
  },
  {
    title: maizeLeavesTitle, figureTitle: maizeLeavesTitle, appendSection: true as const,
    paragraphs: ["İki mısır fidesinde yeşil yapraklar kınların üstünden çıkmış. Bu fotoğraf önceki fotoğraftan farklı fideleri gösterir. Kın evresi ile açık yaprağın biçimini karşılaştır."],
    summary: "Sürgün toprağı aştıktan sonra yapraklar kının ucundan çıkar ve açılır.",
  },
  {
    title: peaSevenDaysTitle, figureTitle: peaSevenDaysTitle, appendSection: true as const,
    paragraphs: ["Kök gözlem kabı, toprağın içindeki ana kök ile yan kökleri görmeyi sağlar. Bu yedinci gün örneğinde sürgün yüzeyi geçmiş, açık renkli kök ağı altta kalmıştır."],
    summary: "Bezelye fidesinin sürgünü toprak üstündedir. Çenekler gömülü kalır.",
  },
  {
    title: peaFourteenDaysTitle, figureTitle: peaFourteenDaysTitle, appendSection: true as const,
    paragraphs: ["On dördüncü gün örneğinde daha fazla yaprak ve toprağın içinde uzanan kökler seçilir. İki fotoğraftaki gün sayıları gözlem koşullarına aittir. Her bezelye aynı hızda gelişmez."],
    summary: "Kökün, gövdenin ve yaprakların nerede geliştiğini toprak çizgisinden takip et.",
  },
];
