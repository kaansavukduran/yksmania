import { v, type FigureDef } from "./figureKit";
import { pad } from "./biologyFigures059Kit";
import { frac, joinAlleles as join, punnett, tally } from "./biologyFigures059TytKit";

const parentPairs = [
  ["Aa", "aa"], ["Aa", "Aa"], ["AA", "aa"], ["AA", "Aa"], ["AA", "AA"], ["aa", "aa"],
] as const;

type ParentPair = (typeof parentPairs)[number];

function crossFigure(pairs: readonly ParentPair[]): FigureDef {
  return {
    caption: "Ebeveyn çiftini değiştir. Sonra kutu sürgüsüyle üstten ve soldan gelen aleli eşleştir. Bir kutuda her ebeveynden birer alel birleşir.",
    alt: "İki satır ve iki sütunlu Punnett karesi. Solda birinci, üstte ikinci ebeveynin gametleri. Seçilen kutu kalın kenarlıdır. Çift, seçili gametler, genotip ve iki fenotipin payı çizimin altında yazılır.",
    param: { label: "Kesişim kutusu", min: 1, max: 4, step: 1, init: 1, plain: true },
    steps: pairs.map(([first, second]) => `${first} × ${second}`),
    draw: (chosen, step) => {
      const [first, second] = pairs[step];
      const rowGametes = first.split("");
      const colGametes = second.split("");
      const row = Math.floor((chosen - 1) / 2);
      const col = (chosen - 1) % 2;
      const chosenAlleles = [rowGametes[row], colGametes[col]] as const;
      const counts = tally(rowGametes, colGametes, join);
      const recessive = counts.get("aa") ?? 0;
      return {
        els: [
          ...punnett(rowGametes, colGametes, (fromFirst, fromSecond, i, j) => {
            const genotype = join(fromFirst, fromSecond);
            return { s: genotype, tone: genotype.includes("A") ? "c" : "warn", on: i === row && j === col };
          }, { size: 1.6 }),
          ...pad(v(-0.15, 0.25), v(5.0, -5.15)),
        ],
        readout: [
          `${first} × ${second}. Solda ${rowGametes.join(" ve ")}, üstte ${colGametes.join(" ve ")}.`,
          `Kutu ${chosen} · ${chosenAlleles.join(" + ")} → ${join(...chosenAlleles)}.`,
          `Genotip payları · ${["AA", "Aa", "aa"].map((name) => `${name} ${frac(counts.get(name) ?? 0, 4)}`).join(" · ")}.`,
          `Tam baskınlıkta baskın görünüş ${frac(4 - recessive, 4)}, çekinik görünüş ${frac(recessive, 4)}.`,
          "Dört kutu eş olasılıklı gamet birleşimlerini gösterir.",
        ],
      };
    },
  };
}

export const mendelCrossFigure = crossFigure(parentPairs);
// The story exercise asks for the recessive share of Aa × Aa.
export const academyCrossFigure = crossFigure(parentPairs.filter(([first, second]) =>
  first !== "Aa" || second !== "Aa"));
