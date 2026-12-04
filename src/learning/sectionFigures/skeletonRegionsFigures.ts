import type { El, Tone } from "./figureKit";
import { C, L, S, T, lead, mk } from "./biologyFigures060Kit";

const skeletonRegions = [
  {
    name: "Eksen iskeleti",
    axial: true,
    labels: [
      { point: [203, 76], y: 58, text: "Baş" },
      { point: [198, 252], y: 223, text: "Omurga" },
      { point: [222, 175], y: 153, text: "Göğüs kafesi" },
    ],
    readout: "Baş, omurga ve göğüs kafesi tipik yetişkin sayımında 80 kemiktir. Omurga gövdeyi taşır, omurların içinden geçen kanal omuriliği korur.",
  },
  {
    name: "Üyeler iskeleti",
    axial: false,
    labels: [
      { point: [245, 121], y: 62, text: "Omuz kemeri" },
      { point: [265, 200], y: 162, text: "Kol ve el" },
      { point: [233, 253], y: 246, text: "Kalça kemeri" },
      { point: [226, 353], y: 340, text: "Bacak ve ayak" },
    ],
    readout: "Kollar, bacaklar, omuz ve kalça kemerleri tipik yetişkin sayımında 126 kemiktir. Omuz kemeri üst üyelerle, kalça kemeri alt üyelerle bağlantı kurar.",
  },
] as const;

export const skeletonRegionsFigure = mk({
  caption: "Önden iskelet şeması. Seçilen bölüm koyulaşır. Kemik sayısını okumak için iskeletin iki bölümünü ayrı izle.",
  alt: "Solda önden iskelet. Bir adımda kafatası, omurga ve kaburgalar, ikinci adımda omuzlar, kollar, kalçanın yan bölgeleri ve bacaklar vurgulanır. Seçilen bölümlerin adları sağda yazılıdır.",
  h: 472,
  steps: skeletonRegions.map(({ name }) => name),
  draw: (_value, step) => {
    const region = skeletonRegions[step];
    const axial: Tone = region.axial ? "a" : "muted";
    const appendicular: Tone = region.axial ? "muted" : "b";
    const els: El[] = [
      S([[164, 58], [171, 34], [197, 28], [220, 37], [229, 58], [225, 78], [211, 96], [182, 96], [169, 78]], { tone: axial, fill: axial, bold: region.axial }),
      S([[178, 83], [187, 101], [207, 101], [219, 83]], { tone: axial, open: true }),
      L(197, 106, 197, 272, { tone: axial, bold: true }),
      S([[184, 237], [195, 267], [212, 237]], { tone: axial, fill: axial }),
      L(197, 140, 197, 200, { tone: axial, bold: true }),
    ];
    for (const y of [145, 157, 169, 181, 193]) {
      els.push(S([[197, y - 10], [164, y - 14], [149, y], [167, y + 11], [195, y + 8], [226, y + 11], [245, y], [230, y - 14], [197, y - 10]], { tone: axial, thin: true, open: true }));
    }
    for (const side of [-1, 1]) {
      const x = (offset: number) => 197 + side * offset;
      els.push(S([[x(5), 122], [x(30), 112], [x(58), 124]], { tone: appendicular, bold: true, open: true }));
      els.push(S([[x(28), 118], [x(60), 126], [x(36), 151]], { tone: appendicular, fill: appendicular }));
      els.push(L(x(59), 131, x(72), 188, { tone: appendicular, bold: true }));
      els.push(L(x(71), 194, x(85), 246, { tone: appendicular }), L(x(77), 194, x(92), 244, { tone: appendicular }));
      els.push(S([[x(84), 247], [x(98), 251], [x(104), 270], [x(94), 277], [x(85), 262]], { tone: appendicular, fill: appendicular }));
      els.push(S([[x(9), 231], [x(28), 221], [x(46), 228], [x(49), 247], [x(34), 263], [x(15), 275], [x(9), 261]], { tone: appendicular, fill: appendicular }));
      els.push(L(x(34), 266, x(30), 344, { tone: appendicular, bold: true }));
      els.push(C(x(30), 350, 6, { tone: appendicular, fill: appendicular }));
      els.push(L(x(25), 357, x(22), 424, { tone: appendicular, bold: true }), L(x(34), 359, x(30), 421, { tone: appendicular }));
      els.push(S([[x(22), 425], [x(30), 425], [x(44), 444], [x(24), 444], [x(15), 432]], { tone: appendicular, fill: appendicular }));
    }
    for (const { point: [x, y], y: labelY, text } of region.labels) {
      els.push(...lead(x, y, 326, labelY, text, region.axial ? axial : appendicular, true));
    }
    return { els, readout: [region.readout] };
  },
});

