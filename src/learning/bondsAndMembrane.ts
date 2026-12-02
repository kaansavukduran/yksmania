import type { WorkedExample } from "./guides/types";

export const bondFamiliesTitle = "İyonu ve paylaşılan elektron çiftini ayır";
export const bondFamiliesExampleTitle = "Üç yapıda bağın niteliğini karşılaştır";
export const bondFamilies = [
  { formula: "MgO", parts: ["Mg²⁺", "O²⁻"], type: "İyonik", evidence: "Zıt yüklü iyonlar birbirini çeker. Bu çift kristal örgüyü temsil eder." },
  { formula: "HF", parts: ["H", "F"], type: "Polar kovalent", evidence: "Ortak elektron çifti flor tarafına daha yakındır. H kısmi pozitif, F kısmi negatiftir." },
  { formula: "Br₂", parts: ["Br", "Br"], type: "Apolar kovalent", evidence: "Aynı tür atomlar ortak çifti eşit çeker. Bağda kalıcı kutup oluşmaz." },
] as const;

export const bondFamiliesTable = {
  headers: ["Yapı", "Bağ", "Ayırt et"],
  rows: bondFamilies.map(({ formula, type, evidence }) => [formula, type, evidence]),
  layout: "table" as const,
};

export const bondFamiliesExample: WorkedExample = {
  title: bondFamiliesExampleTitle,
  prompt: "MgO, HF ve Br₂ içinde iyonik, polar kovalent ve apolar kovalent bağı ayır.",
  strategy: "Önce iyon varlığını kontrol et. Ortak bir elektron çifti varsa iki atomun çifti ne kadar çektiğini karşılaştır.",
  steps: [
    { label: "İyonik örneği ayır", explanation: "MgO’nun kristalinde Mg²⁺ ve O²⁻ iyonları çekimle tutulur. MgO burada formül birimidir.", figureTitle: bondFamiliesTitle },
    { label: "Eşit olmayan paylaşımı bul", explanation: "HF’de iki atom bir çift paylaşır. F bu çifti daha güçlü çektiği için bağ polardır." },
    { label: "Eşit paylaşımı bul", explanation: "Br₂’de iki atom aynıdır. Ortak çifti eşit çekmeleri bağı apolar yapar." },
  ],
  answer: "MgO iyonik, HF polar kovalent, Br₂ apolar kovalent.",
  check: "MgO’da Mg²⁺ ile O²⁻ yükleri tam, HF’deki yükler kısmidir.",
  pitfall: "Polar bağı, elektron çiftinin tümüyle öbür atoma geçmesi gibi düşünme.",
};

export const comparableTransportTitle = "Aynı yönde ilerleyen iki zar geçişini ayır";
export const comparableTransportExampleTitle = "İki taşıma biçiminin ortak yapısını bul";
export const lowParticles = 2;
export const transportPair = (high: number) => ({
  channel: { top: high, bottom: lowParticles, energy: false },
  pump: { top: lowParticles, bottom: high, energy: true },
});

export const comparableTransportExample: WorkedExample = {
  title: comparableTransportExampleTitle,
  prompt: "Eş hacimli iki zar modelinde ok üstten alta. Kanallı modelde üstte altı, altta iki tanecik var. ATP kullanan pompada üstte iki, altta altı tanecik var. Geçişlerin ortak özelliği nedir?",
  strategy: "Görünüşteki ok yönünü derişim yönünden ayır. Elektriksel etkiyi dışarıda bırakan bu modelde tanecik sayıları derişimi karşılaştırmaya yeter.",
  steps: [
    { label: "Kanalın yönünü oku", explanation: "6’dan 2’ye. Hareket çoktan aza ve kanaldan. Kolaylaştırılmış difüzyon için doğrudan ATP harcanmaz.", figureTitle: comparableTransportTitle },
    { label: "Pompanın yönünü oku", explanation: "2’den 6’ya. Hareket azdan çoğa. Bu modelde zar pompası doğrudan ATP kullanır." },
    { label: "Ortak olanı seç", explanation: "Her ikisinde zar proteini kullanılır. Derişime göre yön ve doğrudan ATP kullanımı farklıdır." },
  ],
  answer: "Her iki geçişte bir zar proteini görev alır.",
  check: "Sadece grafik üzerindeki aşağı yönlü oka bakarsan iki taşıma da aynı görünür. Üst ve alt derişimleri her panel için ayrı oku.",
  pitfall: "Bir proteinden geçiş gördüğünde sürecin mutlaka aktif taşıma olduğunu varsayma.",
};
