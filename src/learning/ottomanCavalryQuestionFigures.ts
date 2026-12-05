import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type TableFigure = Extract<SourceQuestionFigureSpec, { kind: "table" }>;

export const ottomanCavalryQuestionId = "f026h-osmanli-askeri-teskilat-2";

export const ottomanCavalryQuestionFigures = {
  figure: {
    kind: "table",
    title: "İki atlı profil ve yeni kayıt",
    alt: "K, T ve yeni kayıt.",
    headers: ["Kayıt", "Teşkilat", "Gelir kaynağı"],
    rows: [
      ["K · Kapıkulu süvarisi", "Atlı", "Merkez · ulufe"],
      ["T · Tımarlı sipahi", "Atlı", "Hizmet karşılığı dirlik geliri"],
      ["Yeni kayıt", "Atlı", "Veri yok"],
    ],
  },
  hintFigure: {
    kind: "table",
    title: "Yeni kaydın eksiğini bul",
    alt: "İki düşünme sorusu.",
    headers: ["Kontrol", "Kendine sor"],
    rows: [
      ["Verilmiş özellik", "Yeni kayıtta geçen bilgi hangi adaylara uyuyor?"],
      ["Aranacak bilgi", "K ve T için değeri farklı bir alan var mı?"],
    ],
  },
  stepFigures: [
    {
      kind: "table",
      title: "Paylaşılan özellik iki kayıtta da var",
      alt: "Atlı olma bilgisi.",
      headers: ["Profil", "Yeni kaydın atlı bilgisine uyuyor mu?"],
      rows: [["K", "Uyuyor"], ["T", "Uyuyor"]],
    },
    {
      kind: "table",
      title: "İki farklı gelir kaynağı",
      alt: "K ve T’nin gelir kaynağı.",
      headers: ["Profil", "Gelir kaynağı"],
      rows: [["K", "Merkez · ulufe"], ["T", "Hizmet karşılığı dirlik geliri"]],
    },
    {
      kind: "table",
      title: "Hangi yeni bilgi ayrımı tamamlar?",
      alt: "Kayıt değişince adaylar.",
      headers: ["Yeni kayda eklenen bilgi", "Sonuç"],
      rows: [
        ["Merkezden ulufe", "K profiliyle uyumlu"],
        ["Hizmet karşılığı yerel vergi geliri", "T profiliyle uyumlu"],
        ["Atlı bilgisinin tekrarı", "İki aday da açık"],
      ],
    },
  ],
} satisfies { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };
