import type { El } from "./figureKit";
import { C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";

const types = [
  {
    label: "Hiyalin",
    site: "Soluk borusu",
    readout: "İnce kollajen ağı tek tek belirgin görülmez. Soluk borusunun kıkırdak halkaları hava yolunun açık kalmasına yardımcı olur.",
    tone: "a",
  },
  {
    label: "Elastik",
    site: "Kulak kepçesi",
    readout: "Elastik lif ağı bükülme sonrası biçime dönmeye katkı verir. Kulak kepçesi ve epiglot örnek bölgelerdir.",
    tone: "b",
  },
  {
    label: "Fibröz",
    site: "Omurlar arası disk",
    readout: "Belirgin kollajen demetleri çekme ve basınca dayanımla ilişkilidir. Omurlar arası diskin özellikle dış halkasında fibröz yapı vardır.",
    tone: "c",
  },
] as const;

export const cartilageTissueFigure = mk({
  caption: "Üç kıkırdak türünün öğretim kesiti. Solda bulunduğu örnek bölge, sağda kondrosit ve matriksin büyütülmüş yapısı yer alır.",
  alt: "Soluk borusu halkası, kulak kepçesi ve omurlar arası disk ayrı adımlarda gösterilir. Sağ kesitlerde kondrosit ve lakünler sabit kalır. Liflerin gösterimi hiyalinde ince, elastikte dallanan, fibrözde paralel demetler biçimindedir.",
  h: 320,
  steps: types.map(({ label }) => label),
  draw: (_value, step) => {
    const tissue = types[step];
    const els: El[] = [
      T(105, 28, tissue.site, "c", { bold: true }),
      T(348, 28, tissue.label, "c", { tone: tissue.tone, bold: true }),
      R(225, 53, 484, 228, { tone: tissue.tone, fill: tissue.tone }),
    ];
    if (step === 0) {
      els.push(S([[92, 69], [124, 69], [132, 213], [89, 213]], { tone: "muted" }));
      for (const y of [88, 114, 140, 166, 192]) {
        els.push(S([[89, y], [106, y+5], [129, y]], { tone: tissue.tone, bold: y === 140, open: true }));
      }
      els.push(...lead(128, 140, 147, 188, "Kıkırdak", tissue.tone, true));
    } else if (step === 1) {
      els.push(S([[80, 155], [62, 111], [77, 78], [114, 73], [140, 101], [136, 132], [113, 152], [105, 191], [85, 204], [76, 187]], { tone: tissue.tone, fill: tissue.tone, bold: true }));
      els.push(S([[86, 157], [82, 122], [96, 97], [119, 105], [120, 124], [102, 137]], { tone: tissue.tone, open: true }));
    } else {
      els.push(R(60, 83, 151, 118, { tone: "muted", bold: true }));
      els.push(R(59, 158, 151, 193, { tone: "muted", bold: true }));
      els.push(S([[62, 123], [102, 121], [150, 126], [149, 149], [104, 154], [61, 148]], { tone: tissue.tone, fill: tissue.tone, bold: true }));
    }
    for (const [x, y] of [[273, 96], [362, 112], [293, 169], [432, 161], [382, 201]]) {
      els.push(C(x, y, 11, { tone: "ink" }), C(x, y, 4.5, { tone: "ink", fill: "ink" }));
    }
    if (step === 1) {
      els.push(S([[233, 144], [253, 121], [287, 133], [311, 117], [327, 134], [353, 143], [376, 133], [402, 108], [475, 91]], { tone: tissue.tone, open: true, bold: true }));
      els.push(S([[311, 118], [324, 91], [318, 69]], { tone: tissue.tone, open: true }), S([[376, 135], [380, 164], [407, 188], [455, 203]], { tone: tissue.tone, open: true, bold: true }));
      els.push(...lead(405, 108, 406, 257, "Elastik lif ağı", tissue.tone, true));
    }
    if (step === 2) {
      for (const y of [71, 79, 129, 137, 143, 191, 217]) {
        els.push(S([[231, y], [282, y+5], [355, y-4], [430, y+3], [480, y]], { tone: tissue.tone, open: true, bold: true }));
      }
      els.push(...lead(455, 140, 373, 260, "Kollajen demetleri", tissue.tone, true));
    }
    els.push(...lead(431, 161, 323, 282, "Lakün ve kondrosit", "ink", true, "e"));
    return { els, readout: [tissue.readout] };
  },
});

const mobility = [
  {
    name: "Oynamaz",
    place: "Kafatası sütürü",
    readout: "Birbirine geçen kemik kenarları fibröz sütürde sıkıca birleşir. Bu bağlantı yetişkinde anlamlı hareket yapmaz.",
  },
  {
    name: "Yarı oynar",
    place: "Omur gövdeleri arası",
    readout: "Omur gövdeleri arasındaki disk basıncı dağıtır ve sınırlı harekete izin verir. Atlas ile eksen arasındaki dönme eklemi bu örnekten farklıdır.",
  },
  {
    name: "Oynar",
    place: "Diz eklemi",
    readout: "Çizimde eklem kıkırdağı kemik uçlarını kaplar. Sinoviyal sıvının bulunduğu boşluğu kapsül çevreler. Ligament iki kemiği birbirine bağlar.",
  },
] as const;

export const jointMobilityFigure = mk({
  caption: "Hareket miktarına göre üç eklem örneği. Diz adımında bağ, kapsül, eklem kıkırdağı ve sıvı ayrı etiketlidir.",
  alt: "İlk adımda iki kafatası kemiğinin birbirine geçen testere biçimli kenarları. İkinci adımda iki omur gövdesi ve aradaki disk. Üçüncü adımda iki kemik ucu, kıkırdak, sinoviyal boşluk, kapsül ve ligamentli diz şeması.",
  h: 340,
  steps: mobility.map(({ name }) => name),
  draw: (_value, step) => {
    const joint = mobility[step];
    const els: El[] = [T(254, 28, joint.place, "c", { bold: true })];
    if (step === 0) {
      els.push(R(82, 83, 354, 240, { tone: "muted", fill: "muted", bold: true }));
      const seam = [[215, 84], [201, 109], [228, 132], [202, 156], [226, 184], [203, 210], [217, 240]] as [number, number][];
      for (let index=1; index<seam.length; index++) {
        els.push(L(...seam[index-1], ...seam[index], { tone: "a", bold: true }));
      }
      els.push(...lead(208, 156, 369, 158, "Sütür", "a", true));
    } else if (step === 1) {
      els.push(R(124, 83, 315, 144, { tone: "muted", fill: "muted", bold: true }));
      els.push(R(124, 172, 315, 234, { tone: "muted", fill: "muted", bold: true }));
      els.push(S([[123, 147], [218, 145], [315, 147], [316, 168], [223, 172], [123, 168]], { tone: "c", fill: "c", bold: true }));
      els.push(...lead(260, 95, 332, 76, "Omur gövdesi", "muted", true));
      els.push(...lead(264, 158, 332, 157, "Disk", "c", true));
    } else {
      els.push(S([[144, 58], [240, 58], [239, 101], [264, 130], [241, 151], [154, 153], [136, 127]], { tone: "muted", fill: "muted", bold: true }));
      els.push(S([[149, 187], [246, 187], [263, 209], [240, 228], [237, 290], [142, 290], [143, 231], [134, 210]], { tone: "muted", fill: "muted", bold: true }));
      els.push(S([[151, 151], [193, 158], [243, 151]], { tone: "a", bold: true, open: true }));
      els.push(S([[152, 187], [194, 181], [248, 188]], { tone: "a", bold: true, open: true }));
      els.push(R(160, 162, 235, 177, { tone: "c", fill: "c" }));
      els.push(S([[252, 109], [276, 150], [279, 181], [261, 230]], { tone: "b", dash: true, bold: true, open: true }));
      els.push(S([[144, 113], [113, 151], [113, 194], [143, 232]], { tone: "warn", bold: true, open: true }));
      els.push(...lead(235, 153, 324, 88, "Eklem kıkırdağı", "a", true));
      els.push(...lead(225, 167, 324, 148, "Sinoviyal sıvı", "c", true));
      els.push(...lead(276, 181, 324, 204, "Kapsül", "b", true));
      els.push(...lead(113, 194, 170, 316, "Ligament", "warn", true));
    }
    return { els, readout: [joint.readout] };
  },
});
