import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type TableFigure = Extract<SourceQuestionFigureSpec, { kind: "table" }>;

export const ottomanUrbanQuestionId = "f026h-osmanli-medeniyeti-9";

const given: TableFigure = {
  kind: "table",
  title: "Şehir araştırmasının üç kaydı",
  alt: "Üç şehir kaydı.",
  headers: ["Alan", "Kayıt"],
  rows: [
    ["Medrese, hamam ve çarşı", "Ayrı tarihlerde yapıldı."],
    ["Hizmet ve gelir ağı", "Yapılar zamanla ortak ağa katıldı."],
    ["Eski mahalleler ve bazı yapılar", "Kullanım sürdü."],
  ],
};

export const ottomanUrbanQuestionFigures = {
  figure: given,
  hintFigure: {
    kind: "table",
    title: "Yapım ve kullanım zamanını ayır",
    alt: "Yapım ve kullanım ayrı.",
    headers: ["İpucu", "Kendine sor"],
    rows: [
      ["Yapım", "Ne yapıldı? Ne zaman?"],
      ["Kullanım", "Sonra ne değişti? Ne sürdü?"],
    ],
  },
  stepFigures: [
    {
      ...given,
      title: "Yapımı ve sonradan kurulan bağı ayır",
      alt: "Yapım tarihi ve ortak ağ.",
      rows: given.rows.slice(0, 2),
    },
    {
      ...given,
      title: "Süren kullanımın kaydını koru",
      alt: "Eski yerler hâlâ kullanımda.",
      rows: given.rows.slice(2),
    },
    {
      kind: "table",
      title: "Ağ kurulduğunda hangi bilgi değişir?",
      alt: "Ağ, yapım ve kullanım.",
      headers: ["Kayıt", "Yorum"],
      rows: [
        ["Ayrı tarihler, tek ağ", "Ortak ağa farklı yaşta yapılar girebilir."],
        ["Eski yerlerin kullanımı", "Yeni bir ağ kurulur, eski kullanım da sürebilir."],
      ],
    },
  ],
} satisfies { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };
