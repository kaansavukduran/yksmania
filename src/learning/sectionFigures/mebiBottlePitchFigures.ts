import { bottleBlownStepTitle, bottlePitchAt, bottlePitchTitle, bottleStruckStepTitle } from "../mebiBottlePitch";
import { A, L, PL, R, T, mk } from "./biologyFigures060Kit";
import { fmt, type El, type Tone } from "./figureKit";

function bottle(cx: number, waterFraction: number, tone: Tone): El[] {
  const bedY = 231;
  const surfaceY = bedY - 109 * waterFraction;
  return [
    PL([
      [cx - 14, 90], [cx - 14, 113], [cx - 49, 128], [cx - 49, bedY],
      [cx + 49, bedY], [cx + 49, 128], [cx + 14, 113], [cx + 14, 90],
    ], { open: true, tone, bold: true }),
    ...(waterFraction > 0 ? [R(cx - 48, surfaceY, cx + 48, bedY - 1, { tone: "b", fill: "b" })] : []),
  ];
}

const bottlePitchFigure = mk({
  caption: "Aynı su düzeyi iki şişe çiziminde de değişir. Üflemede hava boşluğu, vurmada etkin kütle frekansı etkiler. Araç iki ayrı ideal örnek hesabı gösterir.",
  alt: "İki aynı şişe. Solda hava akımı şişenin ağzının üstünden geçiyor. Sağda bir ok camın yanına hafif vuruşu gösteriyor. Su düzeyi birlikte değişiyor. Şişelerin altındaki etiketler iki ayrı frekansı veriyor.",
  h: 377,
  param: { label: "Şişenin suyla dolu oranı", min: 0, max: 75, step: 25, init: 50, unit: "%" },
  draw: (fillPercent) => {
    const { waterFraction, airFraction, massRatio, blownHz, struckHz } = bottlePitchAt(fillPercent);
    return {
      els: [
        T(148, 35, "Ağza üfle", "c", { tone: "a", bold: true }),
        T(383, 35, "Cama vur", "c", { tone: "warn", bold: true }),
        ...bottle(148, waterFraction, "a"),
        ...bottle(383, waterFraction, "warn"),
        A(94, 73, 184, 73, "a", { bold: true }),
        A(283, 172, 327, 172, "warn", { bold: true }),
        L(60, 258, 471, 258, { tone: "muted", thin: true }),
        T(148, 286, `Hava: %${fmt(airFraction * 100, 0)}`, "c"),
        T(383, 286, `Kütle: ${fmt(massRatio, 0)} kat`, "c"),
        T(148, 333, `${fmt(blownHz, 0)} Hz`, "c", { tone: "a", bold: true }),
        T(383, 333, `${fmt(struckHz, 0)} Hz`, "c", { tone: "warn", bold: true }),
      ],
      readout: [
        `Doluluk %${fillPercent}. Ağza üfleme ${fmt(blownHz, 0)} Hz. Hava boşluğu ilk hacmin %${fmt(airFraction * 100, 0)}’i.`,
        `Cama vurma ${fmt(struckHz, 0)} Hz. Etkin kütle ilk değerin ${fmt(massRatio, 0)} katı.`,
      ],
    };
  },
});

export const mebiBottlePitchFigures = {
  [bottlePitchTitle]: bottlePitchFigure,
  [bottleBlownStepTitle]: bottlePitchStep(true),
  [bottleStruckStepTitle]: bottlePitchStep(false),
};

function bottlePitchStep(blowing: boolean) {
  const state = bottlePitchAt(75);
  const tone = blowing ? "a" : "warn";
  const frequency = blowing ? state.blownHz : state.struckHz;
  const given = blowing ? `Hava: %${fmt(state.airFraction * 100, 0)}` : `Kütle: ${fmt(state.massRatio, 0)} kat`;
  return mk({
    caption: blowing ? "Kalan hava hacmi boş şişedekinin dörtte biri." : "Titreşen etkin kütle boş şişedekinin dört katı.",
    alt: blowing ? "Dörtte üçü su dolu şişenin ağzındaki hava akımı." : "Dörtte üçü su dolu şişenin yanına uygulanan vuruş.",
    h: 282,
    draw: () => ({
      els: [
        ...bottle(169, state.waterFraction, tone),
        blowing ? A(114, 73, 204, 73, tone, { bold: true }) : A(69, 172, 113, 172, tone, { bold: true }),
        T(366, 130, given, "c"),
        T(366, 184, `${fmt(frequency, 0)} Hz`, "c", { tone, bold: true }),
      ],
    }),
  });
}
