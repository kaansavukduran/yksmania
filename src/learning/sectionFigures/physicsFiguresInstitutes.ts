import { physicsInstitutes, physicsInstituteSolutionTitle, physicsInstitutesTitle } from "../mebiPhysicsInstitutes";
import { poly, txt, v, vec, type FigureDef, type Tone } from "./figureKit";

function instituteFrame(index: number) {
  const { id, activity, example, focus } = physicsInstitutes[index];
  const box = (x: number, y: number, width: number, tone: Tone) => poly([
    v(x - width, y - .65), v(x + width, y - .65), v(x + width, y + .65), v(x - width, y + .65),
  ], { tone, fill: tone });
  return {
    els: [
      box(0, 2.25, 1.65, "b"), txt(v(0, 2.25), id, "c", { bold: true }),
      vec(v(-.15, 1.52), v(-2.0, .16), { tone: "c" }), vec(v(.15, 1.52), v(2.0, .16), { tone: "c" }),
      box(-2.45, -.6, 2.21, "c"), box(2.45, -.6, 2.21, "c"),
      txt(v(-2.45, -.6), focus[0], "c", { small: true, bold: true }), txt(v(2.45, -.6), focus[1], "c", { small: true, bold: true }),
    ],
    readout: [activity, example],
  };
}

export const physicsInstituteFigures = {
  [physicsInstitutesTitle]: {
    caption: "Altı kurum arasında ilerle. Kurum adı ve iki çalışma bağlantısı çizimde, örnek araştırma konusu aşağıdaki açıklamada yer alır.",
    alt: "Seçili bilim kurumunun adından iki örnek çalışma alanına oklar iniyor.",
    steps: physicsInstitutes.map(({ id }) => id),
    draw: (_value, step) => instituteFrame(step),
  },
  [physicsInstituteSolutionTitle]: {
    caption: "CERN bu örnekte hızlandırıcılar ile parçacık deneyleri arasında kurulan bağdır.",
    alt: "CERN kutusundan hızlandırıcılar ve parçacık deneyleri kutularına iki bağlantı gider.",
    draw: () => instituteFrame(3),
  },
} satisfies Record<string, FigureDef>;
