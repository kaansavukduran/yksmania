import { cloverNodulesTitle } from "./rootMineralEvidence";
import type { GuideSection } from "./guides/types";

export const lichenObservationTitle = "Dalın üzerindeki likeni tanı";
export const anemoneObservationTitle = "Palyaço balığı anemonda nerede duruyor?";
export const symbiosisExchangeTitle = "Her canlı diğerine ne sağlıyor?";

export const symbiosisExchangeCases = [
  {
    name: "Baklagil ve bakteri",
    upper: "Nodüldeki bakteriler",
    lower: "Baklagil",
    down: "Bağlanmış\nazot",
    up: "Karbonlu\nbesin",
    detail: "Nodüldeki bakteriler atmosferdeki azotu bitkinin kullanabileceği bileşiklere dönüştürür. Bitki fotosentezden gelen karbonlu bileşiklerle bakterileri besler.",
  },
  {
    name: "Liken",
    upper: "Yeşil alg",
    lower: "Liken mantarı",
    down: "Fotosentez\nürünleri",
    up: "Nem tutan\nortam",
    detail: "Fotosentez yapan alg mantara organik karbon sağlar. Mantarın oluşturduğu yapı su tutmaya ve algi kurumaya karşı korumaya yardımcı olur.",
  },
  {
    name: "Anemon ve balık",
    upper: "Deniz anemonu",
    lower: "Palyaço balığı",
    down: "Sığınak",
    up: "Savunmaya\nkatkı",
    detail: "Anemonun dokunaçları balığa sığınak sağlar. Bazı eşleşmelerde balık anemonun düşmanlarını uzaklaştırabilir veya su dolaşımına katkı sağlayabilir.",
  },
  {
    name: "Akasya ve karınca",
    upper: "Akasya",
    lower: "Karıncalar",
    down: "Barınak\nve nektar",
    up: "Otçullara\nkarşı savunma",
    detail: "Bazı Afrika akasyaları karıncalara şişkin dikenlerde yuva ve nektar sağlar. Bazı karınca türleri de yaprak yiyen hayvanları uzaklaştırır. Etki karınca türüne ve koşullara bağlıdır.",
  },
] as const;

const exchangeTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Birliktelik", "İlk canlıdan ikinciye", "İkinci canlıdan ilke"],
  rows: symbiosisExchangeCases.map(example => [example.name, example.down.replace("\n", " "), example.up.replace("\n", " ")]),
};

export const communitySymbiosisSupplements = [
  {
    title: cloverNodulesTitle,
    figureTitle: cloverNodulesTitle,
    appendSection: true as const,
    paragraphs: ["Yoncanın ince köklerinde yuvarlak kabartıları bul. Bunlar bakterilerin yaşayabildiği nodüllerdir. Kabartıların biçimini fotoğrafta görebilirsin. Bağlanan azot miktarını öğrenmek için ölçüm gerekir."],
    summary: "Nodül, bitkiyle bakterinin kaynak alışverişinin gerçekleştiği yapıdır.",
  },
  {
    title: lichenObservationTitle,
    figureTitle: lichenObservationTitle,
    appendSection: true as const,
    paragraphs: ["Dalın üzerinde yayılan sarı lekeleri incele. Bu liken, bir mantar ile fotosentez yapabilen ortağının oluşturduğu yapıdır. Dal, likenin tutunduğu yüzeydir. Fotoğrafta hücreleri ayrı ayrı göremeyiz."],
    summary: "Likenin görünen gövdesi, mantarın oluşturduğu yapının içinde fotosentez yapan ortağı barındırır.",
  },
  {
    title: anemoneObservationTitle,
    figureTitle: anemoneObservationTitle,
    appendSection: true as const,
    paragraphs: ["Turuncu balıkların anemonun dokunaçları arasında bulunduğu yere bak. Deniz anemonu ve mercanlar aynı hayvan sınıfında farklı gruplardır. Fotoğraf sığınağın yerini gösterir. Balığın anemon üzerindeki etkisini anlamak için davranış ya da büyüme gözlemi gerekir."],
    summary: "Fotoğraftan iki canlının nerede bir arada durduğunu, gözlemden birbirlerini nasıl etkilediklerini öğrenirsin.",
  },
  {
    title: symbiosisExchangeTitle,
    figureTitle: symbiosisExchangeTitle,
    appendSection: true as const,
    table: exchangeTable,
    paragraphs: ["Önce iki yönde kimin ne kazandığını bul. Her ikisinin net etkisi olumluysa ilişki +/+ diye gösterilir. Ardından ortaklık sona erdiğinde her canlının ayrı yaşayıp üreyebildiğine bak. En az biri belirtilen koşullarda ortağına bağımlıysa ortaklık onun için zorunludur. İkisi de ayrı yaşayabiliyorsa ortaklık isteğe bağlıdır. Bir canlının yarar görmesi, ortağa ne kadar bağımlı olduğunu tek başına göstermez."],
    summary: "Yararın yönü ve ortağa bağımlılık iki ayrı sorudur. Her birini iki canlı için de incele.",
  },
];
