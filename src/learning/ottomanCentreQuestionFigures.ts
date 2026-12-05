import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type TextTable = Extract<SourceQuestionFigureSpec, { kind: "table" }>;

function table(title: string, alt: string, headers: TextTable["headers"], rows: TextTable["rows"]): TextTable {
  return { kind: "table", title, alt, headers, rows };
}

const sealRecord = table("İki belge işi", "Ferman ve arazi için iki ayrı görev verilmiş.", ["Kayıt", "Verilen iş"], [
  ["Ferman", "Tuğra çekmek"],
  ["Arazi", "Tahrir kaydı tutmak"],
]);

const councilRecord = table("Divan ve karar kaydı", "Başkanlık, kurul gündemi ve karar onayı için üç satır.", ["Yer", "Verilen iş"], [
  ["Divan", "Devlet işlerini görüşür."],
  ["Sadrazam", "Oturuma başkanlık eder."],
  ["Padişah", "Kararı onaylar."],
]);

const trainingRecord = table("Sancakta hazırlık", "Şehzade, lala ve yönetim hazırlığı verilmiş.", ["Öğe", "Verilen durum"], [
  ["Şehzade", "Yönetim için hazırlanır."],
  ["Lala", "Şehzadeye eşlik eder."],
  ["Sancak", "Hazırlığın yapıldığı yer."],
]);

export const ottomanCentreQuestionFigures = [
  {
    id: "f93h-c1",
    stemRevision: "1609f55ddc2bb9",
    helpRevision: "0be7cf2d3e63c5",
    title: "TDV İslâm Ansiklopedisi · Nişancı",
    pageLabel: "Tuğra ve kayıt",
    itemLabel: "Tuğra ve tahrir işlevi. Özgün öğretim sorusu ve özgün tablolar.",
    publicUrl: "https://islamansiklopedisi.org.tr/nisanci",
    figures: {
      figure: sealRecord,
      hintFigure: table("Görevliyi seçmeden önce", "İki kayıt için yapılan işe bak.", ["Kayıt", "Bakılacak bilgi"], [
        ["Belge", "Üzerine hangi işaret konur?"],
        ["Defter", "İçinde ne kaydedilir?"],
      ]),
      stepFigures: [
        { ...sealRecord, title: "Önce verilen iki işi yaz" },
        table("Belge ile hazine hesabı", "Tuğra ve arazi bir küme, mali hesap başka bir küme.", ["İş kümesi", "Görevli"], [
          ["Tuğra ve tahrir", "Nişancı"],
          ["Hazine hesabı", "Defterdar"],
        ]),
        table("İki ipucunu birlikte denetle", "Nişancı her iki işin ortak karşılığıdır.", ["İpucu", "Karşılık"], [
          ["Tuğra", "Nişancı"],
          ["Arazi kaydı", "Nişancı"],
        ]),
      ],
    },
  },
  {
    id: "f93h-c3",
    stemRevision: "13f2bb0a52df15",
    helpRevision: "0cf140ca9e3bcb",
    title: "Adalet Dergisi · Divan toplantı düzeni",
    pageLabel: "Fiziksel 242 ve basılı 240",
    itemLabel: "Divan’da başkanlık ve onayın ayrı okunması. Özgün öğretim sorusu.",
    publicUrl: "https://adaletdergisi.adalet.gov.tr/arsiv/adaletdergisi/2019/62-63.sayi/sayi-62-63.pdf#page=242",
    figures: {
      figure: councilRecord,
      hintFigure: table("Metindeki iki eylemi ayır", "Görüşmeyi yönetme ve onay aynı satırda verilmez.", ["Eylem", "Sorulacak"], [
        ["Yönetme", "Oturumu kim açar?"],
        ["Onay", "Kararı kim onaylar?"],
      ]),
      stepFigures: [
        table("Değişen görev", "Yeni başkan sadrazamdır.", ["Görev", "Kime geçti?"], [["Başkanlık", "Sadrazama"]]),
        table("Kararın uygulama şartı", "Karar için padişah onayı gerekir.", ["İşlem", "Yetki"], [["Son onay", "Padişah"]]),
        table("Yetkileri birlikte kontrol et", "Başkanlık değişir ve onay sürer.", ["İş", "Sonuç"], [
          ["Başkanlık", "Sadrazama geçti."],
          ["Onay", "Padişahta kaldı."],
        ]),
      ],
    },
  },
  {
    id: "f93h-c7",
    stemRevision: "1335b432fccc7c",
    helpRevision: "19a15d668789a2",
    title: "TDV İslâm Ansiklopedisi · Şehzade",
    pageLabel: "Saray ve sancak eğitimi",
    itemLabel: "Şehzadenin görev içinde yetişmesi. Özgün öğretim sorusu ve özgün tablolar.",
    publicUrl: "https://islamansiklopedisi.org.tr/sehzade",
    figures: {
      figure: trainingRecord,
      hintFigure: table("Hazırlığın parçalarını ayır", "Kişi, destek ve görev yerini bir araya getir.", ["Parça", "Kendine sor"], [
        ["Yer", "Hangi görev için hazırlanır?"],
        ["Rehber", "Yanında kim bulunur?"],
      ]),
      stepFigures: [
        { ...trainingRecord, title: "Kişi, rehber ve yer" },
        table("Sancakta görülen iş", "Şehzade yerel görev alır, lala ona destek olur.", ["Öğe", "Katkı"], [
          ["Sancak", "Yerel işlere katılma"],
          ["Lala", "Görevde rehberlik"],
        ]),
        table("Verilen eğitimin sonucu", "Sancak görevi, uygulamalı yönetim tecrübesi sağlar.", ["Verilen", "Sonuç"], [
          ["Görev ve rehber", "Yönetim deneyimi"],
          ["Bağımsızlık", "Kayıtta yok."],
        ]),
      ],
    },
  },
] as const;
