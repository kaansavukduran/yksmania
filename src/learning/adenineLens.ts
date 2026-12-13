import type { WorkedExample } from "./guides/types";

export const adenineLensTitle = "Adenin görmek ATP’yi tanımaya yeter mi?";
export const adenineCards = [
  { name: "DNA birimi", tag: "DNA", sugar: "Deoksiriboz", count: 1,
    role: "Bu birim DNA’nın parçasıdır. Hücrede DNA kalıtsal bilgiyi saklar." },
  { name: "RNA birimi", tag: "RNA", sugar: "Riboz", count: 1,
    role: "Bu birim RNA’nın parçasıdır. Örneğin haberci RNA, protein üretiminde kullanılan bilgiyi taşır." },
  { name: "ATP", tag: "ATP", sugar: "Riboz", count: 3,
    role: "ATP de bir nükleotittir. Kas hücresinde kasılma için gereken enerjinin aktarımında görev alır." },
] as const;
export type CaseIndex = 0 | 1 | 2;
const cases = [adenineCards[2], adenineCards[0], adenineCards[1]] as const;

export function adenineLens(index: CaseIndex, sugar: boolean, phosphate: boolean) {
  const sample = cases[index];
  const rows = adenineCards.map(card => ({
    ...card, matches: (!sugar || card.sugar === sample.sugar) && (!phosphate || card.count === sample.count),
  }));
  const possible = rows.filter(card => card.matches);
  const evidence = ["Adenin", sugar && sample.sugar, phosphate && sample.count + " fosfat"].filter(Boolean).join(" · ");
  const inference = possible.length === 1
    ? "Tek aday " + possible[0].name + ". " + possible[0].role
    : possible.length === 3 ? "Üç aday da uyuyor. Üçünde de aynı azotlu baz var."
    : sugar ? "RNA birimi ve ATP kaldı. İkisinde de riboz var. Fosfat gruplarını karşılaştır."
    : "DNA birimi ve RNA birimi kaldı. İkisinde de birer fosfat saydık. Şeker türlerini karşılaştır.";
  return { rows, evidence, inference };
}

const example: WorkedExample = {
  title: "Şeker aynıysa görev de aynı mı?",
  prompt: "Bir kartta adenin, riboz ve bir fosfat grubu yazıyor. Kart DNA veya RNA zincirinin içindeki bir birimi ya da ATP’yi gösteriyor. Bu üç adaydan hangisi uyuyor?",
  strategy: "Önce aynı bileşeni taşıyan adayları tut. Kalanları başka bir özellikle ayır.",
  steps: [
    { label: "Bazı oku", explanation: "Üç adayın da bu örnekteki bazı adenin. Henüz hiçbirini eleyemeyiz." },
    { label: "Şekere bak", explanation: "DNA biriminde deoksiriboz vardır. Riboz bilgisiyle RNA birimi ve ATP kalır." },
    { label: "Fosfatları say", explanation: "ATP’de üç fosfat grubu var. Kartta tek fosfat yazdığı için bu üçlüde RNA birimi kalır." },
  ],
  answer: "Kart, RNA zincirindeki adeninli birime uyuyor.",
  check: "Ters sırayla bak. Bir fosfat bilgisi ATP’yi, riboz bilgisi DNA birimini eler.",
  pitfall: "Adenin ve riboz gördüğün her yapıya ATP demek. Bu iki parça birlikte adenozini oluşturur. ATP’de ayrıca üç fosfat bulunur.",
};

export const adenineLensSupplement = {
  title: adenineLensTitle, figureTitle: adenineLensTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Bir nükleotitte azotlu baz, beş karbonlu şeker ve bir ya da daha fazla fosfat grubu bulunur. Adenin bazın adıdır. Adenin ile riboz birlikte adenozin adını alır. ATP’nin açılımı adenozin trifosfattır. Tri sözcüğü üçü belirtir.",
    "Burada üç adayı karşılaştırıyoruz. İkisi DNA ve RNA zincirlerinin içinden seçilmiş adeninli birimler. Her birinde bir fosfat sayıyoruz. Üçüncü aday serbest ATP. Kartta önce yalnız adenin yazıyor. Şeker türünü ve fosfat sayısını ayrı ayrı açıp hangi bilginin kaç adayı elediğini incele.",
    "Aynı parçayı taşımak aynı işi yapmak anlamına gelmez. DNA kalıtsal bilgiyi saklar. RNA türleri bu bilginin kullanılmasında görev alır. ATP, örneğin kasın kasılabilmesi için gereken enerjinin aktarılmasına aracılık eder.",
  ],
  summary: "Bu üç örnekte baz adenin. DNA biriminde deoksiriboz, RNA biriminde ve ATP’de riboz var. Zincirin içindeki her birimde bir fosfat sayılır. Serbest ATP’de üç fosfat bulunur. ATP hücrenin enerji aktarımında görev alan bir nükleotittir.",
};
