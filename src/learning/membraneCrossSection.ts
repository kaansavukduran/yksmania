import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, poly, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const membraneCrossSectionTitle = "Zar kesitinde yapıyı konumundan tanı";
export const membraneCrossSectionExampleTitle = "Açık geçit ve biçim değiştiren protein";

const parts = [
  { label: "Fosfolipit", title: "Suyu seven baş, sudan kaçınan kuyruk", detail: ["Başlar hücre içi ve dışındaki suya bakar. İki sıranın kuyrukları birbirine dönüktür."] },
  { label: "Kolesterol", title: "Kuyrukların arasındaki kolesterol", detail: ["Hayvan hücresi zarında kuyruklar arasına yerleşir. Sıcaklığa bağlı olarak zarın akışkanlığını dengeler."] },
  { label: "Kanal proteini", title: "Uygun taneciğe açık geçit", detail: ["Geçit üzerinden uygun tanecikler elektrokimyasal fark yönünde geçebilir. Kanal bu geçiş için ATP harcamaz."] },
  { label: "Taşıyıcı protein", title: "Bağlanma ve biçim değişikliği", detail: ["Belirli madde taşıyıcıya bağlanır. Taşıyıcı şekil değiştirerek maddeyi diğer yana bırakır. Enerji kullanımı taşıma türüne bağlıdır."] },
  { label: "Glikoprotein", title: "Dışa dönük karbonhidrat zinciri", detail: ["Karbonhidrat zinciri bir proteine bağlıdır ve zarın dışına bakar. Hücre tanıma ve iletişimde rol alabilir."] },
];

export const membraneCrossSectionFigure: FigureDef = {
  caption: "Numaralardan veya alttaki düğmelerden yapıyı seç. Zardaki yerini ve ne yaptığını birlikte oku.",
  alt: "Üstte hücre dışı, altta hücre içi. İki fosfolipit sırasının kuyrukları ortada. Numara sırası fosfolipit, kolesterol, kanal, taşıyıcı ve dış zincirli proteindir.",
  picks: parts,
  draw: (_value, _step, pick = -1) => {
    const tone = (i: number): Tone => pick === i ? "a" : "muted";
    return {
      els: [
        txt(v(0, 3.25), "Hücre dışı", "e", { small: true }),
        txt(v(0, -1.22), "Hücre içi", "e", { small: true }),
        ...[0.2, 0.75, 1.3, 1.85, 2.4, 3.03, 4.7, 5.26, 6.65, 8.1, 8.65, 9.2, 9.75].flatMap((x) =>
          [0, 2].flatMap((y) => {
            const direction = y === 0 ? 1 : -1;
            const fill = x <= 0.75 ? tone(0) : "muted";
            return [
              circle(v(x, y), 0.15, { tone: fill, fill }),
              seg(v(x - 0.065, y + direction * 0.12), v(x - 0.12, y + direction * 0.78), { tone: fill, thin: true }),
              seg(v(x + 0.065, y + direction * 0.12), v(x + 0.12, y + direction * 0.78), { tone: fill, thin: true }),
            ];
          })),
        poly([v(1.5, 0.55), v(1.66, 0.86), v(1.52, 1.13), v(1.36, 0.85)], { tone: tone(1), fill: tone(1), bold: true }),
        poly([v(3.35, -0.2), v(3.79, -0.2), v(3.78, 2.24), v(3.3, 2.24)], { tone: tone(2), fill: tone(2), bold: true }),
        poly([v(4.08, -0.2), v(4.52, -0.2), v(4.57, 2.24), v(4.08, 2.24)], { tone: tone(2), fill: tone(2), bold: true }),
        poly([v(5.55, -0.2), v(6.43, -0.2), v(6.43, 2.23), v(6.14, 2.23), v(6, 1.65), v(5.84, 2.23), v(5.54, 2.23)], { tone: tone(3), fill: tone(3), bold: true }),
        poly([v(6.95, -0.1), v(7.84, -0.1), v(7.84, 2.22), v(6.95, 2.22)], { tone: tone(4), fill: tone(4), bold: true }),
        seg(v(7.4, 2.22), v(7.4, 2.87), { tone: tone(4), bold: true }),
        seg(v(7.4, 2.62), v(7.02, 2.9), { tone: tone(4), bold: true }),
        seg(v(7.4, 2.78), v(7.78, 3.12), { tone: tone(4), bold: true }),
        seg(v(1.52, -0.34), v(1.51, 0.56), { tone: tone(1), thin: true }),
        seg(v(8.09, 2.86), v(7.68, 3.04), { tone: tone(4), thin: true }),
        ...[v(0.44, 2.47), v(1.52, -0.67), v(3.94, 2.66), v(6, 2.66), v(8.33, 2.86)]
          .map((p, i) => txt(p, String(i + 1), "c", { tone: pick === i ? "a" : "ink", bold: true, pick: i })),
      ],
      readout: [pick < 0 ? "Bir yapıyı seç." : parts[pick].detail[0]],
    };
  },
};

