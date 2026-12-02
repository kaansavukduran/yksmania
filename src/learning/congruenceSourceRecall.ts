import { ang, poly, pt, seg, ticks, v, type FigureDef } from "./sectionFigures/figureKit";

export const crossedEqualLengthsTitle = "Ters açıdan eş kenara geç";
export const kakRecallTitle = "Kenar–açı–kenar alıştırmaları";
export const akaKkkRecallTitle = "Açı–kenar–açı ve üç kenar alıştırmaları";

const A = v(-4, 2.3);
const B = v(1, 2.9);
const C = v(4, -2.3);
const D = v(-1, -2.9);
const O = v(0, 0);
const crossedReadouts = [
  "AO = CO ve BO = DO. Aynı işaret sayısını taşıyan parçalar eşit. Önce O’daki açıları eşleştir.",
  "∠AOB = ∠COD. Bu ters açı ve onu çevreleyen iki kenar KAK için yeterli. AOB ≅ COD, dolayısıyla AB = CD.",
  "∠AOD = ∠COB. Aynı iki iç kenar çifti bu kez öteki ters açıyı çevreliyor. AOD ≅ COB, dolayısıyla AD = CB.",
];

export const crossedEqualLengthsFigure: FigureDef = {
  caption: "O, AC ile BD’nin ortak orta noktası. Hangi ters açıyı kullanırsan hangi karşılıklı dış kenarı eşitlersin?",
  alt: "A ve C bir doğru üzerinde. B ve D diğer doğru üzerinde. Doğrular ortada O’da kesişir. Her doğru üzerinde O’nun iki yanındaki parçalar eş uzunlukta.",
  steps: ["Verilenleri oku", "AB ile CD’yi karşılaştır", "AD ile BC’yi karşılaştır"],
  draw: (_, step) => ({
    els: [
      seg(A, C, { tone: "muted" }), seg(B, D, { tone: "muted" }),
      ...(step === 1 ? [poly([O, A, B], { fill: "a" }), poly([O, C, D], { fill: "a" }), ang(O, A, B, undefined, { tone: "a" }), ang(O, C, D, undefined, { tone: "a" })] : []),
      ...(step === 2 ? [poly([O, A, D], { fill: "b", tone: "b" }), poly([O, C, B], { fill: "b", tone: "b" }), ang(O, A, D, undefined, { tone: "b" }), ang(O, C, B, undefined, { tone: "b" })] : []),
      ticks(O, A, 1, "a"), ticks(O, C, 1, "a"), ticks(O, B, 2, "b"), ticks(O, D, 2, "b"),
      pt(O, "O", "e"), pt(A, "A", "nw"), pt(B, "B", "ne"), pt(C, "C", "se"), pt(D, "D", "sw"),
    ],
    readout: [crossedReadouts[step]],
  }),
};

export const kakSourceRecall = [
  { prompt: "KAK’ta verilen açı nerede bulunmalı?", answer: "Verilen iki kenarın ortak köşesinde, kolları bu iki kenar üzerinde." },
  { prompt: "PQ ve QR’nin aralarındaki açı hangisi?", answer: "∠PQR. Ortak uç Q ortada yazılır." },
  { prompt: "ABC ≅ DEF ise C hangi köşeyle eşleşir?", answer: "F ile. İkisi de üçgen adının üçüncü harfi." },
  { prompt: "ABC ≅ DEF ise BC’nin karşılığı hangi kenardır?", answer: "EF. B ↔ E ve C ↔ F." },
  { prompt: "AB = DE, AC = DF ve ∠A = ∠D. Hangi eşlik ölçütü?", answer: "KAK. Eş açı her iki üçgende de verilen kenarların arasında." },
  { prompt: "İki doğru O’da kesişiyor. Açılardan hangileri doğrudan eşit?", answer: "Karşı karşıya duran ters açılar. Komşu açılar ise 180°yi tamamlar." },
  { prompt: "ABC ≅ DEF ve AC = 7 ise DF kaç?", answer: "7. A, D ile ve C, F ile eşleşir." },
  { prompt: "Eş üçgenlerin alanları nasıl karşılaştırılır?", answer: "Alanları eşittir. Birini öteleyip döndürerek veya yansıtarak ötekiyle çakıştırabilirsin." },
  { prompt: "İki üçgenin alanı aynıysa eş oldukları kesin mi?", answer: "Hayır. Dik kenarları 2 ve 6 olan üçgenle 3 ve 4 olan üçgenin alanı 6, kenarları farklı." },
  { prompt: "Üçgeni yansıttığın zaman KAK’ta kullanılan ölçüler değişir mi?", answer: "Hayır. Yansıma iki uzunluğu ve aralarındaki açıyı korur." },
  { prompt: "AB = DE = 5, AC = DF = 12. A ve D’de aradaki açı 90°. BC ve EF kaç?", answer: "13. KAK ile eşlik kurulur. Her iki üçgende 5² + 12² = 169 olduğundan hipotenüs 13’tür." },
  { prompt: "İki üçgende 5 ve 7 birimlik kenarların arası 40°. Alanlar eşit mi?", answer: "Evet. KAK ile üçgenler eş. Her iki alan da 5 · 7 · sin 40° / 2." },
  { prompt: "AC ile BD, O’da kesişir. AO = CO ve BO = DO. AB = CD ve AD = BC neden?", answer: "AOB ile COD, sonra AOD ile COB için aynı iki eş kenar çifti ve aralarındaki ters açı kullanılır. İki kez KAK uygulanır." },
  { prompt: "AB = DE ve AC = DF iken B ve E açılarına dayanarak KAK kurulmuş. Ne düzeltilmeli?", answer: "Ortak köşeler A ve D. Açıları A ve D’de eş vermek KAK’ı tamamlar. B ve E açıları korunacaksa kenar çiftlerini AB–DE ve BC–EF olarak değiştir." },
  { prompt: "AB = DE, BC = EF ve ∠ABC = ∠DEF. Eşleşmeyi ve kalan kenarı yaz.", answer: "A ↔ D, B ↔ E, C ↔ F. B ve E ortak köşeler. KAK ile AC = DF." },
  { prompt: "MX = NX, PX = QX ve ∠MXP = ∠NXQ. MP = 9 ise NQ?", answer: "9. KAK’ta ortak köşeler X, karşılarındaki kenarların uçları M ↔ N ve P ↔ Q." },
];

