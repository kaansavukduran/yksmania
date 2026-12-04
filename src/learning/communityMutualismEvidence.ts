import type { GuideSection } from "./guides/types";

export const buffaloPastureTitle = "Mandayı gözle, çiğnenmenin etkisini ölç";
export const beeFlowerTitle = "Arının çiçekte polenle temasını incele";
export const mutualismEvidenceTitle = "Nektar ve polen farklı yönde taşınır";

export const pollinationEvidenceSteps = [
  {
    name: "Arı kaynağı alır",
    origin: "Çiçekteki nektar",
    destination: "Arının besini",
    detail: "Nektar arının beslenmesine katkı verir. Görüntüdeki arı aynı anda çiçeğin polen taşıyan kısımlarına temas edebilir.",
  },
  {
    name: "Polen arıya tutunur",
    origin: "Başçıktaki polen",
    destination: "Arının gövdesi",
    detail: "Arı çiçek üzerinde gezinirken bazı polenler gövdesine yapışabilir. Arının arka bacağındaki polen sepeti taşımanın görülebilen bir parçasıdır.",
  },
  {
    name: "Polen başka çiçeğe ulaşır",
    origin: "Arının taşıdığı polen",
    destination: "Uygun çiçeğin\ntepeciği",
    detail: "Uyumlu polen uygun çiçeğin tepeciğine ulaşırsa tozlaşma gerçekleşir. Bir arının bir çiçeğe konması tek başına bu aktarımın gerçekleştiğini göstermez.",
  },
] as const;

const comparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek", "Birinci taraf", "İkinci taraf"],
  rows: [
    ["Çiğnenen ot", "Mandaya, yalnız basma davranışı için ölçülen net katkı yoksa 0", "Çiğnenen ot daha az büyüyorsa −"],
    ["Tozlaşmada arı ve bitki", "Nektar arının beslenmesine katkı verirse +", "Uygun polen aktarımı bitkinin üremesine katkı verirse +"],
    ["Geviş getiren ve sindirim mikroorganizmaları", "Hayvan, mikrobiyal fermantasyon ürünlerinden yararlanır", "Mikroorganizmalar kalıcı ortam ve besin bulur"],
  ],
};

export const communityMutualismSupplements = [
  {
    title: buffaloPastureTitle,
    figureTitle: buffaloPastureTitle,
    appendSection: true as const,
    paragraphs: [
      "Fotoğrafta bir manda, çimenli alanda ayakta duruyor. Toynak hareketinin bitkiyi ezip ezmediğini belirlemek için basılan ve basılmayan alanların büyümesini karşılaştır. Yalnız basma davranışının mandaya net etkisi ölçülmezken bitkiye zarar verildiği koşul 0/− olabilir.",
    ],
    summary: "Fotoğraf habitatı gösterir. Etkinin işareti bir karşılaştırmayla belirlenir.",
  },
  {
    title: beeFlowerTitle,
    figureTitle: beeFlowerTitle,
    appendSection: true as const,
    paragraphs: [
      "Fotoğraftaki işçi bal arısının arka bacağında renkli polen yükünü ara. Çiçekteki sarı başçıklar polenin kaynağıdır. Diğer bir çiçeğe kadar gerçekleşen aktarım için arının hareketini ve polenin ulaştığı yeri izlemek gerekir.",
    ],
    summary: "Polen çiçekten arıya geçebilir. Tozlaşmayı görmek için polenin uygun tepeciğe ulaştığı adımı izle.",
  },
  {
    title: mutualismEvidenceTitle,
    figureTitle: mutualismEvidenceTitle,
    appendSection: true as const,
    table: comparison,
    paragraphs: [
      "Nektar ve polen için ayrı okları aç. Arı bir kaynaktan beslenirken çiçekli bitki polenin taşınmasından yararlanabilir. İnsan bağırsaklarında ve otçul sindirim sisteminde de mikroorganizmalarla kaynak alışverişi örnekleri vardır. Örneğin geviş getirenler fermantasyonla oluşan uçucu yağ asitlerinden yararlanır.",
    ],
    summary: "Karşılıklı yararı açıklarken iki taraf için ayrı kaynak ve gözlem yaz.",
  },
];
