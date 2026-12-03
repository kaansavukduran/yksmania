import { apertures, dialSize, dialTickChoices, dialWidth, totalWatchLength } from "../apertureAndDial";
import { circle, fmt, pol, poly, seg, txt, v, type El, type FigureDef, type V } from "./figureKit";

const rhombusHalfHeight=1.5;
const rhombusShift=6*Math.cos(Math.PI/6);
const openings: V[][] = [
  [v(-2.5,-2.5),v(2.5,-2.5),v(2.5,2.5),v(-2.5,2.5)],
  [v(-4,-4*Math.sqrt(3)/3),v(4,-4*Math.sqrt(3)/3),v(0,8*Math.sqrt(3)/3)],
  [v(-3-rhombusShift/2,-rhombusHalfHeight),v(3-rhombusShift/2,-rhombusHalfHeight),v(3+rhombusShift/2,rhombusHalfHeight),v(-3+rhombusShift/2,rhombusHalfHeight)],
];

export const apertureFigure: FigureDef = {
  caption: "Açıklığı ve topun çapını değiştir. Kesikli çember açıklığın iç teğet çemberidir. Düz çember topun en geniş kesitidir.",
  alt: "Kare, eşkenar üçgen veya eşkenar dörtgenin ortasında iki çember. Biri sığabilecek en büyük kesit, diğeri çapı değiştirilen topun kesiti. Eşit veya büyük çapta temassız geçiş olmaz.",
  param: { label:"Topun çapı",min:2,max:6,step:0.5,init:4.5,plain:true,unit:"cm" },
  picks: apertures.map(({shape,reason})=>({label:shape,title:shape,detail:[reason]})),
  draw: (diameter,_step,pick=-1) => {
    const selected=pick<0?0:pick;
    const {shape,limit}=apertures[selected];
    const zoom=0.55;
    const center=v(0,0);
    const els: El[] = [
      poly(openings[selected].map(([x,y])=>v(x*zoom,y*zoom)),{tone:"ink",bold:true}),
      circle(center,limit*zoom/2,{tone:"muted",dash:true,bold:true}),
      circle(center,diameter*zoom/2,{tone:diameter<limit?"c":"warn",bold:true}),
      txt(v(0,3.31),shape,"c",{bold:true}),
    ];
    ["Kare","Üçgen","Dörtgen"].forEach((label,index)=>els.push(txt(v(-2.23+index*2.22,-2.23),label,"c",{small:true,pick:index,bold:index===selected})));
    els.push(txt(v(-3.57,3.62)," ","c"),txt(v(3.57,-2.63)," ","c"));
    const state = diameter<limit ? "Top dokunmadan geçer." : diameter===limit ? "Top kenara temas eder." : "Top bu açıklıktan geçemez.";
    return { els,readout:[`Top çapı ${fmt(diameter)} cm. Açıklığın iç teğet çapı ≈ ${fmt(limit,2)} cm.`,state] };
  },
};

export const dialChordFigure: FigureDef = {
  caption: "Kirişin ayırdığı işaret aralığı sayısını seç. Kirişler arasındaki 3 cm değişmez. Çap ve iki kordonun boyu birlikte hesaplanır.",
  alt: "Ortada 12 işaretli yuvarlak kadran ve iki düşey kiriş. Üst ve alt kordonların boyları eşit. Kadranın çapı değişse de iki kordon ve kadran birlikte 30 cm kalır.",
  picks: dialTickChoices.map(n=>({label:`${n} aralık`,title:`${n} kadran aralığı`,detail:[`Küçük yayın merkez açısı ${n*30}°.`]})),
  draw: (_value,_step,pick=-1) => {
    const selected=pick<0?2:pick;
    const model=dialSize(dialTickChoices[selected]);
    const scale=0.18;
    const radius=model.radius*scale;
    const center=v(0,0);
    const x=dialWidth*scale/2;
    const halfChord=Math.sqrt(radius**2-x**2);
    const edge=totalWatchLength*scale/2;
    const els: El[] = [circle(center,radius,{tone:"ink",bold:true})];
    for(const dir of [-1,1]){
      els.push(poly([v(-x,dir*radius),v(x,dir*radius),v(x,dir*edge),v(-x,dir*edge)],{tone:"b",fill:"b",thin:true}));
      els.push(seg(v(dir*x,-halfChord),v(dir*x,halfChord),{tone:"c",dash:true,bold:true}));
    }
    const tickOffset = (dialTickChoices[selected] % 2) * 15;
    for (let index = 0; index < 12; index++) {
      const angle = 30 * index + tickOffset;
      els.push(seg(pol(radius * 0.82, angle), pol(radius, angle), { tone: "ink", thin: true }));
    }
    const halfAngle = model.angle / 2;
    els.push(seg(center, pol(radius, halfAngle), { tone: "a", thin: true }));
    els.push(seg(center, pol(radius, -halfAngle), { tone: "a", thin: true }));
    els.push(poly(
      Array.from({ length: 17 }, (_, index) => pol(radius * 0.4, -halfAngle + model.angle * index / 16)),
      { open: true, tone: "a", bold: true },
    ));
    els.push(seg(v(-x,0),v(x,0),{tone:"a",bold:true}));
    els.push(txt(v(1.39,1.11),`${model.angle}°`,"e",{small:true,bold:true}));
    els.push(txt(v(1.39,0.41),"Kiriş arası 3 cm","e",{small:true}));
    els.push(txt(v(1.39,-0.32),`Çap ≈ ${fmt(model.diameter,2)} cm`,"e",{small:true}));
    dialTickChoices.forEach((n,index)=>els.push(txt(v(-2.51+1.69*index,-3.19),`${n} aralık`,"c",{small:true,bold:selected===index,pick:index})));
    els.push(txt(v(-3.18,3.14)," ","c"),txt(v(3.5,-3.57)," ","c"));
    return { els,readout:[`Küçük yayın açısı ${model.angle}°. Kadran çapı ≈ ${fmt(model.diameter,2)} cm.`,`Her kordon ≈ ${fmt(model.strap,2)} cm. Toplam boy ${totalWatchLength} cm.`] };
  },
};
