import type { GuideSection, WorkedExample } from "./guides/types";

export const pollutionPreventionTitle = "Önleme, tasarruf ve ölçülebilir karar";
export const atmosphereTitle = "Hava: sera etkisi ile ozonun konumu";

export const preventionMeasures = [
  ["Daha düşük tehlikeli madde seçimi", "Üretime girecek maddenin tehlikesini ve aynı işi yapıp yapmadığını değerlendir."],
  ["Güvenli ayırma ve bertaraf", "Tehlikeli atığı ayrı topla. Uygun arıtma ve bertaraf yoluna gönder."],
  ["Atık miktarını azaltma", "Gereksiz girdiyi azalt. Önce daha az atık oluştur."],
  ["Kural, denetim ve ölçüm", "Tesisin çıkışını ölç ve alıcı ortama ilişkin kurallara uyumu denetle."],
  ["Biyolojik işlem", "Uygun organik atığı kompostla veya uygun bir arıtma basamağında biyolojik olarak parçala."],
  ["Enerji kaynağı seçimi", "Fosil yakıt kullanımını azaltabilecek enerji ve verimlilik seçeneklerini değerlendir."],
  ["Orman ve yeşil alan koruması", "Yerel ekosistemi koru. Kirleticinin kaynağındaki önlemleri de sürdür."],
] as const;

export const pollutionPreventionTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Önlem", "Uygulama yeri ve amacı"],
  rows: preventionMeasures.map(([measure, purpose]) => [measure, purpose]),
};

export const preventionLoads = [20, 12] as const;
export const removalFraction = 0.5;

export const pollutionPreventionExample: WorkedExample = {
  title: "Aynı arıtma oranı, farklı çıkış yükü",
  prompt: "Bir atölye, arıtıma 20 birim atık gönderiyor. Süreç değişikliğiyle bu miktar 12 birime iniyor. İki durumda da arıtma kendisine gelen atığın yarısını ayırıyor. Çıkış miktarlarını karşılaştır.",
  strategy: "Önce arıtmaya giren miktarı, sonra gerçek çıkış miktarını bul.",
  steps: [
    { label: "Girdileri ayır", explanation: "İlk durumda 20, ikinci durumda 12 birim atık arıtmaya ulaşır.", figureTitle: pollutionPreventionTitle },
    { label: "Kalanı hesapla", explanation: "Yarısı kalan miktarlar sırasıyla 20 × 0,5 = 10 ve 12 × 0,5 = 6 birimdir." },
  ],
  answer: "Aynı arıtma oranında çıkış yükü 10 birimden 6 birime iner.",
  check: "Kaynakta 8 birimlik azalma, bu örnekte çıkışta 4 birimlik azalma sağlar.",
  pitfall: "İki arıtımda da oran %50 diye çıkış yükünün aynı kaldığını düşünmek.",
};
