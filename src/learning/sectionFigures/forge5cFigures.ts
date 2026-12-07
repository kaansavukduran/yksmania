import {
  add,
  circle,
  dim,
  fmt,
  poly,
  pt,
  right,
  seg,
  txt,
  v,
  vec,
  type El,
  type FigureDef,
  type Tone,
  type V,
} from "./figureKit";

/*
 * Forge F5c: AYT katı cisimler (kesit, iç içe yerleşim, kesik ve dönel
 * cisimler) ile türev uygulamaları. Üç boyutlu cisimler eğik görünümde
 * çizilir: daireler basık elips, arka yaylar kesikli. Eksen kesitleri gerçek
 * ölçekle çizilir; okumalar çizilen değerlerden hesaplanır.
 */

type T = Tone;
const ell = (c: V, r: number, q = 0.3, from = 0, to = 360, n = 48): V[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return v(c[0] + r * Math.cos(t), c[1] + r * q * Math.sin(t));
  });
const open = (ps: V[], tone: T = "ink", dash = false): El => ({ k: "poly", ps, open: true, tone, dash, bold: !dash });
/** Taban dairesi: ön yarı düz, arka yarı kesikli. */
const disc = (c: V, r: number, tone: T = "ink", q = 0.3): El[] => [open(ell(c, r, q, 180, 360), tone), open(ell(c, r, q, 0, 180), tone, true)];
const cylinder = (b: V, r: number, h: number, tone: T = "ink"): El[] => {
  const top = add(b, v(0, h));
  return [...disc(b, r, tone), open(ell(top, r, 0.3), tone), seg(add(b, v(-r, 0)), add(top, v(-r, 0)), { tone }), seg(add(b, v(r, 0)), add(top, v(r, 0)), { tone })];
};
const cone = (b: V, r: number, h: number, tone: T = "ink"): El[] => {
  const apex = add(b, v(0, h));
  return [...disc(b, r, tone), seg(add(b, v(-r, 0)), apex, { tone }), seg(add(b, v(r, 0)), apex, { tone })];
};
const frustum = (b: V, R: number, r: number, h: number, tone: T = "ink"): El[] => {
  const top = add(b, v(0, h));
  return [...disc(b, R, tone), open(ell(top, r, 0.3), tone), seg(add(b, v(-R, 0)), add(top, v(-r, 0)), { tone }), seg(add(b, v(R, 0)), add(top, v(r, 0)), { tone })];
};
const sphere = (c: V, r: number, tone: T = "ink"): El[] => [circle(c, r, { tone }), ...disc(c, r, tone)];
/** Eğik görünüm: x sağa, y yukarı, z derinliğe (sağ-yukarı kısaltılmış). */
const iso = (x: number, y: number, z: number): V => v(x + 0.45 * z, y + 0.32 * z);
/** Küpün 12 ayrıtı; arka-alt-sol köşeye (0, 0, 1) bağlı üç ayrıt görünmez, kesikli çizilir. */
const cubeEdges = (a: number, tone: T = "ink"): El[] => {
  const P = (c: readonly number[]) => iso(c[0] * a, c[1] * a, c[2] * a);
  const corners = [0, 1].flatMap((x) => [0, 1].flatMap((y) => [0, 1].map((z) => [x, y, z] as const)));
  const els: El[] = [];
  corners.forEach((p, i) =>
    corners.slice(i + 1).forEach((q) => {
      if (p.reduce((n, c, k) => n + Math.abs(c - q[k]), 0) !== 1) return;
      const hidden = [p, q].some((c) => c[0] === 0 && c[1] === 0 && c[2] === 1);
      els.push(seg(P(p), P(q), { tone, dash: hidden, thin: hidden }));
    }),
  );
  return els;
};

