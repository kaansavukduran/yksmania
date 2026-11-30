import type { AcademyEpisode } from "./academyEpisodes";
import {
  circle,
  poly,
  txt,
  v,
  type FigureDef,
} from "./sectionFigures/figureKit";
import { axes } from "./sectionFigures/physicsFigures058Kit";

const molecules = [v(1, 1), v(4, 1), v(1, 3), v(4, 3)];
const flaskFigure: FigureDef = {
  caption: "Şişedeki taneciklerin her biri aynı üç atomu gösteriyor.",
  alt: "Dört ayrı tanecik var. Her tanecikte ortada bir C, iki yanında birer O atomu bağlı.",
  maxHeight: 260,
  draw: () => ({
    els: molecules.flatMap(([x, y]) => [
      ...[-0.6, 0, 0.6].map((dx) =>
        circle(v(x + dx, y), 0.31, {
          tone: dx ? "b" : "a",
          fill: dx ? "b" : "a",
        }),
      ),
      txt(v(x - 0.6, y), "O", "c", { small: true }),
      txt(v(x, y), "C", "c", { small: true }),
      txt(v(x + 0.6, y), "O", "c", { small: true }),
    ]),
    readout: [],
  }),
};
const iceReadings = [v(0, -8), v(2, 0), v(4, 0), v(7, 12)];
const heatingFigure: FigureDef = {
  caption: "Isıtılan saf su örneğinin idealleştirilmiş ölçümleri.",
  alt: "Yatay eksen zaman, dakika. Düşey eksen sıcaklık, derece Celsius. Çizgi 0 dakikada eksi 8 derece, 2 ve 4 dakikada 0 derece, 7 dakikada 12 derece noktalarından geçiyor.",
  maxHeight: 290,
  draw: () => ({
    els: [
      ...axes(v(0, 0), 8.2, 3.7, "t (dk)", "T (°C)", 2.4),
      poly(
        iceReadings.map(([time, temperature]) => v(time, temperature / 4)),
        { open: true, tone: "b", bold: true },
      ),
      ...iceReadings.map(([time, temperature]) =>
        txt(v(time, temperature / 4), `${time} dk · ${temperature}°`, "n", {
          small: true,
        }),
      ),
    ],
    readout: [],
  }),
};

