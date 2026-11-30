import type { AcademyEpisode } from "./academyEpisodes";
import { ball, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { axes } from "./sectionFigures/physicsFigures058Kit";

const observations = [
  { seconds: 2, metres: 6 },
  { seconds: 5, metres: 18 },
] as const;
const [start, end] = observations;
const velocity = (end.metres - start.metres) / (end.seconds - start.seconds);
const positionFigure: FigureDef = {
  caption: "İki ölçüm noktası arasında konum düzenli artıyor.",
  alt: `Yatay eksen zaman (s), düşey eksen konum (m). Doğru parçası ${start.seconds} saniyede ${start.metres} metreden, ${end.seconds} saniyede ${end.metres} metreye uzanıyor.`,
  maxHeight: 280,
  draw: () => ({
    els: [
      ...axes(v(0, 0), 6.7, 7.4, "t (s)", "x (m)"),
      seg(v(start.seconds, start.metres / 3), v(end.seconds, end.metres / 3), {
        tone: "b",
        bold: true,
      }),
      ...observations.flatMap(({ seconds, metres }) => [
        seg(v(seconds, 0), v(seconds, metres / 3), {
          dash: true,
          tone: "muted",
        }),
        seg(v(0, metres / 3), v(seconds, metres / 3), {
          dash: true,
          tone: "muted",
        }),
        ball(v(seconds, metres / 3), 0.12, "a"),
        txt(v(seconds, -0.35), String(seconds), "c"),
        txt(v(-0.32, metres / 3), String(metres), "c"),
      ]),
    ],
    readout: [],
  }),
};

export const academyFoundationsPhysics = [
  {
    id: "uzay-servisi",
    lessonId: "temel-fiz-si-donusum",
    foundation: true,
    title: "Uzay Servisi",
    place: "Temel İnşa servis durağı",
    hook: "Servisin iki hız göstergesini aynı dilde okut.",
    scene: [
      {
        speaker: "Fizik Sensei",
        text: "Servis göstergesinde 72 yazıyor. Radarda 20. Şoför hangisinin hızını okuyacağını sordu.",
      },
      {
        speaker: "Aion",
        text: "Önce birimleri oku. Göstergede kilometre ve saat, radarda metre ve saniye var.",
      },
      {
        speaker: "Fizik Sensei",
        text: "İki ölçüm de aynı olabilir. İkisini de metre/saniyeye çevirelim.",
      },
    ],
    method:
      "Bir hız, alınan yolun geçen zamana oranıdır. 1 km = 1000 m ve 1 saat = 3600 s. Bu yüzden km/sa değerini m/s cinsinden bulmak için 3,6’ya böl.",
    activity: {
      figureTitle: "Birimler de sadeleşir",
      instructions:
        "Hızı değiştir. Kilometre ve saati sadeleştirince metre ve saniyenin kaldığını kontrol et.",
    },
    example: {
      question: "Servis 72 km/sa hızla gidiyor. Radar kaç m/s göstermeli?",
      steps: [
        "72 km = 72 000 m. Bir saat 3600 s.",
        "72 000 ÷ 3600 = 20. Radar da 20 m/s gösterir.",
      ],
    },
    challenge: {
      title: "İkinci Radar",
      question:
        "Servis yavaşlayınca göstergede 54 km/sa yazıyor. Radar kaç m/s okur?",
      answers: [
        {
          label: "15 m/s",
          correct: true,
          feedback: "54 000 metreyi 3600 saniyeye bölünce 15 m/s.",
        },
        {
          label: "194,4 m/s",
          feedback:
            "3,6 ile çarpmak m/s değerini km/sa gösterimine çevirir. Burada ters yönde dönüşüm yapılıyor.",
        },
        {
          label: "1,5 m/s",
          feedback:
            "Bölümü kontrol etmek için bu değeri 3,6 ile çarp. 54 yerine 5,4 çıkar.",
        },
      ],
    },
    ending:
      "İki cihaz aynı hızı gösterdi. Servis Dünya’da kaldı ve okul tabelasını zamanında gördü.",
  },
  {
    id: "tozun-bilimsel-etiketi",
    lessonId: "temel-fiz-bilimsel-gosterim",
    foundation: true,
    title: "Tozun Bilimsel Etiketi",
    place: "Temel İnşa ölçüm masası",
    hook: "Bir ölçümü, sıfırları saymadan okunabilecek biçimde yaz.",
    scene: [
      {
        speaker: "Aion",
        text: "Cihaz 0,00024 metre yazdı. Etiket makinesi sıfırları görünce yeni rulo istedi.",
      },
      {
        speaker: "Fizik Sensei",
        text: "Virgülü 2,4 elde edene kadar taşı. Sonra aynı sayıyı geri veren 10 kuvvetini ekle.",
      },
      {
        speaker: "Aion",
        text: "Sonucu baştaki ölçüye çevirip kontrol edelim. Bir sıfır bile kaybolmasın.",
      },
    ],
    method:
      "Pozitif bir sayı bilimsel gösterimde a × 10ⁿ biçimindedir. Katsayı a en az 1 ve 10’dan küçüktür. Küçük bir sayıyı 1 ile 10 arasındaki katsayıyla yazarken eksi üs, basamakların küçülmesini sağlar.",
    activity: {
      figureTitle: "Katsayı ve üs",
      instructions:
        "10’un kuvvetini değiştir. Eksi üs büyüklüğü nasıl etkiliyor? Birimleri ve sıfırları birlikte izle.",
    },
    example: {
      question: "0,00024 m’yi bilimsel gösterimle yaz.",
      steps: [
        "Katsayı 2,4.",
        "2,4’ü 10 000’e bölmek 0,00024 verir. Sonuç 2,4 × 10⁻⁴ m.",
      ],
    },
    challenge: {
      title: "Yeni Ölçüm",
      question: "0,00058 m’nin standart bilimsel gösterimi hangisi?",
      answers: [
        {
          label: "58 × 10⁻⁵ m",
          feedback:
            "Değer aynı, ancak katsayı 58. Standart gösterimde katsayı 1 ile 10 arasındadır ve 10 dâhil değildir.",
        },
        {
          label: "5,8 × 10⁻³ m",
          feedback:
            "5,8’i 1000’e bölersen 0,0058 çıkar. Bir basamak daha küçültmen gerekiyor.",
        },
        {
          label: "5,8 × 10⁻⁴ m",
          correct: true,
          feedback:
            "5,8’i 10 000’e bölünce 0,00058 çıkar ve katsayı koşulu sağlanır.",
        },
      ],
    },
    ending:
      "Etiket tek satırda basıldı. Makine artan ruloyu yanlış uzunluk ölçümlerini yazmak için sakladı.",
  },
  {
    id: "musluk-orkestrasi",
    lessonId: "temel-fiz-oranti",
    foundation: true,
    title: "Musluk Orkestrası",
    place: "Temel İnşa su deposu",
    hook: "Aynı işi yapan musluklar çoğalınca geçen süreyi hesapla.",
    scene: [
      {
        speaker: "Fizik Sensei",
        text: "Bir tank var. Özdeş musluklar aynı sabit hızla ve birbirini etkilemeden çalışıyor.",
      },
      {
        speaker: "Aion",
        text: "Şef musluk sayısını artırınca süreyi de artırmış. Tankın hacmi değişti mi?",
      },
      {
        speaker: "Fizik Sensei",
        text: "Hayır. Bu yüzden musluk sayısının süreyle çarpımı sabit kalıyor.",
      },
    ],
    method:
      "Sabit toplam işte, aynı hızla bağımsız çalışan araç sayısı artarsa süre azalır. Araç sayısı × süre çarpımı değişmez. Doğru orantıda ise çarpım yerine bir niceliğin ötekine oranı sabit kalır.",
    activity: {
      figureTitle: "Ters orantı: çarpım sabit",
      instructions:
        "Araç sayısını değiştirip süreyi karşılaştır. Sayı iki katına çıktığında süreye ne oluyor?",
    },
    example: {
      question:
        "3 musluk tankı 24 dakikada dolduruyorsa 8 muslukta kaç dakika gerekir?",
      steps: [
        "Sabit iş 3 × 24 = 72 musluk·dakika.",
        "72 ÷ 8 = 9 dakika. Musluk arttı, süre azaldı.",
      ],
    },
    challenge: {
      title: "İkinci Tank",
      question:
        "Özdeş 4 musluk sabit hızla bir tankı 12 dakikada dolduruyor. Aynı tankı 6 musluk kaç dakikada doldurur?",
      answers: [
        {
          label: "18 dakika",
          feedback:
            "Bu, süreyi musluk sayısıyla birlikte artırır. Sabit tank hacmi için daha çok musluk daha kısa süre demek.",
        },
        {
          label: "8 dakika",
          correct: true,
          feedback: "4 × 12 = 48 musluk·dakika. 48 ÷ 6 = 8 dakika.",
        },
        {
          label: "6 dakika",
          feedback:
            "Musluk sayısı iki katına çıkmadı. Sabit işten hesapla: 4 × 12 aynı kalmalı.",
        },
      ],
    },
    ending:
      "Tank doldu. Orkestra son vuruşta muslukları kapatınca şef, sessizliğin de ölçüsü olduğunu öğrendi.",
  },
  {
    id: "konum-grafigi-kacakcisi",
    lessonId: "temel-fiz-grafik-okuma",
    foundation: true,
    title: "Grafik Kaçakçısı",
    place: "Temel İnşa radar odası",
    hook: "Radar metreyi hıza çeviremiyor. Önce eksenleri, sonra iki ölçüm arasındaki farkı oku.",
    scene: [
      {
        speaker: "Aion",
        text: "Güvenlik robotu bir konum değeri görüp ‘hız bulundu’ diye alarm verdi.",
      },
      {
        speaker: "Fizik Sensei",
        text: "Konum metre cinsinden. Hız için konumun ne kadar sürede değiştiğini de bilmeliyiz.",
      },
      {
        speaker: "Aion",
        text: "İki noktayı seçip farklarını alalım. Sonucun birimi bizi ele verir.",
      },
    ],
    method:
      "Konum–zaman grafiğinde eğim, konum değişimi bölü zaman değişimidir. Eksenler m ve s ise birim m/s çıkar. Hız–zaman grafiğinde ise çizginin işaretli alanı yer değiştirmeyi verir.",
    activity: {
      figureTitle: "Eğim: ne kadar hızlı değişiyor?",
      instructions:
        "Eğim modelinde iki noktanın yatay ve düşey farkını karşılaştır. Birimler nasıl m/s oluyor?",
    },
    example: {
      question: "Doğru üzerinde 1 s’de 5 m, 4 s’de 14 m ölçülüyor. Eğim nedir?",
      steps: [
        "Düşey fark 14 − 5 = 9 m.",
        "Yatay fark 4 − 1 = 3 s. Eğim 9 ÷ 3 = 3 m/s.",
      ],
    },
    challenge: {
      title: "Radar Çizgisi",
      question: `Cisim ${start.seconds} s’de ${start.metres} m, ${end.seconds} s’de ${end.metres} m konumunda. Bu aralıkta grafiğin eğimi kaç m/s?`,
      figure: positionFigure,
      answers: [
        {
          label: `${velocity} m/s`,
          correct: true,
          feedback: "Konum farkı 12 m, zaman farkı 3 s. 12 ÷ 3 = 4 m/s.",
        },
        {
          label: "6 m/s",
          feedback: "6 m başlangıç konumu. Bu değer tek başına hız vermez.",
        },
        {
          label: "3,6 m/s",
          feedback:
            "18 ÷ 5 başlangıç zamanını sıfır varsayar. Eğim için iki nokta arasındaki farkları kullan.",
        },
      ],
    },
    ending:
      "Radar artık yalnızca doğru birimi okuyunca alarm veriyor. Aion gereksiz zili kahve saatine ayarladı.",
  },
] satisfies readonly AcademyEpisode[];