/* ---------- Konu 1: kesit ve yerleşim ---------- */
const kesit: Record<string, FigureDef> = {
  "AYT'de katı cisim: formül yetmez, kesit görmek gerekir": {
    caption: "Dönel cismi ekseninden geçen düzlemle kes: silindir dikdörtgen, koni ikizkenar üçgen, küre daire verir. Cismi seç, sağdaki eksen kesitine bak.",
    alt: "Solda eğik görünümde seçilen dönel cisim ve ekseni, sağda aynı ölçülerle eksen kesiti.",
    steps: ["Silindir", "Koni", "Küre"],
    draw: (_v, step) => {
      const r = 1.2, h = 2.4, X = 3.6;
      const solid = step === 0 ? cylinder(v(0, 0), r, h, "a") : step === 1 ? cone(v(0, 0), r, h, "a") : sphere(v(0, r), r, "a");
      const section =
        step === 0
          ? poly([v(X - r, 0), v(X + r, 0), v(X + r, h), v(X - r, h)], { tone: "b", fill: "b" })
          : step === 1
            ? poly([v(X - r, 0), v(X + r, 0), v(X, h)], { tone: "b", fill: "b" })
            : circle(v(X, r), r, { tone: "b", fill: "b" });
      return {
        els: [...solid, seg(v(0, -0.3), v(0, h + 0.3), { tone: "muted", dash: true }), section, seg(v(X, -0.3), v(X, h + 0.3), { tone: "muted", dash: true })],
        readout: [["Eksen kesiti: 2r × h dikdörtgen", "Eksen kesiti: tabanı 2r, eş kenarları ℓ olan ikizkenar üçgen", "Eksen kesiti: yarıçapı r olan büyük daire. Dairenin sınırı büyük çemberdir."][step] ?? ""],
      };
    },
  },
  "Küreyi düzlemle kes: kesit bir dairedir": {
    caption: "R = 10. Düzlemi merkeze yaklaştır ve kesit yarıçapını izle. d = 0 olduğunda iki merkez çakışır ve kesitin yarıçapı 10 olur.",
    alt: "Kürenin eksen kesitinde O kürenin, M kesitin merkezidir. Yatay kesitin yarıçapı r, OM uzunluğu d olarak gösterilir. Düzlem O’dan geçince M de O’ya gelir.",
    param: { label: "d", min: 0, max: 9, step: 1, init: 6, unit: "" },
    draw: (d) => {
      const s = 0.3;
      const R = 10 * s;
      const O = v(0, 0);
      const r = Math.sqrt(100 - d * d);
      const C = v(0, d * s);
      const E = v(r * s, d * s);
      return {
        els: [
          circle(O, R, { tone: "ink" }),
          seg(v(-r * s, d * s), E, { tone: "a", bold: true }),
          seg(O, C, { tone: "c" }),
          seg(O, E, { tone: "b" }),
          ...(d > 0 ? [right(C, O, E)] : []),
          pt(O, d === 0 ? "O = M" : "O", "sw"),
          ...(d > 0 ? [pt(C, "M", "nw")] : []),
          txt(v((r * s) / 2, d * s), `r = ${fmt(r, 2)}`, "n", { small: true, tone: "a" }),
          ...(d > 0 ? [txt(v(-0.55, (d * s) / 2), `d = ${d}`, "w", { small: true, tone: "c" })] : []),
          txt(v((r * s) / 2, (d * s) / 2), "R = 10", "se", { small: true, tone: "b" }),
        ],
        readout: [`OM = ${d}`, `r² = 10² − ${d}² = ${100 - d * d}`, `Kesit alanı π·${100 - d * d} = ${100 - d * d}π`],
      };
    },
  },
  "Aynı uzaklık aynı kesit verir": {
    caption: "Merkezin iki yanında, merkeze eşit uzaklıktaki iki kesit eş dairelerdir. d = R/2 iken kesit alanı büyük dairenin dörtte üçüdür.",
    alt: "Kürenin eksen kesiti: merkezin üstünde ve altında eşit uzaklıkta iki yatay kesit doğrusu, ikisinin uzunluğu aynı.",
    draw: () => {
      const R = 3;
      const d = 1.5;
      const r = Math.sqrt(R * R - d * d);
      return {
        els: [
          circle(v(0, 0), R, { tone: "ink" }),
          seg(v(-r, d), v(r, d), { tone: "a", bold: true }),
          seg(v(-r, -d), v(r, -d), { tone: "a", bold: true }),
          seg(v(-R, 0), v(R, 0), { tone: "muted", dash: true }),
          pt(v(0, 0), "O", "sw"),
          dim(v(0, 0), v(0, d), "R/2", -1, "c"),
          dim(v(0, 0), v(0, -d), "R/2", -1, "c"),
        ],
        readout: ["İki kesit alanı da π(R² − R²/4) = 3πR²/4.", "Yarı alan için d = R/√2 gerekir."],
      };
    },
  },
  "Küpün üç küresi: yüzlere, ayrıtlara ve köşelere değen": {
    caption: "Küpün merkezinden bir yüze, bir ayrıta ve bir köşeye uzaklıklar sırasıyla a/2, a√2/2, a√3/2. Seç: hangi küreyi görmek istiyorsun?",
    alt: "Eğik görünümde küp, merkezi O ve O'dan bir yüzün merkezine, bir ayrıtın orta noktasına ve bir köşeye çizilen üç doğru parçası.",
    steps: ["Yüzlere değen", "Ayrıtlara değen", "Köşelere değen"],
    draw: (_v, step) => {
      const a = 3;
      const O = iso(a / 2, a / 2, a / 2);
      const targets = [iso(a / 2, a / 2, 0), iso(a / 2, 0, 0), iso(0, 0, 0)];
      const labels = ["a/2", "a√2/2", "a√3/2"];
      const T0 = targets[step] ?? targets[0];
      return {
        els: [
          ...cubeEdges(a),
          circle(O, [1.5, 1.5 * Math.SQRT2, 1.5 * Math.sqrt(3)][step] ?? 1.5, { tone: "a" }),
          seg(O, T0, { tone: "b", bold: true }),
          pt(O, "O", "ne"),
          pt(T0, undefined, "s", "b"),
          txt(add(O, v(0.15, -0.6)), labels[step] ?? labels[0], "e", { small: true, tone: "b" }),
        ],
        readout: [["İç teğet küre: r = a/2", "Ayrıtlara teğet küre: r = a√2/2", "Çevrel küre: R = a√3/2 (cisim köşegeninin yarısı)"][step] ?? "", "Yarıçap oranı 1 : √2 : √3"],
      };
    },
  },
  "Silindir ile küre: eksen kesitinde dikdörtgen ve çember": {
    caption: "r = 3. Yüksekliği değiştir: eksen kesitindeki dikdörtgenin köşegeni çevrel kürenin çapıdır.",
    alt: "Silindirin eksen kesiti olan dikdörtgen, merkezi dikdörtgenin merkezinde olan ve dört köşeden geçen çember, merkezden köşeye yarıçap.",
    param: { label: "h", min: 2, max: 10, step: 2, init: 8, unit: "" },
    draw: (h) => {
      const s = 0.35;
      const R = Math.sqrt(9 + (h / 2) ** 2);
      const A = v(-3 * s, -(h / 2) * s), B = v(3 * s, -(h / 2) * s), C = v(3 * s, (h / 2) * s), D = v(-3 * s, (h / 2) * s);
      return {
        els: [
          poly([A, B, C, D], { tone: "a" }),
          circle(v(0, 0), R * s, { tone: "ink" }),
          seg(v(0, 0), C, { tone: "b", bold: true }),
          seg(v(0, 0), v(3 * s, 0), { tone: "muted", dash: true }),
          pt(v(0, 0), "O", "w"),
          dim(B, C, `h = ${h}`, v(0, 0), "c"),
          txt(v(1.5 * s, 0), "r = 3", "s", { small: true, tone: "muted" }),
        ],
        readout: [`R² = 3² + ${h / 2}² = ${9 + (h / 2) ** 2}`, `R = ${Number.isInteger(R) ? R : fmt(R, 2)}`],
      };
    },
  },
  "Koninin iç teğet küresi: üçgenin iç teğet çemberi": {
    caption: "r = 5, h = 12. Eksen kesitinde küre bir daire verir. Dairenin sınırı, ikizkenar üçgenin iç teğet çemberidir. Yarıçap ρ, üçgenin alanının yarı çevresine bölümüdür.",
    alt: "Tabanı 10, yüksekliği 12 olan ikizkenar üçgen; tabana ve iki yan kenara değen iç teğet çember, merkezden tabana yarıçap.",
    draw: () => {
      const s = 0.3;
      const rho = 10 / 3;
      return {
        els: [
          poly([v(-5 * s, 0), v(5 * s, 0), v(0, 12 * s)], { tone: "a" }),
          circle(v(0, rho * s), rho * s, { tone: "b", bold: true }),
          seg(v(0, 0), v(0, 12 * s), { tone: "muted", dash: true }),
          seg(v(0, rho * s), v(0, 0), { tone: "c", bold: true }),
          dim(v(5 * s, 0), v(0, 12 * s), "ℓ = 13", 1, "ink"),
          txt(v(2.5 * s, 0), "5", "s", { small: true }),
          txt(v(0.1, (rho * s) / 2), "ρ", "e", { small: true, tone: "c" }),
        ],
        readout: ["Alan = 10·12/2 = 60, yarı çevre = 18", "ρ = 60/18 = 10/3"],
      };
    },
  },
  "Koninin çevrel küresi: tepe ve taban çemberi aynı kürede": {
    caption: "r = 6. Yüksekliği değiştir: kürenin merkezi eksen üzerinde, tepeden R uzaklıkta. h < r olduğunda merkez taban düzleminin altına iner.",
    alt: "Koninin eksen kesiti ikizkenar üçgen ve üç köşesinden geçen çember; merkezden tepeye ve taban ucuna iki yarıçap, merkezden taban merkezine h − R.",
    param: { label: "h", min: 4, max: 12, step: 1, init: 8, unit: "" },
    draw: (h) => {
      const s = 0.25;
      const R = (36 + h * h) / (2 * h);
      const O = v(0, (h - R) * s);
      return {
        els: [
          poly([v(-6 * s, 0), v(6 * s, 0), v(0, h * s)], { tone: "a" }),
          circle(O, R * s, { tone: "ink" }),
          seg(O, v(6 * s, 0), { tone: "b" }),
          seg(O, v(0, h * s), { tone: "b" }),
          seg(v(0, 0), O, { tone: "c", bold: true }),
          pt(O, "M", "w"),
          txt(v(3 * s, 0), "r = 6", "s", { small: true }),
        ],
        readout: [`(h − R)² + 6² = R²  ⇒  R = (36 + ${h * h})/${2 * h} = ${fmt(R, 3)}`, `Merkez taban düzleminden ${fmt(h - R, 3)} birim ${h - R >= 0 ? "yukarıda" : "aşağıda"}`],
      };
    },
  },
  "Küre içine koni: hangi tarafta kesildiğine dikkat": {
    caption: "R = 5, taban düzlemi merkezden 3 uzakta. Adımları değiştir: taban merkezin öbür yanındaysa yükseklik 8, aynı yanındaysa 2 olur.",
    alt: "Kürenin eksen kesiti çember; merkezden 3 birim uzaklıkta taban kesiti ve tepesi küre üzerinde olan koni üçgeni.",
    steps: ["Taban öbür yanda", "Taban aynı yanda"],
    draw: (_v, step) => {
      const s = 0.4;
      const y = step === 0 ? -3 : 3;
      const h = step === 0 ? 8 : 2;
      return {
        els: [
          circle(v(0, 0), 5 * s, { tone: "ink" }),
          poly([v(-4 * s, y * s), v(4 * s, y * s), v(0, 5 * s)], { tone: "a" }),
          seg(v(0, 0), v(4 * s, y * s), { tone: "b" }),
          pt(v(0, 0), "O", "w"),
          txt(v(2 * s, y * s), "r = 4", step === 0 ? "s" : "n", { small: true }),
        ],
        readout: [`Yükseklik ${h}, hacim π·16·${h}/3 = ${(16 * h) % 3 === 0 ? `${(16 * h) / 3}π` : `${16 * h}π/3`}`],
      };
    },
  },
  "Küpten köşe kesmek: dik üç yüzlü piramit": {
    caption: "Bir köşede birleşen üç ayrıtın uçlarından geçen düzlem, kenarları yüz köşegeni olan eşkenar üçgen keser. Kesilen piramidin hacmi a³/6.",
    alt: "Eğik görünümde küp; bir köşeye komşu üç köşe birleştirilerek çizilmiş, içi boyalı eşkenar kesit üçgeni.",
    draw: () => {
      const a = 3;
      const A = iso(a, 0, 0), B = iso(0, a, 0), C = iso(0, 0, a);
      return {
        els: [
          ...cubeEdges(a),
          poly([A, B, C], { tone: "a", fill: "a" }),
          pt(iso(0, 0, 0), "K", "sw"),
          txt(iso(a / 2, a / 2, 0), "a√2", "ne", { small: true, tone: "a" }),
        ],
        readout: ["Kesilen parça: (a²/2)·a/3 = a³/6", "Kesit alanı (√3/4)·(a√2)² = (√3/2)a²"],
      };
    },
  },
};