export const academyFoundationsScience = [
  {
    id: "sise-kimlik-kontrolu",
    lessonId: "temel-kim-madde-siniflari",
    foundation: true,
    title: "Şişelerin Kimlik Kontrolü",
    place: "Temel İnşa tanecik gişesi",
    hook: "Gişe farklı atomla farklı taneciği karıştırıyor. Şişelere doğru kimliği ver.",
    scene: [
      {
        speaker: "Aion",
        text: "Bir şişede bütün tanecikler O–C–O. Gişe ‘iki tür atom varsa karışımdır’ diyor.",
      },
      {
        speaker: "Kimya Sensei",
        text: "Önce kaç farklı tanecik var say. Sonra her taneciğin içindeki atom türlerine bak.",
      },
    ],
    method:
      "Bu modelde saf maddeden tek tür tanecik çıkar. Molekülünde birden fazla atom türü, sabit oranda kimyasal olarak birleşmişse bileşiktir. Birden fazla madde bir aradaysa karışımdır.",
    activity: {
      figureTitle: "Tanecik resmini oku",
      instructions:
        "Tanecik kutularını karşılaştır. Bir kutuda tanecik türlerini, bir taneciğin içinde atom türlerini ayrı say.",
    },
    example: {
      question: "Bir şişede yalnızca H₂O molekülleri varsa etiket ne olur?",
      steps: [
        "Bütün moleküller aynı. Saf madde.",
        "Her molekülde hidrojen ve oksijen belirli oranda bağlı. Saf bileşik.",
      ],
    },
    challenge: {
      title: "Yeni Şişe",
      question:
        "Şekildeki şişede yalnızca birbirinin aynı O–C–O molekülleri var. Şişedeki madde nedir?",
      figure: flaskFigure,
      answers: [
        {
          label: "Saf bileşik",
          correct: true,
          feedback:
            "Tek tür molekül var. Her molekülde iki farklı atom türü, bir C’ye iki O oranında bağlı.",
        },
        {
          label: "Saf element",
          feedback:
            "Saf olması element olması için yetmez. Bir molekülün içinde C ve O olmak üzere iki atom türü var.",
        },
        {
          label: "Karışım",
          feedback:
            "Atom türü ile tanecik türünü ayır. Şişede birden fazla molekül türü yok.",
        },
      ],
    },
    ending:
      "Gişe yeni etiketi basıp sayacı sıfırladı. Aion atomları ayrı sıra numarası almaktan kurtardı.",
  },
  {
    id: "buzun-mola-dakikalari",
    lessonId: "temel-kim-hal-degisimi",
    foundation: true,
    title: "Buzun Mola Dakikaları",
    place: "Temel İnşa sıcaklık kabini",
    hook: "Isıtıcı çalışırken termometrenin neden bir süre aynı değeri gösterdiğini bul.",
    scene: [
      {
        speaker: "Aion",
        text: "Kabinde saf su örneği var. Isıtıcı açık ama termometre bir süredir 0 °C.",
      },
      {
        speaker: "Kimya Sensei",
        text: "Termometreyi değiştirmeden önce grafiği oku. Enerji sıcaklığı artırmanın dışında bir değişim sağlıyor olabilir.",
      },
    ],
    method:
      "Normal basınçta saf buz 0 °C’de erir. Erime sürerken, katı ve sıvı birlikte bulunur. Verilen enerji hâl değişiminde kullanıldığı için sıcaklık ideal modelde bir süre sabit kalır.",
    activity: {
      figureTitle: "Isınma eğrisi",
      instructions:
        "Eğriyi katı hâlden yatay bölgeye doğru izle. Sıcaklık artışıyla hâl değişimini ayrı işaretle.",
    },
    example: {
      question:
        "Saf buz ısıtılırken 0 °C’de 3 dakika kalıyor. Bu aralıkta neler vardır?",
      steps: [
        "0 °C normal basınçta suyun erime sıcaklığı.",
        "Buzun bir kısmı sıvıya döner. Erime boyunca buz ve sıvı su birlikte bulunur.",
      ],
    },
    challenge: {
      title: "Sabit Bölgenin Raporu",
      question:
        "Saf buz normal basınçta sürekli ısıtılıyor. Grafikte 2–4. dakikalar arasında hangi değişim gösteriliyor?",
      figure: heatingFigure,
      answers: [
        {
          label: "Donma",
          feedback:
            "Donmada sıvı katıya geçer ve enerji verir. Burada önce katı buz var ve ısı alıyor.",
        },
        {
          label: "Erime",
          correct: true,
          feedback:
            "0 °C’deki düz kısım, saf buzun ısı alıp sıvıya dönüştüğü aralık.",
        },
        {
          label: "Kaynama",
          feedback:
            "Normal basınçta saf suyun kaynama sıcaklığı 100 °C. Grafikte düz kısım 0 °C.",
        },
      ],
    },
    ending:
      "Aion termometreye arıza kaydı açmadı. Buzun raporuna ‘işlem sırasında hâl değiştiriyordu’ yazdı.",
  },
  {
    id: "alasim-fisi",
    lessonId: "temel-kim-sembol-yuzde",
    foundation: true,
    title: "Alaşım Fişi",
    place: "Temel İnşa örnek rafı",
    hook: "Numunenin içindeki bakırın sembolünü ve kütle yüzdesini etiketle.",
    scene: [
      {
        speaker: "Kimya Sensei",
        text: "Örnek kutusunun fişinde sadece 15 g yazıyor. Bu sayıyı yüzde diye yapıştırmayalım.",
      },
      {
        speaker: "Aion",
        text: "Önce bütün örneği tartalım. Bakırın sembolünü de fişe doğru yazalım.",
      },
    ],
    method:
      "Bakırın sembolü Cu. Kütle yüzdesi, seçilen bileşenin kütlesinin bütün numunenin kütlesine oranının 100 ile çarpımıdır. Paydada bütün örnek kullanılır.",
    activity: {
      figureTitle: "Yüzde: parça ÷ bütün",
      instructions:
        "Parça miktarını değiştirip örneğin toplamı içindeki payı ve modelin yüzde değerini karşılaştır.",
    },
    example: {
      question: "80 g alaşımda 20 g bakır varsa fişte ne yazmalı?",
      steps: [
        "Bileşen Cu. Parça 20 g, bütün 80 g.",
        "20 ÷ 80 = 1/4. Kütle yüzdesi %25 Cu.",
      ],
    },
    challenge: {
      title: "Yeni Numune Fişi",
      question:
        "60 g alaşımda 15 g bakır var. Bakırın sembolü ve kütlece yüzdesi hangisi?",
      answers: [
        {
          label: "Cu ve %15",
          feedback:
            "15 gram verilen kütle. Yüzdeyi bulmak için 15’i bütün numunenin 60 gramına böl.",
        },
        {
          label: "Ca ve %25",
          feedback:
            "Yüzde hesabı doğru. Ca kalsiyumun sembolü. Bakır Cu ile gösterilir.",
        },
        {
          label: "Cu ve %25",
          correct: true,
          feedback:
            "Bakır Cu. 15 ÷ 60 = 0,25. Yüzde için 100 ile çarpınca %25.",
        },
      ],
    },
    ending:
      "Fiş rafa çıktı. Aion gram ile yüzdelere yanlış rafta yan yana durmasınlar diye ayrı başlık açtı.",
  },
  {
    id: "kalbin-kadro-listesi",
    lessonId: "temel-biy-canli-hiyerarsi",
    foundation: true,
    title: "Kalbin Kadro Listesi",
    place: "Temel İnşa vücut atölyesi",
    hook: "Organizasyon basamaklarının yerini değiştirip imza toplayan robota sırayı göster.",
    scene: [
      {
        speaker: "Aion",
        text: "Robot kalp kası hücresine ‘bütün dolaşım sistemini temsil et’ diye bir belge yollamış.",
      },
      {
        speaker: "Biyoloji Sensei",
        text: "Hücre kendi işini yapar. Hücreden kalbe kadar hangi grupların onu içerdiğini bulalım.",
      },
    ],
    method:
      "Çok hücreli bir canlıda benzer işi yapan hücreler dokuyu, birlikte çalışan farklı dokular organı oluşturabilir. Ortak iş yapan organlar sistemde birleşir. Sistemler organizmanın parçalarıdır.",
    activity: {
      figureTitle: "Hücreden organizmaya",
      instructions:
        "Basamaklara dokun. Her basamakta önceki yapının nerede kaldığını incele.",
    },
    example: {
      question: "Kalp kası hücresi, kalp kası dokusu ve kalp hangi sıradadır?",
      steps: [
        "Kalp kası hücresi bu üç yapıdan en küçük basamaktır.",
        "Kalp kası hücreleri kas dokusunun parçasıdır. Kas dokusu, öteki dokularla birlikte kalbi oluşturur.",
      ],
    },
    challenge: {
      title: "Dolaşım Dosyası",
      question:
        "Kalp, kalp kası dokusu ve dolaşım sistemi küçük örgütlenme basamağından büyüğe nasıl sıralanır?",
      answers: [
        {
          label: "Kalp → kalp kası dokusu → dolaşım sistemi",
          feedback:
            "Kalp daha geniş bir yapı. İçindeki kas dokusu onun bileşenlerinden yalnız biri.",
        },
        {
          label: "Kalp kası dokusu → kalp → dolaşım sistemi",
          correct: true,
          feedback: "Doku organın parçası, organ sistemin parçası.",
        },
        {
          label: "Kalp kası dokusu → dolaşım sistemi → kalp",
          feedback:
            "Dolaşım sistemi kalbi ve damarları kapsar. Sistem kalpten sonra gelir.",
        },
      ],
    },
    ending:
      "Robot belgeyi doğru basamağa gönderdi. Kalp yalnızca kendi satırını imzaladı.",
  },
  {
    id: "mikrometre-sahnesi",
    lessonId: "temel-biy-olcek",
    foundation: true,
    title: "Mikrometre Sahnesi",
    place: "Temel İnşa büyüteç sahnesi",
    hook: "İki uzunluk farklı birimlerle gelince hangisinin kaç kat büyük olduğunu hesapla.",
    scene: [
      {
        speaker: "Biyoloji Sensei",
        text: "Kâğıtta bir hücrenin boyu 25 µm, yanındaki ölçek çizgisi 500 nm. Perdede sadece rakamlar görünüyor.",
      },
      {
        speaker: "Aion",
        text: "500 daha büyük görünüyor. Birimlerin ikisini de nanometreye çevirelim.",
      },
    ],
    method:
      "1 µm = 1000 nm. İki uzunluğun oranını bulmadan önce ikisini aynı birimle yaz. Bölündüklerinde birimler sadeleşir ve kaç kat oldukları kalır.",
    activity: {
      figureTitle: "Önce birimi eşitle",
      instructions:
        "Karşılaştırılan boyutların birimlerine bak. Aynı birime yazıldığında oranı oku.",
    },
    example: {
      question: "25 µm uzunluk, 500 nm çizginin kaç katı?",
      steps: [
        "25 µm = 25 000 nm.",
        "25 000 ÷ 500 = 50. Hücrenin belirtilen uzunluğu çizginin 50 katı.",
      ],
    },
    challenge: {
      title: "Yeni Ölçek Çizgisi",
      question:
        "Bir modelde hücre 20 µm ve ölçek çizgisi 250 nm. Hücrenin uzunluğu çizginin kaç katı?",
      answers: [
        {
          label: "12,5",
          feedback:
            "250’yi 20’ye bölmek yönü ters alır ve birimleri eşitlemez. Önce 20 µm’yi nm’ye çevir.",
        },
        {
          label: "8",
          feedback:
            "Bu sonuç bir sıfırı eksik saydığında çıkar. 20 µm = 20 000 nm.",
        },
        {
          label: "80",
          correct: true,
          feedback: "20 000 nm ÷ 250 nm = 80. Oranın birimi yok.",
        },
      ],
    },
    ending:
      "Perde iki çubuğu aynı birimde çizdi. Aion büyük rakamın her zaman büyük uzunluk olduğunu ileri süren anonsu kapattı.",
  },
] satisfies readonly AcademyEpisode[];