export const membraneCrossSectionExample: WorkedExample = {
  title: membraneCrossSectionExampleTitle,
  prompt: "İlk protein zar boyunca bir geçit açıyor. İkinci protein bir moleküle bağlanıp biçim değiştiriyor. Dışa uzanan şeker zinciri üçüncü proteine bağlı. Üç yapıyı ayırt et.",
  strategy: "Şekilde geçit, bağlanma cebi ve dışarı uzanan dalı ayrı izle.",
  steps: [
    { label: "Geçidi bul", explanation: "3 numarada iki yan arasında sürekli boşluk var. Bu kanal proteinini gösterir.", figureTitle: membraneCrossSectionTitle },
    { label: "Bağlanma cebini bul", explanation: "4 numaradaki açık cep, maddeye bağlanan taşıyıcının bir durumunu gösterir. Taşıyıcı biçim değiştirince madde öbür tarafa bırakılabilir.", figureTitle: membraneCrossSectionTitle },
    { label: "Dalın konumunu oku", explanation: "5 numaradaki zincir proteine bağlı ve hücre dışına uzanıyor. Bu yapı glikoproteindir.", figureTitle: membraneCrossSectionTitle },
  ],
  answer: "3 kanal proteini, 4 taşıyıcı protein, 5 glikoprotein.",
  check: "Karbonhidrat dalı yalnız hücre dışına uzanır. Kolesterol ise iki lipid sırasının kuyruğu arasındadır.",
  pitfall: "Bütün zar proteinleri ATP harcar sanmak. Kolaylaştırılmış difüzyonda kanal ya da taşıyıcı pasif çalışabilir.",
};

export const membraneCrossSectionSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: membraneCrossSectionTitle,
  figureTitle: membraneCrossSectionTitle,
  paragraphs: [
    "Önce zarı iki taraftan sınırlayan fosfolipit başlarını bul. Kuyrukların arasındaki küçük kolesterol ile zarı baştan başa kesebilen proteinleri ayırt et.",
    "Karbonhidrat zinciri proteine bağlıysa glikoprotein, lipide bağlıysa glikolipit adını alır. Bu kesitte dal proteine bağlı. Kanal ve taşıyıcıyı dış zincirden değil, maddeyle nasıl karşılaştıklarından ayır.",
  ],
  table: {
    headers: ["Yapı", "Şekildeki ipucu"],
    rows: parts.map(({ label, title }) => [label, title]),
    layout: "table",
  },
  summary: "Fosfolipit başları suya, kuyruklar ortaya bakar. Kolesterol kuyruklar arasında, karbonhidrat zinciri zarın dış yüzündedir. Kanal geçit, taşıyıcı bağlanma ve biçim değişikliğiyle tanınır.",
  appendSection: true,
  examples: [membraneCrossSectionExample],
};
