import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type TableFigure = Extract<SourceQuestionFigureSpec, { kind: "table" }>;

function table(
  title: string,
  alt: string,
  headers: TableFigure["headers"],
  rows: TableFigure["rows"],
): TableFigure {
  return { kind: "table", title, alt, headers, rows };
}

const early = table(
  "Karşılaştırılan iki savaş",
  "İki savaşın yılı ve yeri.",
  ["Yıl ve savaş", "Yer"],
  [
    ["1514 · Çaldıran", "Çaldıran Ovası"],
    ["1517 · Ridaniye", "Kahire çevresi"],
  ],
);

const late = table(
  "İki olay ve sonraki kayıt",
  "Önce 1571’in olayları, sonra yeni donanma ve Tunus.",
  ["Kayıt", "Olay"],
  [
    ["1571 · Kıbrıs", "Venedik adayı kaybetti."],
    ["1571 · İnebahtı", "Donanma ağır yenilgi aldı."],
    ["1571 sonrası", "Donanma yeniden kuruldu."],
    ["1574 · Tunus", "Tunus alındı."],
  ],
);

export const ottomanCampaignQuestionFigures = [
  {
    id: "dgo-3",
    stemRevision: "12fc7432066823",
    helpRevision: "0a9469bcaf40f3",
    page: 135,
    itemLabel: "Doğu ve güney seferlerinde rakip ve devletin sonucu. Özgün soru ve özgün tablolar.",
    figures: {
      figure: early,
      hintFigure: table("Rakip ve sonuç için ayrı iz", "İki farklı bilgi aranıyor.", ["İnceleme", "Kendine sor"], [
        ["Rakip", "Savaş kime karşı?"],
        ["Sonuç", "Rakip devlet sonra var mı?"],
      ]),
      stepFigures: [
        table("Çaldıran kaydını tamamla", "Doğuda ilk savaşın sonucu.", ["Savaş", "Rakip", "Sonuç"], [
          ["Çaldıran", "Safevi", "Safevi Devleti sürdü."],
        ]),
        table("Ridaniye kaydını tamamla", "Güneyde ikinci savaşın sonucu.", ["Savaş", "Rakip", "Sonuç"], [
          ["Ridaniye", "Memlûk", "Memlûk Devleti sona erdi."],
        ]),
        table("İki sonucu yan yana oku", "İki savaş ve farklı devlet sonuçları.", ["Savaş", "Rakip", "Devlet"], [
          ["Çaldıran", "Safevi", "Sürdü"],
          ["Ridaniye", "Memlûk", "Sona erdi"],
        ]),
      ],
    },
  },
  {
    id: "dgo-6",
    stemRevision: "14ed81df29662c",
    helpRevision: "11d38f762a9320",
    page: 140,
    itemLabel: "Aynı yıl kazanım ve kayıp, sonraki deniz faaliyeti. Özgün soru ve özgün tablolar.",
    figures: {
      figure: late,
      hintFigure: table("Aynı yıl ve sonrası", "İlk olayların etkisini ve sonrasını ayır.", ["İnceleme", "Kendine sor"], [
        ["İlk iki kayıt", "İkisi de aynı tür sonuç mu?"],
        ["Sonraki kayıtlar", "Daha sonra hangi gelişmeler var?"],
      ]),
      stepFigures: [
        { ...late, title: "1571’de iki ayrı sonuç", alt: "Kazanım ve yenilgi aynı yıl.", rows: late.rows.slice(0, 2) },
        table("Yeniden kurulan deniz gücünün izi", "Sonraki askerî faaliyet.", ["Kayıt", "Olay"], [
          ["Donanma", "Yeniden kuruldu."],
          ["1574 · Tunus", "Deniz harekâtı sürdü."],
        ]),
        table("Kayıp ile devamı birlikte oku", "İki farklı zamanın kaydı.", ["Zaman", "Çıkarım"], [
          ["1571 · İnebahtı", "Ağır donanma kaybı oldu."],
          ["1574 · Tunus", "Deniz siyaseti devam etti."],
        ]),
      ],
    },
  },
] satisfies readonly {
  id: string;
  stemRevision: string;
  helpRevision: string;
  page: number;
  itemLabel: string;
  figures: { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };
}[];
