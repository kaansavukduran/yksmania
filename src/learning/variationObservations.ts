import type { GuideSection } from "./guides/types";

export const ladybirdVariationTitle = "Aynı uğur böceği türünde iki desen";
export const pepperVariationTitle = "Biber renginin nedeni nasıl ayırt edilir?";
export const snailVariationTitle = "Salyangozda kabuk rengi ve bant sayısı";
export const appleMutationTitle = "Fuji elmasında gövde hücresi kaynaklı renk değişimi";
export const tortoiseVariationTitle = "Gözlemden genetik nedene geçerken";

const observations: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek", "Gözlenebilen özellik", "Nedeni anlamak için"],
  rows: [
    ["Uğur böceği", "Ön kanatların zemin rengi ve benekleri", "Aynı türü karşılaştır. Kalıtımı kuşaklar boyunca incele."],
    ["Biber", "Meyve rengi", "Çeşit ve olgunlaşma evresini belirle."],
    ["Salyangoz", "Kabuk rengi ve sarmal bantlar", "Kabuk biçimlerinin kalıtımını ve ortamla ilişkisini ayrı ölç."],
    ["Fuji elması", "Meyve kabuğunun kırmızılığı", "Belgelenmiş dal kökenini ve aynı koşullardaki ölçümleri kullan."],
    ["Janus", "İki baş ve tek kabuk", "Gelişim geçmişini ve genetik kanıtı ayrı araştır."],
  ],
};

export const variationObservationSupplements = [
  {
    title: ladybirdVariationTitle, figureTitle: ladybirdVariationTitle, appendSection: true as const,
    paragraphs: [
      "Fotoğraftaki iki uğur böceği Harmonia axyridis türündendir. Birinin örtü kanadı koyu zemin üzerinde kırmızı, diğerininki turuncu zemin üzerinde koyu benekler taşır. Desen farkı iki ayrı tür gördüğümüz anlamına gelmez.",
      "Bu türde başlıca desenlerin kalıtımı incelenmiştir. Fotoğrafta fenotipi gözlemleriz. Belirli bir böceğin genotipini doğrulamak için kalıtım veya genetik inceleme gerekir.",
    ],
    summary: "Zemin rengi ile benek rengini ayrı tarif et. Türdeş bireyler farklı desen taşıyabilir.",
  },
  {
    title: pepperVariationTitle, figureTitle: pepperVariationTitle, appendSection: true as const,
    paragraphs: ["Kırmızı, sarı ve yeşil biberler aynı fotoğrafta görülüyor. Hem çeşide ait kalıtsal özellikler hem olgunlaşma evresi meyve rengini etkileyebilir. Hangi etkenin rol oynadığını görmek için aynı çeşidi farklı evrelerde veya farklı çeşitleri aynı evrede karşılaştır."],
    summary: "Rengi gözle. Nedeni sınamak için çeşit ile gelişim evresinden birini sabit tut.",
  },
  {
    title: snailVariationTitle, figureTitle: snailVariationTitle, appendSection: true as const,
    paragraphs: ["Aynı salyangoz türünde açık, koyu ve farklı bant desenli kabuklar görülür. Zemin rengini ve bantları iki ayrı ölçüt olarak kaydet. Belirli bir ortamda bir kabuk tipinin seçildiğini söylemek için hayatta kalma veya üreme verisi gerekir."],
    summary: "Varyasyon bireyler arasında gözlenir. Seçilimi değerlendirmek için farklı tiplerin üreme katkılarını karşılaştır.",
  },
  {
    title: appleMutationTitle, figureTitle: appleMutationTitle, appendSection: true as const,
    paragraphs: [
      "Araştırmacılar bir Fuji ağacında kabuğu daha kırmızı meyve veren bir dalı gözledi. Fotoğrafın solunda o daldan, sağında karşılaştırılan Fuji’den meyveler var. Aynı gözlem gününde alınan görüntüyü pigment ölçümleriyle birlikte değerlendirdiler.",
      "Bir dalda ortaya çıkan ve o daldan gelişen dokularda süren kalıcı farklılığa dal mutasyonu örnek verilebilir. Böyle bir hücre soyu vejetatif çoğaltmayla taşınabilir. Her kırmızı elmanın aynı nedenle renk aldığı sonucu çıkarılamaz.",
    ],
    summary: "Dalın kökeni ve karşılaştırma koşulları, fotoğraftaki renk farkı kadar önemlidir.",
  },
  {
    title: tortoiseVariationTitle, figureTitle: tortoiseVariationTitle, appendSection: true as const,
    paragraphs: ["Cenevre Doğa Tarihi Müzesi’ndeki Janus’un fotoğrafında bir kabuktan çıkan iki baş görülür. Bu bir gelişim özelliğidir. Fotoğraf, belirli bir DNA değişikliğini veya özelliğin kalıtıldığını tek başına göstermez."],
    table: observations,
    summary: "Gördüğün özelliği yaz. DNA değişikliği, kalıtım ve seçilim için bunlara özgü kanıt ara.",
  },
];
