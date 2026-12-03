import { productGrid, productIntersection, productRowChoices, productUnion } from "../productGrid";
import { ball, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const unionProductGridFigure: FigureDef = {
  caption: "C’nin satır sayısını seçerek C kümesini değiştir. İleri ile yalnız A ve B’nin ortak sütunlarını bırak. Noktalar aynı ölçek üzerinde yerlerinde kalır.",
  alt: "İlk bileşen yatay, C’nin elemanları düşey eksende. Birleşimde bütün sütunlar dolu. Kesişimde yalnız 3, 5 ve 7 sütunlarında noktalar kalır.",
  steps: ["Birleşimin sütunları", "Kesişimin sütunları"],
  picks: productRowChoices.map(rows => ({ label: `${rows.length} satır`, title: `C kümesi ${rows.length} elemanlı`, detail: [`C = {${rows.join(", ")}}.`] })),
  draw: (_value,step,pick=-1) => {
    const rowChoice = pick < 0 ? 1 : pick;
    const rows = productRowChoices[rowChoice];
    const common = step === 1;
    const points = productGrid(rows,common);
    const x = (x: number) => 0.59*x;
    const y = (y: number) => 0.32*y;
    const els: El[] = [vec(v(0,0),v(7.05,0),{tone:"ink",thin:true}),vec(v(0,0),v(0,3.8),{tone:"ink",thin:true})];
    productUnion.forEach(value => {
      const active = !common || productIntersection.includes(value);
      els.push(seg(v(x(value),0),v(x(value),3.27),{tone:"muted",dash:true,thin:true}));
      els.push(txt(v(x(value),-0.40),String(value),"c",{small:true,bold:active,tone:active ? "ink" : "muted"}));
    });
    rows.forEach(value => {
      els.push(seg(v(0,y(value)),v(6.63,y(value)),{tone:"muted",dash:true,thin:true}));
      els.push(txt(v(-0.36,y(value)),String(value),"c",{small:true}));
    });
    points.forEach(point => els.push(ball(v(x(point.x),y(point.y)),0.105,common ? "c" : "b")));
    els.push(txt(v(7.05,-0.39),"ilk","c",{small:true,bold:true}));
    els.push(txt(v(-0.36,3.77),"C","c",{small:true,bold:true}));
    productRowChoices.forEach((values,index) => els.push(txt(v(1.0+2.41*index,-1.19),`${values.length} satır`,"c",{small:true,bold:index===rowChoice,pick:index})));
    els.push(txt(v(-0.68,-1.59)," ","c"),txt(v(7.51,4.12)," ","c"));
    return { els, readout: [`${common ? "Kesişim" : "Birleşim"}: ${common ? productIntersection.length : productUnion.length} sütun. C: ${rows.length} satır.`,`Nokta sayısı ${points.length}.`] };
  },
};
