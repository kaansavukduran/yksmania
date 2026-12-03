import { floodBounds, floodMapQuery, mapPlaces, mapRoutes, river } from "../floodMapLayers";
import { A, C, L, mk, PL, R, T } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const x = (value: number) => 42 + 45 * value;
const y = (value: number) => 341 - 36 * value;

export const floodMapFigure = mk({
  caption: "Katmanları sırayla ekle. Taşkın alanı açıldığında genişliğini değiştir. Noktaları ve yolları alanla karşılaştır.",
  alt: "Öğretim haritasında üç yapı nokta, iki yol ve bir akarsu çizgi, taşkın şeridi sınırı çizilmiş bir alan olarak gösterilir. Metin alan içindeki yerleri ve alanla kesişen yolları listeler.",
  h: 370,
  param: { label: "Taşkın şeridinin yarı genişliği", min: 1, max: 3, step: 1, init: 2, plain: true },
  steps: ["Yapı noktaları", "Yapılar, yollar ve akarsu", "Taşkın alanı ve kesişimler"],
  draw: (width, step) => {
    const bounds = floodBounds(width);
    const result = floodMapQuery(width);
    const els: El[] = [R(18, 35, 516, 324, { tone: "muted" }), A(492, 102, 492, 58), T(492, 50, "K", "c")];
    if (step === 2) {
      els.push(R(x(bounds.minX), y(bounds.maxY), x(bounds.maxX), y(bounds.minY), { tone: "c", fill: "c" }));
      els.push(T(x(5), 346, "Taşkın alanı", "c", { tone: "c", bold: true }));
    }
    if (step >= 1) {
      els.push(PL(river.map(([px, py]) => [x(px), y(py)]), { tone: "b", open: true, bold: true }));
      for (const route of mapRoutes) {
        els.push(L(x(route.minX), y(route.y), x(route.maxX), y(route.y), { tone: "ink", dash: true, bold: true }));
        const labelY = y(route.y) + (route.name === "Alt yol" ? 29 : -20);
        els.push(T(x(1.8), labelY, route.name, "c", { bold: true }));
      }
    }
    for (const place of mapPlaces) {
      els.push(C(x(place.x), y(place.y), 8, { tone: "a", fill: "a", bold: true }));
      els.push(T(x(place.x), y(place.y) + 28, place.name, "c", { tone: "a", bold: true }));
    }
    return {
      els,
      readout: step === 0 ? ["Üç yapının konumu noktayla gösteriliyor."] : step === 1 ? [
        "İki kesik yol çizgisi ve bir akarsu açıldı. Taşkın alanını sonraki adımda ekle.",
      ] : [
        `Alan içinde veya sınırında: ${result.places.join(", ") || "yer yok"}.`,
        `Alanla kesişen yollar: ${result.routes.join(", ") || "yol yok"}.`,
      ],
    };
  },
});
