import type { WorkedExample } from "./guides/types";

export const pressureAreaToolTitle = "Aynı kuvvet daha küçük yüzeye yayılırsa";
export const snowshoePressureTitle = "Karda ayakkabı ve geniş taban";
export const loadPressureTitle = "Tekerlek ve paletin temas alanı";
export const snowshoePhotoTitle = "Kar ayakkabısının geniş tabanı";
export const snowVehiclePhotoTitle = "Kar aracının yere değen paletleri";
export const haulTruckPhotoTitle = "Yük kamyonunda geniş tekerler";
export const fixedLoadAreaExampleTitle = "Aynı yükü daha geniş bir yüzeye dağıt";

export const toolPairs = [
  {
    label: "Çivinin iki ucu", force: 6, small: 1, large: 12, unit: "mm²", toMetresSquared: 0.000001,
    detail: "Dengede ve aynı doğrultuda itilen çivinin iki ucundaki kuvvet büyüklüğü eşittir. Küçük uç birim alana daha çok kuvvet aktarır.",
  },
  {
    label: "Ekmek bıçağı", force: 12, small: 2, large: 10, unit: "mm²", toMetresSquared: 0.000001,
    detail: "Ekmek üzerinde aynı büyüklükte kuvvet için dar temas yüzeyi daha büyük ortalama basınç uygulayabilir. Ekmek ve bıçağın gerçek davranışı sürtünme ve hareketten de etkilenir.",
  },
] as const;

export const groundPairs = {
  snow: { force: 500, small: .025, large: .1, narrow: "Normal taban", wide: "Kar ayakkabısı" },
  vehicle: { force: 10_000, small: .2, large: .5, narrow: "Dar temas", wide: "Geniş temas" },
} as const;

export function groundPressure(load: number, area: number) {
  return load / area;
}

const example: WorkedExample = {
  title: fixedLoadAreaExampleTitle,
  prompt: "Aynı araç iki farklı düzenekte de yatay zemine toplam 10.000 N dik kuvvet uyguluyor. İlk düzenekte toplam temas alanı 0,20 m², ikincide 0,50 m². İki ortalama basıncı karşılaştır.",
  strategy: "Dik kuvvetin sabit olduğunu kontrol et. Her düzeneğin toplam temas alanını ayrı paydaya yaz.",
  steps: [
    { label: "Dar temas için", expression: "10.000 N ÷ 0,20 m² = 50.000 Pa", explanation: "Verilen alan, tüm teker ve paletlerin zemine değen alanlarının toplamıdır.", figureTitle: loadPressureTitle },
    { label: "Geniş temas için", expression: "10.000 N ÷ 0,50 m² = 20.000 Pa", explanation: "Aynı yük daha geniş alanla paylaşıldığı için ortalama basınç azalır." },
    { label: "Oranı kontrol et", expression: "20.000 / 50.000 = 0,40", explanation: "Temas alanı 2,5 katına çıktı. Basınç ilkinin 1/2,5’i oldu." },
  ],
  answer: "Dar temasta 50.000 Pa, geniş temasta 20.000 Pa. Geniş temasta basınç %60 daha küçüktür.",
  check: "50.000 Pa · 0,20 m² = 20.000 Pa · 0,50 m² = 10.000 N.",
  pitfall: "Paletin veya lastiğin tamamının çevre alanını payda alma. Yalnız zeminle temas eden toplam alanı kullan.",
};

export const pressureAreaSupplements = [
  {
    title: pressureAreaToolTitle,
    figureTitle: pressureAreaToolTitle,
    paragraphs: [
      "Çivinin geniş başı ve küçük ucunu düşün. Çivi dengedeyken iki taraftan aldığı zıt kuvvetler eşit büyüklüktedir. Çivinin karşı yüzeylere uyguladığı kuvvetlerin büyüklükleri de eşittir. Farklı temas alanları farklı ortalama basınç oluşturur.",
      "Ekmek bıçağında bıçağın kesiğe değen dar bölgesi önemlidir. Aynı kuvvet, daha dar temas alanında daha büyük ortalama basınç yapar.",
    ],
    summary: "Çivinin ve bıçağın temas yüzleri daraldığında aynı dik kuvvet daha yüksek ortalama basınç oluşturur.",
    appendSection: true as const,
  },
  {
    title: snowshoePressureTitle,
    figureTitle: snowshoePressureTitle,
    paragraphs: [
      "Aynı yükün normal ayakkabıyla ve kar ayakkabısıyla taşıdığı toplam alanı karşılaştır. Kar ayakkabısı birim alana düşen kuvveti düşürebilir.",
      "Yumuşak kara batma, kara uygulanan ortalama basıncın yanı sıra karın yapısına bağlıdır. Aynı mantık kumdaki iki özdeş tuğla için de geçerlidir. Önceki tuğla çiziminde küçük tabanın daha yüksek ortalama basınç verdiğini bul. Bu modeller gerçek batma derinliğini ölçmez.",
    ],
    summary: "Geniş taban aynı yükü yayıp ortalama basıncı azaltır. Karın türü batma miktarını ayrıca etkiler.",
    appendSection: true as const,
  },
  {
    title: snowshoePhotoTitle,
    figureTitle: snowshoePhotoTitle,
    paragraphs: ["Kar üzerinde görülen çiftin çerçevesi ve taban kaplaması normal bir ayakkabıdan daha geniş temas alabilir. Fotoğraf boyut karşılaştırmasına yardım eder, alanın ölçüsü modelde ayrı verilir."],
    summary: "Çerçevenin karla temas edebilen geniş yüzeyini fotoğrafta bul.",
    appendSection: true as const,
  },
  {
    title: loadPressureTitle,
    figureTitle: loadPressureTitle,
    paragraphs: [
      "Çok geniş lastik veya palet, ağırlığın zemine etki ettiği toplam alanı artırabilir. Aynı araç yükü sabit tutulduğunda bu, ortalama basıncı düşürür.",
      "Araçlar farklı ağırlıktaysa sadece paletin biçimine bakarak basınç sırası verilemez. Her biri için dik kuvveti kendi temas alanına böl.",
    ],
    summary: "Aynı yükte daha geniş alan daha küçük ortalama basınç yapar. Araç ağırlıkları farklıysa F/A oranlarını ayrı hesapla.",
    examples: [example],
    appendSection: true as const,
  },
  {
    title: haulTruckPhotoTitle,
    figureTitle: haulTruckPhotoTitle,
    paragraphs: ["Ağır yük taşıyan araçların geniş lastikleri basılan alanı artırabilir. Sert zeminde lastiklerin tüm dış yüzeyi değil, yalnız zemine değen kısmı etkilidir. Bu fotoğraf tekerin biçimini gösterir, aracın gerçek zemine uyguladığı basıncı ölçmez."],
    summary: "Geniş lastiğin zemine değen kısmını düşün. Aracın basıncını bulmak için yükü ve toplam temas alanını ayrı ölç.",
    appendSection: true as const,
  },
  {
    title: snowVehiclePhotoTitle,
    figureTitle: snowVehiclePhotoTitle,
    paragraphs: ["Karlı zemindeki aracın altında iki palet var. Yalnız alt taraftaki zemine basan bölümlerin alanı yükün ortalama basıncını belirler."],
    summary: "Paletin karda duran alt bölümünü üstteki boşta dönen bölümden ayır.",
    appendSection: true as const,
  },
];
