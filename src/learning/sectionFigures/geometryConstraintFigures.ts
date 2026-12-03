import { cubeSide, cutCornerMeasures, cutDepthChoices, heightPicks, sidesFromHeights } from "../geometryConstraints";
import { fmt, poly, seg, txt, v, type El, type FigureDef, type Tone, type V } from "./figureKit";
import { prism, proj } from "./solidKit";

export const reciprocalHeightsFigure: FigureDef = {
  caption: "Üçüncü yüksekliği seç. Çubuklar yükseklikleri değil, 60’ı yüksekliklere bölerek bulunan kenar ölçülerini gösterir. Alttaki iki çubuğun toplamı en uzun kenarı geçerse üçgen kapanır.",
  alt: "Üst çubuk en uzun kenar. Alttaki iki bitişik çubuk, diğer kenarların toplam uzunluğu. Toplam yeterliyse altta üçgen çizilir.",
  picks: heightPicks.map(height => ({ label: `${fmt(height)} cm`, title: `Üçüncü yükseklik ${fmt(height)} cm`, detail: [`Ölçü oranı 60/${fmt(height)}.`] })),
  draw: (_value, _step, pick = -1) => {
    const select = pick < 0 ? 0 : pick;
    const pack = sidesFromHeights(heightPicks[select]);
    const zoom = 0.24;
    const els: El[] = [];
    const bar = (start: number, end: number, y: number, tone: Tone) => {
      els.push(poly([v(start,y),v(end,y),v(end,y - 0.38),v(start,y - 0.38)],{fill:tone,tone,thin:true}));
    };
    bar(0,pack.long * zoom,2.49,"a");
    bar(0,pack.medium * zoom,1.37,"b");
    bar(pack.medium * zoom,(pack.medium + pack.short) * zoom,1.37,"c");
    els.push(txt(v(0,2.83),`En uzun kenar: ${fmt(pack.long,2)}`,"e",{small:true,bold:true}));
    els.push(txt(v(0,1.69),`Diğer ikisi: ${fmt(pack.medium,2)} + ${fmt(pack.short,2)}`,"e",{small:true,bold:true}));
    if (pack.possible) {
      const x = (pack.long ** 2 + pack.medium ** 2 - pack.short ** 2) / (2 * pack.long);
      const y = Math.sqrt(pack.medium ** 2 - x ** 2);
      const a = v(0,-1.12), b = v(pack.long * zoom,-1.12), c = v(x * zoom,y * zoom - 1.12);
      els.push(seg(a,b,{tone:"a",bold:true}),seg(a,c,{tone:"b",bold:true}),seg(b,c,{tone:"c",bold:true}));
    } else {
      els.push(txt(v(0,-0.16),"Bu kenarlarla üçgen kurulamaz", "e", { bold: true, small: true, tone: "warn" }));
    }
    heightPicks.forEach((height,index) => els.push(txt(v(0.55 + 1.63 * index,-1.83),`${fmt(height)} cm`,"c",{small:true,pick:index,bold:index === select})));
    els.push(txt(v(-0.36,3.34)," ","c"),txt(v(6.72,-2.23)," ","c"));
    return { els, readout: [`Yükseklikler ${pack.orderedHeights.map(height => fmt(height)).join(", ")} cm. Kenar oranları ${pack.weights.map(weight => fmt(weight,2)).join(", ")}.`,`${fmt(pack.long,2)} ${pack.possible ? "<" : "≥"} ${fmt(pack.medium + pack.short,2)}. ${pack.possible ? "Üçgen kurulabilir." : "Üçgen kurulamaz."}`] };
  },
};

