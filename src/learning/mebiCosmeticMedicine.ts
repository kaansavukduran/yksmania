import type { GuideSection, WorkedExample } from "./guides/types";

export const cosmeticLabelTitle = "Kozmetik etiketinde bileşen görevleri";
export const medicineFormsTitle = "İlaç biçimi hangi işi kolaylaştırır?";
export const medicineLabelTitle = "İlacın kullanım ve saklama bilgisi";

type LessonTable = NonNullable<GuideSection["table"]>;

export const cosmeticRoles = [
  { label: "Koruyucu", purpose: "Mikrobiyal dayanım", detail: "Bazı koruyucular ürünün kullanım ve saklama süresince mikrobiyal bozulmayı sınırlandırmaya yardımcı olur. Ürün bileşimi ve kullanım koşulu önemlidir." },
  { label: "Renk verici", purpose: "Görünüm", detail: "Bazı bileşenler ürünün ya da uygulandığı yüzeyin görünümünü değiştirir. Ağır metal kalıntısı olasılığı, renk vericinin göreviyle aynı bilgi değildir." },
  { label: "Koku bileşeni", purpose: "Koku", detail: "Koku bileşenleri ürünün kokusunu değiştirir. Bazı kişiler belirli koku bileşenlerine duyarlı olabilir." },
  { label: "Formül yardımcısı", purpose: "Doku ve kararlılık", detail: "Emülgatör, çözücü ve benzer yardımcıların görevleri farklıdır. Ftalat adı tek başına bütün türevler veya bütün kullanımlar hakkında sonuç vermez." },
] as const;

export const cosmeticRolesTable: LessonTable = {
  layout: "table",
  headers: ["Bileşen grubu", "Örnek görev", "Yorumda koşul"],
  rows: cosmeticRoles.map(({ label, purpose, detail }) => [label, purpose, detail]),
};

export const medicineForms = [
  { id: "tablet", label: "Tablet ve kapsül", form: "Katı birim", purpose: "Ölçülü sunum", detail: "Kaplama tadı maskeleyebilir, bileşeni koruyabilir veya salımı düzenleyebilir. Formül verilmeden tabletin bölünebildiği sonucuna varılmaz." },
  { id: "syrup", label: "Şurup", form: "Sıvı ürün", purpose: "Hacimle ölçüm", detail: "Sıvı form, ürünün kendi ölçüm bilgisiyle kullanılır. Aynı hacimde iki farklı ürün aynı miktarda etkin madde taşımayabilir." },
  { id: "ointment", label: "Merhem", form: "Yarı katı ürün", purpose: "Yüzeye uygulama", detail: "Taşıyıcı ve kıvam bileşenleri yüzeye sürülebilir yapıyı destekler. Merhem biçimi tek başına etkin maddeyi göstermez." },
  { id: "injectable", label: "Enjektabl ürün", form: "Steril ambalaj örneği", purpose: "Uygun uygulama yolu", detail: "Ürün özel uygulama yolu ve profesyonel uygulama gerektirebilir. Ambalaj biçimi acil kullanım, doz veya uygulama yetkisi vermez." },
] as const;

export const medicineFormsTable: LessonTable = {
  layout: "table",
  headers: ["Sunum", "Ürün biçimi", "Örnek işlev", "Ayrıca doğrulanacak bilgi"],
  rows: medicineForms.map(({ label, form, purpose, detail }) => [label, form, purpose, detail]),
};

export const medicineLabelTable: LessonTable = {
  layout: "table",
  headers: ["Bilgi", "Nereden okunur?"],
  rows: [
    ["Etkin madde ve miktar", "Her ürünün kendi ambalajı ve kullanma talimatı."],
    ["Doz aralığı ve uygulama yolu", "Ürün talimatı ve gerektiğinde hekim veya eczacının yönlendirmesi."],
    ["Bölme, çiğneme ve açma", "O ürün için belirtilen talimat. Şekle veya çizgiye bakarak karar verilmez."],
    ["Saklama ve son kullanma", "Ambalaj ve kullanma talimatı. Açıldıktan sonra ayrı süre veya koşul yazılabilir."],
  ],
};

export const medicineExample: WorkedExample = {
  title: "Aynı biçimdeki tabletler aynı bilgi verir mi?",
  prompt: "İki tablet aynı boyda ve renktedir. Bir kutuda etkin madde ve salım türü yazıyor. Öteki tabletin etiket bilgisi bilinmiyor. Tabletlerin salım türlerini eşitleyebilir miyiz?",
  strategy: "Her ürün için görünüşten gözlenen bilgiyi, etikette yazan bilgiden ayır.",
  steps: [
    { label: "Görünen biçimi kaydet", explanation: "İkisi de katı birim olarak görülüyor. Bu bilgi formülle ilgilidir, tek başına salım süresini vermez.", figureTitle: medicineFormsTitle },
    { label: "Etiketi kontrol et", explanation: "İlk ürünün salım türü kendi kutusundan okunabilir. İkinci ürün için etiketi görmeden çıkarım yapılamaz." },
  ],
  answer: "İlk ürünün salım türü kutudan okunur. İkinci ürün için veri eksik.",
  check: "Görünüş ve üreticinin salım bilgisi ayrı sütunlara yazılabilir.",
  pitfall: "Boyut, renk veya biçim benzerliğini etkin madde ve salım eşitliği saymak.",
};
