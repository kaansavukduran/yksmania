import { centersGap, discRadius, scaledCircles, visibleDisc } from "../circleIntersections";
import { circle, fmt, pol, poly, pt, right, seg, txt, v, type El, type FigureDef } from "./figureKit";

export const visibleDiscFigure: FigureDef = {
  caption: "Çizginin üstünde görünen yüksekliği değiştir. İleri ile merkezden kirişe inen dik doğruyu ve yarım kirişi göster.",
  alt: "Yatay çizginin üstünde kalan bir daire parçası. Üstte görünen tepe, düz çizgide kiriş ve altta daire merkezi. İkinci adımda yarım kirişle bir dik üçgen çizilir.",
  param: { label: "Görünen yükseklik", min:0.5,max:5,step:0.5,init:1,plain:true,unit:"cm" },
  steps: ["Görünen parça","Yarım kiriş"],
  draw: (height,step) => {
    const { centerToLine, halfChord, width } = visibleDisc(height);
    const center = v(0,0), left=v(-halfChord,centerToLine), mid=v(0,centerToLine), rightPoint=v(halfChord,centerToLine);
    const from = Math.asin(centerToLine/discRadius)*180/Math.PI;
    const cap = Array.from({length:41},(_,index)=>pol(discRadius,from+(180-2*from)*index/40));
    const els: El[] = [
      circle(center,discRadius,{tone:"muted",dash:true,thin:true}),
      poly(cap,{fill:"b",tone:"b",bold:true}),
      seg(v(-6.7,centerToLine),v(6.7,centerToLine),{tone:"ink",thin:true}),
      seg(left,rightPoint,{tone:"c",bold:true}),
      pt(center,"O","sw","ink"),
      txt(v(0,5.77),`Görünen ${fmt(height)} cm`,"c",{bold:true}),
      txt(v(6.45,centerToLine+0.64),"Çizgi","w",{small:true}),
    ];
    if (step === 1) {
      els.push(seg(center,rightPoint,{tone:"b",bold:true}));
      if (centerToLine>0) {
        els.push(seg(center,mid,{tone:"ink",dash:true,thin:true}),right(mid,center,rightPoint,"ink"));
      }
    }
    els.push(txt(v(-7.05,6.36)," ","c"),txt(v(7.05,-5.53)," ","c"));
    return { els, readout: step===0
      ? [`Yarıçap ${discRadius} cm. Çizginin üstünde ${fmt(height)} cm kalıyor.`]
      : [`Merkezden kirişe ${fmt(centerToLine)} cm. Yarım kiriş ≈ ${fmt(halfChord,2)} cm.`,`Kiriş genişliği ≈ ${fmt(width,2)} cm.`] };
  },
};

export const circleScaleFigure: FigureDef = {
  caption: "İki çemberin yarıçapını birlikte değiştir. Merkezler sabit. Çizim, teğet ve kesişme noktalarını aynı uzaklıklardan hesaplar.",
  alt: "Merkezleri aynı yatay çizgi üzerinde duran iki çember. İki yarıçap aynı katsayıyla büyür. Dış ve iç teğetlikte tek, aradaki durumda iki kesişim noktası işaretlidir.",
  param: { label:"Yarıçapların katsayısı",min:1,max:6,step:1,init:3,plain:true },
  draw: scale => {
    const { big, small, outerSum, innerDifference, state } = scaledCircles(scale);
    const zoom = 0.17;
    const one=v(0,0),two=v(centersGap*zoom,0);
    const els: El[] = [circle(one,big*zoom,{tone:"b",bold:true}),circle(two,small*zoom,{tone:"c",bold:true}),seg(one,two,{tone:"ink",dash:true,thin:true}),pt(one,"P","sw","ink"),pt(two,"Q","se","ink")];
    if (centersGap>=innerDifference && centersGap<=outerSum) {
      const x=(centersGap**2+big**2-small**2)/(2*centersGap);
      const y=Math.sqrt(Math.max(0,big**2-x**2));
      els.push(pt(v(x*zoom,y*zoom),undefined,"c","a"));
      if (y>0.0001) els.push(pt(v(x*zoom,-y*zoom),undefined,"c","a"));
    }
    els.push(txt(v(0,4.55),`k = ${scale}`,"c",{small:true,bold:true}));
    els.push(txt(v(-4.43,4.98)," ","c"),txt(v(4.89,-4.49)," ","c"));
    return { els,readout:[`Yarıçaplar ${big} ve ${small} cm. Merkezler arası ${centersGap} cm.`,`Yarıçap toplamı ${outerSum}, farkı ${innerDifference}. Çemberler ${state}.`] };
  },
};
