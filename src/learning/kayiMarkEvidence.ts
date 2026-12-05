import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, poly, seg, txt, v, type El, type FigureDef, type V } from "./sectionFigures/figureKit";

export const kayiMarkTitle = "Kayı damgası hangi bilgiyi verir?";
export const kayiArrowSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=53";
export const kayiCoinSource = "https://amasya.bel.tr/uploads/e-kitap/kitap/amasya-muzesi/files/basic-html/page454.html";

function mark(origin: V, size: number): El[] {
  const point = (x: number, y: number) => v(origin[0] + x * size, origin[1] + y * size);
  const bow: V[] = [point(-0.58, 0.38), point(-0.52, 0.07), point(-0.27, -0.13), point(0, -0.19), point(0.27, -0.13), point(0.52, 0.07), point(0.58, 0.38)];
  return [
    poly(bow, { open: true, tone: "a" }),
    seg(point(0, -0.13), point(0, -1.05), { tone: "a" }),
    ...[-0.8, 0.8].flatMap((x) => [
      seg(point(x, -0.74), point(x, 0.02), { tone: "a" }),
      seg(point(x - 0.16, -0.2), point(x, 0.02), { tone: "a" }),
      seg(point(x + 0.16, -0.2), point(x, 0.02), { tone: "a" }),
    ]),
  ];
}

const frames = [
  {
    label: "Ok ucundaki yer",
    alt: "Sade ok ucu çiziminin alt bölümünde küçük bir damga işaretlenmiş.",
    detail: "OGM, fotoğraftaki işareti II. Murad’ın ok uçlarında bulunan Kayı damgası olarak tanıtır. Şema, işaretin yerini bulmaya yardım eder.",
    draw: () => [
      poly([v(5, 5.9), v(6.62, 3.2), v(5.67, 2.62), v(5.6, 1.34), v(4.4, 1.34), v(4.33, 2.62), v(3.38, 3.2)], { tone: "muted" }),
      circle(v(5, 3.09), 0.65, { tone: "b" }),
      ...mark(v(5, 3.2), 0.43),
      txt(v(5, 0.91), "Ok ucu · şema", "c", { bold: true }),
    ],
  },
  {
    label: "Damgayı büyüt",
    alt: "Ortada kavisli bir yay, iki yanında uçları yukarı bakan birer ok yer alıyor.",
    detail: "Ortadaki kavis yayı, iki yandaki çizgiler okları temsil eder. Aşınmış fotoğraftaki izi okurken bu ayırt edici biçimi ara.",
    draw: () => [
      ...mark(v(5, 4.14), 2.0),
      txt(v(5, 1.15), "İki ok arasında yay", "c", { bold: true }),
    ],
  },
  {
    label: "Mangırdaki kullanım",
    alt: "Üzerinde aynı damga olan şematik, yuvarlak bir bakır para.",
    detail: "Amasya Müzesi kataloğu II. Murad’ın kimi mangırlarında aynı damgayı kaydeder. Mangır bakır paradır. Bu kayıt, damganın para üzerinde de kullanıldığını destekler.",
    draw: () => [
      circle(v(5, 3.72), 1.9, { tone: "muted" }),
      ...mark(v(5, 4.06), 1.17),
      txt(v(5, 1.2), "Bakır para · şema", "c", { bold: true }),
    ],
  },
];

export const kayiMarkFigure: FigureDef = {
  caption: "Ok ucu ve bakır para, damganın nerede kullanıldığını görmek için sade çizildi. Kaynak fotoğrafını OGM sayfasında inceleyebilirsin.",
  alt: "Üç çizim, damganın ok ucu üzerindeki yerini, biçimini ve bakır para üzerindeki kullanımını gösterir.",
  source: { label: "OGM Tarih 10 · Görsel 2.6", url: kayiArrowSource },
  steps: frames.map(({ label }) => label),
  draw: (_, step) => {
    const frame = frames[step];
    return {
      els: [...frame.draw(), txt(v(0.25, 6.35), " ", "c"), txt(v(9.75, 0.35), " ", "c")],
      readout: [frame.alt, frame.detail],
    };
  },
};

export const kayiMarkExample: WorkedExample = {
  title: "Bir damgadan hangi sonuca varırsın?",
  prompt: "Bir mangır üzerinde Kayı işareti görülüyor. Bu bulgu, damganın kullanımı ve hanedanın soy geçmişi hakkında ayrı ayrı ne söyler?",
  strategy: "Nesne üzerinde görülen işareti tespit et. Sonra iddianın o gözlemle sınanıp sınanamayacağına bak.",
  steps: [
    { label: "Nesneyi tanı", explanation: "Mangır, bakır paradır. Müze kaydı paranın dönemini ve işaretin görüldüğü örnekleri belirtir.", figureTitle: kayiMarkTitle },
    { label: "İşareti oku", explanation: "İki ok arasındaki yayı ara. İşaretin paraya basılması, o dönemde kullanımına bir kanıttır.", figureTitle: kayiMarkTitle },
    { label: "Kanıtın sınırını bul", explanation: "Hanedanın daha eski soy ilişkileri için başka tarihli belgeler ve bağımsız kaynaklar gerekir." },
  ],
  answer: "Mangır, damganın para üzerindeki kullanımını destekler. Soy geçmişi için ek kanıt gerekir.",
  check: "Cümlende nesne üzerinde gözlenen işareti belirttin mi? Daha eski dönem hakkında ek kaynak gerektiren iddiayı ayırdın mı?",
  pitfall: "Bir nesnedeki işaretten birkaç kuşak önceki soy ilişkilerini kesin kabul etmek.",
};

export const kayiMarkSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: kayiMarkTitle,
  figureTitle: kayiMarkTitle,
  paragraphs: [
    "Damga, bir nesnenin üzerine uygulanan tanıtıcı işarettir. OGM, II. Murad döneminde Kayı aidiyetinin daha belirgin vurgulandığını ve Görsel 2.6’daki ok ucunda iki ok arasında yay biçiminde bir damga görüldüğünü aktarır.",
    "Amasya Müzesi kataloğu bazı II. Murad mangırlarında Kayı damgası bulunduğunu kaydeder. İki farklı nesne türü damganın kullanımını gösterir. Hanedanın daha eski soy ilişkilerini araştırmak için farklı tarihlerde yazılmış kaynakları da karşılaştır.",
  ],
  summary: "Ok ucu ile bazı II. Murad mangırlarında Kayı damgası görülür. Nesne işaretin kullanımını gösterir. Daha eski soy ilişkileri ek kanıt gerektirir.",
  examples: [kayiMarkExample],
};
