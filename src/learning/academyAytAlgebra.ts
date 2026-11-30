import type { AcademyEpisode } from "./academyEpisodes";
import { circle, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const endpoints = { x: 1, openY: 4, closedY: 2 } as const;
const piecewiseFigure: FigureDef = {
  caption: "Kapı sensörünün ölçüm kuralı. Boş nokta o değerin ilgili kola ait olmadığını gösterir.",
  alt: `Koordinat düzleminde iki kol. x = ${endpoints.x} doğrusu üzerinde açık nokta y = ${endpoints.openY}, dolu nokta y = ${endpoints.closedY} düzeyindedir.`,
  draw: () => {
    const { x, openY, closedY } = endpoints;
    const radius = 0.12;
    const diagonalGap = radius / Math.SQRT2;
    return { els: [
      seg(v(-2, 0), v(4, 0)),
      seg(v(0, -0.5), v(0, 5.1)),
      seg(v(x, 0), v(x, openY - radius), { dash: true, thin: true }),
      seg(v(-1.5, 1.5), v(x - diagonalGap, openY - diagonalGap), { tone: "b", bold: true }),
      seg(v(x, closedY), v(3.45, closedY), { tone: "a", bold: true }),
      seg(v(0, openY), v(x - radius, openY), { dash: true, thin: true }),
      seg(v(0, closedY), v(x, closedY), { dash: true, thin: true }),
      circle(v(x, openY), radius, { tone: "b" }),
      circle(v(x, closedY), radius, { tone: "a", fill: "a" }),
      txt(v(0, openY), String(openY), "w"),
      txt(v(0, closedY), String(closedY), "w"),
      txt(v(x, 0), String(x), "s"),
      txt(v(3.8, 0), "x", "n"),
      txt(v(0, 4.95), "y", "e"),
    ] };
  },
};

export const academyAytAlgebra = [
  {
    id: "cift-kapi-sensoru",
    lessonId: "ayt-fonksiyonlar",
    title: "Çift Kapı Sensörü",
    place: "Sembol Laboratuvarı giriş denetimi",
    hook: "Parçalı bir grafikte sınırdaki fonksiyon değerini açık ve dolu noktadan bul.",
    scene: [
      { speaker: "Kapı Sensörü", text: "Tam sınırda hem kırmızı kapıyı hem mavi kapıyı açıyorum. İkisine de aynı anda basıyorum." },
      { speaker: "Aion", text: "Kural bir girdiye tek değer vermeli. Açık uç geçerli olsaydı hangi çelişki çıkardı?" },
    ],
    method: "Bir fonksiyon tanım kümesindeki her girdiye tek bir değer atar. Parçalı grafikte açık uç o kola dahil değildir. Dolu nokta dahildir. Sınırda grafiği okurken önce x değerini seç, sonra dahil edilen noktanın y değerini oku.",
    activity: { figureTitle: "Parçalı fonksiyonda açık ve dolu ucu ayır", instructions: "Sınır noktasında iki kolu karşılaştır. Dolu noktanın ve açık noktanın koşullarını ayrı oku." },
    example: { question: "x = 0 doğrusu üzerinde y = −1 açık, y = 3 dolu. f(0) kaçtır?", steps: ["Açık olan (0, −1) grafiğin o girdideki değeri değildir.", "Dolu noktanın ordinatı 3, dolayısıyla f(0) = 3."] },
    challenge: {
      title: "Sensörün İkinci Grafiği",
      question: "Grafikte x = 1 için f(1) kaçtır?",
      figure: piecewiseFigure,
      answers: [
        { label: "4", feedback: "(1, 4) açık noktayla gösterilmiş. İlgili kol bu noktayı içermez." },
        { label: "2", correct: true, feedback: "(1, 2) dolu olduğu için x = 1 girdisinin fonksiyon değeri 2’dir." },
        { label: "Tanımsız", feedback: "İki kolu ayrı oku. Birinin dışında kalan bu girdi, öteki kolda dolu noktayla verilmiş." },
      ],
    },
    ending: "Sensör sınır çizgisinin üstüne tek bir geçerli kural yazdı.",
  },
  {
    id: "dokunmadan-donen-kok-radari",
    lessonId: "ayt-ikinci-dereceden-denklemler",
    title: "Dokunmadan Dönen Kök Radarı",
    place: "Sembol Laboratuvarı kök denetimi",
    hook: "İkinci derece denklemde diskriminantın işaretini ve farklı reel kök sayısını bağla.",
    scene: [
      { speaker: "Radar", text: "Katsayıların hepsi pozitif. Üç pozitif katsayıdan üç kök çıkardım." },
      { speaker: "Aion", text: "Katsayıları saymayı bırak, b² ile 4ac farkını hesapla." },
    ],
    method: "ax² + bx + c = 0 denkleminde a sıfırdan farklıdır. Δ = b² − 4ac. Reel katsayılar için Δ > 0 iki farklı reel kök, Δ = 0 bir farklı ve çift katlı reel kök, Δ < 0 reel kök olmaması demektir.",
    activity: { figureTitle: "Diskriminant kök sayısını belirler", instructions: "Diskriminantın üç işaret durumunu aç. Parabolün x ekseniyle kaç farklı noktada buluştuğunu karşılaştır." },
    example: { question: "x² − 6x + 9 = 0 denkleminin kaç farklı reel kökü vardır?", steps: ["Δ = (−6)² − 4·1·9 = 0.", "Bir farklı reel kök vardır, x = 3 iki kez sayılan köktür."] },
    challenge: {
      title: "İkinci Radar Ölçümü",
      question: "2x² + 4x + 5 = 0 denkleminin kaç farklı reel kökü vardır?",
      answers: [
        { label: "Hiç", correct: true, feedback: "Δ = 4² − 4·2·5 = −24. Reel kök yoktur." },
        { label: "Bir", feedback: "Bir farklı reel kök için Δ sıfır olmalı. Burada 16 − 40 sıfır değil." },
        { label: "İki", feedback: "İkinci derece olmak tek başına iki farklı reel kökü garanti etmez." },
      ],
    },
    ending: "Radarın raporunda artık katsayı sayısı yerine hesaplanan Δ var.",
  },
  {
    id: "sanal-bilesen-kargo-ayirici",
    lessonId: "ayt-karmasik-sayilar",
    title: "Sanal Bileşen Kargo Ayırıcı",
    place: "Sembol Laboratuvarı karmaşık düzlem gişesi",
    hook: "Karmaşık sayıları çıkarırken ikinci sayının reel ve sanal bileşenini birlikte çıkar.",
    scene: [
      { speaker: "Kargo Makinesi", text: "Çıkarma tabelasındaki eksiye yalnız ilk kargoda izin veriyorum." },
      { speaker: "Aion", text: "İkinci sayının iki bileşeni var. Çıkarmanın ikisine nasıl dağıldığını göster." },
    ],
    method: "a + bi biçiminde a reel bileşen, b sanal bileşenin katsayısıdır. Çıkarma aynı tür bileşenler arasında yapılır: (a + bi) − (c + di) = (a − c) + (b − d)i. İkinci katsayı negatifse onu çıkarmak toplama dönüşür.",
    activity: { figureTitle: "Toplama ve çıkarma bileşen bileşendir", instructions: "Çıkarma görünümünü aç. Reel farkı yatay, sanal katsayı farkını dikey bileşende izle." },
    example: { question: "(5 + i) − (2 − 4i) kaçtır?", steps: ["Reel fark 5 − 2 = 3.", "Sanal katsayı farkı 1 − (−4) = 5. Sonuç 3 + 5i."] },
    challenge: {
      title: "İkinci Kargo Vektörü",
      question: "(4 − 2i) − (−1 + 3i) işleminin sonucu nedir?",
      answers: [
        { label: "3 + i", feedback: "İkinci sayının reel kısmı −1, sanal katsayısı 3. İkinci sayıyı toplama." },
        { label: "5 + i", feedback: "Reel fark doğru. Sanal kısım −2 − 3 işlemini gerektirir." },
        { label: "5 − 5i", correct: true, feedback: "4 − (−1) = 5 ve −2 − 3 = −5 olduğundan sonuç 5 − 5i." },
      ],
    },
    ending: "Makine eksi etiketini parantezin iki gözüne de gönderdi.",
  },
  {
    id: "isaret-rayinda-cift-teker",
    lessonId: "ayt-esitsizlikler",
    title: "İşaret Rayında Çift Teker",
    place: "Sembol Laboratuvarı işaret hattı",
    hook: "Bir çarpanın kökünde ifadenin sıfır olmasını işaret değişimiyle karıştırma.",
    scene: [
      { speaker: "Ray Ustası", text: "Tabela sıfırı görünce sağdaki bütün işaretleri ters çevirdi. Çift tekeri görmezden geldi." },
      { speaker: "Aion", text: "İki katlı çarpan kökün iki tarafında da pozitif olabilir. Yolun iki yanını ayrı ölç." },
    ],
    method: "Bir polinomun reel kökü, işaret tablosunda aralık sınırı olur. Kökün katı tekse işaret değişir, çiftse değişmez. Sıkı eşitsizlikte ifadeyi sıfır yapan kök dahil edilmez. İşareti kontrol etmek için her açık aralıktan bir değer deneyebilirsin.",
    activity: { figureTitle: "Tek ve çift katlı kök davranışları farklıdır", instructions: "Örneklerin köklerini ve kökün iki yanındaki işaretleri karşılaştır. Çift katlı kökün iki tarafını ayrı oku." },
    example: { question: "(x + 2)² > 0 için çözüm nedir?", steps: ["Kare, içi sıfır olmadığı sürece pozitiftir.", "x = −2 dışındaki tüm reel sayılar çözüm." ] },
    challenge: {
      title: "İkinci İşaret Rayı",
      question: "(x − 2)²(x + 1) < 0 eşitsizliğinin çözümü hangisidir?",
      answers: [
        { label: "x < −1", correct: true, feedback: "Kare, x = 2 dışında pozitif. Negatif sonuç için x + 1 < 0 gerekir." },
        { label: "x ≤ −1", feedback: "x = −1 ifadenin değerini sıfır yapar. Sıkı eşitsizliğe dahil değildir." },
        { label: "−1 < x < 2", feedback: "Bu aralıkta x + 1 ve sıfırdan farklı kare çarpanı pozitiftir." },
      ],
    },
    ending: "Ray ustası iki tarafa ayrı işaret koydu ve sıfır noktasını çizelgede korudu.",
  },
  {
    id: "parabol-koprusu-ortak-nokta",
    lessonId: "ayt-parabol",
    title: "Parabol Köprüsünde Ortak Nokta",
    place: "Sembol Laboratuvarı eğri geçidi",
    hook: "Parabol ve doğrunun ortak noktalarını aynı x için iki y değerini eşitleyerek ara.",
    scene: [
      { speaker: "Köprücü", text: "Üst çizgi parabolü iki yerde kesiyor dedim. Bir denklemin köklerini bulmuştum." },
      { speaker: "Aion", text: "Parabolün x eksenini mi, verilen doğruyu mu kestiğini buldun?" },
    ],
    method: "f(x) parabolü ile g(x) doğrusunun kesişiminde aynı x için f(x) = g(x) olur. Eşitlik ikinci derece denkleme dönüştüğünde farklı reel kök sayısı ortak nokta sayısını verir. Parabol tek başına sıfıra eşitlenirse x ekseniyle kesişim aranır.",
    activity: { figureTitle: "Bir doğruyla ortak çözüm farklı bir Δ kullanır", instructions: "Doğrunun konumunu değiştir. Ortak çözümün hangi ikinci derece denklemden çıktığını ve kesişim sayısını oku." },
    example: { question: "y = x² ile y = 1 nerede kesişir?", steps: ["x² = 1 çözülür. x = −1 veya x = 1.", "İki noktada da y = 1’dir."] },
    challenge: {
      title: "İkinci Eğri Geçidi",
      question: "y = x² + 2 ile y = 2x + 1 kaç farklı noktada kesişir?",
      answers: [
        { label: "İki noktada", feedback: "Farkı kurunca x² − 2x + 1 oluşur. Bu ifadenin iki farklı kökü yoktur." },
        { label: "Bir noktada", correct: true, feedback: "(x − 1)² = 0 yalnız x = 1'i verir. Ortak nokta (1, 3)."},
        { label: "Hiç kesişmez", feedback: "x = 1 için her iki denklem de y = 3 verir." },
      ],
    },
    ending: "Köprücü doğruyu da denkleme ekleyince tek temas noktasını buldu.",
  },
] satisfies AcademyEpisode[];
