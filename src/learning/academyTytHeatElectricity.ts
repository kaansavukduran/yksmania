import { seriesCircuitStoryFigure, seriesCircuitTitle } from "./sectionFigures/seriesCircuitModel";
import type { AcademyEpisode } from "./academyEpisodes";
import { poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const heater: FigureDef = {
  caption: "Isıtıcı deney boyunca çalışıyor. B–C arasında sıcaklık sabit.",
  alt: "Düşey eksen sıcaklık, yatay eksen zaman. Başlangıçtaki buz ısınarak B noktasına geliyor. B ve C aynı sıcaklıkta. C’den sonra sıcaklık tekrar artıyor.",
  maxHeight: 250,
  draw: () => ({
    els: [
      vec(v(0, 0), v(6.3, 0), { tone: "ink" }),
      vec(v(0, 0), v(0, 4), { tone: "ink" }),
      poly([v(0.2, 0.6), v(1.7, 1.8), v(4.1, 1.8), v(5.6, 3.1)], { tone: "b", open: true, bold: true }),
      txt(v(1.7, 1.8), "B", "n", { bold: true }),
      txt(v(4.1, 1.8), "C", "n", { bold: true }),
      txt(v(6, 0), "Zaman", "s"),
      txt(v(0, 3.8), "Sıcaklık", "w"),
    ],
  }),
};

const rowCircuit: FigureDef = {
  caption: "Tek kapalı yol var. Dirençler seri bağlı.",
  alt: "Kapalı tek halka devresinde on iki volt kaynak, iki ohm direnç ve dört ohm direnç aynı yol üzerinde.",
  maxHeight: 250,
  draw: () => ({
    els: [
      poly([v(3.35, 0), v(0, 0), v(0, 2.7), v(1.1, 2.7)], { tone: "muted", open: true }),
      seg(v(2.5, 2.7), v(4.5, 2.7), { tone: "muted" }),
      poly([v(5.9, 2.7), v(7, 2.7), v(7, 0), v(3.65, 0)], { tone: "muted", open: true }),
      poly([v(1.1, 2.4), v(2.5, 2.4), v(2.5, 3), v(1.1, 3)], { tone: "a", fill: "a" }),
      poly([v(4.5, 2.4), v(5.9, 2.4), v(5.9, 3), v(4.5, 3)], { tone: "b", fill: "b" }),
      txt(v(1.8, 3.1), "2 Ω", "n", { bold: true }),
      txt(v(5.2, 3.1), "4 Ω", "n", { bold: true }),
      seg(v(3.35, -0.3), v(3.35, 0.3), { tone: "ink", bold: true }),
      seg(v(3.65, -0.2), v(3.65, 0.2), { tone: "ink", bold: true }),
      txt(v(3.5, -0.35), "12 V", "s", { bold: true }),
    ],
  }),
};

export const academyTytHeatElectricity = [
  {
    id: "cay-bardaklarinin-dengesi",
    lessonId: "isi-ve-sicaklik",
    title: "Çay Bardaklarının Ateşkesi",
    place: "Fizik Garajı kantin tezgâhı",
    hook: "Isı alışverişinin yönünü sıcaklıklardan çıkar.",
    scene: [
      { speaker: "Bardak", text: "Ben büyük ve soğuğum. Isı daha büyük bardaktan çıkar diye düşündüm." },
      { speaker: "Aion", text: "Akış yönünü sıcaklık farkı belirler. Miktar, denge sıcaklığını etkiler." },
    ],
    method: "Termal temasta net enerji aktarımı sıcaklığı yüksek olandan düşük olana doğrudur. Isı, aktarılan enerjidir. Termal dengeye ulaşıldığında net aktarım durur. Denge sıcaklığı kütleye ve öz ısıya da bağlıdır.",
    activity: { figureTitle: "Isı nereye akar, denge ne zaman oluşur?", instructions: "Başlangıç sıcaklıklarının sırasını değiştir. Aktarım okunun yönünü ve dengenin oluşmasını izle." },
    example: { question: "Bir cisim 70 °C, diğeri 20 °C. İlk net ısı aktarımı hangi yöndedir?", steps: ["Termal temas başlayınca 70 °C olan cisim enerji verir.", "20 °C olan alır. Sıcaklıklar eşitlenince net aktarım durur."] },
    challenge: {
      title: "İkinci Tezgâh",
      question: "Küçük bardak 65 °C, büyük bardak 35 °C. Biri diğerine temas ettiriliyor. İlk net aktarım yönü hangisi?",
      answers: [
        { label: "Küçükten büyüğe", correct: true, feedback: "Küçük bardak daha sıcak. Net enerji sıcaklığı daha yüksek olandan düşük olana gider." },
        { label: "Büyükten küçüğe", feedback: "Boyut başlangıç yönünü belirlemez. 65 °C ile 35 °C’yi karşılaştır." },
        { label: "Net aktarım olmaz", feedback: "Sıcaklıklar farklıyken termal temas net aktarım doğurur." },
      ],
    },
    ending: "Bardaklar termometreleri yan yana koydu. Akış oku, değerler eşitlenince söndü.",
  },
  {
    id: "rayin-bir-milimetresi",
    lessonId: "genlesme",
    title: "Rayın Bir Milimetresi",
    place: "Fizik Garajı sıcaklık rayı",
    hook: "Rayın boy değişimini ilk uzunluk ve sıcaklık artışıyla ölç.",
    scene: [
      { speaker: "Usta", text: "Her raya aynı boşluğu verdim, hepsi aynı malzemeden." },
      { speaker: "Aion", text: "Malzeme aynı olsa bile uzun ray aynı sıcaklık artışında daha çok uzar." },
    ],
    method: "Küçük sıcaklık aralığında serbest katı çubuğun boy değişimi ΔL = L₀αΔT. İlk uzunluk ve sıcaklık farkı büyüdükçe aynı malzemenin boy değişimi orantılı büyür.",
    activity: { figureTitle: "Boyca değişimde önce ilk uzunluğu seç", instructions: "İlk uzunluğu değiştirip uzamayı karşılaştır. Aynı α için hangi oranların korunduğunu söyle." },
    example: { question: "2 m ray, α = 1 × 10⁻⁵ /°C. Sıcaklık 20 °C artarsa uzama kaç mm?", steps: ["ΔL = 2 × 10⁻⁵ × 20 = 0,0004 m.", "1 m = 1000 mm, dolayısıyla 0,4 mm." ] },
    challenge: {
      title: "Başka Ray",
      question: "5 m ray, α = 1 × 10⁻⁵ /°C. Sıcaklık 30 °C artarsa yaklaşık kaç mm uzar?",
      answers: [
        { label: "0,15", feedback: "Metreden milimetreye geçerken 1000 ile çarp. 0,0015 m, 1,5 mm." },
        { label: "1,5", correct: true, feedback: "5 × 10⁻⁵ × 30 = 0,0015 m = 1,5 mm." },
        { label: "15", feedback: "Sıfır sayısını kontrol et. Hesap 0,0015 metre." },
      ],
    },
    ending: "Usta her ray için uzunluğa göre ayrı boşluk hesapladı.",
  },
  {
    id: "buzun-sabit-satiri",
    lessonId: "hal-degisimi",
    title: "Buzun Sabit Sıcaklık Satırı",
    place: "Fizik Garajı erime tezgâhı",
    hook: "Sıcaklık sabitken enerjinin neyi değiştirdiğini bul.",
    scene: [
      { speaker: "Termometre", text: "Bir süre aynı değerde kaldım. Isıtıcıyı kapalı sanıyorum." },
      { speaker: "Aion", text: "Isıtıcı hâlâ enerji veriyor. Buzun ne kadarının suya dönüştüğüne bak." },
    ],
    method: "Sabit basınç altında saf buz erirken sıcaklık erime noktasında kalır. Alınan enerji katıdan sıvıya geçişte kullanılır. Erime bittikten sonra verilen enerji sıvının sıcaklığını artırabilir.",
    activity: { figureTitle: "Enerji varken sıcaklık neden sabit kalabilir?", instructions: "Grafiğin yatay bölümünü aç. Isıtıcı çalışırken katı ve sıvı miktarını karşılaştır." },
    example: { question: "Saf buz 1000 J ısı alıyor ve erime sürüyor. Termometre neden aynı değerde?", steps: ["Saf madde sabit basınçta belirli sıcaklıkta erir.", "Enerji sıvı oranını artırır, iki hâl bir aradayken sıcaklık yükselmez." ] },
    challenge: {
      title: "B–C Arası",
      question: "Saf buz ısıtılıyor. Grafikte B–C boyunca hangi değişim olur?",
      figure: heater,
      answers: [
        { label: "Buz erir", correct: true, feedback: "Başlangıç buz. Isı aktarımı sürerken ilk düz bölüm erimeyi gösterir." },
        { label: "Sıvı kaynar", feedback: "Başlangıçta buz var. Kaynamadan önce katıdan sıvıya geçer." },
        { label: "Isıtıcı kapanır", feedback: "Sıcaklığın sabit olması ısı aktarımının durduğu anlamına gelmez. Isıtıcı çalışıyor." },
      ],
    },
    ending: "Termometre erimenin başlangıç ve bitişini iki noktaya yazdı.",
  },
  {
    id: "yuklu-kurelerin-tokalasmasi",
    lessonId: "durgun-elektrik",
    title: "Yüklü Kürelerin Tokalaşması",
    place: "Fizik Garajı yalıtılmış tezgâh",
    hook: "Özdeş iletkenler dokunmadan önce ve sonra toplam yükü izle.",
    scene: [
      { speaker: "Küre", text: "Nötr kardeşime dokundum. Nötr olduğu için onda hep sıfır yük kalır." },
      { speaker: "Aion", text: "İletkenler temas ettiğinde yük paylaşılabilir. Yalıtılmış ikilinin toplam yükünü koru." },
    ],
    method: "İletkenler temas ettiğinde yük, potansiyeller dengeye gelene kadar yeniden dağılır. Bu örnekte özdeş, çevreden yalıtılmış küreler simetrik koşullarda eşit yük taşır. Toplam yük işaretli olarak korunur.",
    activity: { figureTitle: "Dokunmada eşitlik için geometrik koşul gerekir", instructions: "Özdeş kürelerde başlangıç yüklerini değiştir. Toplam yük ile tek küredeki son yükü ayrı oku." },
    example: { question: "İki özdeş kürede +10q ve 0 yük var. Dokundurulup ayrılınca son yükler nedir?", steps: ["Toplam +10q korunur.", "Özdeşler eşit paylaşır. Her birinde +5q." ] },
    challenge: {
      title: "İkinci Tokalaşma",
      question: "Yalıtılmış özdeş kürelerin yükleri +8q ve −2q. Dokunup ayrılınca her birinde kaç q bulunur?",
      answers: [
        { label: "+5q", feedback: "8 ile 2’nin büyüklüklerini topladın. İkinci kürenin yükü negatif." },
        { label: "+6q", feedback: "+6q toplam yük. Özdeş kürelerin her biri toplamın yarısını alır." },
        { label: "+3q", correct: true, feedback: "Toplam +8q − 2q = +6q. Her kürede +3q." },
      ],
    },
    ending: "Küreler yüklerini ayrı yazdı. İkisini toplayınca eski toplamı buldular.",
  },
  {
    id: "seri-yolun-lambalari",
    lessonId: "elektrik-akimi",
    title: "Tek Yoldaki İki Direnç",
    place: "Fizik Garajı devre tezgâhı",
    hook: "Tek yol üzerinden geçen akımı toplam dirençle bul.",
    scene: [
      { speaker: "Devreci", text: "İki direnç var. Pilin gerilimi ikisine de ayrı ayrı tam gider." },
      { speaker: "Aion", text: "Bunlar aynı yol üzerinde. Akımları aynı, gerilim düşümleri paylaşılır." },
    ],
    method: "İdeal kaynağa bağlı seri dirençlerde aynı akım her elemandan geçer. Eşdeğer direnç R₁ + R₂. Toplam akım kaynak gerilimi bölü eşdeğer dirençtir.",
    activity: {
      figureTitle: seriesCircuitTitle,
      figure: seriesCircuitStoryFigure,
      instructions: "İkinci direnci artır. İki elemandan geçen ortak akımı ve gerilim düşümlerini ayrı izle.",
    },
    example: { question: "9 V kaynak, 1 Ω ve 2 Ω seri dirençler. Akım kaç amper?", steps: ["Toplam direnç 3 Ω.", "I = 9/3 = 3 A." ] },
    challenge: {
      title: "Dönüş Akımı",
      question: "Şekildeki ideal devrede pilin sağladığı akım kaç amper?",
      figure: rowCircuit,
      answers: [
        { label: "6", feedback: "12’yi yalnız 2 Ω’a böldün. İki direnç tek yol üzerinde." },
        { label: "2", correct: true, feedback: "Toplam 2 + 4 = 6 Ω. Akım 12/6 = 2 A." },
        { label: "3", feedback: "12’yi yalnız 4 Ω’a böldün. Akım 6 Ω toplam yoldan geçer." },
      ],
    },
    ending: "Devreci tek yolun başına bir ampermetre koydu. İki dirençten de aynı akım geçti.",
  },
  {
    id: "bolunen-miknatis",
    lessonId: "miknatislar-ve-manyetik-alan",
    title: "İkiye Ayrılan Mıknatıs",
    place: "Fizik Garajı pusula atölyesi",
    hook: "Mıknatısın her parçasındaki yeni kutupları bul.",
    scene: [
      { speaker: "Tamirci", text: "Mıknatısı böldüm. Bir parçada yalnız kuzey, ötekinde yalnız güney olmalı." },
      { speaker: "Aion", text: "Parçaların iki ucuna ayrı bak. Her parça yine iki kutuplu mıknatıs." },
    ],
    method: "Çubuk mıknatısı ikiye ayırmak tek başına kutup üretmez. Her parçada kuzey ve güney ucu bulunur. Alan çizgileri mıknatısın dışında kuzeyden güneye yönelir.",
    activity: { figureTitle: "Kutupları ayırmak, kutbu tek başına üretmek değildir", instructions: "İki parçanın dış uçlarıyla kesilen yeni uçlarını karşılaştır. Her parçadaki kuzey ve güneyi göster." },
    example: { question: "Tek mıknatıs ikiye bölünürse parçalarda toplam kaç kutup ucu bulunur?", steps: ["Her parçada bir kuzey ve bir güney.", "İki parçanın toplam dört kutup ucu var." ] },
    challenge: {
      title: "Üç Eş Parça",
      question: "Bir çubuk mıknatıs uzunluğu boyunca sıralanan üç ayrı parçaya bölünüyor. Kaç parçada hem kuzey hem güney ucu vardır?",
      answers: [
        { label: "1", feedback: "Ortadaki parça da mıknatıs. Her parçanın iki ucuna bak." },
        { label: "2", feedback: "Orijinal dış uçlar sadece iki parçadadır. Yeni kesim yüzlerinde de kutuplar oluşur." },
        { label: "3", correct: true, feedback: "Her parça iki kutupludur. Üçünün de kuzey ve güney ucu var." },
      ],
    },
    ending: "Tamirci pusulayı her parçanın iki ucunda ayrı denedi.",
  },
  {
    id: "derine-bakan-su-cetveli",
    lessonId: "basinc",
    title: "Su Cetvelinin Derinlik Ölçümü",
    place: "Fizik Garajı su tankı",
    hook: "Kabın biçimi yerine yüzeyin altındaki düşey derinliği ölç.",
    scene: [
      { speaker: "Dalgıç", text: "Sağ taraf geniş. Orada su basıncı daha büyük olmalı." },
      { speaker: "Aion", text: "Aynı sıvıda önce yüzeyden aşağıya olan uzaklığı ölç. Kabın genişliği formülde yok." },
    ],
    method: "Durgun, sabit özkütleli sıvıda serbest yüzeye göre basınç farkı ΔP = ρgh. h düşey derinliktir. Aynı sıvıda derinlik ikiye katlanınca sıvının eklediği basınç farkı da ikiye katlanır.",
    activity: { figureTitle: "Aynı derinlikte kapları karşılaştır", instructions: "Üç farklı kapta işaretli noktaların su basıncını oku. Derinliği değiştirince üç noktanın birlikte nasıl değiştiğine bak." },
    example: { question: "ρ = 1000 kg/m³, g = 10 m/s². 2 m altta yüzeye göre basınç farkı kaç Pa?", steps: ["ΔP = 1000 × 10 × 2.", "Sonuç 20 000 Pa. Yüzey basıncının üstüne eklenir." ] },
    challenge: {
      title: "İkinci Sensör",
      question: "Aynı sıvıda yüzeyin 3 m ve 6 m altında ölçüm var. 6 m’deki yüzeye göre basınç farkı 3 m’dekinin kaç katı?",
      answers: [
        { label: "1", feedback: "Aynı özkütleye rağmen derinlikler farklı. Sıvı basınç farkı h ile değişir." },
        { label: "2", correct: true, feedback: "ρ ve g ortak. 6/3 = 2." },
        { label: "4", feedback: "Derinliğin karesi alınmaz. ρgh’de h doğrusal çarpandır." },
      ],
    },
    ending: "Dalgıç iki sensörü yüzeye göre işaretledi. Yatay konumları basınç hesabına eklemedi.",
  },
] satisfies AcademyEpisode[];
