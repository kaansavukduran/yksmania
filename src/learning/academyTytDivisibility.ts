import type { AcademyEpisode } from "./academyEpisodes";
import {
  meet,
  pol,
  poly,
  txt,
  v,
  vec,
  type FigureDef,
} from "./sectionFigures/figureKit";

const insideA = 49;
const outsideB = 122;
const insideC = outsideB - insideA;
const a = v(0, 0);
const b = v(4.8, 0);
const c = meet(a, pol(1, insideA, a), b, pol(1, outsideB, b));
const outsideAngleFigure: FigureDef = {
  caption: "AB kenarı B’den D’ye uzatılmış.",
  alt: `ABC üçgeninde A iç açısı ${insideA} derece. B dış açısı ${outsideB} derece ve C iç açısı x. A, B ve D aynı doğru üzerinde.`,
  maxHeight: 290,
  draw: () => ({
    els: [
      poly([a, b, c], { bold: true, tone: "b" }),
      vec(b, v(6.7, 0), { bold: true, tone: "muted" }),
      txt(v(a[0], -0.22), "A", "s"),
      txt(v(b[0], -0.22), "B", "s"),
      txt(v(6.45, -0.22), "D", "s"),
      txt(v(c[0], c[1] + 0.2), "C", "n"),
      txt(pol(1, insideA / 2, a), `${insideA}°`, "c", { bold: true }),
      txt(pol(1.0, outsideB / 2, b), `${outsideB}°`, "c", { bold: true }),
      txt(v(c[0], c[1] - 0.7), "x", "c", { bold: true, tone: "a" }),
    ],
    readout: [],
  }),
};

