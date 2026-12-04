import type { GuideSection } from "./guides/types";
import { hindbrainProfileTitle } from "./hindbrainSpinalEvidence";
import { swallowingPassageTitle } from "./swallowingPassageEvidence";

export const airwayRouteTitle = "Burundan akciğere hava yolu";
export const sleepBreathingTitle = "Uyku sırasında soluk alışverişi";
export const lungBranchingTitle = "Soluk borusunun iki ana dalı";
export const nasalConditioningTitle = "Burun havayı hazırlar";
export const vocalFoldTitle = "Ses kıvrımları ve hava geçişi";
export const trachealWallTitle = "Trakenin C biçimi ve mukosiliyer taşıma";
export const tracheaMicroscopyTitle = "Soluk borusunun silli iç yüzeyi";
export const thoraxPleuraTitle = "Plevra: iki yaprak, ince sıvı ve mekanik bağ";
export const alveolarZoomTitle = "Akciğer lobu ile alveol aynı ölçek değildir";
export const alveolarBarrierTitle = "Hava ile kan arasında ince ama gerçek bir sınır var";
export const alveolarCellsTitle = "Alveolde en az üç farklı hücresel rol";
export const breathingChestTitle = "Kaburgaların hareketi ve inspirasyon";
export const respirationControlTitle = "CO₂ ve pH için kan ile BOS ayrımı";
export const airwayDiseaseTitle = "Astım, amfizem ve enfeksiyonun farkı";
export const nebulizerContextTitle = "Solunum maskesi ve cihaz";
export const emphysemaMicroscopyTitle = "Amfizemde alveol duvarları";
export const pneumoniaAlveolusTitle = "Alveolde sıvı birikince";
export const pediatricCareContextTitle = "Çocukta solunum yakınmalarının değerlendirilmesi";
export const pneumoniaRadiographTitle = "Zatürrede akciğer görüntüsü";

const nasalConditioningTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Yapı", "Katkısı"],
  rows: [
    ["Burun kılları", "Giren havadaki büyük parçacıkların bir bölümünü tutar."],
    ["Mukus", "Küçük parçacıkların tutulmasına ve havanın nemlenmesine katkı verir."],
    ["Kılcal damarlar", "Hava nemli doku yüzeyinden geçerken ısınır."],
  ],
};

