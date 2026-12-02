import { circularStation, stationMoves, stations } from "../circularRemainders";
import { C, T, mk } from "./biologyFigures060Kit";

export const circularRemainderFigure = mk({
  h: 343,
  caption: "İstasyonlar A’dan başlayıp saat yönünde dizilir. Her geçişte kaç konum ilerleneceğini ve toplam geçişi seç. Dolu nokta paketin geldiği istasyondur.",
  alt: "Bir çember üzerinde saat yönünde A, B, C, D, E ve F istasyonları. A en üstte. Vurgulanan nokta paketin son istasyonunu gösterir. Toplam ilerleme, tam tur ve kalan metin olarak da verilir.",
  steps: stationMoves.map((move) => `Geçişte ${move} konum`),
  param: { label: "Geçiş sayısı", min: 0, max: 12, step: 1, init: 11, plain: true },
  draw: (passes, step) => {
    const stride = stationMoves[step] ?? stationMoves[0];
    const { travelled, laps, remainder, station } = circularStation(passes, stride);
    const cx = 266, cy = 171;
    return {
      els: [
        C(cx, cy, 106, { tone: "muted", thin: true }),
        ...stations.flatMap((name, i) => {
          const theta = i * Math.PI / 3;
          const dx = Math.sin(theta), dy = -Math.cos(theta);
          const active = name === station;
          return [
            C(cx + 106 * dx, cy + 106 * dy, active ? 12 : 8, { tone: active ? "a" : "ink", fill: active ? "a" : undefined, bold: active }),
            T(cx + 144 * dx, cy + 144 * dy, name, "c", { tone: active ? "a" : "ink", bold: true }),
          ];
        }),
        T(cx, cy - 12, `${passes} geçiş`, "c", { bold: true }),
        T(cx, cy + 24, `${station} istasyonu`, "c", { tone: "a", bold: true }),
      ],
      readout: [
        `${passes} × ${stride} = ${travelled} konum.`,
        `${travelled} = ${laps} × 6 + ${remainder}. Tam tur ${laps}, kalan ${remainder}.`,
        `Paket ${station} istasyonunda.`,
      ],
    };
  },
});
