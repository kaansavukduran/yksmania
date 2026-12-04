import { lymphReturnPaths } from "../lymphReturnEvidence";
import { chain, mk } from "./biologyFigures060Kit";

export const lymphReturnFigure = mk({
  caption:
    "Özgün rota şeması. Bölgeyi değiştirerek hangi lenf kanalının ve hangi venöz köşenin seçildiğini izle.",
  alt: "Bacak ve bağırsak, sol üst bölge ve sağ üst bölge için ayrı akış zincirleri. İlk iki yol sol, üçüncü yol sağ venöz köşeye varır. Yollar sağ kulakçıkta birleşir.",
  h: 469,
  steps: lymphReturnPaths.map(({ label }) => label),
  draw: (_value, step) => {
    const path = lymphReturnPaths[step];
    const { els } = chain(
      path.nodes.map((label, index) => ({
        label,
        tone: index === 0 ? "ink" : index < path.nodes.length - 2 ? "b" : "c",
        bold: index === 0 || index === path.nodes.length - 1,
      })),
      { cx: 266, w: 351, gap: 18 },
    );
    return {
      els,
      readout: [
        path.summary,
        "Toplardamara karışan lenf, üst ana toplardamarla sağ kulakçığa ulaşır.",
      ],
    };
  },
});
