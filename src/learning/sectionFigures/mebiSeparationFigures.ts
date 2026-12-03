import { membraneCases, metalMelting } from "../mebiSeparationMethods";
import { ball, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad, xtick } from "./physicsFigures058Kit";

export const mebiMembraneSeparationFigure: FigureDef = {
  caption: "Süzgeci ve seçici zarı sırayla incele. Küçük birimleri iki tarafta ayrı say.",
  alt: "İki bölme ayırıcıyla ayrılır. Solda kalan büyük tanecikler ve iki taraftaki küçük tanecikler gösterilir. Süzgeçte küçüklerin altısı sağda, seçici zar örneğinde üçer tane bulunur.",
  steps: membraneCases.map(({ label }) => label),
  draw: (_value, step) => {
    const { left, right, smallLeft, smallRight, detail } = membraneCases[step];
    const els: El[] = [
      box(0, 0, 7.5, 2.56, "muted", false),
      seg(v(3.75, 0), v(3.75, 2.6), { tone: "warn", bold: true, dash: true }),
      txt(v(1.85, 2.78), left, "n", { small: true, bold: true }),
      txt(v(5.61, 2.78), right, "n", { small: true, bold: true }),
      ...pad(-0.4, 3.43, 7.90, -0.6),
    ];
    for (const x of [0.85, 1.8, 2.75]) els.push(ball(v(x, 1.78), 0.28, "c"));
    for (const [x0, count] of [[0.67, smallLeft], [4.42, smallRight]]) {
      for (let i = 0; i < count; i++) {
        els.push(ball(v(x0 + (i % 3) * 0.86, 1.05 - Math.floor(i / 3) * 0.49), 0.12, "b"));
      }
    }
    return { els, readout: [detail, `Küçük birim sayısı. Sol ${smallLeft}, sağ ${smallRight}.`] };
  },
};

export const mebiMetalMeltingFigure: FigureDef = {
  caption: "Saf metallerin RSC değerlerini tek °C ekseninde kıyasla. Seçilen metalin erime eşiği ayrıca yazılır.",
  alt: "Tek yatay sıcaklık ekseninde beş metalin erime sıcaklığı. Cıva ve galyum sıfıra yakın, tungsten en sağda. Tam değerler tablo ve adım metninde bulunur.",
  steps: metalMelting.map(({ label }) => label),
  draw: (_value, step) => {
    const chosen = metalMelting[step];
    const x = (temperature: number) => (temperature + 215) / 510;
    return {
      els: [
        vec(v(0, 0), v(x(3700), 0), { tone: "ink" }),
        ...[0, 1000, 2000, 3000].flatMap((temperature) => xtick(x(temperature), 0, String(temperature))),
        txt(v(x(3700), 0), "°C", "e", { small: true }),
        ...metalMelting.map(({ value }, index) => ball(v(x(value), 0), index === step ? 0.14 : 0.09, index === step ? "a" : "muted")),
        seg(v(x(chosen.value), 0.14), v(x(chosen.value), 0.78), { tone: "a", dash: true }),
        txt(v(3.55, 1.1), `${chosen.label} ${chosen.shown} °C`, "n", { bold: true, small: true }),
        ...pad(-0.64, 1.9, 9.05, -0.8),
      ],
      readout: [`RSC ${chosen.label}: ${chosen.shown} °C. MEBİ tablosu ${chosen.source} °C.`, "Saf metal eşiği alaşımın erime aralığını belirlemeye tek başına yetmez."],
    };
  },
};
