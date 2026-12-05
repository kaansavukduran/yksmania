import type { WorkedExample } from "./guides/types";

export const earthDynamoTitle = "Dünya’nın alanı nerede oluşur?";
export const magnetosphereTitle = "Güneş rüzgârı ve manyetosfer";
export const auroraPhotoTitle = "Uzay istasyonundan görülen kutup ışıkları";
export const atmosphereProtectionTitle = "Yüklü parçacık ve morötesi ışık";
export const auroraPhotoSource = "https://images.nasa.gov/details/iss072e451060";
export const auroraPhotoUsage = "https://www.nasa.gov/nasa-brand-center/images-and-media/";

export const particleStages = [
  { label: "Gündüz tarafı", detail: "Güneş rüzgârı, Güneş’ten gelen yüklü parçacık akışıdır. Gündüz tarafında manyetosfer sıkışır, gece tarafında uzar." },
  { label: "Kutup bölgesi", detail: "Bir kısım elektron, alan çizgileri boyunca kutup bölgelerinin üst atmosferine ulaşabilir." },
  { label: "Işıma", detail: "Elektron çarpışmaları oksijen ve azota enerji aktarır. Uyarılmış atom ve moleküller ışık yayar." },
] as const;

export const particleShielding = [
  { label: "Yüklü parçacık", input: "Elektron ve iyonlar", effect: "Manyetik kuvvet hareket yönünü değiştirebilir.", route: "Yörünge alanla etkileşebilir." },
  { label: "Morötesi ışık", input: "Morötesi fotonlar", effect: "Atmosferdeki ozon, morötesinin önemli bir bölümünü soğurur.", route: "Manyetik alanda yüklü parçacık gibi sapmaz." },
] as const;

const example: WorkedExample = {
  title: "Kutup ışığı varsa manyetik alan koruyor mu?",
  prompt: "Bir öğrenci kutup ışığı fotoğrafına bakıp “Manyetosfer Güneş’ten gelen her şeyi engelleseydi gökyüzü parlamazdı” diyor. Işıma ve korunma bir arada nasıl mümkün olur?",
  strategy: "Manyetik alanın parçacığı yönlendirmesiyle atmosferin ışık yaymasını ayır.",
  steps: [
    { label: "Güneş rüzgârını tanı", explanation: "Manyetosfer ile güneş rüzgârı etkileşir. Gelen parçacıkların büyük bölümü doğrudan atmosferin derinliklerine ulaşmaz.", figureTitle: magnetosphereTitle },
    { label: "Işığın kaynağını bul", explanation: "Bir kısım elektron kutup bölgelerindeki üst atmosfere ulaşır. Uyardığı oksijen ve azot ışık yayar.", figureTitle: auroraPhotoTitle },
    { label: "Başka bir korumayı ayır", explanation: "Güneş’ten gelen morötesi ışığın önemli bir bölümü ozon tarafından soğurulur. Fotonlar elektrik yükü taşımadıkları için manyetik alanla elektron gibi sapmaz.", figureTitle: atmosphereProtectionTitle },
  ],
  answer: "Manyetosfer yüklü parçacıkların yolunu etkiler. Bazı elektronların kutup bölgelerinde atmosferle etkileşmesi, kutup ışıklarını oluşturabilir.",
  check: "Fotoğrafta görülen ışık, elektronların izlediği bütün yolları veya alan şiddetini göstermez.",
  pitfall: "Kutup ışığı ile Güneş’in morötesi ışığını ve manyetosfer ile ozon tabakasını birbiriyle karıştırma.",
};

export const earthFieldSupplements = [
  {
    title: earthDynamoTitle,
    figureTitle: earthDynamoTitle,
    paragraphs: [
      "Dünya’nın demir ve nikelce zengin iç çekirdeği katıdır. Onu çevreleyen dış çekirdek sıvıdır. Isı ve bileşim farkları, elektrik ileten dış çekirdekte akış oluşturur.",
      "Dönen Dünya’daki iletken sıvı hareketi ve elektrik akımları, alanı sürdüren jeodinamonun parçasıdır. Yüzeye yakın küçük bir çubuk mıknatıs düşünmek alanın biçimini canlandırmaya yardım eder. Alanın kaynağını, iç çekirdekte duran bir çubuk mıknatısa bağlama.",
    ],
    summary: "Katı iç çekirdeğin çevresindeki hareketli ve iletken sıvı dış çekirdek, Dünya’nın ana manyetik alanını sürdüren jeodinamonun bulunduğu yerdir.",
    appendSection: true as const,
  },
  {
    title: magnetosphereTitle,
    figureTitle: magnetosphereTitle,
    paragraphs: [
      "Dünya’nın manyetik alanının uzayda güneş rüzgârıyla etkileştiği bölgeye manyetosfer denir. Güneş’e bakan taraf sıkışır. Karşı taraf uzayda geniş bir kuyruk oluşturur.",
      "Manyetosfer gelen yüklü parçacıkların büyük bölümünü saptırabilir ve bazılarını hapsedebilir. Bir kısmının üst atmosfere ulaşabileceği yollar vardır. Atmosferi koruyan süreçler birlikte işler ve bir çizim tek başına atmosfer kaybını ya da korunma etkisini ölçmez.",
    ],
    summary: "Güneş rüzgârı yüklü parçacık taşır. Gündüz tarafında sıkışan manyetosfer, gece tarafında uzar. Kutup bölgelerinden üst atmosfere ulaşabilen elektronlar ışımaya yol açabilir.",
    appendSection: true as const,
  },
  {
    title: auroraPhotoTitle,
    figureTitle: auroraPhotoTitle,
    paragraphs: [
      "NASA’nın 4 Ocak 2025 tarihli fotoğrafında Uluslararası Uzay İstasyonu’ndan Saint Lawrence Körfezi üzerinde görülen yeşil ve kırmızı kutup ışıkları var.",
      "Üst atmosferde hız kazanmış elektronlar, oksijen ve azotla çarpışır. Enerji alan atom ve moleküller ışık yayar. Oksijenin yeşil ve kırmızı çizgileri farklı yüksekliklerde öne çıkabilir. Renkler, yalnız fotoğrafa bakarak manyetik alanın şiddetini veya kesin yüksekliği ölçmeye yetmez.",
    ],
    summary: "Kutup ışığı, üst atmosferde uyarılan atom ve moleküllerden gelir. Fotoğraftaki yeşil ve kırmızı bantlar gerçek ışımadır.",
    appendSection: true as const,
  },
  {
    title: atmosphereProtectionTitle,
    figureTitle: atmosphereProtectionTitle,
    paragraphs: [
      "Hareket eden yüklü parçacığın yönü manyetik kuvvetle değişebilir. Ozonun soğurduğu morötesi ışık elektrik yükü taşıyan parçacık akışı değildir. Aynı çizimde iki farklı süreci sırayla karşılaştır.",
      "Bu şemada yüklü bir parçacığın yolu sadece örnek olarak çizildi. Gerçek yol hıza, yüke, etkileştiği alana ve başlangıç konumuna bağlıdır.",
    ],
    summary: "Manyetosfer, yüklü parçacık akışını etkiler. Stratosferdeki ozon morötesi ışığın önemli bir bölümünü soğurur.",
    table: {
      layout: "table" as const,
      headers: ["Güneş’ten gelen", "Örnek", "Etkileşim"],
      rows: particleShielding.map(({ label, input, effect }) => [label, input, effect]),
    },
    examples: [example],
    appendSection: true as const,
  },
];
