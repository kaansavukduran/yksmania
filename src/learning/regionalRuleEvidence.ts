import type { GuideSection, WorkedExample } from "./guides/types";
import { v, type FigureDef, type Tone } from "./sectionFigures/figureKit";
import { flowEls } from "./sectionFigures/historyFigures061TytKit";

export const regionalRuleTitle = "Merkez ile melik arasındaki yetkiyi izle";
export const regionalRuleExampleTitle = "Para izni ile antlaşma yetkisini ayır";

const cases = [
  {
    label: "Bölge idaresi",
    route: ["Sultan", "Melik", "Bölge idaresi"],
    clue: "Bölgeyi yönetme görevi",
    conclusion: "Melik, bölgesinde görevli ve kuvvet bulundurabilir.",
  },
  {
    label: "Para basımı",
    route: ["Hükümdar izni", "Melik", "Para basımı"],
    clue: "Para için açık hükümdar izni",
    conclusion: "Verilen izin para basımıyla ilgilidir.",
  },
  {
    label: "Dış ilişkiler",
    route: ["Merkezin siyaseti", "Melik", "Dış ilişkiler"],
    clue: "Hükümdarın belirlediği dış siyaset",
    conclusion: "Melik dış ilişkilerde bu siyasetin çerçevesinde hareket eder.",
  },
] as const;

export const regionalRuleFigure: FigureDef = {
  caption: "İleri ile verilen yetkinin idare, para ve dış ilişkilerdeki sınırını ayrı izle.",
  alt: "Üç kutuyu yukarıdan aşağıya oklar bağlar. İlk adımda sultanın verdiği bölge görevi, ikinci adımda para basma izni, üçüncüde dış ilişkilerin siyaseti gösterilir.",
  source: {
    label: "2026 TYT Sosyal Bilimler · 2. soru",
    url: "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=17",
  },
  steps: cases.map(({ label }) => label),
  draw: (_value, step) => {
    const current = cases[step] ?? cases[0];
    const tones: Tone[] = ["b", "c", "a"];
    const nodes = current.route.map((label, index) => ({
      c: v(0, 5 - index * 2.4),
      w: 6,
      h: 1.15,
      s: label,
      tone: tones[index],
    }));
    return {
      els: flowEls(nodes, [{ a: 0, b: 1 }, { a: 1, b: 2 }]),
      readout: [current.clue, current.conclusion],
    };
  },
};

const example: WorkedExample = {
  title: regionalRuleExampleTitle,
  prompt: "Bir melik bölgenin güvenliğini sağlıyor ve hükümdarın izniyle para bastırıyor. Bir komşuyla antlaşma yapabileceğine dair bilgi verilmiyor. Hangi yetki belgelenmiştir?",
  strategy: "Verilen izni hangi işin kullandığını bul. Dış ilişkiler için ayrı kanıt ara.",
  steps: [
    { label: "Yerel işi kaydet", explanation: "Güvenlik görevi bölge idaresine ait verilen kanıttır.", figureTitle: regionalRuleTitle },
    { label: "İzin verilen işi bul", explanation: "Hükümdarın açık izni para basımı içindir.", figureTitle: regionalRuleTitle },
    { label: "Dış ilişkilerin sınırını çiz", explanation: "Bağımsız antlaşma yetkisi hakkında ayrıca bir hüküm gerekir.", figureTitle: regionalRuleTitle },
  ],
  answer: "Hükümdarın iznine bağlı para basımı, yerel güvenlik göreviyle birlikte belgelenmiştir.",
  check: "İzin cümlesinde adı geçen işi göster. Antlaşma kararı hakkında bir ifade ara.",
  pitfall: "Bir iş için verilen izni bütün yönetim alanlarına yaymak.",
};

export const regionalRuleSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: regionalRuleTitle,
  figureTitle: regionalRuleTitle,
  paragraphs: [
    "Büyük Selçuklu yönetiminde hanedan üyelerinin bölgesel görevleri ve sultanın otoritesi, yetkinin nasıl paylaşıldığını anlamaya yardım eder. Melik bölgeye görevlendirilen hanedan üyesidir. Atabey, melikin yetişmesinde ve yönetim deneyimi kazanmasında görev alabilir.",
    "Hutbe, cuma veya bayram gibi ibadetlerde okunan dinî hitabedir. Nevbet, belli vakitlerde çalınan ve yönetim yetkisini gösteren müziktir. Hutbe, nevbet ve sikke gibi işaretleri hükümdarın otoritesi ve verdiği izinle birlikte değerlendir.",
    "2026 TYT örneğinin metni, bölge idaresi, para izni ve dış siyasetin sınırını ayrı ayrı verir. Bir yönetim kaydını okurken yetkinin konusu, kimden geldiği ve hangi ilişki için geçerli olduğu aynı cümlede aranır.",
  ],
  summary: "Bölge görevi, hükümdarın para izni ve merkezin dış siyaseti, farklı kanıt isteyen üç ayrı başlıktır.",
  appendSection: true,
  table: {
    headers: ["Alan", "Verilen kanıt", "Ulaşılabilen sonuç"],
    rows: cases.map(({ label, clue, conclusion }) => [label, clue, conclusion]),
  },
  examples: [example],
};
