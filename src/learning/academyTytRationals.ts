import type { AcademyEpisode } from "./academyEpisodes";
import { poly, txt, v, type FigureDef } from "./sectionFigures/figureKit";

function rightTriangle(
  base: number,
  height: number,
  hypotenuse: string,
  angle?: string,
): FigureDef {
  const scale = 4 / Math.max(base, height);
  const w = base * scale;
  const h = height * scale;
  return {
    caption: "Üçgenin sol alt köşesi dik açı. Uzunluklar kenarların yanında.",
    alt: `Dik üçgenin yatay dik kenarı ${base}, düşey dik kenarı ${height}. Hipotenüs ${hypotenuse}.${angle ? " Sağdaki açı " + angle + "." : ""}`,
    maxHeight: 300,
    draw: () => ({
      els: [
        poly([v(0, 0), v(w, 0), v(0, h)], { tone: "b", bold: true }),
        poly([v(0.24, 0), v(0.24, 0.24), v(0, 0.24)], {
          open: true,
          tone: "a",
        }),
        txt(v(w / 2, -0.25), String(base), "s", { bold: true }),
        txt(v(-0.23, h / 2), String(height), "w", { bold: true }),
        txt(v(w / 2 + 0.23, h / 2 + 0.23), hypotenuse, "ne", { bold: true }),
        ...(angle ? [txt(v(w - 0.25, 0.14), angle, "w", { small: true })] : []),
      ],
      readout: [],
    }),
  };
}

