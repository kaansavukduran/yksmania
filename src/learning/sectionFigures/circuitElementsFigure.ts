import { circuitElementObservation, circuitElements, circuitSources } from "../circuitElements";
import { C, L, PL, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const resistor = [
  [120, 103], [130, 88], [146, 118], [162, 88],
  [178, 118], [194, 88], [204, 103],
] satisfies [number, number][];

function optionalElement(element: typeof circuitElements[number]): El[] {
  if (element === "Bobin") {
    return [S([[325, 103], [336, 88], [348, 103], [359, 88], [371, 103], [382, 88], [395, 103]], { open: true, bold: true, tone: "b" })];
  }
  if (element === "Sığaç") {
    return [
      L(325, 103, 353, 103, { tone: "b", bold: true }),
      L(369, 103, 395, 103, { tone: "b", bold: true }),
      L(353, 83, 353, 123, { tone: "b", bold: true }),
      L(369, 83, 369, 123, { tone: "b", bold: true }),
    ];
  }
  return [L(325, 103, 395, 103, { bold: true })];
}

export const circuitElementsFigure = mk({
  h: 294,
  caption: "Aynı dirençli devreye sırasıyla bobin veya sığaç ekle. Kaynak ayarıyla kararlı doğru akımı ve iki alternatif akım frekansını karşılaştır.",
  alt: "Üst kolda aynı direnç ve seçilen devre elemanı, alt kolda kaynak var. Altta aynı kaynak geriliminde akım büyüklüğünü karşılaştıran bir çubuk bulunur. Dolum ve akım karşılaştırması metin olarak da verilir.",
  steps: [...circuitElements],
  param: { label: "Kaynak durumu", min: 0, max: 2, step: 1, init: 0 },
  draw: (source, step) => {
    const { element, relativeCurrent } = circuitElementObservation(step, source);
    const reference = 1;
    const isAlternating = source !== 0;
    const els: El[] = [
      PL([[120, 103], [75, 103], [75, 181], [241, 181]], { open: true, bold: true }),
      L(204, 103, 325, 103, { bold: true }),
      PL([[395, 103], [457, 103], [457, 181], [291, 181]], { open: true, bold: true }),
      PL(resistor, { open: true, tone: "a", bold: true }),
      ...optionalElement(element),
      T(162, 60, "Direnç", "c", { bold: true }),
      R(109, 253, 423, 274, { tone: "muted", fill: "muted" }),
      T(266, 224, "Göreli akım büyüklüğü", "c", { bold: true }),
    ];
    if (element !== "Direnç") els.push(T(360, 60, element, "c", { bold: true }));
    if (isAlternating) {
      els.push(C(266, 181, 25, { tone: "a" }), T(266, 181, "∿", "c", { bold: true }));
    } else {
      els.push(L(241, 181, 258, 181, { bold: true }), L(274, 181, 291, 181, { bold: true }),
        L(258, 164, 258, 198, { bold: true }), L(274, 172, 274, 190, { bold: true }));
    }
    if (relativeCurrent > 0) els.push(R(109, 253, 109 + 314 * relativeCurrent, 274, { tone: "b", fill: "b" }));
    const comparison = relativeCurrent === 0 ? "Sığaç dolduktan sonra dış devrede akım durur."
      : relativeCurrent === reference ? "Akım büyüklüğü yalnız dirençli devreyle aynı."
        : "Akım büyüklüğü yalnız dirençli devreden daha küçük.";
    const frequencyEffect = element === "Bobin" ? "Frekans yükselince bobinli kolda akım azalır."
      : element === "Sığaç" ? "Frekans yükselince sığaçlı kolda akım artar."
        : "İdeal dirençli kolda frekans değişimi akım büyüklüğünü değiştirmez.";
    return { els, readout: [
      `${circuitSources[source] ?? circuitSources[0]}. ${comparison}`,
      isAlternating ? frequencyEffect : "Kararlı durum, kaynağın bağlandığı andan sonra gözlenir.",
    ] };
  },
});