export const humanAirwaySupplements = [
  {
    title: airwayRouteTitle,
    figureTitle: airwayRouteTitle,
    appendSection: true as const,
    paragraphs: [
      "Burundan alınan hava yutak, gırtlak ve soluk borusundan geçer. Soluk borusu iki ana bronşa ayrılır. Bronşların akciğer içindeki dalları havayı gaz değişiminin gerçekleştiği alveollere ulaştırır.",
      "Diyafram göğüs boşluğunun altında yer alır ve hacim değişimine katılır. Alveolden kana geçen oksijeni dokulara dolaşım sistemi taşır. Havanın akciğer içinde ilerlemesi ile oksijenin kanla taşınması ayrı aşamalardır.",
    ],
    summary: "Burun, yutak, gırtlak, soluk borusu, bronşlar ve akciğerler sırayla izlenir. Diyafram akciğerlerin altındadır.",
  },
  {
    title: sleepBreathingTitle,
    figureTitle: sleepBreathingTitle,
    appendSection: true as const,
    paragraphs: [
      "NASA’nın görev fotoğrafı uzay mekiğinde uyuyan bir astronotu gösterir. Uyku sırasında soluk alışverişi büyük ölçüde otomatik düzenlenir. Tek bir fotoğraftan solunum hızı, hava miktarı veya kandaki gazlar ölçülemez.",
    ],
    summary: "Soluk alışverişi uyku sırasında da otomatik olarak düzenlenir. Fotoğraf uyku durumunu gösterir.",
  },
  {
    title: lungBranchingTitle,
    figureTitle: lungBranchingTitle,
    appendSection: true as const,
    paragraphs: [
      "Çizimde soluk borusunun devamında iki ana bronşu bul. Her ana bronş bir akciğere girer ve daha küçük dallara ayrılır.",
    ],
    summary: "Soluk borusunun iki ana dalı sağ ve sol akciğere ulaşır.",
  },
  {
    title: nasalConditioningTitle,
    paragraphs: [],
    summary: "Burun, havanın ısınmasına ve nemlenmesine katkı verir. Kıllar ve mukus bazı parçacıkları tutar.",
    table: nasalConditioningTable,
  },
  {
    title: "Yutak ortak kavşak, gırtlak ayrı hava geçididir",
    figureTitle: swallowingPassageTitle,
    paragraphs: [],
    summary: "Yutma sırasında birden fazla yapı birlikte çalışarak lokmayı yemek borusuna yönlendirir ve hava yolunu korur.",
  },
  {
    title: vocalFoldTitle,
    figureTitle: vocalFoldTitle,
    appendSection: true as const,
    paragraphs: [
      "Gırtlak, yutak ile soluk borusu arasındadır. İki ses kıvrımı arasındaki açıklığı izle. Sakin soluk sırasında açıklık geniştir. Ses çıkarırken kıvrımlar yaklaşır ve çıkan havayla titreşebilir.",
    ],
    summary: "Ses kıvrımları ses çıkarmada birbirine yaklaşır. Sakin solukta açıklık daha geniştir.",
  },
  {
    title: trachealWallTitle,
    figureTitle: trachealWallTitle,
    paragraphs: [],
    summary: "C biçimli kıkırdak hava yolunu destekler. Düz kas kıkırdağın arkadaki uçlarını birleştirir. Siller mukusu yutağa taşır.",
  },
  {
    title: tracheaMicroscopyTitle,
    figureTitle: tracheaMicroscopyTitle,
    appendSection: true as const,
    paragraphs: [
      "İnsan soluk borusunun mikrografında hava yoluna bakan üst kenarda ince bir sil tabakası görülür. C işaretli hücreler silli, G işaretli goblet hücreleri mukus salgılayan hücrelerdir. B bazal hücreyi, BM epitelin altındaki bazal zarı gösterir.",
      "Mikrograf hücrelerin konumunu gösterir. Mukusun hangi yöne taşındığını duvar modelindeki hareket okundan takip et.",
    ],
    summary: "C silli hücre, G goblet hücresi, B bazal hücre ve BM bazal zardır.",
  },
  {
    title: thoraxPleuraTitle,
    figureTitle: thoraxPleuraTitle,
    paragraphs: [],
    summary: "İç yaprak akciğeri, dış yaprak göğüs duvarını örter. İnce sıvı filmi sürtünmeyi azaltır ve yüzeylerin birlikte hareketine katkı verir.",
  },
  {
    title: alveolarZoomTitle,
    figureTitle: alveolarZoomTitle,
    paragraphs: [],
    summary: "Bir lobun içindeki bronşlar dallanır. Küçük bronşiyollerin solunum bölümleri alveollere açılır.",
  },
  {
    title: alveolarBarrierTitle,
    figureTitle: alveolarBarrierTitle,
    paragraphs: [],
    summary: "Alveol ve kılcal damar arasındaki ince sınırdan oksijen kana, karbondioksit alveol havasına geçer. İki gazı ayrı seçerek net geçiş yönlerini izle.",
  },
  {
    title: alveolarCellsTitle,
    figureTitle: alveolarCellsTitle,
    paragraphs: [],
    summary: "Tip I hücreler ince gaz değişimi yüzeyine, Tip II hücreler sürfaktan üretimine, makrofajlar ise parçacıkların temizlenmesine katkı verir.",
  },
  {
    title: airwayDiseaseTitle,
    figureTitle: airwayDiseaseTitle,
    paragraphs: [],
    summary: "Astımda daralma bronşiyolün iç açıklığını küçültebilir. Amfizemde bazı alveol bölmeleri yıkılır, boşluklar birleşir ve gaz değişim yüzeyi azalabilir.",
  },
  {
    title: nebulizerContextTitle,
    figureTitle: nebulizerContextTitle,
    appendSection: true as const,
    paragraphs: ["Çizimdeki yüz maskesi burun ve ağzı kaplar. Bazı cihazlar uygun ilacı çok küçük damlacıklar halinde solunum yoluna ulaştırabilir. Solunum yolunun bronşiyol düzeyinde nerede daraldığını önceki kesitte bul."],
    summary: "Yüz maskesi, ağız ve burun üzerinden solunum yoluna açılır. Önceki kesitte bronşiyolün iç açıklığını karşılaştır.",
  },
  {
    title: emphysemaMicroscopyTitle,
    figureTitle: emphysemaMicroscopyTitle,
    appendSection: true as const,
    paragraphs: [
      "Bu doku kesitinde geniş açık alanlar hava boşluklarıdır. Pembe çizgiler bu boşlukların arasındaki doku duvarlarını gösterir. Bazı duvarlar kesintiye uğradığından küçük boşluklar birleşerek daha geniş alanlar oluşturabilir.",
      "Tütün dumanı KOAH gelişiminde önemli bir risk etkenidir. Görüntü doku yapısını gösterir. Bir kişinin maruz kaldığı etkenleri veya solunum kapasitesini bu mikrograftan belirleyemeyiz.",
    ],
    summary: "Mikrografta açık alanlar genişlemiş hava boşluklarını, pembe çizgiler alveol duvarlarından kalan dokuyu gösterir.",
  },
  {
    title: pneumoniaAlveolusTitle,
    figureTitle: pneumoniaAlveolusTitle,
    appendSection: true as const,
    paragraphs: [
      "Zatürrede bazı alveollerde sıvı ve hücreler birikebilir. Havayla dolabilen alan küçüldüğünde oksijenin kılcal kana geçişi zorlaşabilir. Aynı çizimde açık alveol ile sıvı birikmiş alveolü karşılaştır.",
    ],
    summary: "Zatürrede iltihaplanma alveollerde sıvı ve hücre birikimine yol açabilir. Havalanma azalınca oksijen alışverişi güçleşebilir.",
  },
  {
    title: pediatricCareContextTitle,
    figureTitle: pediatricCareContextTitle,
    appendSection: true as const,
    paragraphs: ["Çocuk nefes almakta zorlandığında sağlık ekibi belirtileri öykü ve muayeneyle birlikte değerlendirir. Bakım sahnesi aile desteğini gösterir. Akciğerin içinde nelerin değişebildiğini alveol kesitinde ve ayrı radyografi örneğinde incele."],
    summary: "Bakım ortamında çocuk ve ebeveyni gösteriliyor. Alveol düzeyindeki değişimi önceki kesitte, klinik örneği ayrı radyografide gör.",
  },
  {
    title: pneumoniaRadiographTitle,
    figureTitle: pneumoniaRadiographTitle,
    appendSection: true as const,
    paragraphs: [
      "Gerçek çocuk göğüs görüntüsünde kaynak yazarının oku sağ akciğerin orta lobundaki daha açık renkli alanı gösterir. Alveollerin tek tek yapısı bu görüntüde seçilemez. Sıvının gaz geçişini nasıl etkilediğini şemada incele.",
    ],
    summary: "Anonim göğüs görüntüsündeki ok yazarın işaretlediği akciğer bölgesini gösterir. Alveol düzeyindeki değişikliği şemada takip et.",
  },
  {
    title: "Temizleme yükü ve sağlığı koruyan koşullar",
    paragraphs: [],
    summary: "Koruyucu önlemi hedeflediği maruziyetle eşleştir. Duman, parçacık, alerjen ve enfeksiyon aynı nedene dayanmaz.",
    table: {
      layout: "table" as const,
      rowHeaders: true as const,
      headers: ["Koşul", "Solunum sistemiyle ilişkisi"],
      rows: [
        ["Dumansız ortam", "Duman kaynaklı tahriş edici maddelerin solunmasını azaltır."],
        ["Havalandırma", "Kapalı ortam havasındaki birikimi seyreltmeye yardım eder."],
        ["Uygun işyeri koruması", "Maruz kalınan parçacığın türüne uygun filtre ve çalışma koşulları solunan yükü azaltabilir."],
        ["El hijyeni ve uygun aşılama", "Enfeksiyon riskini farklı yollardan azaltmaya katkı verir."],
        ["Alerjen maruziyetini azaltma", "Kişide duyarlılık varsa tetikleyiciyle teması azaltır."],
      ],
    },
  },
];

