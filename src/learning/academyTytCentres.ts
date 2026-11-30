import type { AcademyEpisode } from "./academyEpisodes";
import { ball, centroid, dim, mid, poly, seg, ticks, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const medianChallenge: FigureDef = {
  caption: "Kenardaki eş çizgiler M’nin orta nokta olduğunu gösteriyor.",
  alt: "ABC üçgeninde BM ve MC eşit. AM kenarortayında A ile M arasında ağırlık merkezi G var. GM 5 santimetre, AM soruluyor.",
  maxHeight: 300,
  draw: () => {
    const a = v(1, 4);
    const b = v(0, 0);
    const c = v(6, 0);
    const m = mid(b, c);
    const g = centroid(a, b, c);
    return {
      els: [
        poly([a, b, c], { tone: "b" }),
        seg(a, m, { tone: "a", bold: true }),
        ticks(b, m),
        ticks(m, c),
        ball(g, 0.09, "a"),
        txt(a, "A", "n"),
        txt(b, "B", "sw"),
        txt(c, "C", "se"),
        txt(m, "M", "s"),
        txt(g, "G", "w", { bold: true }),
        dim(g, m, "5 cm", b, "a"),
      ],
    };
  },
};

export const academyTytCentres = [
  {
    id: "eksi-yutan-ayna",
    lessonId: "mutlak-deger",
    title: "Eksi Yutan Ayna Evi",
    place: "Sayılar Karnavalı ayna evi",
    hook: "İki kapı da aynaya aynı uzaklıktaysa ikisini de bul.",
    scene: [
      { speaker: "Ayna", text: "Sağa giden üç adıma izin verdim. Sol taraftaki üç adımı yuttum." },
      { speaker: "Aion", text: "Sola yürümek konumu değiştirir ama yürüdüğün uzunluk yine üç adım." },
    ],
    method: "|x − a|, x ile a arasındaki uzaklıktır. Pozitif r için |x − a| = r denklemi, merkez a’nın r birim sağındaki ve solundaki iki noktayı verir. r sıfırsa yalnız merkez kalır. Negatif r için çözüm yoktur.",
    activity: {
      figureTitle: "Eşitlik iki simetrik uzaklık noktası verir",
      instructions: "Sağ ve sol adımları sırayla aç. Okların uzunluklarını ve uç noktaların işaretlerini karşılaştır.",
    },
    example: {
      question: "|x − 2| = 3 hangi iki noktayı verir?",
      steps: ["Merkez 2, uzaklık 3. Sağdaki nokta 2 + 3 = 5.", "Soldaki nokta 2 − 3 = −1. İki nokta da merkeze 3 birim uzakta."],
    },
    challenge: {
      title: "Ters Askılı Ayna",
      question: "|x + 1| = 4 denklemini hangi iki değer sağlar?",
      answers: [
        { label: "−3 ve 5", feedback: "Bu noktalar +1’e dört birim uzakta. x + 1, x − (−1) olduğundan merkez −1." },
        { label: "−5 ve 3", correct: true, feedback: "Merkez −1. Dört birim sola gidince −5, sağa gidince 3 bulunur." },
        { label: "Yalnız 3", feedback: "Sağdaki nokta doğru. Merkezden dört birim sola gidince ikinci çözüm çıkar." },
      ],
    },
    ending: "Ayna sol kapıyı geri verdi. Aion iki kapının da merkeze eşit uzaklıkta olduğunu ölçtü.",
  },
  {
    id: "iki-posta-kutusu",
    lessonId: "tyt-mat-mutlak-deger-kaynak-038",
    title: "İki Posta Kutusu",
    place: "Sayılar Karnavalı posta yolu",
    hook: "İki sabit kutuya olan uzaklık toplamının ne zaman değiştiğini bul.",
    scene: [
      { speaker: "Postacı", text: "Bir kutuya yaklaştım ama diğeri kaçıyor gibi. Yol neden kısalmıyor?" },
      { speaker: "Aion", text: "İki kutunun arasındayız. Birinden kazandığın adımı öbürüne ekliyorsun." },
    ],
    method: "Sayı doğrusunda a ≤ x ≤ b ise iki uzaklığın toplamı |x − a| + |x − b| = b − a’dır. x aralığın dışındaysa, iki nokta arasındaki mesafeye en yakın uca olan uzaklığın iki katı eklenir.",
    activity: {
      figureTitle: "İki noktaya uzaklık toplamı neden arada sabit?",
      instructions: "x’i iki kutunun arasında kaydır. Sonra bir kutunun dışına çık ve toplamın nasıl değiştiğine bak.",
    },
    example: {
      question: "Kutular 1 ve 4’te. x = 2 ve x = 5 için uzaklık toplamları kaç?",
      steps: ["x = 2 için |2 − 1| + |2 − 4| = 1 + 2 = 3.", "x = 5 için |5 − 1| + |5 − 4| = 4 + 1 = 5. Dışarıdaki 1 birim iki kez sayıldı."],
    },
    challenge: {
      title: "En Kısa Posta Turu",
      question: "|x + 2| + |x − 5| toplamının en küçük değeri ve bu değeri veren x’ler hangisi?",
      answers: [
        { label: "7 ve −2 ≤ x ≤ 5", correct: true, feedback: "Sabit noktalar −2 ve 5. Aralarındaki 7 birim aralıktaki her x için iki uzaklığın toplamı." },
        { label: "7 ve yalnız x = 1,5", feedback: "Orta nokta toplamı 7 yapıyor. Uzaklıkların eşit olması gerekmiyor. Aynı toplam bütün aralıkta geçerli." },
        { label: "3 ve −2 ≤ x ≤ 5", feedback: "Merkezlerden biri negatif. Uçlar arası uzaklığı 5 − (−2) olarak hesapla." },
      ],
    },
    ending: "Postacı kutuları yerinden oynatmadan aradaki bütün duraklara aynı uzunluktaki rotayı yazdı.",
  },
  {
    id: "kenarortay-golemi",
    lessonId: "tyt-geo-ucgen-merkezleri-031",
    title: "Kenarortay Golemi",
    place: "Geometri İstasyonu üçgen atölyesi",
    hook: "Golem ortayı doğru kenarda ararsa üçgenin denge noktasını bulur.",
    scene: [
      { speaker: "Golem", text: "M kenarın ortası. G’yi de AM’nin ortasına çizdim." },
      { speaker: "Aion", text: "M, BC’yi ikiye ayırır. G ise kenarortayı köşeden başlayarak ikiye bir böler." },
    ],
    method: "Kenarortay bir köşeyi karşı kenarın orta noktasına birleştirir. Üç kenarortay, ağırlık merkezi G’de kesişir. A köşesiyle M orta noktası arasında AG : GM = 2 : 1 olduğundan AM = 3 × GM.",
    activity: {
      figureTitle: "Kenarortay ve ağırlık merkezi G",
      instructions: "İlk adımda üç kenarortayın kesişimini bul. İkinci adımda koordinatlardan AG ve GM uzunluklarını karşılaştır.",
    },
    example: {
      question: "AM = 18 cm ise AG ve GM kaç santimetre?",
      steps: ["AM üç eş pay olarak düşünülür. Bir pay 18 ÷ 3 = 6 cm.", "GM bir payla 6 cm, AG iki payla 12 cm. 12 + 6 = 18."],
    },
    challenge: {
      title: "Golemin Denge Kolu",
      question: "M, BC’nin orta noktası. G ağırlık merkezi ve GM = 5 cm olduğuna göre AM kaç santimetre?",
      figure: medianChallenge,
      answers: [
        { label: "10 cm", feedback: "İki pay AG’yi verir. AM için G’den M’ye olan bir payı da ekle." },
        { label: "15 cm", correct: true, feedback: "GM bir pay, AG iki pay. AM = 5 + 10 = 15 cm." },
        { label: "7,5 cm", feedback: "5 cm, uzun olan AG değil, M’ye yakın kısa parça GM’dir. AM üç kısa parça kadar." },
      ],
    },
    ending: "Golem G noktasına denge pimini taktı. Sonra üç parçayı tam uzunlukla karşılaştırdı.",
  },
] satisfies AcademyEpisode[];