/* ---------- Konu 2: kesik, dönel, birleşik ---------- */
const donel: Record<string, FigureDef> = {
  "Kesik koni: büyük koniden küçüğü çıkar": {
    caption: "R = 6, h = 4. Üst yarıçapı değiştir: büyük koniyi tamamla, tepedeki küçük koniyi çıkar.",
    alt: "Eğik görünümde kesik koni ve üstünde kesikli çizilmiş, kesik koniyi tamamlayan küçük koni.",
    param: { label: "r", min: 1, max: 5, step: 1, init: 3, unit: "" },
    draw: (r) => {
      const s = 0.3;
      const H = (4 * 6) / (6 - r);
      const vol = (4 * (36 + 6 * r + r * r)) / 3;
      return {
        els: [
          ...frustum(v(0, 0), 6 * s, r * s, 4 * s, "a"),
          seg(v(-r * s, 4 * s), v(0, H * s), { tone: "muted", dash: true }),
          seg(v(r * s, 4 * s), v(0, H * s), { tone: "muted", dash: true }),
          txt(v(3 * s, 0), "R = 6", "s", { small: true }),
          txt(v(6 * s + 0.2, 2 * s), "h = 4", "e", { small: true }),
        ],
        readout: [`Büyük koni yüksekliği ${fmt(H, 2)}`, `V = π·4·(36 + ${6 * r} + ${r * r})/3 = ${fmt(vol, 2)}π`],
      };
    },
  },
  "Kesik koninin ana doğrusu ve yanal alanı": {
    caption: "Eksen kesiti ikizkenar yamuktur. Üst tabanın ucundan inen dikme, kenarları h ve R − r olan dik üçgen kurar; hipotenüs ana doğrudur.",
    alt: "Alt tabanı 14, üst tabanı 8, yüksekliği 4 olan ikizkenar yamuk; sağ tarafta dikme ile ayrılan, kenarları 4 ve 3, hipotenüsü 5 olan dik üçgen.",
    draw: () => {
      const s = 0.3;
      const A = v(-7 * s, 0), B = v(7 * s, 0), C = v(4 * s, 4 * s), D = v(-4 * s, 4 * s), F = v(4 * s, 0);
      return {
        els: [
          poly([A, B, C, D], { tone: "a" }),
          seg(C, F, { tone: "c", dash: true }),
          right(F, B, C),
          dim(F, B, "R − r = 3", -1, "b"),
          dim(C, F, "h = 4", -1, "c"),
          dim(B, C, "ℓ = 5", 1, "ink"),
        ],
        readout: ["ℓ² = 4² + 3² = 25", "Yanal alan π(7 + 4)·5 = 55π"],
      };
    },
  },
  "Dik üçgeni hipotenüs etrafında döndür: iki koni": {
    caption: "3–4–5 üçgeni hipotenüs etrafında dönerken dik köşe bir çember çizer. Ortak taban yarıçapı hipotenüse ait yüksekliktir: 12/5.",
    alt: "Yatay hipotenüs ekseni, üstünde dik üçgen, altında aynasında kesikli üçgen; dik köşeden eksene inen yükseklik ve dönme ile oluşan iki koninin ortak tabanı.",
    draw: () => {
      const s = 0.7;
      const A = v(0, 0), B = v(5 * s, 0), C = v((9 / 5) * s, (12 / 5) * s), C2 = v((9 / 5) * s, -(12 / 5) * s);
      return {
        els: [
          vec(v(-0.4, 0), v(5 * s + 0.4, 0), { tone: "muted" }),
          poly([A, B, C], { tone: "a", fill: "a" }),
          poly([A, B, C2], { tone: "a", dash: true }),
          seg(C, C2, { tone: "b", bold: true }),
          right(C, A, B),
          dim(A, C, "3", -1),
          dim(C, B, "4", -1),
          txt(v((9 / 5) * s + 0.1, (6 / 5) * s), "r = 12/5", "e", { small: true, tone: "b" }),
          txt(v(5 * s + 0.4, 0), "eksen", "e", { small: true, tone: "muted" }),
        ],
        readout: ["V = π·(12/5)²·5/3 = 48π/5", "Yüzey π·(12/5)·(3 + 4) = 84π/5"],
      };
    },
  },
  "Dikdörtgeni dışındaki eksen etrafında döndür: boru": {
    caption: "Dikdörtgen 2 × 5. Eksene uzaklığı değiştir: eksen dikdörtgene değmiyorsa ortası boş bir boru oluşur, V = πh(R² − r²).",
    alt: "Düşey dönme ekseni, sağında uzaklığı değişen 2 birim genişlikte, 5 birim yükseklikte dikdörtgen ve eksenin solunda aynası.",
    param: { label: "uzaklık", min: 0, max: 3, step: 1, init: 1, unit: "" },
    draw: (d) => {
      const s = 0.5;
      const r = d, R = d + 2;
      const rect = (x0: number, x1: number, dash = false): El => poly([v(x0 * s, 0), v(x1 * s, 0), v(x1 * s, 5 * s), v(x0 * s, 5 * s)], { tone: "a", fill: dash ? undefined : "a", dash });
      return {
        els: [
          vec(v(0, -0.4), v(0, 5 * s + 0.5), { tone: "muted" }),
          rect(r, R),
          rect(-R, -r, true),
          dim(v(0, 0), v(r * s, 0), `r = ${r}`, -1, "c"),
          dim(v(0, 5 * s), v(R * s, 5 * s), `R = ${R}`, 1, "b"),
        ],
        readout: [`V = π·5·(${R * R} − ${r * r}) = ${5 * (R * R - r * r)}π`],
      };
    },
  },
  "Dik yamuk hangi kenar etrafında döndü?": {
    caption: "Aynı dik yamuk (tabanlar 2 ve 5, dik kenar 3). Ekseni seç: dik kenar etrafında kesik koni, uzun taban etrafında silindir + koni, kısa taban etrafında silindir − koni.",
    alt: "Dik yamuk ve seçilen dönme ekseni kalın çizgiyle; eksenin öbür yanında yamuğun aynası kesikli.",
    steps: ["Dik kenar", "Uzun taban", "Kısa taban"],
    draw: (_v, step) => {
      const s = 0.45;
      const P = [v(0, 0), v(5 * s, 0), v(2 * s, 3 * s), v(0, 3 * s)];
      const mirror = step === 0 ? P.map(([x, y]) => v(-x, y)) : step === 1 ? P.map(([x, y]) => v(x, -y)) : P.map(([x, y]) => v(x, 6 * s - y));
      const axis = step === 0 ? seg(v(0, -0.3), v(0, 3 * s + 0.3), { tone: "warn", bold: true }) : step === 1 ? seg(v(-0.3, 0), v(5 * s + 0.3, 0), { tone: "warn", bold: true }) : seg(v(-0.3, 3 * s), v(5 * s + 0.3, 3 * s), { tone: "warn", bold: true });
      return {
        els: [poly(P, { tone: "a", fill: "a" }), poly(mirror, { tone: "a", dash: true }), axis, txt(v(1 * s, 3 * s), "2", "n", { small: true }), txt(v(2.5 * s, 0), "5", "s", { small: true }), txt(v(0, 1.5 * s), "3", "w", { small: true })],
        readout: [["Kesik koni: π·3·(25 + 10 + 4)/3 = 39π", "Silindir 18π + koni 9π = 27π", "Silindir 45π − koni 9π = 36π"][step] ?? ""],
      };
    },
  },
  "Birleşik cisim: hacim toplanır, ortak yüz alana girmez": {
    caption: "Koni (r = 3, h = 4) ile yarım küre (r = 3) ortak tabandan yapışık. Ortak taban dairesi içte kalır; dış yüzey yalnız iki eğri yüzeydir.",
    alt: "Aşağı bakan koni ve üstüne yapışık yarım küre; ortadaki ortak taban dairesi kesikli elips.",
    draw: () => {
      const s = 0.5;
      const top = Array.from({ length: 49 }, (_, i) => v(3 * s * Math.cos((Math.PI * i) / 48), 3 * s * Math.sin((Math.PI * i) / 48)));
      return {
        els: [
          open(top, "b"),
          open(ell(v(0, 0), 3 * s, 0.3, 0, 360), "muted", true),
          seg(v(-3 * s, 0), v(0, -4 * s), { tone: "a" }),
          seg(v(3 * s, 0), v(0, -4 * s), { tone: "a" }),
          txt(v(1.5 * s, 0), "r = 3", "s", { small: true }),
          txt(v(0.2, -2 * s), "h = 4", "e", { small: true, tone: "a" }),
        ],
        readout: ["Hacim 12π + 18π = 30π", "Dış yüzey 15π + 18π = 33π (ortak 9π sayılmaz)"],
      };
    },
  },
  "Ters koni kapta sıvı: hacim oranı yükseklik oranının küpü": {
    caption: "Yüksekliği 12, hacmi 216 olan ters koni kap. Su yüksekliğini değiştir: su da bir konidir ve hacmi (h/12)³ ile ölçeklenir.",
    alt: "Tepesi aşağıda koni biçimli kap, içinde yüksekliği değişen su konisi boyalı.",
    param: { label: "su yüksekliği", min: 2, max: 12, step: 2, init: 8, unit: "" },
    draw: (w) => {
      const s = 0.3;
      const R = 5;
      const rw = (R * w) / 12;
      return {
        els: [
          poly([v(-rw * s, w * s), v(rw * s, w * s), v(0, 0)], { tone: "b", fill: "b" }),
          seg(v(-R * s, 12 * s), v(0, 0), { tone: "ink" }),
          seg(v(R * s, 12 * s), v(0, 0), { tone: "ink" }),
          open(ell(v(0, 12 * s), R * s, 0.3), "ink"),
          dim(v(0, 0), v(0, w * s), `${w}`, -1, "b"),
        ],
        readout: [`k = ${w}/12, k³ = ${fmt((w / 12) ** 3, 4)}`, `Su hacmi 216·k³ = ${fmt(216 * (w / 12) ** 3, 2)}`],
      };
    },
  },
  "Daire parçalarını döndürmek": {
    caption: "Çeyrek daire bir sınır yarıçapı etrafında dönünce yarım küre, yarım daire çapı etrafında dönünce küre oluşur.",
    alt: "Solda düşey eksenin sağında çeyrek daire ve dönme sonucu yarım küre; sağda yatay çap üzerinde yarım daire ve küre.",
    steps: ["Çeyrek daire", "Yarım daire"],
    draw: (_v, step) => {
      const r = 2;
      if (step === 0) {
        const arc = Array.from({ length: 25 }, (_, i) => v(r * Math.cos((Math.PI / 2) * (i / 24)), r * Math.sin((Math.PI / 2) * (i / 24))));
        return {
          els: [poly([v(0, 0), ...arc], { tone: "a", fill: "a" }), open(arc.map(([x, y]) => v(-x, y)), "a", true), ...disc(v(0, 0), r, "muted"), vec(v(0, -0.4), v(0, r + 0.6), { tone: "warn" })],
          readout: ["Yarım küre: V = 2πr³/3, toplam alan 3πr²"],
        };
      }
      const arc = Array.from({ length: 49 }, (_, i) => v(r * Math.cos((Math.PI * i) / 48), r * Math.sin((Math.PI * i) / 48)));
      return {
        els: [poly(arc, { tone: "a", fill: "a" }), ...sphere(v(0, 0), r, "muted"), vec(v(-r - 0.5, 0), v(r + 0.6, 0), { tone: "warn" })],
        readout: ["Küre: V = 4πr³/3, alan 4πr²"],
      };
    },
  },
};