const ribGroups = [
  {
    title: "1–7. çift",
    alternate: "Doğrudan bağlantı",
    readout: "İlk yedi kaburga çifti kendi kıkırdağıyla sternuma bağlanır.",
  },
  {
    title: "8–10. çift",
    alternate: "Dolaylı bağlantı",
    readout: "Sekizinci, dokuzuncu ve onuncu çift önde ortak kıkırdak yayı üzerinden üstteki bağlantıya katılır.",
  },
  {
    title: "11–12. çift",
    alternate: "Ön uçlar serbest",
    readout: "On birinci ve on ikinci çift kaburga göğüs kemiğine ön taraftan bağlanmaz.",
  },
] as const;

export const ribAttachmentFigure = mk({
  caption: "Kaburgaların öndeki bağlantısı. Her çiftin şemada iki çizgisi var. Renk ve işaretler seçilen bağlantı grubunu gösterir.",
  alt: "Göğüs kafesinde 12 kaburga çifti. Üst yedi çift sternuma ayrı ayrı bağlanır, sonraki üç çift bir kıkırdak yayı boyunca birleşir, aşağıdaki iki çift ön tarafta serbest biter.",
  h: 430,
  steps: ribGroups.map(({ title }) => title),
  draw: (_value, step) => {
    const group = ribGroups[step];
    const els: El[] = [
      S([[218, 62], [245, 62], [241, 85], [238, 252], [233, 272], [226, 252], [223, 85]], { tone: "c", fill: "c", bold: true }),
      T(232, 31, "Sternum", "c", { tone: "c", bold: true }),
      T(420, 145, group.title, "c", { tone: "a", bold: true }),
      T(420, 178, group.alternate, "c", { tone: "a" }),
    ];
    for (let index = 0; index < 12; index++) {
      const groupIndex = index < 7 ? 0 : index < 10 ? 1 : 2;
      const active = groupIndex === step;
      const tone: Tone = active ? "a" : "muted";
      const y = 60 + index * 26;
      els.push(T(54, y + 8, String(index + 1), "c", { tone, bold: active }));
      for (const side of [-1, 1]) {
        const x = (offset: number) => 232 + side * offset;
        const tip = index < 7 ? 29 : index < 10 ? 59 + 14 * (index - 7) : 84 + 17 * (index - 10);
        const joinY = index < 7 ? y + 32 : index < 10 ? 282 + 18 * (index - 7) : y + 17;
        els.push(S([[x(14), y - 4], [x(78), y], [x(135), y + 13], [x(tip), joinY]], { open: true, tone, thin: !active }));
        if (index < 7) {
          els.push(L(x(tip), joinY, x(8), joinY, { tone, bold: active }));
        }
      }
    }
    for (const side of [-1, 1]) {
      const x = (offset: number) => 232 + side * offset;
      const tone: Tone = step === 1 ? "a" : "muted";
      els.push(S([[x(8), 248], [x(41), 271], [x(59), 282], [x(73), 300], [x(87), 318]], { open: true, tone, bold: step === 1 }));
    }
    return { els, readout: [group.readout, "Arkada kaburgalar sırt omurlarıyla ilişkilidir. Öndeki kıkırdak bağlantılar göğüs kafesinin hareketine katkı sağlar."] };
  },
});

const shapes = [
  {
    title: "Uzun kemik",
    example: "Uyluk kemiği",
    points: [[91, 80], [99, 58], [123, 55], [151, 78], [253, 78], [280, 57], [304, 61], [317, 82], [312, 111], [285, 121], [257, 103], [153, 103], [121, 121], [97, 111]] as [number, number][],
    explanation: "Gövdenin uzunluğu enine göre belirgindir. Uyluk ve pazu kemikleri bu sınıfa örnektir.",
  },
  {
    title: "Kısa kemik",
    example: "El bileği kemiği",
    points: [[160, 60], [192, 40], [238, 48], [262, 76], [250, 123], [216, 137], [174, 117], [149, 88]] as [number, number][],
    explanation: "Boy, en ve kalınlık birbirine yakındır. Bilek kemiklerinin çoğu bu biçimdedir.",
  },
  {
    title: "Yassı kemik",
    example: "Kürek kemiği",
    points: [[106, 62], [158, 49], [204, 58], [270, 46], [301, 68], [271, 83], [254, 101], [218, 148], [190, 173], [167, 148], [134, 96]] as [number, number][],
    explanation: "Geniş yüzey, kalınlıktan belirgindir. Kürek kemiğinin önden görünümü geniş üçgene benzer.",
  },
  {
    title: "Düzensiz kemik",
    example: "Omur",
    points: [[136, 64], [186, 49], [232, 56], [254, 82], [239, 111], [283, 121], [293, 138], [242, 140], [225, 157], [208, 183], [190, 156], [169, 141], [123, 141], [114, 125], [155, 113], [135, 98]] as [number, number][],
    explanation: "Çıkıntılı ve karmaşık biçim, diğer üç sınıfın oranlarıyla tanımlanamaz. Omur buna örnektir.",
  },
] as const;