export const breathingChestSupplement = {
  title: breathingChestTitle,
  figureTitle: breathingChestTitle,
  paragraphs: [],
  summary: "Soluk alırken kaburgalar yukarı ve dışa, diyafram aşağı hareket eder. Hacim en geniş olduğu anda basınçlar eşitse net akış sıfırdır. Sakin soluk vermede elastik geri çekilme hacmi azaltır.",
};

export const respirationControlSupplements = [
  {
    title: "Solunum ritmini düzenleyen merkezler",
    figureTitle: hindbrainProfileTitle,
    paragraphs: [],
    summary: "Pons ve omurilik soğanı beyin sapındadır. Bu ağlara duyu bilgisi gelir, motor sinyaller diyafram ve kaburga kaslarına gider.",
  },
  {
    title: respirationControlTitle,
    figureTitle: respirationControlTitle,
    paragraphs: [],
    summary: "CO₂ artışı beyin omurilik sıvısının pH değerini düşürebilir. Solunum kaslarına giden sinyallerle artan havalandırma fazla CO₂’nin uzaklaşmasına yardım eder.",
  },
];

export const oxygenTransportTitle = "Gaz geçişi yönü ve dolaşım devresi";
export const oxygenPhTitle = "Tek O₂ basıncında üç pH eğrisi";
export const carbonDioxideReturnTitle = "Akciğerde dönüşümün yönü değişir";

