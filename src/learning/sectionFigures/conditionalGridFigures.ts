import { boxSizes, conditionalPairs, drawNumbers, matchingCount, matchingRows } from "../conditionalGrid";
import { circle, poly, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

function cell(x: number, y: number, tone: Tone) {
  return poly([v(x-0.29,y+0.29),v(x+0.29,y+0.29),v(x+0.29,y-0.29),v(x-0.29,y-0.29)],{tone,fill:tone,thin:true});
}

export const conditionalPairsFigure: FigureDef = {
  caption: "İleri ile bütün çiftlerden verilen koşula, sonra istenen çifte geç. Bir fiş çifti ızgarada bir kez bulunur.",
  alt: "1’den 8’e iki ekseni olan üçgen tablo. İki fiş aynı seçilemez. Fiş çiftleri önce tümü, sonra 3’ün katı içerenler, son olarak toplamı da 3’ün katı olanlar biçiminde filtrelenir.",
  steps: ["Bütün çiftler", "En az biri 3’ün katı", "Toplamı da 3’ün katı"],
  draw: (_value, step) => {
    const els: El[] = [];
    const x = (value: number) => value * 0.72;
    const y = (value: number) => 5.82 - value * 0.65;
    drawNumbers.forEach(number => {
      els.push(txt(v(x(number),5.57),String(number),"c",{small:true,bold:true}));
      els.push(txt(v(0.16,y(number)),String(number),"c",{small:true,bold:true}));
    });
    const eligible = conditionalPairs.filter(pair => pair.eligible);
    const desired = eligible.filter(pair => pair.desired);
    conditionalPairs.forEach(pair => {
      const tone = step === 0 ? "b" : !pair.eligible ? "muted" : step === 2 && pair.desired ? "c" : "b";
      els.push(cell(x(pair.second),y(pair.first),tone));
      if (step === 2 && pair.eligible && pair.desired) els.push(circle(v(x(pair.second), y(pair.first)), 0.095, { tone: "ink", fill: "ink" }));
    });
    els.push(txt(v(-0.14,6.02)," ","c"),txt(v(6.3,0.21)," ","c"));
    return { els, readout: [
      `Bütün fiş çiftleri ${conditionalPairs.length}.`,
      ["Her fiş çifti bir kez gösterilir.",`3’ün katı olan en az bir fiş içeren ${eligible.length} çift kaldı.`,`Koşulu sağlayan ${eligible.length} çiftte ${desired.length} sonuç isteniyor. Olasılık ${desired.length}/${eligible.length}.`][step],
    ] };
  },
};

export const matchingRowsFigure: FigureDef = {
  caption: "Sütunlar kaplar, satırlar kapaklar. İleri ile boy koşulunu uygula. Aynı boydaki kaplar ayrı sütunlar olarak durur.",
  alt: "Dört kapak boyu ve yedi ayrı kaplık tablo. Eşit veya daha küçük kaplar işaretlenir. Her satırda uyan kap sayısı verilir.",
  steps: ["Bütün çiftler", "Uyumlu çiftler"],
  draw: (_value, step) => {
    const els: El[] = [];
    const x = (index: number) => 1.07+index*0.74;
    const y = (index: number) => 2.89-index*0.78;
    boxSizes.forEach((size,index) => els.push(txt(v(x(index),3.65),String(size),"c",{small:true,bold:true})));
    matchingRows.forEach(({ adapter,fitting },index) => {
      els.push(txt(v(0.39,y(index)),`K${adapter}`,"c",{bold:true,small:true}));
      fitting.forEach((fit,col) => {
        els.push(cell(x(col),y(index), step === 0 || fit ? "b" : "muted"));
        if (step === 1 && fit) els.push(circle(v(x(col), y(index)), 0.095, { tone: "ink", fill: "ink" }));
      });
      if (step === 1) els.push(txt(v(5.97,y(index)),String(fitting.filter(Boolean).length),"c",{bold:true,small:true}));
    });
    els.push(txt(v(-0.18,4.08)," ","c"),txt(v(6.34,0.11)," ","c"));
    return { els, readout: ["K1–K4 kapak boylarını gösterir.", step === 0 ? "4 kapak × 7 farklı kap = 28 çift." : `Satırlarda 2, 3, 5 ve 7 uyum. Olasılık ${matchingCount}/28.`] };
  },
};