export const boneShapeFigure = mk({
  caption: "Dört kemik biçimi tipik örnekle gösterilir. Şemalar birbirine göre ölçeklenmemiştir.",
  alt: "Dört adımda uzun uyluk kemiği, kısa bilek kemiği, ince ve geniş kürek kemiği, çıkıntılı omur çizimleri karşılaştırılır.",
  h: 222,
  steps: shapes.map(({ title }) => title),
  draw: (_value, step) => {
    const shape = shapes[step];
    const els: El[] = [
      S(shape.points, { tone: "a", fill: "a", bold: true }),
      T(354, 92, shape.title, "s", { tone: "a", bold: true }),
      T(354, 128, shape.example, "s"),
    ];
    if (step === 3) els.push(C(208, 121, 12, { tone: "ink", bold: true }));
    return { els, readout: [shape.explanation] };
  },
});

export const girdleFigure = mk({
  caption: "Omuz ve kalça kemerleri üyeyi gövdeye bağlar. Her adım iskeletin bir tarafından büyütülmüş şemadır.",
  alt: "Omuz adımında köprücük kemiği, üçgen kürek kemiği ve pazu başı. Kalça adımında ilium, oturga, çatı kemiği ve uyluk başı etiketlidir.",
  h: 342,
  steps: ["Omuz kemeri", "Kalça kemeri"],
  draw: (_value, step) => {
    if (step === 0) {
      const els: El[] = [
        S([[89, 80], [144, 62], [193, 63], [239, 86], [267, 86]], { tone: "a", open: true, bold: true }),
        S([[104, 111], [180, 92], [262, 100], [249, 130], [208, 153], [178, 226], [145, 190]], { tone: "b", fill: "b", bold: true }),
        C(270, 143, 23, { tone: "c", fill: "c" }),
        S([[268, 157], [289, 155], [303, 192], [299, 286], [277, 289], [275, 218]], { tone: "c", fill: "c" }),
        ...lead(175, 65, 332, 49, "Köprücük kemiği", "a", true),
        ...lead(180, 152, 332, 117, "Kürek kemiği", "b", true),
        ...lead(277, 145, 332, 231, "Pazu başı", "c", true),
      ];
      return { els, readout: ["Omuz kemerinin bu yanında köprücük ve kürek kemikleri vardır. Pazu başı kürek kemiğinin eklem yuvasıyla birleşir."] };
    }
    const els: El[] = [
      S([[89, 111], [102, 65], [165, 48], [236, 54], [268, 78], [244, 107], [223, 153], [184, 168], [165, 142], [123, 130]], { tone: "a", fill: "a", bold: true }),
      S([[185, 154], [219, 140], [241, 155], [224, 188], [181, 200], [156, 186], [148, 169]], { tone: "b", fill: "b", bold: true }),
      S([[166, 188], [186, 200], [178, 232], [163, 254], [140, 265], [123, 248], [134, 224]], { tone: "warn", fill: "warn", bold: true }),
      C(221, 187, 26, { tone: "c", fill: "c" }),
      S([[232, 200], [262, 189], [274, 219], [267, 306], [241, 302], [247, 241]], { tone: "c", fill: "c" }),
      ...lead(193, 82, 326, 49, "İlium", "a", true),
      ...lead(213, 158, 326, 125, "Çatı kemiği", "b", true),
      ...lead(145, 240, 326, 265, "Oturga kemiği", "warn", true),
      ...lead(226, 187, 326, 188, "Uyluk başı", "c", true),
    ];
    return { els, readout: ["İlium üstte, çatı kemiği ön-alt tarafta, oturga kemiği arka-alt taraftadır. Uyluk başı bu parçaların birleştiği eklem yuvasına oturur."] };
  },
});