export const academyTytDivisibility = [
  {
    id: "karekok-kontrol-kulesi",
    lessonId: "tyt-mat-asal-kaynak-032",
    title: "Karekök Kontrol Kulesi",
    place: "Sayılar Karnavalı çarpan masası",
    hook: "Tam kareyi asallık denemesinin son adımından kaçırma.",
    scene: [
      {
        speaker: "Görevli",
        text: "Karekökün altına kadar denedim. Karekökün kendisini bırakabilir miyim?",
      },
      {
        speaker: "Aion",
        text: "O sınırda iki çarpan eşit olabilir. Eşitlik durumunu da dene.",
      },
    ],
    method:
      "Bir n > 1 sayısını asallık için sınarken √n’yi geçmeyen asal adayları dene. Tam karede en küçük bölen bizzat √n olabilir. n = d·k ve iki çarpan √n’den büyük olsaydı çarpımları n’yi aşardı.",
    activity: {
      figureTitle: "Asallık denemesini neden karekökte bitirirsin?",
      instructions:
        "Adayların karekök eşiğine kadar nasıl sıralandığını izle. Eşitliğe izin verildiğini kontrol et.",
    },
    example: {
      question: "121 neden asal değildir?",
      steps: [
        "√121 = 11. Aday aralığı 11’i içerir.",
        "121 ÷ 11 = 11. Birden ve kendisinden farklı bölen bulundu.",
      ],
    },
    challenge: {
      title: "Eşit Çarpan Bileti",
      question: "169 sayısını sınarken hangi adım zorunludur?",
      answers: [
        {
          label: "13 ile bölünmeyi denemek",
          correct: true,
          feedback: "√169 = 13 ve 169 = 13 × 13. Sınırın kendisi bölen.",
        },
        {
          label: "Karekökten küçük asal adaylarla durmak",
          feedback: "13 deneme dışında kalırsa eşit çarpan durumu atlanır.",
        },
        {
          label: "Tek olduğu için asal yazmak",
          feedback:
            "İki tek çarpanla bileşik sayı elde edilir. Teklik yeterli kanıt değil.",
        },
      ],
    },
    ending:
      "Kule sınırı dâhil etti. 169 iki eş bileti birlikte alıp çarpan standına geçti.",
  },
  {
    id: "sifir-basima-sirasi",
    lessonId: "tyt-mat-faktoriyel-kaynak-033",
    title: "Sıfır Basma Sırası",
    place: "Sayılar Karnavalı faktöriyel matbaası",
    hook: "Her sıfır için bir 2 ve bir 5 eşleştir. Bazı sayılarda birden fazla 5 saklı.",
    scene: [
      {
        speaker: "Matbaacı",
        text: "Beşin katlarını birer kez sayarsam yeter.",
      },
      {
        speaker: "Aion",
        text: "25, tek bir 5 taşımıyor. İçindeki 5 × 5’i ayrı say.",
      },
    ],
    method:
      "Tam sayının sonundaki her sıfır, bir 10 çarpanı gerektirir. Faktöriyelde 2 sayısı 5 sayısından az değildir. Bu yüzden 5’in her katından bir, 25’in her katından bir ek, 125’in her katından bir ek 5 sayılır.",
    activity: {
      figureTitle: "Asal çarpan sayacı bir kopya sayımıdır",
      instructions:
        "5’in kopyalarını izlerken 25’in bir ek 5 kazandırdığını doğrula.",
    },
    example: {
      question: "30! sonunda kaç sıfır vardır?",
      steps: [
        "5’in katı 6 sayı. Her biri en az bir 5 verir.",
        "25 ek bir 5 daha verir. 6 + 1 = 7 sıfır.",
      ],
    },
    challenge: {
      title: "Matbaa Ayarı",
      question: "26! tam sayısının sonunda kaç sıfır bulunur?",
      answers: [
        {
          label: "5",
          feedback: "5’in beş katını saydın. 25’in ikinci 5’ini de ekle.",
        },
        {
          label: "6",
          correct: true,
          feedback:
            "26’ya kadar 5’in beş katı ve 25’in bir katı var. Toplam 6 tane 5.",
        },
        {
          label: "7",
          feedback:
            "26’ya kadar 5’in yalnızca beş katı vardır. Altıncı kat 30, aralıkta yok.",
        },
      ],
    },
    ending:
      "Matbaa 25 için iki jeton aldı. Aion sıfırların neden yerinde olduğunu fişe yazdı.",
  },
  {
    id: "kalan-treni",
    lessonId: "bolme-bolunebilme",
    title: "Kalan Treni",
    place: "Sayılar Karnavalı istasyonu",
    hook: "Kalanı aynı vagona sığdırmayan bölme işlemini düzelt.",
    scene: [
      {
        speaker: "Baron Modülo",
        text: "93 yolcuyu 7 kişilik vagonlara koydum. 12 dolu vagon ve 9 kişilik kalan var.",
      },
      {
        speaker: "Aion",
        text: "Kalandaki 9 kişiden bir tam vagon daha kurabilirsin.",
      },
    ],
    method:
      "A = B·Q + R biçiminde bölme yapılırken B pozitif, kalan R ise 0 ≤ R < B olmalıdır. Çarpım ve toplam eşitliği sağlansa bile büyük kalan, bölümün eksik sayıldığını gösterir.",
    activity: {
      figureTitle: "Eşitlik tek başına bölme işlemi değildir",
      instructions:
        "Kalanı bölene eşit veya büyük yapmayı dene. Tam grup eklendiğinde bölüm ve kalan nasıl değişiyor?",
    },
    example: {
      question: "93 ÷ 7 işleminde bölüm ve kalan nedir?",
      steps: [
        "12 × 7 + 9 = 93 ama 9 < 7 koşulu sağlanmıyor.",
        "9 = 7 + 2. Bir vagon eklenince bölüm 13, kalan 2.",
      ],
    },
    challenge: {
      title: "Yeni Peron",
      question:
        "86 yolcu 6 kişilik tam vagonlara yerleşiyor. Bölüm ve kalan nedir?",
      answers: [
        {
          label: "13 ve 8",
          feedback:
            "13 × 6 + 8 = 86. Ama kalan 8 en az 6 olduğu için bir tam vagon daha var.",
        },
        {
          label: "14 ve 2",
          correct: true,
          feedback: "14 × 6 + 2 = 86 ve 2 < 6. Bölüm 14, kalan 2.",
        },
        {
          label: "15 ve −4",
          feedback:
            "Altı kişilik 15 vagon 90 yolcu ister. Kalan negatif olamaz.",
        },
      ],
    },
    ending:
      "Bir vagon daha açıldı. Baron Modülo, kalan vagonuna kapasitesinden fazla yolcu koymadı.",
  },
  {
    id: "iki-zilin-bulusmasi",
    lessonId: "ebob-ekok",
    title: "İki Zilin Buluşması",
    place: "Sayılar Karnavalı saat kulesi",
    hook: "Aynı anda çalan zillerin ilk kez ne zaman tekrar buluşacağını bul.",
    scene: [
      {
        speaker: "Saatçi",
        text: "Ziller farklı aralıklarla çalıyor. Bir sonraki buluşmayı bulmak için en küçük ortak pozitif zamanı arıyoruz.",
      },
      {
        speaker: "Aion",
        text: "İki zaman dizisinin ortak katı. Başlangıç anını bir sonraki buluşma diye sayma.",
      },
    ],
    method:
      "Aynı anda başlayan ve sabit aralıklarla tekrarlanan iki olayın yeniden buluşması, aralıkların pozitif ortak katlarında olur. İlk buluşma en küçük ortak kat, yani EKOK’tur.",
    activity: {
      figureTitle: "Eş parça ile ortak buluşmayı ayır",
      instructions:
        "Eş parça ve ortak buluşma kiplerine bak. Saat kulesi hangi soruyu soruyor?",
    },
    example: {
      question:
        "8 ve 12 dakikada bir çalan zillerin ilk ortak çalma anı kaç dakika sonra?",
      steps: [
        "8’in katları 8, 16, 24, …",
        "12’nin katları 12, 24, … İlk ortak pozitif zaman 24 dakika.",
      ],
    },
    challenge: {
      title: "Bir Sonraki Zil",
      question:
        "12 ve 18 dakikada bir çalan ziller şimdi birlikte çaldı. Bir daha en erken kaç dakika sonra birlikte çalar?",
      answers: [
        {
          label: "6 dk",
          feedback:
            "6 ortak bölen. 12 ve 18 dakikalık zil dizilerinin her ikisinde çalma anı değil.",
        },
        {
          label: "36 dk",
          correct: true,
          feedback:
            "36, 12’nin üçüncü ve 18’in ikinci katı. Daha küçük pozitif ortak kat yok.",
        },
        {
          label: "216 dk",
          feedback: "12 × 18 ortak kat. Ancak 36 daha küçük bir ortak kat.",
        },
      ],
    },
    ending:
      "Kule iki zili aynı anda çaldı. Aion bir sonraki anı başlangıç ziliyle karıştırmadı.",
  },
  {
    id: "kare-fayans-zanaati",
    lessonId: "tyt-mat-ebob-ekok-kaynak-034",
    title: "Kare Fayans Zanaatı",
    place: "Sayılar Karnavalı atölyesi",
    hook: "Bir dikdörtgeni en büyük eş karelerle, kesmeden kapla.",
    scene: [
      {
        speaker: "Usta",
        text: "Rafı eş karelerle döşeyeceğim. Bir kenara tam sığması yetmez, öbür kenara da tam sığmalı.",
      },
      {
        speaker: "Aion",
        text: "En büyük ortak böleni bulursan her iki yönde artan parça kalmaz.",
      },
    ],
    method:
      "Bir dikdörtgeni kesmeden, kenarlara paralel eş karelerle örtmek için kare kenarı her iki dikdörtgen kenarını tam bölmelidir. En büyük kare kenarı bu iki uzunluğun EBOB’udur.",
    activity: {
      figureTitle: "Kareyle kaplama: kenarın bölen olması gerekir",
      instructions:
        "Kare kenarını değiştir. İki yönde de parça artmadığı koşulu izle.",
    },
    example: {
      question: "72 cm ve 108 cm kenarlı dikdörtgene en büyük tam kare fayans?",
      steps: [
        "108 − 72 = 36. 72 ve 108, 36’ya tam bölünür.",
        "Ortak bölen 36 farkını da böleceği için 36’dan büyük olamaz.",
      ],
    },
    challenge: {
      title: "Yeni Dikdörtgen",
      question:
        "84 cm × 126 cm dikdörtgeni kesmeden döşeyen en büyük eş kare fayansın kenarı nedir?",
      answers: [
        {
          label: "21 cm",
          feedback:
            "21 iki kenarı da böler. Fakat daha büyük bir ortak bölen var.",
        },
        {
          label: "42 cm",
          correct: true,
          feedback:
            "126 − 84 = 42, yani her ortak bölen 42’yi böler. 42 iki kenarı da tam böler.",
        },
        { label: "63 cm", feedback: "63, 126’yı böler ama 84’ü tam bölmez." },
      ],
    },
    ending:
      "Usta keskiyi kaldırdı. Eş kareler iki yönde de son kenara kadar sığdı.",
  },
  {
    id: "dis-acinin-kapisi",
    lessonId: "tyt-geo-ucgende-acilar-031",
    title: "Dış Açının Kapısı",
    place: "Üçgenler Labirenti köşe kapısı",
    hook: "Bir dış açı için komşuyu değil, uzak iki iç açıyı topla.",
    scene: [
      {
        speaker: "Açı Hayaleti",
        text: "Komşu iç açıyı ve geçen ilk açıyı topladım. Dış açı orada bir yerde.",
      },
      {
        speaker: "Aion",
        text: "İç açı toplamı ve doğrusal çift aynı 180°’yi kullanıyor. Komşu iç açıyı çıkarınca ne kalıyor?",
      },
    ],
    method:
      "Bir dış açı, komşusu olan iç açıyla 180° tamamlar. Üç iç açının toplamı da 180°’dir. İki toplamdan ortak olan komşu açıyı çıkarınca dış açı uzak iki iç açının toplamına eşit olur.",
    activity: {
      figureTitle: "Dış açı uzak iki iç açıyı toplar",
      instructions:
        "Uzantının başladığı köşeyi seç. Komşu iç açı ile uzak iç açıların rollerini karşılaştır.",
    },
    example: {
      question:
        "Bir dış açı 117°, uzak iç açılardan biri 52°. Diğer uzak iç açı kaç derece?",
      steps: ["117°, uzak iki iç açının toplamıdır.", "117° − 52° = 65°."],
    },
    challenge: {
      title: "Uzantıdaki İşaret",
      question: `A = ${insideA}° ve B dış açısı ${outsideB}°. Şekle göre C iç açısı x kaç derecedir?`,
      figure: outsideAngleFigure,
      answers: [
        {
          label: "58°",
          feedback: "58°, 122° dış açının doğrusal komşusu olan B iç açısı.",
        },
        {
          label: `${insideC}°`,
          correct: true,
          feedback: "B dış açısı A ve C’nin toplamı. 122° − 49° = 73°.",
        },
        {
          label: "171°",
          feedback:
            "122° zaten iki uzak iç açının toplamı. Verilen 49°’yi toplamdan çıkar.",
        },
      ],
    },
    ending:
      "Açı hayaleti doğru köşeye döndü. Kapı yalnız uzak iki açının kaydı tamamlanınca açıldı.",
  },
  {
    id: "cubuk-kapanma-krizi",
    lessonId: "tyt-geo-ucgen-esitsizligi-031",
    title: "Çubuk Kapanma Krizi",
    place: "Üçgenler Labirenti çubuk köprüsü",
    hook: "Uzunlukların üçgen oluşturması için iki açık sınırı birlikte kontrol et.",
    scene: [
      {
        speaker: "Açı Hayaleti",
        text: "4 ve 5 cm çubuk yan yana 9 cm ediyor. Üçgenimi kurdum.",
      },
      {
        speaker: "Aion",
        text: "Tam eşitlikte uçlar düz bir doğru üzerinde buluşuyor. Üçgenin alanı kalmıyor.",
      },
    ],
    method:
      "İki kenar a ve b ise üçüncü kenar x için |a − b| < x < a + b gerekir. Alt veya üst sınıra eşitlikte üç noktadan düzgün bir üçgen oluşmaz.",
    activity: {
      figureTitle: "Bilinmeyen kenarı iki açık sınır arasında tut",
      instructions:
        "Kenar ayarını bir sınırın üstüne taşı. Tam sınırla iç bölgede çubukların nasıl kapandığını karşılaştır.",
    },
    example: {
      question: "6 cm ve 9 cm kenar varsa üçüncü kenar hangi aralıkta?",
      steps: [
        "Fark 9 − 6 = 3 cm, toplam 9 + 6 = 15 cm.",
        "3 < x < 15. Uçlar dâhil değil.",
      ],
    },
    challenge: {
      title: "Köprü Çubuğu",
      question:
        "İki kenar 4 cm ve 7 cm. Hangisi bir üçgenin üçüncü kenarı olabilir?",
      answers: [
        {
          label: "3 cm",
          feedback:
            "7 − 4 = 3 alt sınır. Eşitlikte noktalar aynı doğruya gelir.",
        },
        {
          label: "5 cm",
          correct: true,
          feedback: "3 < 5 < 11. İki açık sınırın içinde.",
        },
        {
          label: "11 cm",
          feedback: "4 + 7 = 11 üst sınır. Eşitlikte kapalı üçgen oluşmaz.",
        },
      ],
    },
    ending:
      "Köprü iki açık sınırın içindeki çubukla kapandı. Hayalet bu kez bir derece değil, kapalı aralık arıyormuş.",
  },
] satisfies readonly AcademyEpisode[];
