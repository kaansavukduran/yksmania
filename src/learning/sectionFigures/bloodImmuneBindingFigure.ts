import type { El } from "./figureKit";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

const bindingCases = [
  {
    label: "Anti-A ve A yüzeyi",
    matching: true,
    readout:
      "Anti-A iki alyuvarın A işaretlerine bağlanabilir. Çok sayıda bağ, alyuvarların kümelenmesine yol açabilir.",
  },
  {
    label: "Anti-A ve B yüzeyi",
    matching: false,
    readout:
      "Anti-A, B işaretini tanımaz. Bu antikorla B yüzeyleri arasında köprü oluşmaz.",
  },
];

export const immuneBindingFigure = mk({
  caption:
    "Aglütinasyon şeması. Anti-A’nın iki A işaretini bağlaması ve B işaretlerini bağlayamaması aynı yerleşimde karşılaştırılır.",
  alt: "İki alyuvar ve aralarında Anti-A. İlk görünümde antikor A işaretlerine bağlanan bir köprü kurar. İkinci görünümde B işaretlerine uzanan bir bağ yoktur.",
  h: 294,
  steps: bindingCases.map(({ label }) => label),
  draw: (_value, step) => {
    const chosen = bindingCases[step];
    const els: El[] = [
      C(133, 141, 61, { tone: "warn", fill: "warn", bold: true }),
      C(400, 141, 61, { tone: "warn", fill: "warn", bold: true }),
      T(267, 42, "Anti-A", "c", { tone: "b", bold: true }),
      T(133, 240, chosen.matching ? "A antijeni" : "B antijeni", "c", {
        bold: true,
      }),
      T(400, 240, chosen.matching ? "A antijeni" : "B antijeni", "c", {
        bold: true,
      }),
      L(266, 189, 266, 156, { tone: "b", bold: true }),
    ];
    if (chosen.matching) {
      els.push(
        C(195, 140, 9, { tone: "b", fill: "b", bold: true }),
        C(338, 140, 9, { tone: "b", fill: "b", bold: true }),
        L(266, 156, 204, 140, { tone: "b", bold: true }),
        L(266, 156, 329, 140, { tone: "b", bold: true }),
      );
    } else {
      for (const x of [195, 338])
        els.push(
          PL(
            [
              [x, 130],
              [x + 10, 140],
              [x, 150],
              [x - 10, 140],
            ],
            { tone: "a", fill: "a", bold: true },
          ),
        );
      els.push(
        L(266, 156, 235, 144, { tone: "b", bold: true }),
        L(266, 156, 296, 144, { tone: "b", bold: true }),
      );
    }
    return { els, readout: [chosen.readout] };
  },
});

export const rhMarkerFigure = mk({
  caption:
    "A grubuna ait iki alyuvarın şeması. ABO işareti aynıdır. RhD durumunu alyuvar yüzeyindeki D işareti gösterir.",
  alt: "Bir A grubu alyuvarın zarında A ve D, ikinci A grubu alyuvarın zarında yalnız A işareti bulunur.",
  h: 268,
  steps: ["D var", "D yok"],
  draw: (_value, step) => {
    const withD = step === 0;
    const els: El[] = [
      C(266, 129, 71, { tone: "warn", fill: "warn", bold: true }),
      C(195, 129, 11, { tone: "b", fill: "b", bold: true }),
      T(141, 130, "A", "c", { tone: "b", bold: true }),
      T(266, 231, withD ? "A RhD pozitif" : "A RhD negatif", "c", {
        bold: true,
      }),
    ];
    if (withD)
      els.push(
        PL(
          [
            [335, 118],
            [346, 137],
            [325, 137],
          ],
          { tone: "c", fill: "c", bold: true },
        ),
        T(385, 130, "D", "c", { tone: "c", bold: true }),
      );
    return {
      els,
      readout: [
        withD
          ? "A işareti ABO grubunu, D işareti RhD pozitifliğini gösterir."
          : "A işareti durur. D işareti olmadığı için aynı ABO grubu RhD negatiftir.",
      ],
    };
  },
});
