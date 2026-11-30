import type { AcademyEpisode } from "./academyEpisodes";
import {
  meet,
  pol,
  poly,
  seg,
  txt,
  v,
  type FigureDef,
} from "./sectionFigures/figureKit";

const roofAngles = { a: 52, b: 67 };
const roofAngle = 180 - roofAngles.a - roofAngles.b;
const a = v(0, 0);
const b = v(5, 0);
const c = meet(a, pol(1, roofAngles.a, a), b, pol(1, 180 - roofAngles.b, b));
const roofFigure: FigureDef = {
  caption: "A ve B açıları verilmiş. C açısı aranıyor.",
  alt: `ABC üçgeni. A iç açısı ${roofAngles.a} derece, B iç açısı ${roofAngles.b} derece, C iç açısı soru işareti.`,
  maxHeight: 260,
  draw: () => ({
    els: [
      poly([a, b, c], { tone: "b", bold: true }),
      txt(v(-0.13, -0.2), "A", "s"),
      txt(v(5.13, -0.2), "B", "s"),
      txt(v(c[0], c[1] + 0.25), "C", "n"),
      txt(pol(1.2, roofAngles.a / 2, a), `${roofAngles.a}°`, "c", {
        bold: true,
      }),
      txt(pol(1.25, 180 - roofAngles.b / 2, b), `${roofAngles.b}°`, "c", {
        bold: true,
      }),
      txt(v(c[0] - 0.2, c[1] - 0.8), "?", "c", { bold: true, tone: "a" }),
    ],
    readout: [],
  }),
};

const givenCorner = 124;
const cornerCenter = v(0, 0);
const crossingFigure: FigureDef = {
  caption: "Kesişen iki doğru üzerindeki üç açı işaretli.",
  alt: `Üstte ${givenCorner} derece. Altındaki ters açı x, sağındaki komşu açı y. İki doğru merkezde kesişiyor.`,
  maxHeight: 260,
  draw: () => ({
    els: [
      seg(pol(2.4, 28), pol(2.4, 208), { tone: "b", bold: true }),
      seg(pol(2.4, 28 + givenCorner), pol(2.4, 208 + givenCorner), {
        tone: "c",
        bold: true,
      }),
      txt(pol(1.45, 90, cornerCenter), `${givenCorner}°`, "c", { bold: true }),
      txt(pol(1.45, 270, cornerCenter), "x", "c", { bold: true }),
      txt(pol(1.45, 0, cornerCenter), "y", "c", { bold: true }),
    ],
    readout: [],
  }),
};

const tileSide = 0.6;
const tileSideText = "0,6";
const tileArea = String((tileSide * 100) ** 2) + " cm²";
const tileFigure: FigureDef = {
  caption: "Kare fayansın iki kenarı metre cinsinden işaretli.",
  alt: `Bir karenin altı ve solundaki kenar etiketleri ${tileSideText} metre.`,
  maxHeight: 260,
  draw: () => ({
    els: [
      poly([v(0, 0), v(tileSide, 0), v(tileSide, tileSide), v(0, tileSide)], {
        tone: "b",
        bold: true,
      }),
      txt(v(tileSide / 2, -0.14), `${tileSideText} m`, "c", { bold: true }),
      txt(v(-0.18, tileSide / 2), `${tileSideText} m`, "c", { bold: true }),
    ],
    readout: [],
  }),
};