export const akaKkkSourceRecall = [
  { prompt: "AKA’da hangi kenarın eşit olması gerekir?", answer: "Kullanılan iki açının arasındaki karşılıklı kenar. Gerekiyorsa önce üçüncü açıyı bul." },
  { prompt: "İki iç açı 30° ve 74°. Üçüncü kaç derece?", answer: "76°. 180° − 30° − 74° = 76°." },
  { prompt: "∠Q ile ∠R’nin arasındaki kenar hangisi?", answer: "QR. Uçları Q ve R olan kenar." },
  { prompt: "KKK için kaç karşılıklı eş kenar çifti gerekir?", answer: "Üç. Her kenar kendi karşılığıyla eş olmalı." },
  { prompt: "4, 6 ve 10 birimlik parçalarla üçgen kurulur mu?", answer: "Hayır. 4 + 6 = 10 olduğundan uçlar doğrusal kalır ve alan oluşmaz." },
  { prompt: "4, 6 ve 9 birimlik parçalarla üçgen kurulur mu?", answer: "Evet. En uzun 9 birim, diğer ikisinin toplamı 10’dan küçük." },
  { prompt: "Eş üçgenlerin çevreleri nasıl karşılaştırılır?", answer: "Eşit. Karşılıklı kenarları ikişer ikişer eşit olduğundan toplamları da eşit." },
  { prompt: "ABC ≅ XYZ. AC’nin karşılığı hangisi?", answer: "XZ. İlk ve üçüncü köşeyi eşleştir." },
  { prompt: "İki üçgenin üç açısı birbirine karşılıklı eşit. Ne kesinleşir?", answer: "Benzerlik. Açılar biçimi belirler. Kenar boyları aynı oranda büyüyebilir." },
  { prompt: "Benzer üçgenlerin bir karşılıklı kenar çifti eşitse oran kaçtır?", answer: "1. Eşit olan iki uzunluğun oranı 1, öteki karşılıklı kenarlar da aynı oranda." },
  { prompt: "40° ve 60° aynı. Aralarındaki kenarlar 5 ve 10. Üçgenler eş mi?", answer: "Hayır. İki açı AA benzerliğini verir, 10/5 = 2 ölçeği iki boyun farklı olduğunu gösterir." },
  { prompt: "ABC ≅ FDE. AC’nin karşılığı nedir?", answer: "FE. A ↔ F, B ↔ D, C ↔ E." },
  { prompt: "Karşılıklı kenarları 4, 6, x ve 4, 6, 8 olan üçgenler eş. x kaç ve üçgen oluşur mu?", answer: "x = 8. Kenarlar karşılıklı sırayla verilmiş. |6 − 4| < 8 < 4 + 6 olduğundan üçgen oluşur." },
  { prompt: "A = D = 40°, C = F = 65° ve AC = DF. B kaç?", answer: "75°. 180° − 40° − 65° = 75°. E de 75° olur ve AKA eşliği için A–C uçları kullanılabilir." },
  { prompt: "İki üçgende de kenarlar sırasıyla 5, 7 ve 8. Nasıl kontrol edersin?", answer: "Önce 5 + 7 > 8 olduğundan üçgen var. Sonra KKK ile eşliği kur. Yalnız açıların eş olması benzerliği gösterirdi." },
  { prompt: "Üç açısı aynı diye eş kabul edilen üçgenler için karşı örnek kur.", answer: "3–4–5 ve 6–8–10 dik üçgenleri. Karşılıklı uzunlukların oranı 2. Eşlik için oran 1 olmalıydı." },
];

export const congruenceSourceRecallSupplements = [
  {
    title: crossedEqualLengthsTitle,
    figureTitle: crossedEqualLengthsTitle,
    appendSection: true as const,
    paragraphs: ["Kesişimde önce hangi iki parçanın eş olduğunu söyle. Sonra o iki parçanın arasındaki doğru açı çiftini seç. İki farklı ters açı çiftiyle iki sonuç çıkar."],
    summary: "AOB ile COD eş olunca AB = CD. AOD ile COB eş olunca AD = CB. Her ikisinde KAK için O’daki ters açı kullanılır.",
    recall: kakSourceRecall.map((item) => ({ ...item, group: kakRecallTitle })),
  },
  {
    title: "Eşlik için yeterli bilgiyi seç",
    appendSection: true as const,
    paragraphs: ["İki şeklin aynı biçimde görünmesi, boylarının eşit olduğunu göstermez. Önce eş bilgi çiftlerini eşleştir. KKK’da üçgen eşitsizliğini, AKA’da eş kenarın uçlarını denetle."],
    summary: "İki açı ve kendi aralarındaki eş kenar AKA’dır. Üç eş karşılıklı kenar KKK’dır. Yalnız eş açılar, uzunluk oranı bilinmeden benzerliği verir.",
    recall: akaKkkSourceRecall.map((item) => ({ ...item, group: akaKkkRecallTitle })),
  },
];
