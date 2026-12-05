import type { GuideSection, WorkedExample } from "./guides/types";
import { seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { node, rectEl } from "./sectionFigures/historyFigures059Kit";

export const ottomanCouncilChairTitle = "Divan’da başkanlık ve gözetim";
export const ottomanCouncilChairSource = "https://adaletdergisi.adalet.gov.tr/arsiv/adaletdergisi/2019/62-63.sayi/sayi-62-63.pdf#page=242";

const roles = [
  {
    label: "Kasr-ı Adl",
    title: "Padişahın izlediği yer",
    detail: "Padişah, Adalet Kasrı’nın kafesli penceresinden Divan toplantısını takip edebilirdi. Gerek gördüğünde toplantıya da katılabilirdi.",
  },
  {
    label: "Sadrazam",
    title: "Divan başkanı",
    detail: "Fatih döneminden itibaren Divan, olağan toplantılarında sadrazam başkanlığında toplandı. Sadrazamın yeri kafesli pencerenin altındaydı.",
  },
];

export const ottomanCouncilChairFigure: FigureDef = {
  caption: "İki yeri seç. Üstte gözetim, altta toplantı başkanlığı gösterilir. Şema ölçeksizdir.",
  alt: "Üstte Kasr-ı Adl’in kafesli penceresi, altında sadrazamın toplantı yeri bulunur. İki yer ayrı ayrı seçilebilir.",
  source: { label: "Adalet Dergisi · Toplantı düzeni", url: ottomanCouncilChairSource },
  picks: roles.map(({ label, title, detail }) => ({ label, title, detail: [detail] })),
  draw: (_value, _step, pick = -1) => ({
    els: [
      ...node(v(3.5, 4.2), 4.7, 0.9, roles[0].label, "c", { pick: 0, on: pick === 0, small: false }),
      rectEl(2.45, 2.82, 4.55, 3.35, { tone: "c", thin: true }),
      seg(v(3.15, 2.82), v(3.15, 3.35), { tone: "c", thin: true }),
      seg(v(3.85, 2.82), v(3.85, 3.35), { tone: "c", thin: true }),
      seg(v(2.45, 3.08), v(4.55, 3.08), { tone: "c", thin: true }),
      ...node(v(3.5, 1.35), 4.7, 0.9, roles[1].label, "a", { pick: 1, on: pick === 1, small: false }),
      txt(v(0, 5), " ", "c"),
      txt(v(7, 0.3), " ", "c"),
    ],
    readout: [roles[pick]?.title ?? "Pencere ile toplantı yerini karşılaştır."],
  }),
};

const chairExample: WorkedExample = {
  title: "Pencerenin altında kim oturuyor?",
  scopeNote: "Toplantı düzeni kaydına dayalı özgün örnek",
  prompt: "Fatih sonrasındaki olağan bir Divan toplantısını anlatan kayıtta, bir görevli kafesli pencerenin altında oturuyor. Hükümdar üstteki pencereden toplantıyı izleyebiliyor. Toplantıyı kim yönetir, hükümdar hangi yetkiyi kullanır?",
  strategy: "Önce başkanın yeriyle toplantının izlenebildiği yeri eşleştir. Ardından görevleri ayrı yaz.",
  steps: [
    { label: "Başkanın yerini belirle", explanation: "Pencerenin altında toplantıyı yöneten ve görüşmeleri sürdüren sadrazam oturur.", figureTitle: ottomanCouncilChairTitle },
    { label: "Pencerenin işlevini açıkla", explanation: "Hükümdar yukarıdaki kafesten toplantıyı izleyebilir. Bu, Divan üzerindeki gözetim yollarından biridir." },
    { label: "İki yetkiyi ayır", explanation: "Sadrazamın oturumu yönetmesi ile hükümdarın görüşmeleri izlemesi aynı iş değildir." },
  ],
  answer: "Sadrazam toplantıya başkanlık eder. Padişah Kasr-ı Adl’den görüşmeleri izleyebilir.",
  check: "Bir kayıtta toplantıya bizzat kimin başkanlık ettiği sorulursa dönemi ve toplantının olağan olup olmadığını kontrol et.",
  pitfall: "Başkanlık sadrazama geçince padişahın Divan üzerindeki gözetiminin de kalktığını düşünmek.",
};

export const ottomanCouncilChairSupplement = {
  title: "Divan nasıl çalışırdı, ne zaman değişti?",
  figureTitle: ottomanCouncilChairTitle,
  paragraphs: [
    "Kasr-ı Adl, Topkapı Sarayı’nda padişahın Divan’ı izleyebildiği kafesli pencereyle tanınır. Olağan toplantının başkanlığı sadrazama geçti. Padişah görüşmeleri pencereden izleyebilir, gerekli durumda toplantıya katılabilirdi.",
  ],
  summary: "Sadrazam olağan toplantıya başkanlık eder. Padişah Kasr-ı Adl’den görüşmeleri izleyebilir.",
  table: {
    headers: ["Yer", "Görev"],
    rows: [["Pencere", "Padişah Divan’ı izler."], ["Alt yer", "Sadrazam oturumu yönetir."]],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [chairExample],
};
