import type { El, Tone } from "./figureKit";
import { A, C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";

const gastricLayers = [
  { title: "Mukoza ve bezler", readout: "İç yüzeydeki kıvrımlar açılıp kapanabilir. Mide bezleri salgıyı lümene verir. Koruyucu mukus iç yüzeyde yer alır." },
  { title: "Üç kas yönü", readout: "İç eğik, orta halkasal ve dış boyuna düz kas lifleri farklı yönlerde yerleşir. Eşgüdümlü kasılmalar mide içeriğini karıştırır." },
  { title: "Bağ doku ve seroza", readout: "Bağ dokuda damar ve sinirler bulunur. Dıştaki seroza komşu yüzeylerle hareket sırasında sürtünmenin azalmasına katkı verir." },
] as const;

export const gastricWallDetailFigure = mk({
  caption: "Mide duvarının şematik örneği iç yüzeyden dışa doğru açılır. Kas lifleri düzlemde üç yön simgesiyle gösterilir.",
  alt: "Yukarıda lümen, kıvrımlı mukoza ve bezler. Alt sırada damar taşıyan bağ doku, üç kas yönü ve dış seroza. Her adım bir grubu vurgular.",
  h: 394,
  steps: gastricLayers.map(({title}) => title),
  draw: (_value, step) => {
    const mucosa: Tone = step === 0 ? "a" : "muted";
    const muscle: Tone = step === 1 ? "b" : "muted";
    const outside: Tone = step === 2 ? "c" : "muted";
    const els: El[] = [
      T(157, 41, "Lümen", "c", { tone: "muted" }),
      R(73, 157, 306, 192, { tone: outside, fill: outside }),
      R(73, 192, 306, 233, { tone: muscle, fill: muscle }),
      R(73, 233, 306, 274, { tone: muscle, fill: muscle }),
      R(73, 274, 306, 315, { tone: muscle, fill: muscle }),
      R(73, 315, 306, 334, { tone: outside, fill: outside, bold: true }),
      S([[73, 89], [95, 66], [123, 88], [150, 65], [185, 93], [216, 69], [250, 91], [281, 68], [306, 88], [306, 156], [73, 156]], { tone: mucosa, fill: mucosa, bold: true }),
    ];
    for (const x of [99, 151, 215, 277]) {
      els.push(S([[x-4,78],[x-3,108],[x-6,130],[x-14,140],[x-23,127]], { open: true, tone: mucosa, bold: step === 0 }));
    }
    for (const x of [96, 130, 165, 200, 235, 270]) {
      els.push(L(x-9, 223, x+9, 199, { tone: muscle, bold: step === 1 }));
      els.push(C(x, 253, 5, { tone: muscle, fill: muscle }));
    }
    els.push(L(86, 288, 292, 288, { tone: muscle, bold: step === 1 }), L(86, 300, 292, 300, { tone: muscle }));
    els.push(S([[84,176],[115,168],[144,179],[174,168],[201,179],[232,171],[293,177]], { open: true, tone: outside }));
    if (step === 0) {
      els.push(...lead(254, 89, 326, 80, "Mukoza kıvrımı", "a", true));
      els.push(...lead(211, 129, 326, 131, "Mide bezi", "a", true));
    } else if (step === 1) {
      els.push(...lead(269, 213, 329, 205, "İç eğik", "b", true));
      els.push(...lead(269, 253, 329, 250, "Orta halkasal", "b", true));
      els.push(...lead(268, 289, 329, 293, "Dış boyuna", "b", true));
    } else {
      els.push(...lead(270, 175, 328, 155, "Bağ doku", "c", true));
      els.push(...lead(270, 322, 329, 312, "Seroza", "c", true));
    }
    return { els, readout: [gastricLayers[step].readout] };
  },
});

const colonSegments = [
  {
    label: "Girişten çıkan kolona",
    path: [[113, 342], [101, 276], [102, 210], [102, 135], [124, 105]] as [number, number][],
    readout: "İleumdan gelen içerik çekuma girer. Apendiks çekuma bağlı çıkıntıdır. İçerik çıkan kolona yukarı doğru ilerler.",
  },
  {
    label: "Yatay ve inen kolon",
    path: [[125, 105], [181, 100], [245, 108], [304, 107], [324, 142], [325, 230], [323, 297]] as [number, number][],
    readout: "İçerik yatay kolondan inen kolona geçer. Kolon su ve iyonları emer, içerik ilerlerken su miktarı değişebilir.",
  },
  {
    label: "Rektum ve çıkış",
    path: [[323, 297], [316, 330], [286, 351], [252, 345], [225, 374], [219, 410]] as [number, number][],
    readout: "İçerik sigmoid kolondan rektuma geçer. İç ve dış sfinkterler anal kanaldaki çıkışı farklı biçimlerde düzenler.",
  },
] as const;

export const colonRegionsFigure = mk({
  caption: "Kalın bağırsak önden şeması. Bireyin sağ yanı çizimin solundadır. Adımlar seçilen bölümdeki geçişi vurgular.",
  alt: "Çizimin solunda çekum ve apendiks ile başlayan kolon yukarı çıkar. Üstte yatay uzanır, sağdan aşağı iner, sigmoid bölümden rektuma ve anüse ulaşır.",
  h: 446,
  steps: colonSegments.map(({label}) => label),
  draw: (_value, step) => {
    const all = colonSegments.flatMap(({path}) => path);
    const active = colonSegments[step];
    const els: El[] = [
      S(all,{open:true,tone:"muted",bold:true}),
      S(active.path,{open:true,tone:"a",bold:true}),
      S([[110,333],[106,358],[114,381],[127,386]],{open:true,tone:"muted",bold:true}),
      A(185,322,125,337,step===0?"b":"muted"),
    ];
    if (step===0) {
      els.push(...lead(105,199,146,170,"Çıkan kolon","a",true));
      els.push(...lead(106,331,158,278,"Çekum","a",true));
      els.push(...lead(122,383,163,402,"Apendiks","muted",true));
    } else if (step===1) {
      els.push(...lead(187,102,198,54,"Yatay kolon","a",true));
      els.push(...lead(326,207,356,190,"İnen kolon","a",true));
    } else {
      els.push(...lead(283,352,350,312,"Sigmoid kolon","a",true));
      els.push(...lead(222,368,340,365,"Rektum","a",true));
      els.push(C(218,411,6,{tone:"a",fill:"a"}),...lead(218,411,336,411,"Anüs","a",true));
    }
    return {els,readout:[active.readout]};
  },
});
