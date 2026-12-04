import { A, C, L, PL, R, T, mk } from "./biologyFigures060Kit";
import { fmt, type El } from "./figureKit";

const sources = ["Cetvel", "Gitar teli", "Sarkaç"];
const length = 228;

export const vibrationSourceFigure = mk({
  caption: "Nitel titreşim modellerinde cetvelin serbest ucunu, gitar telinin ortasını ve sarkacın ağırlığını izle. Her model kendi periyoduna göre gösterilir.",
  alt: "İlk adımda soldan sabit cetvelin ucu, ikinci adımda iki uçtan sabit telin ortası, üçüncü adımda üstten asılı sarkaç hareket eder. Kesikli çizgi dengeyi, dolu işaret izlenen noktayı, ok hareket yönünü gösterir.",
  h: 370,
  steps: sources,
  param: { label: "Geçen periyot payı", unit: " T", min: 0, max: 1, step: 0.25, init: 0 },
  draw: (phase, step) => {
    const angleInCycle = Math.PI * 2 * phase;
    const displacement = Math.sin(angleInCycle);
    const relativeSpeed = Math.cos(angleInCycle);
    const direction = relativeSpeed < 0 ? -1 : 1;
    const turningPoint = Math.abs(relativeSpeed) < 1e-8;
    const els: El[] = [T(266, 47, sources[step], "c", { bold: true, tone: "b" })];
    if (step === 2) {
      const angle = Math.PI / 9 * displacement;
      const x = 266 + length * Math.sin(angle);
      const y = 107 + length * Math.cos(angle);
      els.push(
        R(233, 100, 299, 112, { tone: "ink", fill: "ink" }),
        L(266, 111, 266, 354, { tone: "muted", dash: true }),
        L(266, 107, x, y, { tone: "b", bold: true }),
        C(x, y, 18, { tone: "a", fill: "a", bold: true }),
        T(402, 113, "Askı noktası", "c"),
        T(414, 317, "Salınan ağırlık", "c", { tone: "a" }),
      );
      if (!turningPoint) els.push(A(x + direction * 24, y, x + direction * 65, y, "warn", { bold: true }));
    } else {
      const isString = step === 1;
      const left = 102;
      const width = 324;
      const middle = 217;
      const shape = (part: number) =>
        middle - 79 * displacement * (isString ? Math.sin(part * Math.PI) : part ** 2);
      const mark = isString ? 0.5 : 1;
      const positions: [number, number][] = Array.from({ length: 33 }, (_, i) => {
        const part = i / 32;
        return [left + width * part, shape(part)];
      });
      els.push(
        L(left, middle, left + width, middle, { tone: "muted", dash: true }),
        PL(positions, { tone: "b", bold: true, open: true }),
        R(86, 192, left, 242, { tone: "ink", fill: "ink" }),
        C(left + width * mark, shape(mark), 10, { tone: "a", fill: "a", bold: true }),
        T(106, 294, "Sabit uç", "c"),
      );
      if (isString) {
        els.push(
          R(left + width, 192, left + width + 16, 242, { tone: "ink", fill: "ink" }),
          T(426, 294, "Sabit uç", "c"),
          T(266, 329, "İzlenen nokta telin ortası", "c", { tone: "a" }),
        );
      } else {
        els.push(T(426, 330, "Serbest uç", "c", { tone: "a" }));
      }
      if (!turningPoint) {
        const arrowX = left + width * mark + 24;
        els.push(A(arrowX, middle + direction * 17, arrowX, middle - direction * 30, "warn", { bold: true }));
      }
    }
    return {
      els,
      readout: [
        `Geçen süre kendi periyodunun ${fmt(phase, 2)} katı.`,
        phase === 0 || phase === 1
          ? "Başlangıç ve bir tam periyot sonunda konumla yön aynıdır."
          : phase === 0.5
            ? "Yarım periyotta nokta yine dengeden geçer. Hareket yönü tersine dönmüştür."
            : "İzlenen nokta dengeye en uzak konumlarından birindedir.",
      ],
    };
  },
});