function drawCutBlock(width: number, depth: number): El[] {
  const near = cubeSide - width;
  const top: [number,number][] = [[0,0],[near,0],[near,depth],[cubeSide,depth],[cubeSide,cubeSide],[0,cubeSide]];
  const point = (x: number, y: number, z: number) => proj([x,y,z]);
  const vertical = (a: [number,number], b: [number,number], tone: Tone) =>
    poly([point(a[0],0,a[1]),point(b[0],0,b[1]),point(b[0],cubeSide,b[1]),point(a[0],cubeSide,a[1])],{fill:tone,tone,thin:true});
  return [
    vertical([cubeSide,depth],[cubeSide,cubeSide],"muted"),
    vertical([near,depth],[cubeSide,depth],"c"),
    vertical([near,0],[near,depth],"b"),
    vertical([0,0],[near,0],"muted"),
    poly(top.map(([x,z]) => point(x,cubeSide,z)),{fill:"a",tone:"ink",thin:true}),
    seg(point(near,0,0),point(near,cubeSide,0),{tone:"ink",thin:true}),
    seg(point(cubeSide,0,depth),point(cubeSide,cubeSide,depth),{tone:"ink",thin:true}),
  ];
}

export const cornerCutFigure: FigureDef = {
  caption: "Kesilen köşenin enini ve derinliğini değiştir. İleri ile parçanın ayrılmasını ve açılan iki yeni yüzü gör.",
  alt: "Sekiz birimlik küpün öndeki köşesinden dikdörtgen tabanlı bir parça tam boy kesilir. Çıkarılan parça ve kalan blok ayrı adımlarda görünür.",
  param: { label: "Kesilen parçanın eni", min: 2, max: 6, step: 1, init: 3, plain: true, unit: "cm" },
  steps: ["Kesim yerini göster", "Parçayı ayır", "Kalan dış yüzeyi say"],
  picks: cutDepthChoices.map(depth => ({ label: `Derinlik ${depth} cm`, title: `Derinlik ${depth} cm`, detail: [`Kesilen tabanın diğer ayrıtı ${depth} cm.`] })),
  draw: (width, step, pick = -1) => {
    const depth = cutDepthChoices[pick < 0 ? 2 : pick];
    const pack = cutCornerMeasures(width,depth);
    const x = cubeSide - width;
    const square: [number,number][] = [[0,0],[cubeSide,0],[cubeSide,cubeSide],[0,cubeSide]];
    const removedTop = [[x,0],[cubeSide,0],[cubeSide,depth],[x,depth]].map(([a,b]): V => proj([a,cubeSide,b]));
    let els: El[] = [];
    if (step === 0) {
      els = prism(square,cubeSide,{tone:"ink",fills:{1:"a"}}).els;
      els.push(poly(removedTop,{fill:"b",tone:"b",thin:true}));
      els.push(seg(proj([x,0,0]),proj([x,cubeSide,0]),{tone:"b",dash:true,bold:true}));
    } else if (step === 1) {
      const rect: [number,number][] = [[0,0],[width,0],[width,depth],[0,depth]];
      els = prism(rect,cubeSide,{tone:"ink",fills:{1:"a",2:"b",3:"c"}}).els;
      els.push(txt(v(-0.22,4),`${cubeSide} cm`,"w",{small:true,bold:true}));
      els.push(txt(v(width/2,-0.53),`${width} cm`,"c",{small:true,bold:true}));
      els.push(txt(v(width + 0.74,depth*0.16 + 0.38),`${depth} cm`,"e",{small:true,bold:true}));
    } else {
      els = drawCutBlock(width,depth);
    }
    cutDepthChoices.forEach((value,index) => els.push(txt(v(1.5 + 3.4 * index,-1.55),`${value} cm derinlik`,"c",{small:true,pick:index,bold:value === depth})));
    els.push(txt(v(-1.66,-2.12)," ","c"),txt(v(12.46,11.3)," ","c"));
    return { els, readout: [
      `${width} × ${depth} cm taban, 8 cm boy.`,
      [
        `Her yatay yüzün kaybı ${pack.base} cm².`,
        `Parça hacmi ${pack.removedVolume} cm³, parça yüzeyi ${pack.pieceSurface} cm².`,
        `İki yeni yan yüz açılır: ${pack.sideA} ve ${pack.sideB} cm². Dış alan ${pack.surfaceLoss} cm² azalır, ${pack.remainderSurface} cm² kalır.`,
      ][step],
    ] };
  },
};
