import { genomeMilestones, humanGenomeProjectSource } from "../humanGenomeEvidence";
import { B, C, L, T, mk } from "./biologyFigures060Kit";

export const humanGenomeTimelineFigure = {
  ...mk({
    h: 350,
    caption: "İnsan genomu referansının beş dönüm noktası. Duraklar eşit aralıklı çizilmiştir. Geçen süreyi yıl etiketlerinden oku.",
    alt: "Sırayla 1990, 2000, 2003, 2022 ve 2023 durakları. Seçili durağın yılı ve bilimsel sonucu çizimin altında açıklanır.",
    steps: genomeMilestones.map(({ year }) => String(year)),
    draw: (_value, step) => {
      const milestone = genomeMilestones[step];
      const first = 58;
      const gap = 104;
      const y = 158;
      return {
        els: [
          T(266, 43, "İnsan genomu referansı", "c", { bold: true }),
          L(first, y, first + (genomeMilestones.length - 1) * gap, y, { tone: "muted" }),
          ...genomeMilestones.flatMap(({ year }, index) => {
            const x = first + index * gap;
            return [
              C(x, y, index === step ? 13 : 7, { tone: index === step ? "a" : "muted", fill: index === step ? "a" : undefined }),
              T(x, 199, String(year), "c", { bold: index === step }),
            ];
          }),
          ...B(266, 272, milestone.label, { tone: "a", bold: true, w: 330 }),
        ],
        readout: [`${milestone.year} · ${milestone.kind}`, milestone.evidence],
      };
    },
  }),
  source: humanGenomeProjectSource,
};
