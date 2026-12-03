import { archMarkerHeight, archMeasurements, innerPortions, outerPortions, servedSlices, sliceCount, sliceOuterRadius, wireArc } from "../circleMeasurements";
import { ang, circle, fmt, pol, poly, right, seg, txt, v, type El, type FigureDef, type Tone, type V } from "./figureKit";

function arcPoints(center: V, radius: number, from: number, to: number) {
  const count = Math.max(6, Math.ceil(Math.abs(to - from) / 4));
  return Array.from({ length: count + 1 }, (_, index) => pol(radius, from + (to - from) * index / count, center));
}

export const archDiagonalFigure: FigureDef = {
  caption: "İçteki dik üçgen, köşegeni taşıyan büyük dik üçgenin yarısıdır. Açıyı değiştirip dikdörtgenin genişliğini ve köşegenini karşılaştır.",
  alt: "Yarım çember içine çizilmiş dikdörtgen. Merkez O, sağdaki orta nokta M. O ile M arasındaki doğru yarı genişlik ve yarı yükseklikten oluşan dik üçgenin hipotenüsü.",
  param: { label: "OM ile yatay arasındaki açı", min: 25, max: 65, step: 1, init: 30, plain: true, unit: "°" },
  draw: (degrees) => {
    const m = archMeasurements(degrees);
    const o = v(0,0), bl = v(-m.halfWidth,0), br = v(m.halfWidth,0);
    const tl = v(-m.halfWidth,m.height), tr = v(m.halfWidth,m.height);
    const midpoint = v(m.halfWidth,archMarkerHeight);
    const els: El[] = [
      poly(arcPoints(o,m.radius,0,180),{open:true,tone:"muted",bold:true}),
      seg(v(-m.radius,0),v(m.radius,0),{tone:"muted",thin:true}),
      poly([bl,br,tr,tl],{tone:"ink",thin:true}),
      seg(bl,tr,{tone:"b",bold:true}),
      seg(o,midpoint,{tone:"c",bold:true}),
      right(br,o,midpoint,"ink"),
      ang(o,br,midpoint,undefined,{tone:"c"}),
      txt(v(0.0,-0.38),"O","c",{small:true,bold:true}),
      txt(v(m.halfWidth + 0.48,archMarkerHeight),"M","c",{small:true,bold:true}),
      txt(v(-4.8,-0.85)," ","c"),txt(v(4.8,4.85)," ","c"),
    ];
    return { els, readout: [`Açı ${degrees}°. Yarı yükseklik ${fmt(archMarkerHeight)} m, yarı genişlik ${fmt(m.halfWidth,2)} m.`,`OM ≈ ${fmt(m.diagonal / 2,2)} m. Tam köşegen ≈ ${fmt(m.diagonal,2)} m.`] };
  },
};

export const concentricSlicesFigure: FigureDef = {
  caption: "İç yarıçapı değiştir. Solda dış daireden altı tam dilim, sağda iç daireden dört dilim boyanır. İki çizim aynı ölçeği kullanır.",
  alt: "Eş merkezli iki çemberi gösteren iki daire modeli. Sol şeklin renkli payı 6/10 ve dış çembere kadar uzanır. Sağ şeklin payı 4/10 ve iç çemberde sonlanır.",
  param: { label: "İç dairenin yarıçapı", min: 6, max: 12, step: 1, init: 9, plain: true, unit: "cm" },
  draw: (radius) => {
    const renderedR = 1.54;
    const renderedr = renderedR * radius / sliceOuterRadius;
    const els: El[] = [];
    [v(0,0),v(3.95,0)].forEach((center,index) => {
      const count = index === 0 ? outerPortions : innerPortions;
      const fillRadius = index === 0 ? renderedR : renderedr;
      const tone = index === 0 ? "b" : "c";
      const span = 360 / sliceCount;
      els.push(poly([center,...arcPoints(center,fillRadius,90,90 + count * span)],{fill:tone,tone,thin:true}));
      els.push(circle(center,renderedR,{tone:"ink",thin:true}));
      if (radius < sliceOuterRadius) els.push(circle(center,renderedr,{tone:"ink",dash:true,thin:true}));
      for (let index = 0; index < sliceCount; index++) els.push(seg(center,pol(renderedR,90 + index * span,center),{tone:"ink",thin:true}));
      els.push(txt(v(center[0],-2.02),`${count}/${sliceCount} ${index === 0 ? "dış" : "iç"}`,"c",{bold:true}));
    });
    els.push(txt(v(-1.92,1.93)," ","c"),txt(v(5.9,-2.42)," ","c"));
    const { outerAreaPi, innerAreaPi, ratio } = servedSlices(radius);
    return { els, readout: [`Dış alan ${fmt(outerAreaPi,2)}π cm². İç alan ${fmt(innerAreaPi,2)}π cm².`,`Dış alan ÷ iç alan ≈ ${fmt(ratio,2)}.`] };
  },
};

export const equalWireArcsFigure: FigureDef = {
  caption: "İlk yayın açısını değiştir. İki tel aynı uzunluktadır. Aynı ölçekle çizilen düşey çizgiler, her yayın kirişinden en üst noktaya olan uzaklığı gösterir.",
  alt: "Yan yana iki simetrik yay. Sol yayın açısı değişir, sağ yay yarım çember. Sol ve sağ kirişler yatay ve başlangıçları birbirinden ayrı. Düşey yükseltiler ölçülür.",
  param: { label: "İlk yayın merkez açısı", min: 60, max: 170, step: 5, init: 90, plain: true, unit: "°" },
  draw: (degrees) => {
    const scale = 0.094;
    const base = [v(0,0),v(4.15,0)];
    const els: El[] = [];
    [degrees,180].forEach((measure,index) => {
      const arc = wireArc(measure);
      const start = base[index];
      const renderedR = arc.radius * scale;
      const renderingRise = arc.rise * scale;
      const center = v(start[0],renderingRise - renderedR);
      const left = v(start[0] - arc.halfChord * scale,0);
      const right = v(start[0] + arc.halfChord * scale,0);
      const top = v(start[0],renderingRise);
      const tone: Tone = index === 0 ? "b" : "c";
      els.push(poly(arcPoints(center,renderedR,90 - measure / 2,90 + measure / 2),{tone,bold:true,open:true}));
      els.push(seg(left,right,{tone:"ink",thin:true}),seg(start,top,{tone,dash:true,bold:true}));
      els.push(txt(v(start[0],1.78),`${measure}°`,"c",{bold:true}));
      els.push(txt(v(start[0],-0.60),`h ≈ ${fmt(arc.rise,2)} cm`,"c",{small:true,bold:true}));
    });
    els.push(txt(v(-2.03,2.19)," ","c"),txt(v(6.1,-1.01)," ","c"));
    const first = wireArc(degrees), second = wireArc(180);
    return { els, readout: ["İki yay da 12π cm.",`İlk yay yarıçapı ${fmt(first.radius,2)} cm. Yarım çember yarıçapı ${fmt(second.radius,2)} cm.`,`Yükseklik farkı ≈ ${fmt(second.rise - first.rise,2)} cm.`] };
  },
};
