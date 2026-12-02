import type { GuideSection, WorkedExample } from "./guides/types";

export const quotientLimitTitle = "Payda limiti sıfırken bölümü ayrıca incele";
export const continuityJointsTitle = "İki birleşim noktasını ayrı denetle";
export const quotientLimitExampleTitle = "Ortak limit hangi sonucu zorunlu kılar?";
export const continuityJointsExampleTitle = "Orta parçanın eğimini ve sabitini bul";
export const rationalizationScope = "Ek pratik. 2026 TTKB 12.5.1.2(b), belirsizliği pay ve paydayı çarpanlarına ayırarak gideren limit örneklerine yer verir.";

export const limitNeighborhood = {
  pivot: 1,
  fNear: (x: number, common: number) => common + 2 * (x - 1),
  gNear: (x: number, common: number) => common + (x - 1),
  fAtPoint: (common: number) => common + 1,
  gAtPoint: (common: number) => common - 1,
  ratioLimit: (common: number) => common === 0 ? 2 : 1,
};

export const jointLimits = {
  first: -1,
  second: 2,
  left: (x: number) => 6 - (x + 1) ** 2,
  right: (x: number) => 3 + (x - 2) ** 2,
  middle: (x: number, slope: number) => slope * x + 6 + slope,
};

export const quotientLimitTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Soru", "Ortak limit 0", "Ortak limit 2"],
  rows: [
    ["Noktadaki f(1), g(1)", ...[0, 2].map((common) => `${limitNeighborhood.fAtPoint(common)}, ${limitNeighborhood.gAtPoint(common)}`)],
    ["Farkın limiti", "0", "0"],
    ["Bölümün limiti", ...[0, 2].map((common) => String(limitNeighborhood.ratioLimit(common)))],
  ],
};

export const continuityJointsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Birleşim", "Soldan yaklaşım", "Nokta değeri", "Sağdan yaklaşım"],
  rows: [
    ["x = −1", "6", "−a + b", "−a + b"],
    ["x = 2", "2a + b", "2a + b", "3"],
  ],
};

export const quotientLimitExample: WorkedExample = {
  title: quotientLimitExampleTitle,
  prompt: "x ≠ 1 iken f(x) = 2(x − 1) ve g(x) = x − 1. Ayrıca f(1) = 1 ve g(1) = −1. x, 1’e yaklaşırken fark ve bölüm hangi değerlere yaklaşır?",
  strategy: "Noktadaki değerleri, noktanın çevresindeki iki kuraldan ayır.",
  steps: [
    { label: "Açık ve dolu noktaları oku", explanation: "İki doğru da 0’a yaklaşır. Dolu noktalar f(1) = 1 ve g(1) = −1’i gösterir.", figureTitle: quotientLimitTitle },
    { label: "Fark kuralını uygula", explanation: "İki limit de sonlu. Farkın limiti 0 − 0 = 0." },
    { label: "Bölümde ortak çarpanı ayır", explanation: "Payda limiti 0, dolayısıyla bölüm kuralı uygulanamaz. Ancak x ≠ 1 iken g(x) ≠ 0 ve x − 1 sadeleşir.", expression: "2(x − 1)/(x − 1) = 2" },
  ],
  answer: "Farkın limiti 0, bölümün limiti 2.",
  check: "x = 0,9 için f(x) = −0,2 ve g(x) = −0,1. x = 1,1 için değerler 0,2 ve 0,1. Her iki bölüm de 2.",
  pitfall: "Ortak limit 0 ise 0/0’dan 1 çıkarma. Bölümün çevredeki kuralını incele.",
};

export const continuityJointsExample: WorkedExample = {
  title: continuityJointsExampleTitle,
  prompt: "f(x) solda 6 − (x + 1)², −1 ≤ x ≤ 2 aralığında ax + b, sağda 3 + (x − 2)². Her yerde sürekli olması için a ve b nedir?",
  strategy: "Her uçta dış dalın limitini, kapalı orta aralığın uç değerine eşitle.",
  steps: [
    { label: "Sol ucu birleştir", explanation: "x = −1’de soldaki parabol 6’ya yaklaşır. Orta aralık bu noktayı içerdiği için −a + b = 6.", figureTitle: continuityJointsTitle },
    { label: "Sağ ucu ayrıca birleştir", explanation: "x = 2’de sağdaki parabol 3’e yaklaşır. Orta dal hem soldan yaklaşımı hem nokta değerini verir.", expression: "2a + b = 3" },
    { label: "İki denklemi çöz", explanation: "İkinci denklemden ilkini çıkar. 3a = −3, dolayısıyla a = −1. İlk denklemden b = 5." },
  ],
  answer: "a = −1 ve b = 5.",
  check: "−x + 5, x = −1’de 6 ve x = 2’de 3 verir. Üç dal kendi aralığında polinomdur.",
  pitfall: "Yalnız bir birleşimi denetlemek yeterli değildir. İlk eşitliği sağlayan farklı eğimler sağ ucu açık bırakabilir.",
};
