import { groupSizes, groupTarget, groupTokens, packagePlans, paintedRowExample, rowClues, rowLength, rowPositions } from "../constraintGroups";
import { ball, poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const box = (left: number, right: number, bottom: number, top: number, tone: Tone) =>
  poly([v(left, top), v(right, top), v(right, bottom), v(left, bottom)], { tone, fill: tone, thin: true });

export const packageChoiceFigure: FigureDef = {
  caption: "Bir üçlü kutu planı seç. İki ekibe aynı kutuları vermek için her büyüklüğün stok ihtiyacını ikiyle çarp.",
  alt: "Üstte tek ekibe ait üç kutu ve içlerindeki parça sayıları. Altta gereken toplam kutu sayısı stokla karşılaştırılır.",
  picks: packagePlans.map(({ parts, canRepeat }) => ({ label: parts.join(" + "), title: `${parts.join(" + ")} planı`, detail: [canRepeat ? "İki ekip için stok yeterli." : "İki ekip için en az bir kutu türü yetersiz."] })),
  draw: (_value, _step, pick = -1) => {
    const selection = pick < 0 ? 0 : pick;
    const { parts, amounts, canRepeat } = packagePlans[selection];
    const els: El[] = [];
    parts.forEach((amount, index) => {
      const x = index * 2.5;
      els.push(box(x, x + 2, 0.86, 2.26, "b"));
      for (let i = 0; i < amount; i++) els.push(ball(v(x + 0.36 + i * 0.4, 1.63), 0.13, "b"));
      els.push(txt(v(x + 1, 0.51), `${amount} parça`, "c", { small: true, bold: true }));
    });
    amounts.filter(({ count }) => count > 0).forEach(({ parts: value, stock, count }, index) => {
      const need = 2 * count;
      els.push(txt(v(0.08, -0.25 - 0.58 * index), `${value}’li kutu: ${need} gerekli · ${stock} var`, "e", { tone: need > stock ? "warn" : "ink", bold: need > stock }));
    });
    packagePlans.forEach(({ parts: option }, index) => els.push(txt(v(0.64 + index * 2.54, -2.18), option.join(" + "), "c", { small: true, bold: selection === index, pick: index })));
    els.push(txt(v(-0.31, 2.64), " ", "c"), txt(v(7.34, -2.59), " ", "c"));
    return { els, readout: [`Bir ekip: ${parts.join(" + ")} = 7 parça, 3 kapalı kutu.`, canRepeat ? "İki ekip için her türden yeterli kutu var." : "En az bir türün stok sayısı yetmiyor."] };
  },
};

export const equalGroupFigure: FigureDef = {
  caption: "Her adımda altı fişin olası bir bölüşümünü dene. Grup büyüklüğüne eşit zorunlu fişi ve hedef toplamı birlikte kontrol et.",
  alt: "Altı fiş için 1 ve 5, 2 ve 4, 3 ve 3 büyüklüklerinde iki grup. Uygun adımda fişlerin iki toplamı da 13 olur.",
  steps: groupSizes.map(({ sizes }) => `${sizes[0]} ve ${sizes[1]} fiş`),
  draw: (_value, step) => {
    const { sizes, reasoning } = groupSizes[step];
    const first = step === 1 ? [2, groupTarget - 2] : [sizes[0]];
    const second = step === 1 ? groupTokens.filter(token => !first.includes(token)) : [sizes[1]];
    const els: El[] = [];
    [first, second].forEach((group, row) => {
      const y = 1.2 - row * 1.55;
      const tone = step === 1 ? "b" : "warn";
      els.push(txt(v(-0.08, y), `${sizes[row]} fiş`, "e", { bold: true }));
      for (let index = 0; index < sizes[row]; index++) {
        const x = 1.88 + index * 1.12;
        els.push(box(x, x + 0.9, y - 0.31, y + 0.31, tone));
        els.push(txt(v(x + 0.46, y), index < group.length ? String(group[index]) : "?", "c", { bold: true }));
      }
    });
    els.push(txt(v(0.16, -1.26), `Her grubun hedef toplamı: ${groupTarget}`, "e", { small: true, bold: true }));
    els.push(txt(v(-0.44, 1.82), " ", "c"), txt(v(7.55, -1.67), " ", "c"));
    return { els, readout: [reasoning, step === 1 ? "2 + 11 = 13 ve 1 + 3 + 4 + 5 = 13." : "Bu grup büyüklükleriyle iki koşul birlikte sağlanmaz."] };
  },
};

export const paintedRowFigure: FigureDef = {
  caption: "C’nin hangi uçta olduğunu seç. İleri ile B ve A’nın geçebildiği yolları karşılaştır. Oklar çıkışa gidişi gösterir.",
  alt: "Yedi kutu yan yana. C bir uçtadır. Sonraki adımlarda B ve A’nın başlangıç kutuları ve dışarıya doğru yolları görünür. Yalnız rengi çıkarılan öğrenci kutuları renklendirilir.",
  steps: ["C’nin yeri", "B’nin yolu", "A’nın yolu"],
  picks: [
    { label: "C sağ uçta", title: "Sağ uçtan başla", detail: ["C sağdaki kutudan başlayıp sola gider."] },
    { label: "C sol uçta", title: "Sol uçtan başla", detail: ["C soldaki kutudan başlayıp sağa gider."] },
  ],
  draw: (_value, step, pick = -1) => {
    const right = pick !== 1;
    const positions = rowPositions(right);
    const known = positions.slice(2 - step);
    const els: El[] = [];
    for (let index = 1; index <= rowLength; index++) {
      const x = (index - 0.5) * 1.12;
      const person = known.find(entry => entry.position === index)?.person;
      const tone = !person || step === 0 ? "muted" : person === "C" ? "c" : "b";
      els.push(box(x - 0.47, x + 0.47, 0.61, 1.46, tone));
      els.push(txt(v(x, 1.84), String(index), "c", { small: true }));
      els.push(txt(v(x, 1.10), person && step > 0 ? `${person} · ${person === "C" ? "Y" : "M"}` : person ?? "?", "c", { small: true, bold: Boolean(person) }));
    }
    known.forEach(({ position, direction, person, seen }, index) => {
      const x = (position - 0.5) * 1.12;
      const y = -0.15 - index * 0.71;
      const end = direction === -1 ? -0.18 : 8.05;
      const tone = person === "C" ? "c" : "b";
      els.push(vec(v(x, y), v(end, y), { tone, thin: true }));
      els.push(txt(v((x + end) / 2, y + 0.23), `${person} · ${seen}`, "c", { small: true, bold: true }));
    });
    els.push(txt(v(1.35, -2.1), "Sağ uç", "c", { small: true, pick: 0, bold: right }));
    els.push(txt(v(6.61, -2.1), "Sol uç", "c", { small: true, pick: 1, bold: !right }));
    els.push(txt(v(-0.43, 2.19), " ", "c"), txt(v(8.35, -2.52), " ", "c"));
    const counts = rowClues.slice(2 - step).map(({ person, blue, green }) => `${person}: ${blue} mavi, ${green} yeşil`).join(" · ");
    const explanations = [
      `C ${right ? "sağdaki" : "soldaki"} kutudan başlayıp diğer uca gider. Geçtiği altı kutunun yalnız biri yeşil.`,
      `B, C’nin yolunun içinde kalsaydı iki yeşil göremezdi. ${right ? "Sağa" : "Sola"} giderek C’nin kutusundan geçer. C yeşil, B mavi.`,
      `A’nın yolu da iki yeşil içerdiği için C’nin kutusundan geçer. A’nın kendi kutusu yeşil olsaydı C iki yeşilden geçmiş olurdu. ${paintedRowExample.answer}`,
    ];
    return { els, readout: [counts, explanations[step]] };
  },
};