export const academyFoundationsGeometry = [
  {
    id: "aci-dedektifi",
    lessonId: "temel-geo-nokta-dogru-aci",
    foundation: true,
    title: "Açı Dedektifi",
    place: "Temel İnşa geometrisi",
    hook: "İki doğru birbirini kesti. Aion, aynı köşedeki açıların hangisinin ters, hangisinin komşu olduğunu araştırıyor.",
    scene:
      "Dik Açı Müfettişi, kesişen iki çizgide bütün açıların aynı olduğunu iddia etti. Aion iki tahtayı aynı noktanın çevresinde döndürdü. Müfettişin iddiasını sınamak için karşılıklı ve yan yana açıları ayrı incele.",
    method:
      "İki doğru kesiştiğinde karşılıklı duran ters açıların ölçüleri eşittir. Ortak bir kenarı olan iki komşu açı, diğer kolları bir doğru üzerinde zıt yönlerdeyse 180° toplam verir.",
    activity: {
      figureTitle: "Açı çiftleri",
      instructions:
        "Ters ve komşu açı durumlarına geç. Hangi iki açının ölçüsü aynı, hangi ikisi bir doğru açı oluşturuyor?",
    },
    example: {
      question: "Bir açı 112° ise ters açısı ve doğrusal komşusu kaçar derece?",
      steps: [
        "Ters açı eşit olduğu için 112°.",
        "Doğrusal komşu toplamı 180°’ye tamamlar. 180° − 112° = 68°.",
      ],
    },
    challenge: {
      title: "Müfettişin Dosyası",
      question: `Kesişen doğrularda ${givenCorner}° olan açının tersine x, doğrusal komşusuna y deniyor. Sırasıyla x ve y kaçtır?`,
      figure: crossingFigure,
      answers: [
        {
          label: "56° ve 124°",
          feedback:
            "Sıralama ters. x karşıda duruyor ve üstteki açının ölçüsünü alır.",
        },
        {
          label: "124° ve 56°",
          correct: true,
          feedback: "Ters açı 124°. Sağdaki komşu 180° − 124° = 56°.",
        },
        {
          label: "124° ve 66°",
          feedback:
            "Ters açı doğru. Doğrusal toplamı kontrol et. 124° + 66° = 190° çıkar.",
        },
      ],
    },
    ending:
      "Müfettiş karşılıklı açıları aynı dosyada birleştirdi. Yan dosyanın kapağında 180° yazıyor.",
  },
  {
    id: "fayans-deposu",
    lessonId: "temel-geo-aciolcer-birimler",
    foundation: true,
    title: "Fayans Deposunda Birim Krizi",
    place: "Temel İnşa ölçüm atölyesi",
    hook: "Depo bir kenarın uzunluğu ile karenin alanını aynı sayıyla çevirmeye çalışıyor.",
    scene:
      "Fayans deposuna bir metre uzunluğunda ölçü çubuğu geldi. Depocu bir kenarda 100 santimetre görünce metrekaresine de 100 santimetrekare yazdı. Aion kareyi satır ve sütun olarak saymanı istiyor.",
    method:
      "Uzunluk tek yönde, alan iki yönde ölçülür. Metreden santimetreye geçerken her kenar 100 katına çıkar. Alanı dönüştürürken iki kenarı da çarptığın için 100 × 100 = 10 000 katsayısı gelir.",
    activity: {
      figureTitle: "Uzunluk, alan, hacim",
      instructions:
        "Bir kenar, bir yüz ve bir hacim örneğini karşılaştır. Birim kuvveti değiştikçe çarpanın neden değiştiğini söyle.",
    },
    example: {
      question: "Bir kenarı 0,3 m olan kare kaç cm² alan kaplar?",
      steps: [
        "Her kenar 30 cm.",
        "30 cm × 30 cm = 900 cm². Aynı sonuç 0,09 m² × 10 000 ile bulunur.",
      ],
    },
    challenge: {
      title: "Depo Etiketi",
      question: `Kare fayansın kenarı ${tileSideText} m. Alanı kaç santimetrekaredir?`,
      figure: tileFigure,
      answers: [
        {
          label: tileArea,
          correct: true,
          feedback: "Her kenar 60 cm. Alan 60 cm × 60 cm = 3600 cm².",
        },
        {
          label: "60 cm²",
          feedback:
            "60, bir kenarın santimetre cinsinden uzunluğu. Alan için iki kenarı çarp.",
        },
        {
          label: "36 cm²",
          feedback:
            "0,36 m²’yi 100 ile çarpınca 36 bulunur. Alan birimleri arasında çarpan 10 000.",
        },
      ],
    },
    ending:
      "Depocu yeni etikete cm² yazdı. Aion üstteki küçük 2’nin iki yönü hatırlattığını not etti.",
  },
  {
    id: "ucgen-catida-isyanda",
    lessonId: "temel-geo-ucgen-dortgen-tanima",
    foundation: true,
    title: "181 Derecelik Çatı",
    place: "Temel İnşa çizim odası",
    hook: "Çatı planına sığmayan tek dereceyi bul ve üçgeni yeniden kur.",
    scene:
      "Çatı planındaki üç açı 60°, 60° ve 61° yazılmış. Çizim masası ‘bir dereceyi ben mi yiyeyim?’ diye homurdandı. Aion köşeleri kesip düz bir çizgi üzerinde yan yana koymanı istiyor.",
    method:
      "Düzlemde bir üçgenin üç iç açısı bir doğru açıya, 180°’ye tamamlanır. İki açı biliniyorsa toplamlarını 180°’den çıkar. Üç kenarı eşit olan üçgende üç iç açı da 60°’dir.",
    activity: {
      figureTitle: "İç açılar toplamı 180°",
      instructions:
        "Üç köşeyi adım adım işaretle ve yan yana getir. En sonda oluşan doğru açıyı incele.",
    },
    example: {
      question: "Bir üçgende iki iç açı 48° ve 74° ise üçüncüsü nedir?",
      steps: [
        "Verilen açıları topla. 48° + 74° = 122°.",
        "180° − 122° = 58°. Üç açıyı topladığında yeniden 180° elde edersin.",
      ],
    },
    challenge: {
      title: "Yeni Çatı Planı",
      question: `ABC üçgeninde A iç açısı ${roofAngles.a}°, B iç açısı ${roofAngles.b}°. C iç açısı kaç derece?`,
      figure: roofFigure,
      answers: [
        {
          label: "119°",
          feedback:
            "Bu, verilen iki açının toplamı. Üçüncü açı için toplamı 180°’den çıkar.",
        },
        {
          label: "71°",
          feedback:
            "Verilen toplam 119°. 180° − 119° işleminin onlar basamağını yeniden kontrol et.",
        },
        {
          label: `${roofAngle}°`,
          correct: true,
          feedback: "52° + 67° = 119°. C açısı 180° − 119° = 61°.",
        },
      ],
    },
    ending:
      "Yeni çatı kapandı. Aion ilk plandaki fazla dereceyi, yanlış çizimler dosyasına ayırdı.",
  },
] satisfies readonly AcademyEpisode[];
