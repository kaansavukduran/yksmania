import { conditioningCases } from "../conditionedResponse";
import { A, B, mk } from "./biologyFigures060Kit";

export const conditioningFigure = mk({
  caption: "Tarihsel gözlemdeki dört durumu sırayla aç. Yalnız sesin verildiği ikinci ve son durumun tepkilerini karşılaştır.",
  alt: "Ses ve besin iki ayrı uyarandır. Her adımda ikisinin verilip verilmediği ile gözlenen tepki üç ayrı kutuda gösterilir. İkinci ve dördüncü adımda aynı ses verilir, tepki değişir.",
  h: 280,
  steps: conditioningCases.map(({ name }) => name),
  draw: (_value, step) => {
    const { signal, food, response, interpretation } = conditioningCases[step];
    return { els: [
      ...B(130, 65, `Ses\n${signal ? "verildi" : "verilmedi"}`, { w: 185, tone: "b", bold: true }),
      ...B(402, 65, `Besin\n${food ? "verildi" : "verilmedi"}`, { w: 185, tone: "c", bold: true }),
      A(130, 114, 238, 165, signal ? "b" : "muted", { dash: !signal }),
      A(402, 114, 294, 165, food ? "c" : "muted", { dash: !food }),
      ...B(266, 204, response ? "Ağız sulanması\ngözlendi" : "Ağız sulanması\ngözlenmedi", { w: 255, tone: response ? "a" : "warn", bold: true }),
    ], readout: [interpretation] };
  },
});
