import { factorialMultiple, quotientValue } from "../primeLedger";
import { fmt, seg, txt, v, type El, type FigureDef } from "./figureKit";

const signed = (value: number) => String(value).replace("-","−");

export const quotientPrimeFigure: FigureDef = {
  caption: "Paydadaki 12’nin kuvveti k’yı değiştir. Asal tabanın kalan üssü eksi olursa o taban paydada kalır.",
  alt: "2, 3 ve 5 asal tabanları için pay üssü, payda üssü ve çıkarma sonucu yan yana. Sonuçta kalan pay ve payda sayıyla yazılır.",
  param: { label: "Paydadaki 12’nin kuvveti", min: 1, max: 5, step: 1, init: 2, plain: true },
  draw: power => {
    const { rows, numerator, denominator } = quotientValue(power);
    const xs = [0.66,2.25,4.07,5.87];
    const labels = ["Asal", "Pay üssü", "Payda üssü", "Kalan üs"];
    const els: El[] = labels.map((label,index) => txt(v(xs[index],2.55),label,"c",{small:true,bold:true}));
    rows.forEach(({ prime, numerator, denominator, exponent },index) => {
      const y = 1.62 - index * 0.9;
      [prime,numerator,denominator,exponent].forEach((value,i) => els.push(txt(v(xs[i],y),signed(value),"c",{bold:i===3,tone:i===3 && exponent<0 ? "warn" : "ink"})));
      els.push(seg(v(0.1,y-0.48),v(6.54,y-0.48),{tone:"muted",thin:true}));
    });
    els.push(txt(v(-0.22,2.99)," ","c"),txt(v(6.95,-1.18)," ","c"));
    return { els, readout: [
      rows.map(row => `${row.prime} için ${row.numerator} − ${row.denominator} = ${signed(row.exponent)}`).join(" · "),
      denominator===1 ? `Sonuç ${numerator}, bir tam sayı.` : `Sonuç ${numerator}/${denominator}, paydada asal çarpan kaldı.`,
    ] };
  },
};

export const factorialMultipleFigure: FigureDef = {
  caption: "n’yi değiştir ve ortak (n−1)! çarpanının iki satırdan aynı şekilde ayrıldığını izle. İleri ile iki sonucun EKOK’unu karşılaştır.",
  alt: "Birinci ve ikinci faktöriyel toplamı için ortak küçük faktöriyel, iki aralarında asal katsayı ve bunlardan kurulan EKOK. Her adım yeni bir işlem satırını gösterir.",
  param: { label: "Ortadaki faktöriyelin sayısı n", min: 5, max: 8, step: 1, init: 6, plain: true },
  steps: ["A ve B", "Ortak çarpan", "EKOK"],
  draw: (n,step) => {
    const result = factorialMultiple(n);
    const input = [`A = ${n}! + ${n-1}!`, `B = ${n+1}! − ${n}!`];
    const factor = [`A = ${result.left} · ${n-1}!`, `B = ${result.right} · ${n-1}!`];
    const rows = [input, factor, [`EKOK = ${result.left} · ${result.right} · ${n-1}!`, `${fmt(result.lcm,0)}`]][step];
    const els = rows.map((row,index) => txt(v(3.5,1.4-1.14*index),row,"c",{bold:true,tone:index===0 ? "b" : "c"}));
    els.push(txt(v(-0.1,1.95)," ","c"),txt(v(7.1,-0.44)," ","c"));
    return { els, readout: [
      `A = ${fmt(result.first,0)} ve B = ${fmt(result.second,0)}.`,
      ["Küçük faktöriyel iki sayıda da bulunur.",`Ortak çarpan ${n-1}! = ${fmt(result.common,0)}. Katsayılar ${result.left} ve ${result.right} aralarında asal.`,`En küçük ortak kat ${fmt(result.lcm,0)}.`][step],
    ] };
  },
};
