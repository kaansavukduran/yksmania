import { lerp, par, poly, pt, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const similarityRecallTitle = "Paralel kesitte üst ve alt alan payları";

const A = v(2, 6), B = v(0, 0), C = v(10, 0);
const D = lerp(A, B, 0.5), E = lerp(A, C, 0.5);

export const similarityRecallFigure: FigureDef = {
  caption: "Önce DE’nin boy oranını kullan. Ardından üst üçgenle altta kalan bölgeyi ayrı hesapla.",
  alt: "ABC üçgeni DE ile iki bölgeye ayrılır. D, AB üzerinde, E, AC üzerinde. DE ve BC paralel, DE’nin uzunluğu BC’nin yarısıdır.",
  steps: ["Boy oranını bul", "Üst alanı hesapla", "Kalan alanı ayır"],
  draw: (_, step) => ({
    els: [
      poly([A, B, C], { tone: "a" }),
      poly([A, D, E], { tone: "b", fill: step === 1 ? "b" : undefined }),
      ...(step === 2 ? [poly([D, B, C, E], { fill: "c", tone: "c" })] : []),
      pt(A, "A", "n"), pt(B, "B", "sw"), pt(C, "C", "se"), pt(D, "D", "w"), pt(E, "E", "ne"),
      par(D, E, 1, "b"), par(B, C, 1, "a"),
      ...(step > 0 ? [txt(v(3.1, 4.02), "1/4", "c", { tone: "b" })] : []),
      ...(step === 2 ? [txt(v(5.6, 1), "3/4", "c", { tone: "c" })] : []),
    ],
    readout: [
      "DE/BC = 1/2. Paralel kesitten AD/AB = AE/AC = 1/2.",
      "Tepedeki küçük üçgenin alan payı (1/2)² = 1/4.",
      "Altta kalan bölgenin alan payı 1 − 1/4 = 3/4.",
    ].slice(0, step + 1),
  }),
};

export const similarityQuickChecks = [
  { prompt: "Benzer üçgenlerde küçük / büyük kenar oranı 3/5. Küçük / büyük alan oranı nedir?", answer: "(3/5)² = 9/25. Taban ve yükseklik aynı oranda değişir." },
  { prompt: "Küçük / büyük alan oranı 9/16 ise karşılıklı kenarların oranı nedir?", answer: "Pozitif karekök √(9/16) = 3/4. Uzunluklar pozitif olduğu için pozitif değer alınır." },
  { prompt: "İki benzer üçgende büyük / küçük uzunluk oranı 5/2. Çevreler hangi orandadır?", answer: "Büyük / küçük çevre oranı 5/2. Üç kenarın her biri 5/2 ile çarpılır." },
  { prompt: "ABC ∼ DEF. AC kenarının karşılığını hangi iki köşe birleştirir?", answer: "A, D ile ve C, F ile eşleşir. AC’nin karşılığı DF’dir." },
  { prompt: "8 cm uzunluğu 2,5 katına çıkarırsan kaç santimetre olur?", answer: "8 · 2,5 = 20 cm. Bir uzunluk ölçüsü olduğundan ölçeğin kendisi kullanılır." },
  { prompt: "Benzer üçgenlerin uzunluk oranı 1 ise eşlik hakkında ne söyleyebilirsin?", answer: "Üç karşılıklı kenar aynı uzunluktadır. Üçgenler eştir." },
  { prompt: "D, AB’de, E, AC’de. DE ∥ BC ve DE/BC = 1/2 ise AD/AB kaçtır?", answer: "AD/AB = 1/2. İki parça da küçük üçgeni bütün üçgenle karşılaştırır." },
  { prompt: "ABC’de DE ∥ BC ve DE/BC = 1/2. Tepedeki ADE üçgeni toplam alanın ne kadarını kaplar?", answer: "(1/2)² = 1/4. Küçük üçgenin tabanı ve yüksekliği yarıya iner." },
  { prompt: "ABC’de DE ∥ BC ve DE/BC = 1/2. DE ile BC arasında kalan bölge toplam alanın ne kadarıdır?", answer: "Üstteki alan payı 1/4. Alt bölge 1 − 1/4 = 3/4." },
  { prompt: "AB/DE ve BC/EF ikisi de 2/3. Yalnız AB/DE oranını ters çevirirsen eşitlik ne olur?", answer: "DE/AB = 3/2 olurken BC/EF = 2/3 kalır. Ters oran kullanacaksan ikisini de büyük / küçük yönüne çevir." },
  { prompt: "Benzer bir üçgenin bir kenarı iki katına çıktı. Alan ve çevre kaç katına çıkar?", answer: "Yükseklik de iki katına çıkar. Alan 2 · 2 = 4 kat, kenarların toplamı olan çevre 2 kat olur." },
  { prompt: "Benzer iki üçgen amblemin küçük / büyük kenar oranı 2/3. Küçüğün alanı 20 ise büyüğün alanı kaçtır?", answer: "Küçük / büyük alan oranı 4/9. Büyük alan 20 · 9/4 = 45 birim². Boya alanla orantılıysa 45:20 oranını kullan." },
  { prompt: "Benzer iki üçgenin alanları 49 ve 81 birim². Küçük / büyük uzunluk oranı nedir?", answer: "√(49/81) = 7/9. Pozitif karekökü al." },
];

export const similarityRecallSupplement = {
  title: similarityRecallTitle,
  figureTitle: similarityRecallTitle,
  appendSection: true as const,
  paragraphs: ["Bir parçanın payı bütünü 1 kabul ederek bulunur. Tepedeki alanı belirledikten sonra aşağıda kalan kısmın payını çıkarma işlemiyle hesapla. Ardından aşağıdaki kısa alıştırmaları çöz."],
  summary: "DE/BC = 1/2 ise tepedeki küçük alan 1/4, DE ile BC arasında kalan alan 3/4.",
  recall: similarityQuickChecks,
};
