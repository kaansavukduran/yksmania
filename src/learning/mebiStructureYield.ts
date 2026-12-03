import type { GuideSection, WorkedExample } from "./guides/types";

export const etheneStructureTitle = "Basit, molekül ve yapı formülünü karşılaştır";
export const yieldLossTitle = "Dönüşüm ve toplama kaybını ayır";

export const etheneReadings = [
  { label: "Basit formül", formula: "CH₂", note: "C : H en sade sayı oranı 1 : 2. Bu bilgi bir etilen molekülündeki gerçek toplamı vermez." },
  { label: "Molekül formülü", formula: "C₂H₄", note: "Bir etilen molekülünde 2 C ve 4 H var. İki alt indis de basit formüldekinin iki katı." },
  { label: "Yapı formülü", formula: "H₂C=CH₂", note: "İki karbon arasında çift bağ var. Her karbon, iki hidrojene birer tek bağla bağlanır." },
] as const;

export const etheneStructureTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Gösterim", "Eten (etilen) örneği", "Hangi bilgiyi verir?"],
  rows: etheneReadings.map(({ label, formula, note }) => [label, formula, note]),
};

export const yieldCauses: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Olası etken", "Önce neyi kontrol edersin?"],
  rows: [
    ["Girenin saflığı", "Etkin madde kütlesini ve kuramsal hesabın dayanağını."],
    ["Ayırma kaybı", "Oluşan ürün ile ayrılıp toplanan ürünün miktarlarını."],
    ["Tersinir süreç", "İleri ve geri tepkime birlikte sürerken kalan giren miktarını."],
    ["Yan ürün", "Tüketilen maddenin ne kadarının istenen ürüne dönüştüğünü."],
    ["Ortam koşulları", "Sıcaklık ve basınç verilerinin deneye ve hesaba uygunluğunu."],
    ["Uygulama hatası", "Hazırlama, aktarım ve kayıt adımlarının doğruluğunu."],
    ["Ölçüm hatası", "Dara, birim, cihaz kalibrasyonu ve ürün numunesinin saflığını."],
  ],
};

export const yieldComparison = [
  { label: "Az ürün oluştu", theoretical: 100, generated: 70, collected: 70, cause: "Bu modelde kuramsal miktarın 30 g altında ürün oluştu ve oluşan ürünün tamamı ayrıldı." },
  { label: "Ayırmada ürün kaldı", theoretical: 100, generated: 100, collected: 70, cause: "Bu modelde kuramsal miktarın tamamı oluştu, ayırmada 30 g elde edilemedi." },
] as const;

export const yieldLossExample: WorkedExample = {
  title: "Aynı yüzde verim, farklı aşama",
  prompt: "Aynı ürün için iki deneyin kuramsal kütlesi 100 g, ayrılan saf ürün kütlesi 70 g. Bu veriler tek başına ayırma kaybını gösterir mi?",
  strategy: "Kuramsal, oluşan ve ayrılan ürün kütlelerini üç ayrı satıra yaz.",
  steps: [
    { label: "Son oran", explanation: "Her iki deneyde de verim 70/100 × 100 = %70." },
    { label: "Aşama kontrolü", explanation: "70 g ürün oluşup hepsi ayrılmış olabilir. 100 g oluşup 70 g ayrılmış da olabilir.", figureTitle: yieldLossTitle },
  ],
  answer: "Ayırma kaybını belirlemek için ayırma öncesi oluşan ürünün ölçümü gerekir.",
  check: "İki senaryoda son 70 g aynı kalır. Fark oluşan ürünün kütlesindedir.",
  pitfall: "Son verim %70 olduğunda reaktifin tam %70’inin dönüştüğünü varsaymak.",
};
