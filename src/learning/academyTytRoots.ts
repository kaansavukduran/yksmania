import type { AcademyEpisode } from "./academyEpisodes";
import { dim, poly, right, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const commonHeightChallenge: FigureDef = {
  caption: "C ile D, AB’ye paralel olan aynı kesikli çizgi üzerinde.",
  alt: "Ortak tabanı AB olan ABC ve ABD üçgenleri. AB sekiz santimetre. C ve D, tabana dik uzaklığı üç santimetre olan aynı paralel üzerinde.",
  maxHeight: 300,
  draw: () => {
    const a = v(0, 0);
    const b = v(8, 0);
    const c = v(2, 3);
    const d = v(7, 3);
    const h = v(2, 0);
    return {
      els: [
        seg(v(-0.6, 3), v(8.6, 3), { tone: "muted", dash: true }),
        poly([a, b, c], { tone: "a", bold: true }),
        poly([a, b, d], { tone: "b" }),
        seg(c, h, { tone: "warn", dash: true }),
        right(h, b, c),
        dim(a, b, "8 cm", c),
        dim(h, c, "3 cm", b),
        txt(a, "A", "sw"),
        txt(b, "B", "se"),
        txt(c, "C", "n"),
        txt(d, "D", "n"),
      ],
    };
  },
};

export const academyTytRoots = [
  {
    id: "kok-ayiran-golem",
    lessonId: "koklu-sayilar",
    title: "Kök Ayıran Golem",
    place: "Sayılar Karnavalı kök deposu",
    hook: "Depoya sığan tam kare çarpanı dışarı çıkar.",
    scene: [
      { speaker: "Golem", text: "√72 etiketini söktüm. 72’nin hepsini kapının dışına aldım." },
      { speaker: "Aion", text: "Önce 72’yi çarpanlarına ayır. İçlerinden hangisinin karekökü tam sayı?" },
      { speaker: "Golem", text: "36 × 2 olur. Altı dışarı çıkar, iki içeride kalır." },
    ],
    method: "a ve b negatif değilse √(a × b) = √a × √b. Bir tam kare çarpan k² bulduğunda onun karekökü k, k ≥ 0 koşuluyla dışarı çıkar. En büyük tam kare çarpanı seçmek sadeleştirmeyi tek adımda bitirir.",
    activity: {
      figureTitle: "Tam kare çarpanı dışarı çıkar",
      instructions: "Tam kare grubu belirle. Dışarıdaki sayının karesini içeride kalan çarpanla çarparak geri kontrol et.",
    },
    example: {
      question: "√72 nasıl sadeleşir?",
      steps: ["72 = 36 × 2 = 6² × 2.", "√72 = 6√2. Kontrol için (6√2)² = 36 × 2 = 72."],
    },
    challenge: {
      title: "İkinci Depo",
      question: "√75 en sade biçimde nasıl yazılır?",
      answers: [
        { label: "5√3", correct: true, feedback: "75 = 25 × 3 ve √25 = 5. Kalan 3’ün 1 dışında tam kare çarpanı yok." },
        { label: "3√5", feedback: "Geri kontrol et. (3√5)² = 9 × 5 = 45, 75 değil." },
        { label: "25√3", feedback: "Dışarı tam kare çarpanın kendisi çıkmaz. 25’in karekökü 5 çıkar." },
      ],
    },
    ending: "Golem depoyu 5√3 diye etiketledi. Aion geri kontrol etmesi için yanına 25 × 3 yazdı.",
  },
  {
    id: "bastan-kaymayan-alan",
    lessonId: "alan-donusumleri",
    title: "Kayan Çatı, Sabit Alan",
    place: "Geometri İstasyonu çatı atölyesi",
    hook: "Tepe kayarken alanı belirleyen iki ölçüyü takip et.",
    scene: [
      { speaker: "Usta", text: "Tepeyi sağa çekince çatının bir yanı uzadı. Daha fazla kumaş isterim." },
      { speaker: "Aion", text: "Taban aynı. Tepeyi tabana paralel kaydırınca dik yüksekliği de ölç." },
      { speaker: "Usta", text: "Cetvel yine üç santimetre gösteriyor. Eğim değişmiş, dik uzaklık sabit." },
    ],
    method: "Üçgenin alanı taban × o tabana ait dik yükseklik ÷ 2 ile bulunur. Tepe tabana paralel bir doğru üzerinde kayıyorsa taban ve dik yükseklik sabit kalır. Eğik kenarların uzunluğu değişse de bu iki ölçünün çarpımı aynı kalır.",
    activity: {
      figureTitle: "Parçaları taşırken hangi işlemler alanı korur?",
      instructions: "Şeklin konumu ya da eğikliği değişince tabanı ve dik yüksekliği karşılaştır. Alanın korunup korunmadığını bu iki ölçüyle denetle.",
    },
    example: {
      question: "Tabanı 10 cm, yüksekliği 4 cm olan üçgenin tepesi tabana paralel kayarsa yeni alan kaçtır?",
      steps: ["Taban 10 cm kalır. Tepe aynı paralelde olduğundan dik yükseklik 4 cm kalır.", "Alan = 10 × 4 ÷ 2 = 20 cm²."],
    },
    challenge: {
      title: "İki Çatının Kumaşı",
      question: "Şekildeki ABC ve ABD üçgenlerinin alanları sırasıyla kaçtır?",
      figure: commonHeightChallenge,
      answers: [
        { label: "24 cm² ve 24 cm²", feedback: "Tabanla yüksekliği çarptın. Üçgenin alanı bu çarpımın yarısıdır." },
        { label: "12 cm² ve 12 cm²", correct: true, feedback: "Ortak taban 8 cm. C ve D’nin tabana dik uzaklığı 3 cm. İkisi de 8 × 3 ÷ 2 = 12 cm²." },
        { label: "12 cm² ve 24 cm²", feedback: "D daha sağda olsa da aynı paralel üzerinde. İki yükseklik ve alan aynı." },
      ],
    },
    ending: "Usta iki çatıya aynı boy kumaş kesti. Tepeyi kaydırınca ölçüyü yeniden kontrol etti.",
  },
  {
    id: "koordinat-tapucusu",
    lessonId: "noktanin-analitigi",
    title: "Koordinat Tapucusu",
    place: "Geometri İstasyonu harita ofisi",
    hook: "İki konum arasındaki düz yol için yatay ve düşey farklardan dik üçgen kur.",
    scene: [
      { speaker: "Tapucu", text: "Bir parselden ötekine dört sokak sağa, üç sokak aşağı gittim. Araları yedi birim." },
      { speaker: "Aion", text: "Yedi, sokaklardan dolaşan yol. Düz yolu bulmak için iki farkı dik kenar yap." },
      { speaker: "Tapucu", text: "Üçgenin köşegenini ölçersem kısayolu elde ederim." },
    ],
    method: "Yatay ve düşey koordinat farkları dik kenarların işaretli karşılıklarıdır. Öklid uzaklığı d = √[(x₂ − x₁)² + (y₂ − y₁)²]. Farkı alırken sırayı karıştırmamak iyi alışkanlıktır. Kare alındığı için negatif fark da uzaklığa pozitif katkı yapar.",
    activity: {
      figureTitle: "İki nokta arası uzaklığı kur",
      instructions: "Yatay ve düşey farkların çizimdeki yerini bul. Düz uzaklığın bu iki kenarı birleştiren hipotenüs olduğunu kontrol et.",
    },
    example: {
      question: "A(−1; 2) ile B(3; −1) arasındaki düz uzaklık nedir?",
      steps: ["Yatay fark 3 − (−1) = 4. Düşey fark −1 − 2 = −3.", "√(4² + (−3)²) = √25 = 5 birim."],
    },
    challenge: {
      title: "İkinci Parsel",
      question: "P(−2; −1) ile Q(4; 7) arasındaki düz uzaklık kaç birim?",
      answers: [
        { label: "14", feedback: "6 + 8 iki dik yöndeki dolaşma toplamı. Düz uzaklık için Pisagor kullan." },
        { label: "100", feedback: "6² + 8² = 100, uzaklığın karesi. Son adımda pozitif karekökünü al." },
        { label: "10", correct: true, feedback: "Farklar 6 ve 8. Düz uzaklık √(36 + 64) = √100 = 10 birim." },
      ],
    },
    ending: "Tapucu iki rotayı da haritaya işledi. Kestirme için düz uzaklığı, sokak rotası için yürüyüş toplamını yazdı.",
  },
] satisfies AcademyEpisode[];
