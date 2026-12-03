import type { GuideSection, WorkedExample } from "./guides/types";

export const acidDepositionTitle = "Asit yağmuru ve yanma kirleticileri";

export const depositionPaths = [
  {
    formula: "SO₂", origin: "Kükürtlü yakıt veya volkan",
    product: "Sülfat ve sülfürik asit", figureProduct: "Sülfat",
    outcome: "Atmosferde dönüşür. Sülfat taşıyan parçacık ve damlalar yağışla ya da kuru birikimle taşınabilir.",
  },
  {
    formula: "NOₓ", origin: "Yüksek sıcaklıkta yanma",
    product: "Nitrat ve nitrik asit", figureProduct: "Nitrat",
    outcome: "Atmosferde dönüşür. Nitrat ve asit içeren maddeler yağışla veya kuru birikimle yüzeye ulaşabilir.",
  },
  {
    formula: "CO₂", origin: "Havada doğal olarak da bulunur",
    product: "Suda zayıf karbonik asit dengesi", figureProduct: "Karbonik asit",
    outcome: "Temiz yağış da yaklaşık pH 5,6 olabilir. Bu örneği SO₂ ve NOₓ kaynaklı ek asit birikiminden ayrı oku.",
  },
] as const;

export const acidDepositionTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Başlangıç", "Örnek kaynak", "Atmosferdeki dönüşüm"],
  rows: depositionPaths.map(({ formula, origin, product }) => [formula, origin, product]),
};

export const acidDepositionExample: WorkedExample = {
  title: "Kükürt salımı düşerse bütün asit birikimi durur mu?",
  prompt: "Bir bölgede kükürtlü yakıttan gelen SO₂ azaldı. Aynı bölgede yüksek sıcaklıktaki yanma ve NOₓ salımı devam ediyor. Sülfat ve nitrat yollarından hangisi açık kalabilir?",
  strategy: "Her başlangıç gazını kendi dönüşüm ürününe bağla.",
  steps: [
    { label: "Kükürt yolu", explanation: "SO₂ azalınca bu kaynaktan gelen sülfat katkısı azalabilir." },
    { label: "Azot yolu", explanation: "NOₓ salımı devam ederse nitrat ve nitrik asit oluşumuna katkı devam edebilir.", figureTitle: acidDepositionTitle },
  ],
  answer: "NOₓ üzerinden asit birikimi devam edebilir. Toplam etki için iki yolun ölçümleri gerekir.",
  check: "Yağışlı ve kuru birikim ölçümlerini ayrı karşılaştır.",
  pitfall: "Tek bir başlangıç gazı azaldığında bütün birikimin sıfır olacağını varsaymak.",
};
