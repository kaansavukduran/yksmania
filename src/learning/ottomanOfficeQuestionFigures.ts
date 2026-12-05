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

const status = table(
  "Görev ve statü kaydı",
  "İki görev ve ortak konum.",
  ["Kayıt", "Görev veya konum"],
  [
    ["Müderris", "Öğretim"],
    ["Kadı", "Yargı ve bazı idari işler"],
    ["İlmiye", "İki görev bu alanda. İlmiye, tarihsel askerî sınıf içinde."],
  ],
);

const offices = table(
  "Öğretim kartı ve iki dosya bölümü",
  "Kartta iki iş, dosyada K ve L.",
  ["Kayıt", "Verilen işlev"],
  [
    ["Kart · Nişancı", "Tuğra ve kayıt"],
    ["Kart · Defterdar", "Mali hesap"],
    ["Yeni dosya · K", "Gelir ve gider hesabı"],
    ["Yeni dosya · L", "Belgede sultan işareti"],
  ],
);

const records = table(
  "Uyuşmazlığın belge durumu",
  "Bir metin, iki açık kayıt.",
  ["Belge", "Dosyadaki durum"],
  [
    ["Müftünün fetva metni", "Bulundu. Dinî-hukuki bir görüş."],
    ["Kadı hükmü", "Henüz bulunmadı."],
    ["Mahkeme sicili", "Henüz bulunmadı."],
  ],
);

export const ottomanOfficeQuestionFigures = [
  {
    id: "f026h-osmanli-medeniyeti-1",
    stemRevision: "1a7d1acb9ee0de",
    helpRevision: "1b4279ef2a8ffa",
    itemLabel: "İlmiye içinde görev ve tarihsel statüyü ayırma. Özgün soru ve özgün tablolar.",
    figures: {
      figure: status,
      hintFigure: table("Eylem ve konum için iki soru", "İş ile grup adını ayır.", ["İnceleme", "Kendine sor"], [
        ["Görev", "Kişi ne yapıyor?"],
        ["Statü", "Kişi hangi tarihsel grupta?"],
      ]),
      stepFigures: [
        { ...status, title: "İki görev ayrı satırda", rows: status.rows.slice(0, 2) },
        { ...status, title: "Kayıttaki ortak tarihsel konum", rows: status.rows.slice(2) },
        table("Görev farklı, statü ortak olabilir", "İki iş, ortak ilmiye konumu.", ["Görevler", "Ortak tarihsel konum"], [
          ["Öğretim ve yargılama", "İlmiye, tarihsel askerî sınıf içinde."],
        ]),
      ],
    },
  },
  {
    id: "f026h-osmanli-medeniyeti-2",
    stemRevision: "1cb20a973e5fa5",
    helpRevision: "095d037d4bf037",
    itemLabel: "Kalemiye içinde mali hesap ve tuğra işlevlerini eşleştirme. Özgün soru ve özgün tablolar.",
    figures: {
      figure: offices,
      hintFigure: table("Dosyadaki eylemi işaretle", "İki ayırıcı işi ara.", ["Bölüm", "Kendine sor"], [
        ["K", "Dosyada hangi işlem yapılıyor?"],
        ["L", "Hangi işaret düzenlenir?"],
      ]),
      stepFigures: [
        { ...offices, title: "Yeni dosyanın iki ayırıcı işlevi", rows: offices.rows.slice(2) },
        { ...offices, title: "Öğretim kartındaki iki iş", rows: offices.rows.slice(0, 2) },
        table("Her dosya bölümünü kendi işleviyle eşleştir", "K ve L için iki ayrı iş.", ["Bölüm", "Ayırıcı iş", "Unvan"], [
          ["K", "Mali hesap", "Defterdar"],
          ["L", "Tuğra", "Nişancı"],
        ]),
      ],
    },
  },
  {
    id: "f026h-osmanli-medeniyeti-3",
    stemRevision: "13a550d3293a89",
    helpRevision: "0d73273e834d4c",
    itemLabel: "Fetvanın işlevi ve bulunmayan hükmün kanıt sınırı. Özgün soru ve özgün tablolar.",
    figures: {
      figure: records,
      hintFigure: table("Belge türü ve kanıt durumu", "Metin türü ile kaydı ayır.", ["İnceleme", "Kendine sor"], [
        ["Eldeki metin", "Bu metnin işlevi ne?"],
        ["Somut karar", "Karar kaydı var mı?"],
      ]),
      stepFigures: [
        { ...records, title: "Bir bulunan metin, iki açık kayıt" },
        table("Görüş ile uygulama arasındaki boşluk", "Görüş var. Karar açık.", ["Eldeki bilgi", "Açık kalan bilgi"], [
          ["Dinî-hukuki görüş verilmiş.", "Somut yargı kararı."],
        ]),
        table("İddia ve kanıt sınırını koru", "Bir dayanak, bir açık soru.", ["İddia", "Dayanak"], [
          ["Bu olay için görüş var.", "Fetva metni."],
          ["Somut karar için kayıt gerek.", "Kadı hükmü ve sicil henüz elde yok."],
        ]),
      ],
    },
  },
] satisfies readonly {
  id: string;
  stemRevision: string;
  helpRevision: string;
  itemLabel: string;
  figures: { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };
}[];
