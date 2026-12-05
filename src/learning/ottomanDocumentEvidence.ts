import type { GuideSection, WorkedExample } from "./guides/types";
import { txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { node } from "./sectionFigures/historyFigures059Kit";

export const ottomanDocumentTitle = "Emir ve görevlendirme belgesini ayır";
export const beratSourceUrl = "https://islamansiklopedisi.org.tr/berat--belge";

const records = [
  {
    name: "Birinci kayıt",
    clue: "Kadıya, kış gelmeden kasaba yolunu onartması emrediliyor.",
    document: "Ferman",
    reasoning: "Bu kayıt, kadıya yapılacak bir işi bildiriyor. Yolun onarılması bir padişah emridir.",
  },
  {
    name: "İkinci kayıt",
    clue: "Bir kişiye medresede müderrislik görevi verildiği ve görevin geliri kayda geçiriliyor.",
    document: "Berat",
    reasoning: "Belge bir kişiye verilmiş görevi ve ona ait geliri tanıyor. Atama veya hak belgesi işlevi öne çıkıyor.",
  },
  {
    name: "Üçüncü kayıt",
    clue: "Belgenin üstünde tuğra okunuyor. Görev, emir ve tarih metni eksik.",
    document: "Kanıt eksik",
    reasoning: "İki belgede de tuğra olabilir. Belgenin hangi işi emrettiğini ya da hangi görev veya hakkı tanıdığını okumak gerekir.",
  },
];

export const ottomanDocumentFigure: FigureDef = {
  caption: "Her kaydın ne yaptığını söyle. Ardından İleri ile kararını denetle.",
  alt: "Dikey üç boş kutu, birinci, ikinci ve üçüncü kayda ait. Her sonraki adım bir kutuyu açar.",
  source: { label: "TDV İslâm Ansiklopedisi · Berat", url: beratSourceUrl },
  steps: ["Kayıtları oku", ...records.map(({ name }) => name)],
  draw: (_value, step) => ({
    els: [
      ...records.flatMap(({ name, document }, index) => {
        const y = 4.4 - index * 1.8;
        return [
          txt(v(3.5, y + 0.7), name, "c", { bold: true }),
          ...node(v(3.5, y), 5.8, 0.92, index < step ? document : "?", index < step ? "c" : "muted", { small: false }),
        ];
      }),
      txt(v(0, 5.8), " ", "c"),
      txt(v(7, 0.05), " ", "c"),
    ],
    readout: step
      ? records.slice(0, step).map(({ reasoning }) => reasoning)
      : ["İşi yaptıran ifade ile görevi veya hakkı veren ifadeyi ayır."],
  }),
};

export const ottomanDocumentExample: WorkedExample = {
  title: "Tuğra belge türünü tek başına gösterir mi?",
  prompt: "İlk kayıtta kadıdan yolun onarılması isteniyor. İkincisinde bir kişiye müderrislik ve göreve bağlı gelir tanınıyor. Üçüncü kayıttan yalnız padişahın tuğrası okunuyor. Hangi belge türleri için yeterli kanıt var?",
  strategy: "Görünüşten önce belgenin kime hangi işi veya hakkı verdiğini bul.",
  steps: records.map(({ name, reasoning }, index) => ({
    label: name,
    explanation: reasoning,
    ...(index === 0 ? { figureTitle: ottomanDocumentTitle } : {}),
  })),
  answer: "Onarım emrinde ferman, verilen müderrislik görevi için berat işlevi öne çıkıyor. Tuğra tek başına ayırmaya yetmez.",
  check: "Bir berat da talimat içerebilir. Belgenin temel işlevini ve varsa kendi türünü belirten ifadeyi birlikte oku.",
  pitfall: "Yalnız tuğraya veya emir kelimesine bakıp atama ve hak kaydını gözden kaçırmak.",
};

export const ottomanDocumentSection: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: ottomanDocumentTitle,
  figureTitle: ottomanDocumentTitle,
  paragraphs: [
    "Ferman padişahın emrini iletir. Berat bir görevin, hakkın, gelirin veya ayrıcalığın verildiğini belgelendirir. Tarihî belgelerde iki işlev aynı metinde iz bırakabilir. Türü belirlerken belgenin düzenlenme amacı ve tanınan yetki birlikte okunur.",
  ],
  summary: "Üç kurmaca kaydı oku. Emir ile görevin ve hakkın tanındığı belgeyi ayır. Tek işaret varsa neyin eksik olduğunu söyle.",
  appendSection: true,
  table: {
    headers: ["Kayıt", "Görünür ipucu"],
    rows: records.map(({ name, clue }) => [name, clue]),
    rowHeaders: true,
    layout: "table",
  },
  examples: [ottomanDocumentExample],
};