export const academyTytRationals = [
  {
    id: "pasta-kesim-tezgahi",
    lessonId: "rasyonel-sayilar",
    title: "Kesir Pasta Tezgâhı",
    place: "Sayılar Karnavalı pastanesi",
    hook: "Pasta dilimlerini aynı büyüklüğe getirip say.",
    scene: [
      {
        speaker: "Pastacı",
        text: "İki beşte birlik ve üç onda birlik dilim topladım. Paylar beş, paydalar on beş.",
      },
      {
        speaker: "Aion",
        text: "Dilimler önce aynı boyda olmalı. Beşte birlikleri onda birliklere böl.",
      },
    ],
    method:
      "Aynı bütünün farklı büyüklükteki parçalarını saymak için paydalarını eşitle. Pay ve paydayı aynı sıfırdan farklı sayıyla çarpmak kesrin değerini korur. Ortak payda oluşunca payları toplayıp aynı paydayı yaz.",
    activity: {
      figureTitle: "Toplama ve çıkarma neden ortak payda ister?",
      instructions:
        "Parçaları ortak boyda göster. İşlemden sonra bütünün aynı kaldığını kontrol et.",
    },
    example: {
      question: "2/5 + 3/10 kaçtır?",
      steps: ["2/5 = 4/10.", "4/10 + 3/10 = 7/10. Yalnız paylar toplandı."],
    },
    challenge: {
      title: "Yeni Dilimler",
      question: "Aynı bütünün 3/8’i ile 1/4’ü toplam kaçta kaçıdır?",
      answers: [
        {
          label: "5/8",
          correct: true,
          feedback: "1/4 = 2/8. Toplam 3/8 + 2/8 = 5/8.",
        },
        {
          label: "4/12",
          feedback:
            "Payları ve paydaları ayrı toplarsan parça boyunu değiştirirsin. Önce 1/4’ü sekizlik parçaya çevir.",
        },
        { label: "4/8", feedback: "Payda 8 olunca 1/4’ün payı da 2 olmalı." },
      ],
    },
    ending:
      "Pastacı dilim sayacını düzeltti. Aion, geriye kalan parçaları da aynı ölçüde saydı.",
  },
  {
    id: "devreden-etiket",
    lessonId: "tyt-mat-rasyonel-kaynak-035",
    title: "Devreden Etiket",
    place: "Sayılar Karnavalı sayı yazıcısı",
    hook: "Yazıcının durmadan bastığı ondalık kuyruğu iki satırda hizala.",
    scene: [
      {
        speaker: "Yazıcı",
        text: "0,272727 yazıyorum. Sona ulaşırsam etiketi keseceğim.",
      },
      {
        speaker: "Aion",
        text: "27 bloğu sonlanmadan tekrarlanıyor. Bir blok kaydırıp sonsuz kuyruğu çıkaralım.",
      },
    ],
    method:
      "Devir uzunluğu k ise x’i 10ᵏ ile çarpmak virgülü bir tam blok kaydırır. Devir virgülden hemen sonra başlıyorsa iki satırın ondalık kuyrukları eşit olur. Çıkarınca kuyruk gider ve kesir değeri kalır.",
    activity: {
      figureTitle: "Önce tekrarlayan kuyrukları hizala",
      instructions:
        "Virgülü devir uzunluğu kadar kaydır. İki satırın ilk tekrar bloğunu karşılaştır.",
    },
    example: {
      question: "x = 0,272727… hangi kesirdir?",
      steps: [
        "100x = 27,272727… ve x = 0,272727…",
        "Çıkarınca 99x = 27. x = 27/99 = 3/11.",
      ],
    },
    challenge: {
      title: "Yeni Kuyruk",
      question:
        "14 bloğu virgülden başlayarak sürekli tekrar ediyor. 0,141414… hangi kesre eşittir?",
      answers: [
        {
          label: "14/100",
          feedback: "14/100 değeri 0,14’te durur. Verilen sayı sonlanmıyor.",
        },
        {
          label: "14/99",
          correct: true,
          feedback: "100x − x = 14. 99x = 14, dolayısıyla x = 14/99.",
        },
        {
          label: "14/90",
          feedback:
            "Devir hemen başladığı için iki tam blok basamağı da 9’lu paydaya girer.",
        },
      ],
    },
    ending:
      "Yazıcı sonsuz kâğıt yerine bir kesir bastı. Aion ruloyu yeniden dolaba koydu.",
  },
  {
    id: "eksi-ayna-gecidi",
    lessonId: "basit-esitsizlikler",
    title: "Eksi Ayna Geçidi",
    place: "Sayılar Karnavalı ayna yolu",
    hook: "Negatif çarpanın sayı doğrusunda yönü değiştirdiğini izle.",
    scene: [
      {
        speaker: "Ayna",
        text: "İki sayı sağa doğru büyüyor. −2 ile çarpsam sırayı aynı tutarım.",
      },
      {
        speaker: "Aion",
        text: "Yeni noktaları sıfıra göre yerleştir. Soldaki ile sağdaki yer değiştirdi mi?",
      },
    ],
    method:
      "Eşitsizliğin iki tarafını aynı negatif sayı ile çarptığında veya böldüğünde sıra tersine döner. Pozitif katsayı büyüklük sırasını korur. Toplama ve çıkarma iki tarafı beraber kaydırır.",
    activity: {
      figureTitle: "Yön yalnız negatifle çarpma ve bölmede neden döner?",
      instructions:
        "Çarpanı önce pozitif, sonra negatif yap. Sayı doğrusu üzerindeki yeni sıralamayı karşılaştır.",
    },
    example: {
      question: "−2x > 10 ise x’in alabileceği değerler nedir?",
      steps: ["Her iki tarafı −2’ye böl.", "Yön tersine döner. x < −5."],
    },
    challenge: {
      title: "Ayna Kilidi",
      question: "−3x ≤ 12 eşitsizliğinin çözümü hangisi?",
      answers: [
        {
          label: "x ≤ −4",
          feedback: "−3 negatif. Bölerken eşitsizlik yönü değişmeli.",
        },
        {
          label: "x ≥ −4",
          correct: true,
          feedback:
            "Her iki tarafı −3’e böl. 12 ÷ (−3) = −4 ve ≤ işareti ≥ olur.",
        },
        {
          label: "x ≥ 4",
          feedback:
            "Yön değişimi doğru. Bölümün işaretini kontrol et. 12 ÷ (−3) negatiftir.",
        },
      ],
    },
    ending:
      "Ayna doğru tarafa döndü. Aion ilk değerlerden birini yerine yazıp sınırı kontrol etti.",
  },
  {
    id: "iki-kapili-dogrultu",
    lessonId: "tyt-mat-basit-esitsizlikler-kaynak-037",
    title: "İki Kapılı Sayı Yolu",
    place: "Sayılar Karnavalı güvenlik kapıları",
    hook: "İki koşulu da karşılayan noktaları aynı sayı doğrusunda bul.",
    scene: [
      {
        speaker: "Kapıcı",
        text: "İlk kapıdan geçen herkes içeri girsin. İkinci kapıdaki koşulu okumadım.",
      },
      {
        speaker: "Aion",
        text: "Kuralda ‘ve’ yazıyor. Ortak bölgeyi kontrol etmeliyiz.",
      },
    ],
    method:
      "‘Ve’ ile bağlı koşullarda çözüm, iki çözüm kümesinin kesişimidir. Açık sınırdaki değer girmez. Diğer koşul onu kabul etse bile ortak bölgeye alınmaz.",
    activity: {
      figureTitle: "Ve: ortak bölgeyi al",
      instructions:
        "Sınırları değiştir. Her iki koşulun doğrulandığı ortak kısmı işaretle.",
    },
    example: {
      question: "x ≥ 1 ve x < 5 hangi aralığı verir?",
      steps: [
        "Birinci koşul 1’i ve sağını alır.",
        "İkincisi 5’i dışarıda bırakır. Ortak aralık 1 ≤ x < 5.",
      ],
    },
    challenge: {
      title: "İkinci Güvenlik Bölgesi",
      question: "x > −2 ve x ≤ 4 birlikte sağlanıyorsa çözüm nedir?",
      answers: [
        {
          label: "−2 ≤ x ≤ 4",
          feedback: "−2 ilk kapının koşulunu sağlamaz. Sol sınır açık.",
        },
        {
          label: "−2 < x < 4",
          feedback: "İkinci kapı ≤ kullanıyor. 4 iki koşulu da sağlıyor.",
        },
        {
          label: "−2 < x ≤ 4",
          correct: true,
          feedback: "Sol sınır −2 hariç, sağ sınır 4 dâhil.",
        },
      ],
    },
    ending:
      "İki kapı aynı aralığı kontrol etti. Aion 4’ün biletini geri verdi, −2’ninkini ayırdı.",
  },
  {
    id: "hipotenus-ekspresi",
    lessonId: "tyt-geo-dik-ucgen-031",
    title: "Hipotenüs Ekspresi",
    place: "Üçgenler Labirenti dik asansörü",
    hook: "Asansör dik kenarları topluyor. Açık kalan halatı kare alanlarıyla ölç.",
    scene: [
      {
        speaker: "Asansörcü",
        text: "Yatay ve düşey uzaklıkları topladım. Çapraz halatın boyu bu olabilir mi?",
      },
      {
        speaker: "Aion",
        text: "Dik üçgende üçüncü uzunluğu bulmak için dik kenarların kareleriyle başla.",
      },
    ],
    method:
      "Dik üçgende hipotenüs, dik açının karşısıdır. Dik kenarların kareleri toplamı hipotenüsün karesine eşittir. Uzunluğa geçmek için negatif olmayan karekök alınır.",
    activity: {
      figureTitle: "Pisagor: karelerin alanından uzunluğa",
      instructions:
        "Dik kenarları değiştir. İki küçük karenin alanı toplandığında büyük karenin alanını verdiğini kontrol et.",
    },
    example: {
      question: "Dik kenarlar 6 ve 8 ise hipotenüs nedir?",
      steps: ["6² + 8² = 36 + 64 = 100.", "√100 = 10."],
    },
    challenge: {
      title: "Ekspres Halat",
      question: "Dik kenarlar şekilde 5 ve 12. Hipotenüsün uzunluğu kaçtır?",
      figure: rightTriangle(5, 12, "?"),
      answers: [
        {
          label: "17",
          feedback:
            "Uzunlukları doğrudan topladın. Pisagor bağıntısında kareler toplanır.",
        },
        { label: "13", correct: true, feedback: "5² + 12² = 169. √169 = 13." },
        {
          label: "169",
          feedback: "169 uzunluğun karesi. Son adımda karekök al.",
        },
      ],
    },
    ending:
      "Asansör çapraz halatı doğru boyda kesti. Duvara 169 uzunluğunda kanca çakılmadı.",
  },
  {
    id: "sinus-bakim-kati",
    lessonId: "tyt-geo-trigonometrik-oranlar-040",
    title: "Sinüsün Bakım Katı",
    place: "Üçgenler Labirenti oran kuleleri",
    hook: "Açı yer değiştirdiğinde karşı ve komşu kenarları yeniden oku.",
    scene: [
      {
        speaker: "Asansörcü",
        text: "Komşu kenar her zaman yatay olan. Açı başka yere gitse de aynı.",
      },
      {
        speaker: "Aion",
        text: "Karşı ve komşu adları hangi açıya baktığına bağlı. Hipotenüs dik açının karşısında sabit.",
      },
    ],
    method:
      "Dik üçgende bir dar açının sinüsü karşı dik kenar bölü hipotenüstür. Kosinüsü komşu dik kenar bölü hipotenüstür. Karşı ve komşuyu seçilen açının konumu belirler.",
    activity: {
      figureTitle: "sin, cos, tan ve cot birer orandır",
      instructions:
        "Açının konumuna bak. Sinüs ve kosinüs değerlerinin paylarında hangi kenar bulunduğunu karşılaştır.",
    },
    example: {
      question:
        "Az önceki 6–8–10 üçgeninde, 6’nın karşısındaki açının sinüsü nedir?",
      steps: ["Karşı kenar 6, hipotenüs 10.", "Sinüs 6/10 = 3/5."],
    },
    challenge: {
      title: "Oran Kilidi",
      question:
        "Şekilde α açısının karşısı 24, komşu dik kenarı 7, hipotenüs 25. sin α kaçtır?",
      figure: rightTriangle(7, 24, "25", "α"),
      answers: [
        {
          label: "7/25",
          feedback: "Bu, α’nın komşu dik kenarı bölü hipotenüs, yani kosinüs.",
        },
        {
          label: "24/7",
          feedback:
            "Karşı bölü komşu tanjanttır. Sinüs için payda hipotenüstür.",
        },
        {
          label: "24/25",
          correct: true,
          feedback: "α’nın karşı kenarı 24. 24 ÷ 25 sinüsü verir.",
        },
      ],
    },
    ending:
      "Kule açıyı doğru kata aldı. Aion karşı ve komşu etiketlerini yerde bırakamayacağını öğrendi.",
  },
] satisfies readonly AcademyEpisode[];
