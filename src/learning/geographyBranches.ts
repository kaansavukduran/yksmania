import type { GuideSection, WorkedExample } from "./guides/types";
import { treeFig } from "./sectionFigures/turkishFigures060Kit";

export const geographyBranchesTitle = "Araştırma sorusundan coğrafya dalına";
export const geographyBranchesExampleTitle = "Aynı havzada nüfus ve yönetim";

const human = [
  { label: "Nüfus", title: "Nüfus coğrafyası", detail: ["Havzadan farklı illere taşınan kişi sayısı hangi köylerde artmış?"] },
  { label: "Siyasi", title: "Siyasi coğrafya", detail: ["İki ülke arasında havzanın yönetimi ve sınır anlaşmaları nasıl düzenlenmiş?"] },
  { label: "Ulaşım", title: "Ulaşım coğrafyası", detail: ["Yapılan köprü köylerin pazara erişimini nasıl değiştiriyor?"] },
];
const physical = [
  { label: "Su", title: "Hidrografya", detail: ["Akarsuyun debisi mevsime göre nasıl değişiyor?"] },
  { label: "Toprak", title: "Toprak coğrafyası", detail: ["Alüvyal toprak havzanın neresinde yaygın?"] },
  { label: "Bitki", title: "Bitki coğrafyası", detail: ["Vadi boyunca suya yakın bitki toplulukları nerelerde görülüyor?"] },
];

export const geographyBranchesFigure = treeFig({
  caption: "Bir yaprağı aç ve araştırma sorusunu oku. Çizgiyi geriye doğru izleyerek fiziki veya beşerî dalı bul.",
  alt: "Coğrafya ağacında iki ana dal. Beşerî altında nüfus, siyasi ve ulaşım. Fiziki altında su, toprak ve bitki. Her yaprak bir araştırma sorusu açar.",
  root: "Coğrafya",
  branches: [
    { label: "Beşerî", title: "Beşerî coğrafya", detail: ["İnsanların dağılışını, etkinliklerini ve mekânsal ilişkilerini inceler."], tone: "a", leaves: human },
    { label: "Fiziki", title: "Fiziki coğrafya", detail: ["Doğal ortamların dağılışını ve süreçlerini inceler."], tone: "b", leaves: physical },
  ],
  foot: "Aynı havzada farklı dalların soruları sorulabilir.",
});

const example: WorkedExample = {
  title: geographyBranchesExampleTitle,
  prompt: "Bir araştırma, havzadan taşınan hane sayısını köylere göre inceliyor. Bir diğeri iki ülkenin havzayı hangi sınır ve anlaşmalarla yönettiğini inceliyor. İki çalışmanın hangi dallara bağlandığını göster.",
  strategy: "Araştırılan ilişkiyi tek ifadeyle söyle. Şemada o ifadeyi taşıyan dalı bul.",
  steps: [
    { label: "İnsan hareketini ayır", explanation: "Taşınan hanelerin dağılışı göç bilgisidir. Nüfus coğrafyasına bağlanır.", figureTitle: geographyBranchesTitle },
    { label: "Yönetim ilişkisini ayır", explanation: "Devletlerin sınır ve anlaşmaları siyasi coğrafyaya bağlanır.", figureTitle: geographyBranchesTitle },
    { label: "Ana dalı belirle", explanation: "İki çalışma da insan ilişkileri üzerine kurulur. Şemada ikisi de beşerî coğrafyaya bağlıdır." },
  ],
  answer: "Birinci araştırma nüfus coğrafyası, ikinci araştırma siyasi coğrafya.",
  check: "Akarsuyun debisi ölçülseydi ana ilişki doğal su düzeni olurdu ve hidrografyaya bağlanırdı.",
  pitfall: "Metinde akarsu geçtiği için tüm soruları hidrografyaya bağlamak.",
};

export const geographyBranchesSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: geographyBranchesTitle,
  figureTitle: geographyBranchesTitle,
  paragraphs: [
    "Sınıflandırma şemasında üst kutu bütün alanı, alt kutu daha dar çalışma konusunu gösterir. Önce hangi ilişkinin incelendiğini bul. Dalı, araştırmanın geçtiği yere bakarak seçme.",
    "Beşerî coğrafya nüfus, siyasi ilişkiler ve ulaşım gibi insan merkezli dağılışları açıklar. Doğal su, toprak ve bitki ilişkileri fiziki coğrafyanın bu şemadaki örnekleridir.",
  ],
  table: {
    layout: "table",
    headers: ["Ana dal", "Araştırma dalı", "Örnek soru"],
    rows: [...human.map(({ title, detail }) => ["Beşerî", title, detail[0]]), ...physical.map(({ title, detail }) => ["Fiziki", title, detail[0]])],
  },
  summary: "Bir konunun dalını, sorunun ölçtüğü ilişki belirler. Göç, nüfus dalına, sınır ve anlaşmalar siyasi dala bağlanır.",
  appendSection: true,
  examples: [example],
};
