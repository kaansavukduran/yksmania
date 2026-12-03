import type { GuideSection, WorkedExample } from "./guides/types";

export const polymerPatternsTitle = "A ve B birimlerinin sırasını karşılaştır";
export const polymerProductUsesTitle = "Polimeri üründeki göreviyle eşleştir";
export const polymerRecyclingTitle = "Toplanan malzemenin yolu";

export const polymerPatterns = [
  { label: "Tek tür", units: ["A", "A", "A", "A", "A", "A", "A", "A"], detail: "A ile gösterilen birimler aynı tür monomerden gelir." },
  { label: "Dönüşümlü", units: ["A", "B", "A", "B", "A", "B", "A", "B"], detail: "İki monomerden gelen birimler bu örnekte sırayla dizilir." },
  { label: "Bloklu", units: ["A", "A", "A", "A", "B", "B", "B", "B"], detail: "A ve B sayısı dönüşümlü örnektekiyle aynıdır. Bu kez birimler ayrı kümeler hâlinde bulunur." },
] as const;

export const polymerPatternsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kesit", "Dizi", "A sayısı", "B sayısı"],
  rows: polymerPatterns.map(({ label, units }) => [label, units.join("–"), String(units.filter((unit) => unit === "A").length), String(units.filter((unit) => unit === "B").length)]),
};

export const polymerPatternExample: WorkedExample = {
  title: "Sekiz birim aynı diziyi verir mi?",
  prompt: "Bir zincir parçası ABABABAB, öteki AAAABBBB biçiminde verilmiştir. Toplam A ve B sayıları eşit mi? Birimlerin sırası da eşit mi?",
  strategy: "Önce tür başına say. Ardından bitişik harfleri karşılaştır.",
  steps: [
    { label: "Birim sayılarını bul", explanation: "İki kesitte de dört A ve dört B vardır. Toplam sekiz birim." },
    { label: "Komşuları karşılaştır", explanation: "İlk zincirde birimler dönüşümlü. İkinci zincirde önce A, sonra B blokları var.", figureTitle: polymerPatternsTitle },
  ],
  answer: "Sayıları eşit, dizilişleri farklıdır.",
  check: "Her iki zincirde toplam sekiz harf var. Kesit sıralarını soldan sağa ayrı oku.",
  pitfall: "Yalnız birim sayısından zincir dizilişini çıkarmak.",
};

export const polymerProductUses = [
  { id: "glove", label: "Kauçuk", object: "Eldiven", purpose: "Elastik malzeme", detail: "Kauçuk ailesinde doğal ve sentetik türler bulunur. Bazı eldiven ve tabanlar elastikiyetten yararlanır. Görünüş, eldiven malzemesini kesinleştirmez." },
  { id: "bag", label: "PE", object: "Ambalaj filmi", purpose: "Esnek ambalaj", detail: "Bazı poşet ve filmler polietilendir. Günlük naylon sözcüğü PE ile poliamidin eş anlamlı olduğu anlamına gelmez." },
  { id: "vest", label: "Aramid", object: "Koruyucu giysi", purpose: "Dayanıklı lif", detail: "Kevlar bir aramid lif örneğidir. Yük altında dayanım, ürün tasarımı ve kullanım koşulu birlikte değerlendirilir." },
  { id: "bottle", label: "PET", object: "İçecek şişesi", purpose: "Şişe ve lif", detail: "PET, polietilen tereftalattır. Bazı şişe ve polyester liflerde bulunur. Şişede tür kodu veya üretici işareti kontrol edilir." },
  { id: "pan", label: "PTFE", object: "Kaplamalı tava", purpose: "Düşük yapışma", detail: "PTFE, politetrafloroetendir. Bazı mutfak gereçlerinin kaplamasında kullanılır. Kaplamalı her yüzey aynı polimeri içermez." },
  { id: "plate", label: "PS", object: "Tek kullanımlık tabak", purpose: "Rijit veya köpük", detail: "Bazı servis ürünleri polistirenden üretilir. Aynı ürün biçimi farklı malzemeyle de üretilebilir." },
  { id: "window", label: "PVC", object: "Pencere profili", purpose: "Profil ve yalıtım", detail: "PVC, polivinil klorürdür. Bazı pencere profili, boru ve elektrik kablosu kılıflarında kullanılır." },
] as const;

export const polymerProductUsesTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Malzeme", "Ürün örneği", "Örnek işlev"],
  rows: polymerProductUses.map(({ label, object, purpose }) => [label, object, purpose]),
};

export const polymerRecyclingSteps = [
  { label: "Toplama", detail: "Ambalaj kodu malzeme türünü belirlemeye yardım edebilir. Malzemenin kabulü yerel toplama sistemine bağlıdır." },
  { label: "Ayırma", detail: "Toplanan ürünler tür ve kaliteye göre ayrılır. Kirlilik, karışık parçalar ve yerel kapasite sonucu etkileyebilir." },
  { label: "Yeniden işleme", detail: "Uygun malzeme işlenip yeni ürünün girdisi olabilir. Malzeme geri kazanımıyla enerji geri kazanımı farklı süreçlerdir." },
] as const;
