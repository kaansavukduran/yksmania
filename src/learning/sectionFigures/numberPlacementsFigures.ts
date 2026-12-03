import { carryColumns, carryLetters, carrySolution, carryTarget, operationRows, polygonSquare, polygonTriangle, polygonValue } from "../numberPlacements";
import { ball, poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

const rect = (x: number, y: number, width: number, height: number, tone: Tone) =>
  poly([v(x, y), v(x + width, y), v(x + width, y - height), v(x, y - height)], { tone, fill: tone, thin: true });

export const polygonRuleFigure: FigureDef = {
  caption: "x’i değiştir. Her kenarın üzerindeki sayı, iki uç arasındaki sayısal uzaklıktır. Köşe sayılarını ve ortadaki sayıyı ayrı oku.",
  alt: "Solda kare, sağda üçgen. Kenar etiketleri iki uçtaki sayılar arasındaki uzaklıkları, ortadaki küçük değer de ulaşılacak toplamın ekini gösterir.",
  param: { label: "Üçgendeki x", min: 9, max: 14, step: 1, init: 10, plain: true },
  draw: (x) => {
    const triangle = polygonTriangle(x);
    const squareValue = polygonValue(polygonSquare.vertices, polygonSquare.center);
    const triangleValue = polygonValue(triangle.vertices, triangle.center);
    const els: El[] = [];
    const figures = [
      { frame: squareValue, values: polygonSquare, points: [v(0.65,2),v(2.95,2),v(2.95,0),v(0.65,0)], labels: [v(1.8,2.42),v(3.38,1),v(1.8,-0.40),v(0.2,1)], center: v(1.8,1), title: "Kare" },
      { frame: triangleValue, values: triangle, points: [v(5.76,2.12),v(7.04,0),v(4.48,0)], labels: [v(6.82,1.18),v(5.76,-0.40),v(4.7,1.18)], center: v(5.76,0.67), title: "Üçgen" },
    ];
    figures.forEach(({ frame, values, points, labels, center, title }, index) => {
      const tone = index === 0 ? "b" : "c";
      els.push(poly(points, { tone, thin: true }));
      points.forEach((point, i) => {
        els.push(ball(point, 0.21, tone), txt(point, String(values.vertices[i]), "c", { small: true, bold: true }));
        els.push(txt(labels[i], String(frame.differences[i]), "c", { small: true, tone: "ink" }));
      });
      els.push(txt(center, `+${values.center}`, "c", { bold: true }));
      els.push(txt(v(center[0],3.06), `${title}: ${frame.value}`, "c", { bold: true, tone }));
    });
    els.push(txt(v(-0.19,3.53), " ", "c"), txt(v(7.55,-0.85), " ", "c"));
    return { els, readout: [`Kare: ${squareValue.differences.join(" + ")} + ${polygonSquare.center} = ${squareValue.value}.`, `Üçgen: ${triangleValue.differences.join(" + ")} + ${triangle.center} = ${triangleValue.value}.`, squareValue.value === triangleValue.value ? "İki şeklin değeri eşit." : "İki şeklin değeri farklı."] };
  },
};

export const carryValuesFigure: FigureDef = {
  caption: "İleri ile birler, onlar ve yüzler sütunlarına geç. Vurgulanan sütundaki elde sonucunu satırların altından oku.",
  alt: "ABA, BCC ve CA sağa hizalı alt alta. Altında 1202 toplamı. Her adım aynı rakamların geçtiği sütunu ve eldenin sola ilerlemesini gösterir.",
  steps: ["Birler", "Onlar", "Yüzler"],
  draw: (_value, step) => {
    const column = carryColumns[step];
    const columnXs = [3.15, 4.58, 6.01];
    const els: El[] = [rect(columnXs[2 - step] - 0.42, 2.56, 0.85, 4.8, "c")];
    carryLetters.forEach((letters, row) => letters.forEach((letter, index) => {
      if (!letter) return;
      const revealed = index >= 2 - step;
      const digit = carrySolution[letter as keyof typeof carrySolution];
      els.push(txt(v(columnXs[index], 1.65 - row * 0.91), revealed ? `${digit}` : letter, "c", { bold: revealed }));
    }));
    els.push(txt(v(1.66,-0.17), "+", "c", { bold: true }));
    els.push(seg(v(1.38,-0.62),v(6.58,-0.62), { tone: "ink", thin: true }));
    String(carryTarget).split("").forEach((digit, index) => els.push(txt(v(1.72 + index * 1.43,-1.33),digit,"c", { bold: true })));
    els.push(txt(v(3.82,2.92), `${column.name} · elde ${column.outgoing}`, "c", { bold: true }));
    els.push(txt(v(1.0,3.33), " ", "c"), txt(v(6.91,-2.36), " ", "c"));
    return { els, readout: [`${column.name}: ${[...column.addends, ...(column.incoming ? [column.incoming] : [])].join(" + ")} = ${column.outgoing * 10 + column.digit}. ${column.digit} yaz, sola ${column.outgoing} aktar.`, ...(step === 2 ? ["A = 3, B = 7, C = 6."] : [])] };
  },
};

export const fourOperationBoardFigure: FigureDef = {
  caption: "İleri ile bir satır daha tamamla. Yerleştirilen rakamlar kullanılabilecek rakamlar listesinden çıkar.",
  alt: "Dört satırda çarpma, bölme, toplama ve çıkarma. Her satırın iki sayı kutusu ve verilen sonucu var. Çözülen kutular adım adım dolar.",
  steps: ["Verilenler", "Çarpım", "Bölüm", "Fark", "Toplam"],
  draw: (_value, step) => {
    const order = [0, 1, 3, 2];
    const visible = order.slice(0,step);
    const used = new Set(visible.flatMap(index => operationRows[index].solution));
    const remaining = Array.from({ length: 8 }, (_, index) => index + 1).filter(value => !used.has(value));
    const els: El[] = [];
    operationRows.forEach((row,index) => {
      const y = 2.3 - index * 0.98;
      const shown = visible.includes(index);
      const tone = shown ? "b" : "muted";
      [1.08,3.44].forEach((x, column) => {
        els.push(rect(x,y+0.35,1.02,0.7,tone));
        els.push(txt(v(x+0.51,y),shown ? String(row.solution[column]) : "?", "c", { bold: shown }));
      });
      els.push(txt(v(2.76,y),row.operation,"c", { bold: true }));
      els.push(txt(v(5.72,y),`= ${row.total}`,"c", { bold: true }));
    });
    els.push(txt(v(3.9,-1.57),remaining.length ? `Kalan: ${remaining.join(", ")}` : "Sekiz rakam da kullanıldı", "c", { small: true, bold: true }));
    els.push(txt(v(0.62,2.98), " ", "c"), txt(v(6.58,-2.13), " ", "c"));
    const active = step ? operationRows[order[step-1]] : null;
    return { els, readout: active ? [`${active.solution[0]} ${active.operation} ${active.solution[1]} = ${active.total}.`, remaining.length ? `Kalan rakamlar: ${remaining.join(", ")}.` : "Bölünen 3, eksilen 8. Çarpımları 24."] : ["1’den 8’e kadar her rakamı bir kez kullan. Çarpımla başla."] };
  },
};