/* ---------- Konu 3: türev uygulamaları ---------- */
const S = 0.12;
const axes = (x0: number, x1: number, y0: number, y1: number): El[] => [vec(v(x0, 0), v(x1, 0), { tone: "ink" }), vec(v(0, y0), v(0, y1), { tone: "ink" }), txt(v(x1, 0), "x", "e", { small: true }), txt(v(0, y1), "y", "n", { small: true })];
const curve = (f: (x: number) => number, a: number, b: number, sy = S, tone: T = "b"): El => poly(Array.from({ length: 161 }, (_, i) => { const x = a + ((b - a) * i) / 160; return v(x, f(x) * sy); }), { tone, open: true, bold: true, smooth: true });
const cubic = (x: number) => x ** 3 - 3 * x ** 2 - 9 * x + 2;
const turev: Record<string, FigureDef> = {
  "Türevin işareti grafiğin yönünü söyler": {
    caption: "f(x) = x³ − 3x² − 9x + 2. Noktayı kaydır: teğet yukarı eğimliyse f′ > 0 ve f artıyor, aşağı eğimliyse f′ < 0 ve f azalıyor.",
    alt: "Kübik eğri, üzerinde kayan nokta ve o noktadaki kısa teğet doğru parçası.",
    param: { label: "x", min: -2.5, max: 5, step: 0.5, init: 0 },
    draw: (x) => {
      const m = 3 * x * x - 6 * x - 9;
      const P = v(x, cubic(x) * S);
      const d = 0.6 / Math.hypot(1, m * S);
      return {
        els: [...axes(-3, 5.5, -3.6, 1.6), curve(cubic, -2.6, 5.1), seg(v(x - d, (cubic(x) - m * d) * S), v(x + d, (cubic(x) + m * d) * S), { tone: m > 0 ? "c" : m < 0 ? "warn" : "a", bold: true }), pt(P, undefined, "n", "a")],
        readout: [`f′(${fmt(x, 1)}) = ${fmt(m, 2)}: ${m > 0 ? "f artıyor" : m < 0 ? "f azalıyor" : "yatay teğet (kritik nokta)"}`],
      };
    },
  },
  "Birinci türev testi: işaret değişimi ekstremum verir": {
    caption: "Aynı eğride x = −1'de türev + işaretinden − işaretine geçer (yerel maksimum 7), x = 3'te − işaretinden + işaretine geçer (yerel minimum −25).",
    alt: "Kübik eğri; x = −1'de tepe noktası, x = 3'te çukur noktası işaretli, altlarında türevin işaret şeridi.",
    draw: () => ({
      els: [
        ...axes(-3, 5.5, -3.6, 1.6),
        curve(cubic, -2.6, 5.1),
        pt(v(-1, 7 * S), "yerel maks. 7", "n", "c"),
        pt(v(3, -25 * S), "yerel min. −25", "s", "warn"),
        seg(v(-1, 0), v(-1, 7 * S), { tone: "muted", dash: true, thin: true }),
        seg(v(3, 0), v(3, -25 * S), { tone: "muted", dash: true, thin: true }),
        txt(v(-2, 0.25), "+", "c", { tone: "c", bold: true }),
        txt(v(1, 0.25), "−", "c", { tone: "warn", bold: true }),
        txt(v(4.3, 0.25), "+", "c", { tone: "c", bold: true }),
      ],
      readout: ["f′(x) = 3(x + 1)(x − 3)", "+ → − yerel maksimum, − → + yerel minimum"],
    }),
  },
  "İşaret değişmezse ekstremum yoktur": {
    caption: "Seç: x³ eğrisinde türev 0'da sıfır ama iki yanda pozitif, ekstremum yok. x³ − 3x eğrisinde türev ±1'de işaret değiştirir.",
    alt: "Seçilen eğri: x³ ya da x³ − 3x; yatay teğetli noktalar işaretli.",
    steps: ["x³", "x³ − 3x"],
    draw: (_v, step) => {
      const f = step === 0 ? (x: number) => x ** 3 : (x: number) => x ** 3 - 3 * x;
      const sy = 0.5;
      const marks = step === 0 ? [v(0, 0)] : [v(-1, 2 * sy), v(1, -2 * sy)];
      return {
        els: [...axes(-2.3, 2.5, -2.2, 2.2), curve(f, -2, 2, sy * (step === 0 ? 0.5 : 1)), ...marks.map((p) => pt(p, undefined, "n", step === 0 ? "warn" : "c"))],
        readout: [step === 0 ? "f′(x) = 3x² ≥ 0: x = 0'da işaret değişmez, ekstremum yok." : "f′(x) = 3(x − 1)(x + 1): x = −1'de maksimum, x = 1'de minimum."],
      };
    },
  },
  "Kapalı aralıkta mutlak ekstremum: adayları karşılaştır": {
    caption: "f(x) = 2x³ − 9x² + 12x, [0, 3]. Aralığın sağ ucunu değiştir: uç nokta yerel maksimumdan yüksek olabilir.",
    alt: "Kübik eğrinin seçilen kapalı aralıktaki parçası; kritik noktalar x = 1 ve x = 2 ile uç noktalar işaretli.",
    param: { label: "sağ uç b", min: 2, max: 3, step: 0.25, init: 3 },
    draw: (b) => {
      const g = (x: number) => 2 * x ** 3 - 9 * x ** 2 + 12 * x;
      const sy = 0.25;
      const cands = [0, 1, 2, b].filter((x, i, arr) => x <= b && arr.indexOf(x) === i);
      const vals = cands.map(g);
      const max = Math.max(...vals), min = Math.min(...vals);
      return {
        els: [...axes(-0.3, 3.4, -0.3, 2.6), curve(g, 0, b, sy), ...cands.map((x) => pt(v(x, g(x) * sy), fmt(g(x), 2), "n", g(x) === max ? "c" : g(x) === min ? "warn" : "a"))],
        readout: [`Adaylar: ${cands.map((x) => `f(${fmt(x, 2)}) = ${fmt(g(x), 3)}`).join(", ")}`, `Mutlak maksimum ${fmt(max, 3)}, mutlak minimum ${fmt(min, 3)}`],
      };
    },
  },
  "Parametreli fonksiyon her yerde artan olsun": {
    caption: "f′(x) = 3x² + 2ax + 3 parabolü. a'yı değiştir: parabol x eksenini kesmiyor ya da yalnız değiyorsa f her yerde artandır (−3 ≤ a ≤ 3).",
    alt: "Yukarı açık türev parabolü ve x ekseni; a değiştikçe parabol eksene değiyor ya da ekseni kesiyor.",
    param: { label: "a", min: -5, max: 5, step: 1, init: 2 },
    draw: (a) => {
      const fp = (x: number) => 3 * x * x + 2 * a * x + 3;
      const sy = 0.2;
      const disc2 = 4 * a * a - 36;
      return {
        els: [...axes(-3.2, 3.2, -1.2, 3.4), curve(fp, -2.6, 2.6, sy, disc2 <= 0 ? "c" : "warn")],
        readout: [`Δ = 4·${a}² − 36 = ${disc2}`, disc2 <= 0 ? "f′ ≥ 0: f her yerde artan." : "f′ bir aralıkta negatif: f orada azalır."],
      };
    },
  },
  "Optimizasyon: değişkeni seç, kısıtı kullan": {
    caption: "40 m çit, bir kenar duvar. x'i değiştir: alan A(x) = x(40 − 2x) en büyük değerini x = 10'da alır.",
    alt: "Üstte duvar, altında dikdörtgen bahçe; duvara dik kenarlar x, paralel kenar 40 − 2x; yanında alan değeri.",
    param: { label: "x", min: 2, max: 18, step: 1, init: 6, unit: " m" },
    draw: (x) => {
      const s = 0.12;
      const y = 40 - 2 * x;
      return {
        els: [
          seg(v(-0.4, 0), v(y * s + 0.4, 0), { tone: "muted", bold: true }),
          txt(v((y * s) / 2, 0), "duvar", "n", { small: true, tone: "muted" }),
          poly([v(0, 0), v(0, -x * s), v(y * s, -x * s), v(y * s, 0)], { tone: "a", open: true, bold: true }),
          dim(v(0, 0), v(0, -x * s), `x = ${x}`, -1, "c"),
          dim(v(0, -x * s), v(y * s, -x * s), `${y}`, -1, "b"),
        ],
        readout: [`A = ${x}·${y} = ${x * y} m²`, "A′(x) = 40 − 4x = 0 ⇒ x = 10, en büyük alan 200 m²"],
      };
    },
  },
  "Kutu, silindir ve uzaklık problemleri": {
    caption: "12 × 12 karton. Kesilen karenin kenarını değiştir: hacim V(x) = x(12 − 2x)² önce artar, x = 2'de en büyük olur, sonra azalır.",
    alt: "Kare karton, köşelerinden kesilen x kenarlı dört kare boyalı; ortadaki taban karesi kesikli.",
    param: { label: "x", min: 0.5, max: 5, step: 0.5, init: 2, unit: " cm" },
    draw: (x) => {
      const s = 0.3;
      const L = 12 * s;
      const c = x * s;
      const sq = (x0: number, y0: number): El => poly([v(x0, y0), v(x0 + c, y0), v(x0 + c, y0 + c), v(x0, y0 + c)], { tone: "warn", fill: "warn" });
      return {
        els: [
          poly([v(0, 0), v(L, 0), v(L, L), v(0, L)], { tone: "ink" }),
          sq(0, 0), sq(L - c, 0), sq(0, L - c), sq(L - c, L - c),
          poly([v(c, c), v(L - c, c), v(L - c, L - c), v(c, L - c)], { tone: "a", dash: true }),
          dim(v(0, 0), v(c, 0), `x`, -1, "warn"),
        ],
        readout: [`V = ${fmt(x, 1)}·${fmt(12 - 2 * x, 1)}² = ${fmt(x * (12 - 2 * x) ** 2, 2)} cm³`, "V′ = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2, V = 128"],
      };
    },
  },
};

export const forge5cFigures: Record<string, Record<string, FigureDef>> = {
  "ayt-geo-kati-kesit-yerlesim-f5c": kesit,
  "ayt-geo-kesik-donel-birlesik-f5c": donel,
  "ayt-mat-turev-uygulamalari-f5c": turev,
};