export const gasTransportSupplements = [
  {
    title: "Gazı taşımak, kanı havayla doldurmak değildir",
    paragraphs: [
      "MEBİ örneğinde taşınan toplam oksijeni 100 birim kabul et. Yaklaşık 97 birim hemoglobine bağlı, 3 birim plazmada çözünmüş olarak gösterilir. Bu payda taşınan toplam oksijendir. Hemoglobinin doygunluğu, bağlanma yerlerinin doluluğunu ölçen ayrı bir orandır.",
    ],
    summary: "Kaynak örneğinde taşınan her 100 oksijen biriminin yaklaşık 97’si hemoglobine bağlı, 3’ü plazmada çözünmüştür. Doygunluk, bağlanma yerlerinin doluluk oranıdır.",
    table: {
      layout: "table" as const,
      headers: ["Taşınma biçimi", "Her 100 oksijen biriminde"],
      rows: [["Hemoglobine bağlı", "Yaklaşık 97"], ["Plazmada çözünmüş", "Yaklaşık 3"]],
    },
  },
  {
    title: oxygenTransportTitle,
    figureTitle: oxygenTransportTitle,
    paragraphs: [],
    summary: "Oksijen alveolden plazmaya geçip hemoglobine bağlanabilir. Akciğer toplardamarı kanı sol kalbe getirir. Aorttan dokulara ulaşan oksijen hemoglobinden ayrılıp doku sıvısından hücreye geçebilir.",
  },
  {
    title: oxygenPhTitle,
    figureTitle: oxygenPhTitle,
    appendSection: true as const,
    paragraphs: [
      "Kaynak grafiğinde pH 7,2, 7,4 ve 7,6 için üç eğri karşılaştırılır. Yatay eksende bir O₂ basıncı seç ve aynı dik çizginin üç eğriyle kesiştiği yükseklikleri bul. Aynı basınçta düşük pH eğrisinin daha aşağıda olması, hemoglobinin oksijene ilgisinin azaldığını gösterir.",
      "Grafiğin yönü kaynakla uyumludur. Yüzdeler 34, 28 ve 24 model P₅₀ değerleriyle hesaplanır. P₅₀ doygunluğun yüzde 50 olduğu O₂ basıncıdır. Çıkan yüzdeler örnek modelin değerleridir.",
    ],
    summary: "O₂ basıncı sabit tutulduğunda pH düşerse doygunluk eğrisi aşağı ve sağa kayar. Aynı yüzde 50 doygunluğa ulaşmak için daha yüksek O₂ basıncı gerekir.",
  },
  {
    title: carbonDioxideReturnTitle,
    figureTitle: carbonDioxideReturnTitle,
    paragraphs: [],
    summary: "CO₂ taşıyan kan sağ kalpten akciğer kılcalına gider. Çözünmüş CO₂ doğrudan, bağlı CO₂ hemoglobinden ayrılarak alveole geçebilir. Bikarbonat yeniden alyuvara girip CO₂’ye dönüşürken klorür plazmaya çıkar.",
  },
];
