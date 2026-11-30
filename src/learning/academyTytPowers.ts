import type { AcademyEpisode } from "./academyEpisodes";
import { dim, poly, right, v, type FigureDef } from "./sectionFigures/figureKit";

const scaleChallenge: FigureDef = {
  caption: "Dik kenarlar iki çizimde de aynı yönde gösteriliyor.",
  alt: "İlk dik üçgenin yatay ve düşey dik kenarları 4 ve 3 santimetre. Benzer üçgenin karşılık gelen kenarları 10 ve 7,5 santimetre.",
  maxHeight: 260,
  draw: () => ({
    els: [
      ...[
        { base: 4, height: 3, offset: 0, baseLabel: "4 cm", heightLabel: "3 cm" },
        { base: 10, height: 7.5, offset: 6, baseLabel: "10 cm", heightLabel: "7,5 cm" },
      ].flatMap(({ base, height, offset, baseLabel, heightLabel }) => {
        const a = v(offset, 0);
        const b = v(offset + base, 0);
        const c = v(offset, height);
        return [
          poly([a, b, c], { tone: "b" }),
          right(a, b, c),
          dim(a, b, baseLabel, c),
          dim(a, c, heightLabel, b),
        ];
      }),
    ],
  }),
};

export const academyTytPowers = [
  {
    id: "parantez-roketi",
    lessonId: "uslu-sayilar",
    title: "Parantez Roketi",
    place: "Sayılar Karnavalı fırlatma rampası",
    hook: "Üssün hangi tabana bağlandığını okuyup roketi doğru yöne çevir.",
    scene: [
      { speaker: "Roket", text: "İki rampada da eksi işareti ve 4 var. İkisi de aşağıya bakıyor herhâlde." },
      { speaker: "Aion", text: "Önce parantezin içine bak. Birinde eksi tabanın parçası, öbüründe işlemden sonra geliyor." },
    ],
    method: "(−a)ⁿ yazımında eksi işareti tabanın içindedir. Pozitif tam sayı n çiftse negatif çarpanlar ikişer eşleşir. −aⁿ yazımında üs yalnız a’ya uygulanır ve sonuç en sonda eksi işareti alır.",
    activity: {
      figureTitle: "Negatif taban ve negatif üs: işaret tablosu",
      instructions: "Tek ve çift üs satırlarında parantez içindeki tabanla dışarıdaki eksi işaretini karşılaştır.",
    },
    example: {
      question: "(−2)⁴ ile −2⁴ neye eşittir?",
      steps: ["Dört negatif çarpanın çarpımı (−2)⁴ = 16.", "−2⁴ = −(2⁴) = −16. Eksi işareti dördüncü kuvvetin dışında."],
    },
    challenge: {
      title: "İki Rampa",
      question: "(−3)² ve −3² sırasıyla kaçtır?",
      answers: [
        { label: "−9 ve −9", feedback: "Parantezli ifadede (−3) ile (−3) çarpılır. Çarpım pozitiftir." },
        { label: "9 ve 9", feedback: "İkinci ifadede üs yalnız 3’e uygulanır, baştaki eksi kalır." },
        { label: "9 ve −9", correct: true, feedback: "(−3)² = 9 ve −3² = −(3²) = −9." },
      ],
    },
    ending: "Roket iki lambaya ‘taban’ ve ‘işlem dışı’ yazdı. Her rampa kendi hesabıyla yönünü buldu.",
  },
  {
    id: "virgul-kargo",
    lessonId: "bilimsel-gosterim-katsayi",
    title: "Virgül Kargosu",
    place: "Sayılar Karnavalı kargo tartısı",
    hook: "Kargo etiketine sığacak katsayıyı bulurken miktarı koru.",
    scene: [
      { speaker: "Yazıcı", text: "48 × 10³ etikette uzun duruyor. 4,8 × 10³ yapıp geçelim." },
      { speaker: "Aion", text: "Katsayıyı onda bire düşürdün. Miktarı korumak için 10’un kuvvetini bir basamak artır." },
    ],
    method: "Sıfırdan farklı sayı bilimsel gösterimde a × 10ⁿ biçiminde yazılır. 1 ≤ |a| < 10, n tam sayıdır. Katsayıyı 10’a bölünce kuvvet çarpanını 10 ile çarp. Katsayıyı 10 ile çarpınca kuvvet çarpanını 10’a böl.",
    activity: {
      figureTitle: "Virgülün yeri ile üs birlikte hareket eder",
      instructions: "Virgül yerini değiştirdiğinde üssü ve toplam miktarı birlikte izle. Katsayının izin verilen aralıkta olduğu satırı bul.",
    },
    example: {
      question: "48 × 10³ bilimsel gösterimde nasıl yazılır?",
      steps: ["48 = 4,8 × 10.", "4,8 × 10 × 10³ = 4,8 × 10⁴."],
    },
    challenge: {
      title: "Toz Etiketi",
      question: "0,00072 sayısının bilimsel gösterimi hangisi?",
      answers: [
        { label: "7,2 × 10⁻⁴", correct: true, feedback: "7,2’yi 10 000’e bölünce 0,00072 olur. Katsayı 1 ile 10 arasındadır." },
        { label: "72 × 10⁻⁵", feedback: "Miktar doğru. Bilimsel gösterimde katsayı 10’dan küçük olmalı." },
        { label: "7,2 × 10⁴", feedback: "Pozitif üs sayıyı büyütür. 1’den küçük verilen sayı için üs negatif olmalı." },
      ],
    },
    ending: "Yazıcı kısa etiketi bastı. Tartı, paket ağırlığının değişmediğini doğruladı.",
  },
  {
    id: "ters-yakit",
    lessonId: "tyt-mat-uslu-sayilar-kaynak-039",
    title: "Ters Yakıt Musluğu",
    place: "Sayılar Karnavalı yakıt deposu",
    hook: "Negatif üs görünce pompanın her basamakta neye böldüğünü bul.",
    scene: [
      { speaker: "Pompa", text: "3⁻² gördüm. Depoya eksi dokuz litre eklememi istiyorlar." },
      { speaker: "Aion", text: "Üs bir azalınca 3’e böl. 3⁰’dan başlayıp iki basamak geri git." },
    ],
    method: "Sıfırdan farklı bir taban a için a⁻ⁿ = 1/aⁿ. Güç merdiveninde üs bir azalınca bir önceki değeri a’ya bölersin. Sonucun işareti tabana ve üssün tekliğine ya da çiftliğine bağlıdır.",
    activity: {
      figureTitle: "Negatif üs: karşılık, eksi sonuç değil",
      instructions: "Sıfır üssünden sola ilerle. Her adımda tabana bölündüğünü gör ve paydanın nasıl değiştiğine bak.",
    },
    example: {
      question: "3⁻² kaçtır?",
      steps: ["3⁰ = 1’den başlayınca bir adım geri 1/3 verir.", "İkinci adımda yine 3’e böl. 3⁻² = 1/9."],
    },
    challenge: {
      title: "İkinci Musluk",
      question: "(−2)⁻³ işleminin sonucu hangisi?",
      answers: [
        { label: "−8", feedback: "(−2)³ = −8 doğru. Negatif üs bu değerin çarpmaya göre tersini ister." },
        { label: "−1/8", correct: true, feedback: "Önce (−2)³ = −8. Sonra tersini al. 1/(−8) = −1/8." },
        { label: "1/8", feedback: "Kesir doğru büyüklükte. Üç negatif çarpan negatif sonuç verir ve ters almak işareti korur." },
      ],
    },
    ending: "Pompa geri adımları tek tek kaydetti. Depo göstergesi değerleri kesir olarak verdi.",
  },
  {
    id: "kelebek-klonlayici",
    lessonId: "tyt-geo-eslik-benzerlik-031",
    title: "Kelebek Klonlayıcı",
    place: "Geometri İstasyonu klon tezgâhı",
    hook: "Klonun kenar boyunu ve kapladığı alanı ayrı hesapla.",
    scene: [
      { speaker: "Klonlayıcı", text: "Her kenarı iki kat yaptım. Kumaş faturasında alanı da iki kat yazdım." },
      { speaker: "Aion", text: "Taban iki katına çıktı. Yükseklik de iki katına çıktı. İki değişikliği çarpmalısın." },
    ],
    method: "Benzer iki şeklin karşılık gelen bütün uzunlukları aynı k oranıyla değişir. Üçgenin alanı taban × yükseklik ÷ 2 olduğundan alan k² ile çarpılır. Alan oranı verilirse uzunluk oranı için pozitif karekökü al.",
    activity: {
      figureTitle: "Benzerlik oranı k: uzunluklar k ile, alan k² ile değişir",
      instructions: "Önce küçült, sonra büyüt. Kenar oranını ve alan oranını ayrı ayrı oku.",
    },
    example: {
      question: "Alan 8 cm². Benzer üçgenin her kenarı 3 katına çıkarsa yeni alan kaç cm²?",
      steps: ["Taban ve yükseklik ayrı ayrı 3 katına çıkar. Alan 3 × 3 = 9 katına çıkar.", "Yeni alan 8 × 9 = 72 cm²."],
    },
    challenge: {
      title: "Klonun Kumaşı",
      question: "Şekilde küçük üçgenin alanı 6 cm². Benzer büyük üçgenin alanı kaç cm²?",
      figure: scaleChallenge,
      answers: [
        { label: "15 cm²", feedback: "10/4 = 2,5 uzunluk oranıdır. Alan için hem taban hem yükseklik büyür." },
        { label: "37,5 cm²", correct: true, feedback: "k = 10/4 = 2,5. Alan 6 × 2,5² = 37,5 cm². Doğrudan 10 × 7,5 ÷ 2 ile aynı değer bulunur." },
        { label: "75 cm²", feedback: "Büyük üçgenin dik kenarlarını doğru çarptın. Üçgenin alanı çarpımın yarısıdır." },
      ],
    },
    ending: "Klonlayıcı faturaya iki ayrı satır koydu. Kenar boyu ve kumaş alanı kendi oranıyla yazıldı.",
  },
] satisfies AcademyEpisode[];
