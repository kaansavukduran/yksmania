import type { GuideSection, WorkedExample } from "./guides/types";

export const conservationBoundaryTitle = "Önce sistemin sınırını çiz";

export const massSystems = [
  { label: "Kapalı kap", initial: 135, enters: 0, leaves: 0, finalLabel: "Son içerik", info: "119 g kalay ile 16 g oksijen başlangıçta sınırın içindedir. 135 g, kabın kendi kütlesi çıkarıldıktan sonra kalan içerik kütlesidir.", equation: "2 Sn(k) + O₂(g) → 2 SnO(k)" },
  { label: "Açık kapta kalay", initial: 119, enters: 16, leaves: 0, finalLabel: "Kalan katı", info: "Açık düzende katı tartılır. Dışarıdan gelen 16 g oksijen, katıdaki kütle artışını açıklar.", equation: "2 Sn(k) + O₂(g) → 2 SnO(k)" },
  { label: "Açık kapta karbon", initial: 12, enters: 32, leaves: 44, finalLabel: "Kalan katı", info: "Karbon tamamen yanarken tepkimeye 32 g oksijen katılır. Oluşan 44 g karbon dioksit ortam havasına geçer.", equation: "C(k) + O₂(g) → CO₂(g)" },
] as const;

export const conservationBoundaryTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Tartım sınırı", "İlk (g)", "Giren (g)", "Çıkan (g)", "Son (g)"],
  rows: massSystems.map(({ label, initial, enters, leaves }) => [label, initial, enters, leaves, initial + enters - leaves].map(String)),
};

export const conservationBoundaryExample: WorkedExample = {
  title: "Kabın dışına giden ürünü kütle hesabında bul",
  prompt: "X ve Y tepkimesinde 2,4 g X ile 3 g Y tamamen tepkimeye giriyor. Kapta 1,2 g Z kalıyor. Gaz hâlindeki K’nin tamamı kaptan çıkıyorsa K kaç gramdır?",
  strategy: "Kapta kalan kütle ile sınırdan çıkan kütleyi ayrı tut.",
  steps: [
    { label: "Başlangıç kütlesi", explanation: "Maddelerin toplamı 2,4 + 3 = 5,4 g." },
    { label: "Kalan ve çıkan", explanation: "Başlangıcın 1,2 g’ı kapta kaldı. Çıkan gazın kütlesi 5,4 − 1,2 = 4,2 g.", figureTitle: conservationBoundaryTitle },
  ],
  answer: "4,2 g K çıkar.",
  check: "Kapta kalan 1,2 g ile çıkan 4,2 g birlikte 5,4 g eder.",
  pitfall: "Açık kaptaki son tartımı, ürünlerin tamamının kütlesi olarak kullanmak.",
};
