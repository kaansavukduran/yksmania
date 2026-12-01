import { fertilization, spermChromosomes } from "../fertilizationTeaching";
import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function card(x: number, y: number, title: string, detail: string, tone: Tone): El[] {
  return [
    poly([v(x - 2.3, y - 0.7), v(x + 2.3, y - 0.7), v(x + 2.3, y + 0.7), v(x - 2.3, y + 0.7)], { tone, fill: tone }),
    txt(v(x, y + 0.22), title, "c", { bold: true }),
    txt(v(x, y - 0.30), detail, "c", { small: true }),
  ];
}

export const fertilizationFigure: FigureDef = {
  caption: "Üstteki iki gametten zigota gelen kromozomları izle. Spermdeki eşey kromozomunu değiştirip toplamı karşılaştır.",
  alt: "Yumurta ile seçili sperm üstte iki kutuda, zigot altta. İki ok gametlerden zigota gider. Kutularda otozom sayısı ve X veya Y harfi yazılı.",
  steps: spermChromosomes.map((chromosome) => `${chromosome} taşıyan sperm`),
  draw: (_value, step) => {
    const result = fertilization(spermChromosomes[step]);
    return {
      els: [
        ...card(-2.55, 2.6, "Yumurta", `${result.autosomesPerGamete} otozom + ${result.eggChromosome}`, "c"),
        ...card(2.55, 2.6, "Sperm", `${result.autosomesPerGamete} otozom + ${result.spermChromosome}`, "b"),
        vec(v(-2.3, 1.75), v(-0.85, 0.83), { tone: "c", bold: true }),
        vec(v(2.3, 1.75), v(0.85, 0.83), { tone: "b", bold: true }),
        ...card(0, 0, "Zigot", `${result.autosomesAfter} otozom + ${result.sexChromosomes}`, "a"),
      ],
      readout: [
        `Yumurta ${result.eggChromosome}, sperm ${result.spermChromosome} getirir. Zigot ${result.sexChromosomes} olur.`,
        `${result.autosomesPerGamete} + ${result.autosomesPerGamete} = ${result.autosomesAfter} otozom. İki eşey kromozomuyla toplam ${result.totalChromosomes} kromozom.`,
      ],
    };
  },
};
