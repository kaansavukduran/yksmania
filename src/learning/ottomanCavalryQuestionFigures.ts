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

export const ottomanSharedCluesQuestionId = "f026h-osmanli-askeri-teskilat-3";

export const ottomanSharedCluesQuestionFigures = {
  figure: {
    kind: "table",
    title: "A, B ve incelenen belge",
    alt: "İki aday ve belge.",
    headers: ["Satır", "Ödeme", "Birlik türü", "Özel görev"],
    rows: [
      ["A · Süvari birliği", "Ulufe", "Atlı", "Veri yok"],
      ["B · Süvari birliği", "Ulufe", "Atlı", "Veri yok"],
      ["Belge", "Merkez öder", "Atlı", "Veri yok"],
    ],
  },
  hintFigure: {
    kind: "table",
    title: "Belgeyi iki adaya ayrı uygula",
    alt: "İki düşünme sorusu.",
    headers: ["Sıra", "Kendine sor"],
    rows: [["1", "Belgedeki iki bilgi A’ya uyuyor mu?"], ["2", "Aynı bilgileri B’nin satırında da görüyor musun?"]],
  },
  stepFigures: [
    {
      kind: "table",
      title: "Ödeme ve birlik türü karşılaştırması",
      alt: "İki koşul.",
      headers: ["Aday", "Merkez ödemesi", "Atlı"],
      rows: [["A", "Uyuyor", "Uyuyor"], ["B", "Uyuyor", "Uyuyor"]],
    },
    {
      kind: "table",
      title: "Ayırıcı görev bilgisi eksik",
      alt: "Özel görev.",
      headers: ["Kayıt", "Özel görev bilgisi"],
      rows: [["A", "Veri yok"], ["B", "Veri yok"], ["Belge", "Veri yok"]],
    },
    {
      kind: "table",
      title: "Belge hangi sonuçlara izin verir?",
      alt: "Kanıtın sınırı.",
      headers: ["Çıkarım", "Sonuç"],
      rows: [
        ["Aday listesi", "A ve B açık kalır."],
        ["Tek birim adı", "Ayırıcı görev bilgisi gerekir."],
        ["A ve B’nin aynı birim olması", "Ortak iki özellik bunu göstermez."],
      ],
    },
  ],
} satisfies { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };
