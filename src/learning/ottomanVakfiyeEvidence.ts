import type { PastExamReference } from "../domain/pastExams";
import type { GuideSection, WorkedExample } from "./guides/types";
import type { ExamTeachingCase } from "./pastExamCases";
import type { FigureDef } from "./sectionFigures/figureKit";
import { stepsFig } from "./sectionFigures/historyFigures059Kit";

export const vakfiyeSectionTitle = "Vakıf: mal, gelir, amaç ve yönetim zinciri";
export const vakfiyeEvidenceTitle = "Vakfiye kaydında neyi biliyoruz?";
export const vakfiyeBookletUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf";

const evidence = [
  {
    s: "Mal ve işletme",
    what: "Kurucunun ayırdığı mallar ve nasıl işletilecekleri kayda girer. Bunların gelir sağlayabilmesi metinle desteklenir.",
    tone: "b",
  },
  {
    s: "Gelirin amacı",
    what: "Gelirin hangi hayır işlerine ayrılacağı belirtilir. Buradan sosyal hizmet amacı çıkarılabilir.",
    tone: "a",
  },
  {
    s: "Hukuk ve yönetim",
    what: "Vakfiye kadı huzurunda düzenlenir. Yönetimin kimde olacağı belirtilir.",
    tone: "c",
  },
  {
    s: "Sürenin kanıtı",
    what: "Metin, kurucunun ölümüyle vakfın sona ereceğini söylemez. Yöneticiye dair bilgi bir bitiş tarihi vermez.",
    tone: "warn",
  },
] as const;

export const vakfiyeEvidenceFigure: FigureDef = {
  ...stepsFig({
    items: [...evidence],
    caption: "Dört adımda vakfiyenin hangi bilgileri verdiğini ve hangi sonuca yetmediğini izle.",
    alt: "Dört kutu yukarıdan aşağıya mal ve işletme, gelirin amacı, hukuk ve yönetim, sürenin kanıtı. Adımlar ilerledikçe kutular işaretlenir.",
    foot: "Soru metinden çıkarım istiyorsa her iddia için belgedeki ayrı dayanağı göster.",
    w: 5.6,
  }),
  source: { label: "2026 TYT Sosyal Bilimler · 3. soru", url: `${vakfiyeBookletUrl}#page=17` },
};

export const vakfiyeExample: WorkedExample = {
  title: "Aşevinin geliri ve süre kaydı",
  prompt: "Kurmaca bir vakfiyede üç dükkânın kirası aşevinin giderlerine ayrılıyor. Belgeye bir yönetici yazılmış. Bu kayıt, kurucunun ölümünde aşevinin kapanacağını kanıtlar mı?",
  strategy: "Her iddiayı belgedeki ayrı bir ifade ile eşleştir. Süreyi değiştiren bir koşul ara.",
  steps: [
    { label: "Gelir kaynağını göster", explanation: "Üç dükkân kiraya verilir. Kira, aşevine giden gelirin kaynağıdır.", figureTitle: vakfiyeEvidenceTitle },
    { label: "Hizmeti ve yöneticiyi ayır", explanation: "Aşevi gelirin ayrıldığı hizmettir. Yönetici belgenin uygulanmasında sorumluluk alır.", figureTitle: vakfiyeEvidenceTitle },
    { label: "Kapanış koşulunu ara", explanation: "Belgede kapanışa yol açacak bir olay belirtilmiyor. İşletme ve yönetim bilgileri tek başına kapanış sonucunu vermez.", figureTitle: vakfiyeEvidenceTitle },
  ],
  answer: "Kayıt, kurucunun ölümünde aşevinin kapanacağı iddiasını kanıtlamaz.",
  check: "Kurucunun ölümünden sonra hizmetin süreceğini açıkça yazsaydı, kapanış iddiası metinle çelişirdi.",
  pitfall: "Yöneticinin adı ile hizmetin bitiş koşulunu aynı bilgi sanmak.",
};

export const vakfiyeEvidenceSection: GuideSection & { summary: string; examples: WorkedExample[] } = {
  title: vakfiyeSectionTitle,
  figureTitle: vakfiyeEvidenceTitle,
  paragraphs: [
    "2026 TYT Sosyal Bilimler 3. soru, vakıf kaydından çıkarılamayan yargıyı soruyor. Resmî cevap A. Önce dört dayanağı bul, sonra kurucunun ölümüyle ilgili bir süre koşulu verilip verilmediğine bak.",
  ],
  summary: "Malı, geliri, amacı ve yönetimi ayrı kaydet. Bitiş iddiası için belgedeki açık koşulu ara.",
  table: {
    headers: ["İddia", "Dayanak", "Karar"],
    rows: [
      ["Kurucunun ölümüyle sona erer.", "Bitiş tarihi veya ölüm koşulu verilmez.", "Ulaşılamaz"],
      ["Koşullar önceden belirlenir.", "Kuruluş kaydı işletmeyi, amacı ve yönetimi düzenler.", "Desteklenir"],
      ["Sosyal yardım amacı taşır.", "Gelir hayır işlerine ayrılır.", "Desteklenir"],
      ["İşletmeden gelir elde edilebilir.", "Malların nasıl işletilip gelir üreteceği açıklanır.", "Desteklenir"],
      ["Şer’î hukuk çerçevesinde kurulur.", "Metin İslam hukukunu belirtir ve kadı huzurundaki kaydı anlatır.", "Desteklenir"],
    ],
    rowHeaders: true,
    layout: "table",
  },
  examples: [vakfiyeExample],
};

export const vakfiyeExamReference: PastExamReference = {
  id: "2026-TYT-SOS-3",
  bookletId: "2026-tyt",
  test: "Sosyal Bilimler",
  question: 3,
  page: 17,
  answerPage: 45,
  answer: "A",
  topicIds: ["detail-238", "detail-235"],
  title: "Vakfiye kaydında çıkarım sınırı",
  connection: "Osmanlı medeniyeti ve toplum düzeni: sosyal hizmetin geliri, kuruluş kaydı ve süreye ilişkin kanıt.",
  solution: evidence.map(({ what }) => what),
};

export const vakfiyeTeachingCase: ExamTeachingCase = {
  prompt: vakfiyeExample.prompt,
  steps: vakfiyeExample.steps.map(({ explanation }) => explanation),
  answer: vakfiyeExample.answer,
  pitfall: "Yöneticinin belirlendiğini okumak, hizmetin ne zaman kapanacağı için ayrı bir koşul bulunduğunu göstermez.",
  illustrations: {
    figures: [{
      kind: "table",
      title: "Kurmaca vakfiyedeki üç kayıt",
      alt: "Üç dükkân, kira geliri, aşevi giderleri ve görevlendirilen yönetici.",
      headers: ["Kayıt", "Vakfiyede yazan"],
      rows: [
        ["Tahsis", "Üç dükkânın kirası"],
        ["Hizmet", "Aşevinin giderleri"],
        ["Uygulama", "Görevlendirilen yönetici"],
      ],
    }],
    steps: [{
      kind: "table",
      title: "Dükkândan hizmete",
      alt: "Gelirin kaynağı, türü ve hizmetle bağlantısı.",
      headers: ["Kaynak", "Gelir", "Hizmet"],
      rows: [["Üç dükkân", "Kira", "Aşevinin giderleri"]],
    }, {
      kind: "table",
      title: "Yönetim ile amacı ayır",
      alt: "Aşevi hizmettir, yönetici uygulamadan sorumludur.",
      headers: ["Ne öğreniyoruz?", "Belgedeki bilgi"],
      rows: [["Harcama amacı", "Aşevinin giderleri"], ["Sorumluluk", "Yönetici"]],
    }, {
      kind: "table",
      title: "Sürenin dayanağını ara",
      alt: "Sürenin sonu için ayrı bir koşul gerekir.",
      headers: ["İddia", "Belgedeki karşılık"],
      rows: [["Kurucunun ölümünde kapanış", "Kapanış koşulu belirtilmiyor."]],
    }],
  },
};
