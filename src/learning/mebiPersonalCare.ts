import type { GuideSection, WorkedExample } from "./guides/types";

export const personalCareTitle = "Ambalajı, içeriği ve amacı ayır";

export const personalCareSamples = [
  {
    kind: "pump", label: "Sıvı sabun", shape: "Pompalı şişe", evidence: "Yüzey etkin madde",
    purpose: "El üzerindeki kirin suyla uzaklaşmasına yardımcı olur.",
    limit: "Pompa, ürünün pH’ını veya ciltteki etkisini göstermez. Ambalaj ve yeniden dolum ayrı değerlendirilir.",
  },
  {
    kind: "shampoo", label: "Şampuan", shape: "Kapaklı şişe", evidence: "Yüzey etkin madde",
    purpose: "Saç ve saçlı derideki yağlı kir ile kalıntıların uzaklaşmasına yardımcı olur.",
    limit: "Temizleme işlevinden saçın büyüme hızı veya sağlık etkisi çıkmaz. İçerik ve temas koşulu gerekir.",
  },
  {
    kind: "toothpaste", label: "Diş macunu", shape: "Tüp ve fırça", evidence: "Florür: bileşen örneği",
    purpose: "Fırçalama mekanik temizlik sağlar. Uygun ürünlerde florür mineyi çürüğe karşı korumaya katkı verir.",
    limit: "Tüp görünümü florür bulunduğunu göstermez. Etkin maddeyi ürün etiketi belirtir.",
  },
  {
    kind: "bleach", label: "Çamaşır suyu", shape: "Etiketli sıvı kap", evidence: "NaClO: etiket örneği",
    purpose: "Sodyum hipoklorit bazı dezenfektan ürünlerin etkin maddesidir.",
    limit: "Koruyucu kap görünümü içeriği kanıtlamaz. Başka temizlik ürünleriyle karıştırma.",
  },
  {
    kind: "tablets", label: "Katı hipoklorit", shape: "Katı ürün örneği", evidence: "Ca(OCl)₂: etiket örneği",
    purpose: "Kalsiyum hipoklorit, belirli su arıtma ve dezenfeksiyon ürünlerinde bulunabilir.",
    limit: "Kireç kaymağı adı bu bağlamda hipoklorit örneği için kullanılır. Sönmüş kireç Ca(OH)₂ ayrı bir maddedir.",
  },
] as const;

export const personalCareTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Örnek ürün", "Örnek işlev", "Görünüşün verebildiği bilgi"],
  rows: personalCareSamples.map(({ label, purpose, limit }) => [label, purpose, limit]),
};

export const personalCareExample: WorkedExample = {
  title: "Aynı tüp, aynı etkin madde mi?",
  prompt: "İki diş macunu tüpü aynı renkte. A’nın etiketinde florür yazıyor. B’nin etiketi görünmüyor. Görünüşe bakarak ikisinin de florürlü olduğunu söyleyebilir miyiz?",
  strategy: "Gördüğün ambalaj ile içeriği doğrulayan etiketi birbirinden ayır.",
  steps: [
    { label: "Ambalajı oku", explanation: "Tüp, maddenin nasıl sunulduğunu gösterir. A ile B’nin rengi aynıdır.", figureTitle: personalCareTitle },
    { label: "İçerik kanıtını oku", explanation: "A için florür bilgisi verilmiştir. B’nin bileşen listesi verilmediği için aynı sonuca varamayız." },
  ],
  answer: "A için florür doğrulanır. B’nin içeriği verilen bilgilerden belirlenemez.",
  check: "Karar rengin benzerliğine değil, her ürünün kendi etiketine dayanır.",
  pitfall: "Ambalaj biçimini veya marka rengini tek başına bileşen kanıtı saymak.",
};
