import { lowerConeHeight, lowerConeRadius, pairedConeVolume, rodVolumes, tipSizes } from "../coneVolumeTransfer";
import { fmt, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

export const pairedConeVolumeFigure: FigureDef = {
  caption: "Üst koninin taban yüksekliğini değiştir. İki koni ortak dik kesitte çizilir. Kesit daraldıkça eş hacimli üst koninin boyu artar.",
  alt: "Alt koninin tepesi zeminde, üst koninin tepesi yukarıda. Alt koninin (16 cm) taban yüksekliği sabit. Üst koninin tabanının yere göre yüksekliği değişir.",
  param: { label:"Üst koninin taban yüksekliği",min:8,max:14,step:1,init:8,plain:true,unit:"cm" },
  draw: (height) => {
    const model = pairedConeVolume(height);
    const scale = 0.082;
    const radius = lowerConeRadius * scale;
    const renderedUpper = model.upperRadius * scale;
    const baseY = height * scale;
    const apex = model.apexElevation * scale;
    const lowBaseY = lowerConeHeight * scale;
    const els: El[] = [
      seg(v(-1.8,0),v(1.8,0),{tone:"ink",thin:true}),
      poly([v(0,0),v(-radius,lowBaseY),v(radius,lowBaseY)],{fill:"b",tone:"b",bold:true}),
      poly([v(-renderedUpper,baseY),v(renderedUpper,baseY),v(0,apex)],{fill:"c",tone:"c",bold:true}),
      seg(v(0,0),v(0,apex),{tone:"ink",dash:true,thin:true}),
      seg(v(0,baseY),v(1.7,baseY),{tone:"c",dash:true,thin:true}),
      seg(v(0,apex),v(1.7,apex),{tone:"c",dash:true,thin:true}),
      seg(v(1.7,0),v(1.7,apex),{tone:"ink",thin:true}),
      txt(v(2,apex),`${fmt(model.apexElevation,2)} cm`,"e",{small:true,bold:true}),
      txt(v(2,baseY),`${height} cm`,"e",{small:true,bold:true}),
      txt(v(-0.97,lowBaseY+0.1),"16 cm","w",{small:true}),
      txt(v(-0.97,0),"Zemin","w",{small:true}),
      txt(v(-2.02,6.22)," ","c"),txt(v(3.46,-0.52)," ","c"),
    ];
    return { els,readout:[`Üst koninin taban yarıçapı ≈ ${fmt(model.upperRadius,2)} cm.`,`Üst koninin boyu ≈ ${fmt(model.upperHeight,2)} cm. Tepesinin zemine uzaklığı ≈ ${fmt(model.apexElevation,2)} cm.`] };
  },
};

export const sharpenedRodFigure: FigureDef = {
  caption: "Çubuğun boyunu veya iki ucun ortak uzunluğunu değiştir. Üstte ilk durum, altta ikinci uç açıldıktan sonraki durum var.",
  alt: "Yan görünüşte iki yatay çubuk. İlk çubuğun yalnız sol ucu koni. İkincinin iki ucu da koni. Uzunluk aynı, hacimdeki fark sağ uçta oluşur.",
  param: { label:"Çubuğun toplam boyu",min:12,max:24,step:1,init:18,plain:true,unit:"cm" },
  picks: tipSizes.map(length => ({ label:`Uç ${length} cm`, title:`Uç ${length} cm`, detail:[`Her iki uç için ${length} cm ölçülür.`] })),
  draw: (length,_step,pick=-1) => {
    const tip = tipSizes[pick<0?1:pick];
    const scale=0.32;
    const L=length*scale, t=tip*scale;
    const h=0.35;
    const els: El[] = [];
    [1.56,-0.2].forEach((y,index) => {
      const finish = index===0 ? L : L-t;
      els.push(poly([v(t,y-h),v(finish,y-h),v(finish,y+h),v(t,y+h)],{tone:"b",fill:"b",thin:true}));
      els.push(poly([v(0,y),v(t,y-h),v(t,y+h)],{tone:"c",fill:"c",thin:true}));
      if(index===1) {
        els.push(poly([v(L-t,y-h),v(L,y),v(L-t,y+h)],{tone:"c",fill:"c",thin:true}));
        els.push(seg(v(L-t,y+h),v(L,y+h),{tone:"muted",dash:true,thin:true}),seg(v(L-t,y-h),v(L,y-h),{tone:"muted",dash:true,thin:true}));
      }
      els.push(txt(v(-0.27,y),index===0?"İlk":"Son","w",{small:true,bold:true}));
    });
    els.push(txt(v(L/2,2.28),`${length} cm toplam boy`,"c",{bold:true,small:true}));
    tipSizes.forEach((value,index)=>els.push(txt(v(1.12+2.61*index,-1.31),`Uç ${value} cm`,"c",{pick:index,small:true,bold:value===tip})));
    els.push(txt(v(-1,2.72)," ","c"),txt(v(8.01,-1.8)," ","c"));
    const result=rodVolumes(length,tip);
    return { els,readout:[`Toplam boy ${length} cm, her koni ucu ${tip} cm.`,`Hacim kaybı ≈ %${fmt(result.lossPercentage,2)}.`] };
  },
};
