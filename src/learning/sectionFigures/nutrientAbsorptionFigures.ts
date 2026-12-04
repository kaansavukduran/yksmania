import { A, C, R, S, T, chain, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const routes = [
  {
    name: "Kapı kanı",
    items: [
      "Villusun\nkan kılcalı",
      "Kapı toplardamarı",
      "Karaciğer",
      "Karaciğer\ntoplardamarı",
      "Alt ana toplardamar",
      "Sağ kulakçık",
    ],
    readout:
      "Glikoz ve amino asitler villusun kan kılcalına ulaşır. Kapı kanı karaciğere uğradıktan sonra kalbe döner.",
  },
  {
    name: "Lenf",
    items: [
      "Villusun\nlenf kılcalı",
      "Lenf damarları",
      "Göğüs kanalı",
      "Sol toplardamar\nbirleşimi",
      "Üst ana toplardamar",
      "Sağ kulakçık",
    ],
    readout:
      "Şilomikronlar lenf kılcalına girer. Bağırsak lenfi göğüs kanalına Peke sarnıcı üzerinden ulaşabilir. Kanla birleşmeden sonra parçacıklar sağ kulakçığa taşınır.",
  },
] as const;

export const absorptionVesselFigure = mk({
  caption:
    "Villusun iki çıkışından kalbe ilerleyen şema. Her adım yalnız seçili yolun duraklarını gösterir.",
  alt: "Kapı kanı yolunda villus kan kılcalı, kapı toplardamarı, karaciğer ve alt ana toplardamar sıralanır. Lenf yolunda lenf kılcalı, göğüs kanalı, sol toplardamar birleşimi ve üst ana toplardamar izlenir. İki yol sağ kulakçığa ulaşır.",
  h: 450,
  steps: routes.map(({ name }) => name),
  draw: (_value, step) => {
    const route = routes[step];
    const tone = step === 0 ? "c" : "b";
    const { els } = chain(
      route.items.map((label, index) => ({
        label,
        tone,
        bold: index === 0 || index === 5,
      })),
      {
        cx: 266,
        y0: 12,
        w: 290,
        gap: 14,
        arrowTone: () => tone,
      },
    );
    return { els, readout: [route.readout] };
  },
});

const assembly = [
  {
    name: "Lümenden giriş",
    readout:
      "Misel yağ asitlerini ve monoaçilgliserolü fırçamsı kenara yaklaştırır. Yağ ürünleri hücreye alınır.",
  },
  {
    name: "Hücre içinde paket",
    readout:
      "Hücre trigliseritleri yeniden kurar. Çevresindeki fosfolipit, kolesterol ve apolipoproteinle şilomikron oluşur.",
  },
  {
    name: "Lenfe çıkış",
    readout:
      "Şilomikron epitelin alt yüzünden çıkar ve villusun lenf kılcalına girer.",
  },
] as const;

export const chylomicronAssemblyFigure = mk({
  caption:
    "Emici hücre ve yaklaşık komşulukları şematik gösterilir. Üç adım, yağ ürünlerinin lümenden lenfe taşınmasını izler.",
  alt: "Üstte lümen ve misel, ortada fırçamsı kenarlı emici hücre ve içinde paketlenen yağ, altta lenf kılcalı vardır. Seçili adım bu bölgeler arasındaki geçişi gösterir.",
  h: 365,
  steps: assembly.map(({ name }) => name),
  draw: (_value, step) => {
    const els: El[] = [
      R(106, 117, 298, 273, { tone: "b", fill: "b" }),
      R(61, 308, 308, 345, { tone: "c", fill: "c", bold: step === 2 }),
      T(138, 32, "Lümen", "c", { tone: "muted" }),
      ...lead(292, 208, 331, 234, "Emici hücre", "b", true),
      ...lead(306, 325, 332, 330, "Lenf kılcalı", "c", true),
    ];
    for (let x = 109; x <= 295; x += 16) {
      els.push(
        S(
          [
            [x, 117],
            [x, 101],
            [x + 4, 92],
            [x + 8, 101],
            [x + 8, 117],
          ],
          { tone: "b", open: true },
        ),
      );
    }
    if (step === 0) {
      els.push(
        C(194, 61, 23, { tone: "warn", fill: "warn", dash: true }),
        C(186, 56, 4, { tone: "warn", fill: "warn" }),
        C(202, 66, 4, { tone: "warn", fill: "warn" }),
      );
      els.push(
        A(203, 80, 199, 150, "warn", { bold: true }),
        ...lead(214, 55, 329, 52, "Misel", "warn", true),
      );
    } else {
      const packagedY = step === 1 ? 193 : 321;
      els.push(
        C(208, packagedY, 23, { tone: "warn", fill: "warn", bold: true }),
        C(208, packagedY, 10, { tone: "warn", fill: "warn" }),
      );
      if (step === 1) {
        els.push(
          A(153, 166, 183, 184, "warn"),
          A(151, 207, 182, 198, "warn"),
          ...lead(229, 188, 311, 169, "Şilomikron", "warn", true),
        );
      } else {
        els.push(
          A(208, 245, 208, 296, "warn", { bold: true }),
          ...lead(227, 303, 312, 280, "Şilomikron", "warn", true),
        );
      }
    }
    return { els, readout: [assembly[step].readout] };
  },
});
