import { dim, poly, pt, right, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const projectionHeightsTitle = "Verilen kenardan yüksekliğe iki yol";

const projectionCase = {
  p: 1, q: 8, hypotenuse: 9, height: "2√2", firstLeg: "3", secondLeg: "6√2",
  steps: [
    "Hipotenüsün tamamı BC = 1 + 8 = 9 birim. 1 ve 8, dik kenarların izdüşümleridir.",
    "Yüksekliğin karesi iki parçanın çarpımıdır. AH² = 1 · 8 = 8, AH = 2√2 birim.",
    "AB² = 9 · 1 = 9, AC² = 9 · 8 = 72. Dik kenarlar 3 ve 6√2 birim. Kontrol: 9 + 72 = 81 = 9².",
  ],
};

const legsCase = {
  p: 64 / 17, q: 225 / 17, hypotenuse: 17, height: "120/17", firstLeg: "8", secondLeg: "15",
  steps: [
    "Dik kenarlar AB = 8, AC = 15 birim. Önce BC’yi bulmak için 8² ile 15²’yi topla.",
    "BC = √(64 + 225) = 17 birim. Alanı önce dik kenarlardan bul: 8 · 15 / 2 = 60 birim².",
    "Tabanı BC seçince alan 17 · AH / 2. 17 · AH / 2 = 60 eşitliğinden AH = 120/17 birim.",
  ],
};

export const projectionHeightsFigure: FigureDef = {
  caption: "Verilen uzunlukları seç. İki durumda da yükseklik A’dan hipotenüse inen dikmedir.",
  alt: "A’da dik açılı üçgende taban BC hipotenüstür. A’dan inen dikme BC’yi H’de iki parçaya ayırır. Düğmeler hangi uzunlukların verildiğini değiştirir.",
  picks: [
    { label: "İzdüşümler 1 ve 8", title: "Verilen parçalar", detail: ["BH = 1 ve HC = 8 birim."] },
    { label: "Dik kenarlar 8 ve 15", title: "Verilen dik kenarlar", detail: ["AB = 8 ve AC = 15 birim."] },
  ],
  steps: ["Verilenleri tanı", "İlk uzunluğu hesapla", "Kalan uzunlukları denetle"],
  draw: (_value, step, pick) => {
    const fromLegs = pick === 1;
    const current = fromLegs ? legsCase : projectionCase;
    const { p, q, hypotenuse, height, firstLeg, secondLeg } = current;
    const B = v(0, 0), C = v(hypotenuse, 0), H = v(p, 0), A = v(p, Math.sqrt(p * q));
    const methodLabelHeight = A[1] + hypotenuse * 0.18;
    const showLegs = fromLegs || step === 2;
    const showHeight = step >= (fromLegs ? 2 : 1);
    return {
      els: [
        txt(v(hypotenuse / 4, methodLabelHeight), "İzdüşüm", "c", { pick: 0 }),
        txt(v(hypotenuse * 3 / 4, methodLabelHeight), "Alan", "c", { pick: 1 }),
        poly([B, H, A], { fill: "b" }), poly([H, C, A], { fill: "a" }),
        right(A, B, C), right(H, C, A),
        seg(A, H, { tone: "c", dash: !showHeight }),
        pt(A, "A", "n"), pt(B, "B", "w"), pt(C, "C", "e"), pt(H, "H", "n"),
        ...(fromLegs
          ? [dim(B, C, step > 0 ? `${hypotenuse}` : "c", A)]
          : [dim(B, H, `${p}`, A), dim(H, C, `${q}`, A)]),
        ...(showLegs ? [dim(B, A, firstLeg, C, "b"), dim(A, C, secondLeg, B, "a")] : []),
        ...(showHeight ? [dim(H, A, height, B, "c")] : []),
      ],
      readout: [current.steps[step]],
    };
  },
};

export const projectionHeightsSupplement = {
  title: projectionHeightsTitle,
  figureTitle: projectionHeightsTitle,
  appendSection: true as const,
  paragraphs: [
    "Yükseklik ayağı H, hipotenüsü p ve q parçalarına böler. İki parça verilmişse önce c = p + q yaz. Benzer küçük üçgenlerden h² = pq, AB² = cp ve AC² = cq elde edilir. Uzunluk için pozitif karekök alınır.",
    "Elinde iki dik kenar varsa hipotenüsü Pisagor’la bul ve alanı iki farklı tabanla yaz. Dik kenarların çarpımının yarısı, hipotenüs ile yüksekliğin çarpımının yarısına eşittir. Yöntem seçimini verilen uzunluklar belirler.",
  ],
  summary: "İzdüşümler p, q verilirse h = √(pq). Dik kenarlar a, b verilirse c = √(a² + b²) ve h = ab/c.",
  examples: [{
    title: "Hipotenüste 1 ve 8 birimlik parçalar",
    prompt: "Hipotenüse inen yükseklik hipotenüsü 1 ve 8 birimlik iki parçaya ayırıyor. Yükseklik ve dik kenarlar kaç birimdir?",
    strategy: "Yükseklik ayağını çiz. Parçaları toplayıp tam hipotenüsü bul.",
    steps: [
      { label: "Parçaları birleştir", expression: "c = 1 + 8 = 9", explanation: "1 ile 8 tabandaki parçalardır.", figureTitle: projectionHeightsTitle },
      { label: "Dikmeyi bul", expression: "h = √(1 · 8) = 2√2", explanation: "Dikmenin karesi iki parçanın çarpımıdır." },
      { label: "İki dik kenarı hesapla", expression: "AB = √(9 · 1) = 3, AC = √(9 · 8) = 6√2", explanation: "Her dik kenar için tam hipotenüs ile kendi izdüşümünü çarp." },
    ],
    answer: "Yükseklik 2√2 birim, dik kenarlar 3 ve 6√2 birim.",
    check: "3² + (6√2)² = 9 + 72 = 81 = 9².",
    pitfall: "Tabandaki 1 ve 8’i dik kenar olarak kullanma.",
  }, {
    title: "8 ve 15 birimden yüksekliği bul",
    prompt: "Dik kenarları 8 ve 15 birim olan bir üçgende hipotenüs ile hipotenüse inen yükseklik nedir?",
    strategy: "Önce hipotenüsü bul. Alanı, dik kenarlara ve hipotenüse göre ayrı yaz.",
    steps: [
      { label: "Hipotenüsü bul", expression: "c = √(8² + 15²) = 17", explanation: "Kareler toplamı 289’dur." },
      { label: "Alanı yaz", expression: "8 · 15 / 2 = 60", explanation: "Dik kenarlardan biri taban, diğeri ona ait yükseklik olabilir." },
      { label: "Aynı alanı hipotenüse göre yaz", expression: "17h / 2 = 60 ⇒ h = 120/17", explanation: "Bu kez taban 17 ve ona dik uzunluk h’dir." },
    ],
    answer: "Hipotenüs 17 birim, ona ait yükseklik 120/17 birim.",
    check: "17 · (120/17) / 2 = 60 birim².",
    pitfall: "8 ve 15’i hipotenüs parçaları sanıp yükseklik için √(8 · 15) yazma.",
  }],
};
