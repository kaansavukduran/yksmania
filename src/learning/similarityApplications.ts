import { dim, lerp, par, poly, pt, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

export const similarityApplicationsTitle = "Benzerlikte eksik parçayı bul";

const cases = [
  {
    badge: "Parça", label: "Kalan kenarı bul",
    prompt: "DE ∥ BC. D, AB’nin üzerinde, E, AC’nin üzerinde. AD 6, DB 3 ve AE 8 birim. EC kaç birim?",
    hint: "AB = 6 + 3. AD/AB = AE/AC bağıntısında her küçük kenarı bütün karşılığıyla eşleştir.",
    result: "AB = 9, oran 6/9 = 2/3. 8/AC = 2/3 ⇒ AC = 12 ve EC = 4 birim. Kontrol: 6/3 = 8/4.",
  }, {
    badge: "Fark", label: "Alan farkını kullan",
    prompt: "Benzer iki üçgenin küçük / büyük kenar oranı 3/5. Büyük alan 64 birim² fazla. İki alanı bul.",
    hint: "Kareyi al: alan payları 9 ve 25. Farkları 16 eş paydır.",
    result: "16u = 64 ⇒ u = 4. Küçük alan 9u = 36, büyük alan 25u = 100 birim². √(36/100) = 3/5.",
  }, {
    badge: "Kesit", label: "Paralel çizginin boyu",
    prompt: "DE ∥ BC, AD = 4, AB = 10 ve BC = 15 birim. DE/15 = __/__ eşitliğini tamamla. DE kaç birim?",
    hint: "Tepeden başlayan küçük kenarı, bütün aynı kenara böl. Aynı oran paralel parçalarda da vardır.",
    result: "DE/15 = 4/10. DE = 6 birim. Küçük alanın büyük alana oranı (2/5)² = 4/25.",
  }, {
    badge: "Çevre", label: "Çevreden alana geç",
    prompt: "Benzer iki üçgenin çevreleri 18 ve 30 birim. Küçük alan 13,5 birim². Büyük alan kaç birim²?",
    hint: "Çevreler birer uzunluk. Önce k = 18/30, sonra küçük / büyük alan için k² yaz.",
    result: "k = 3/5 ve k² = 9/25. Büyük alan = 13,5 · 25/9 = 37,5 birim². 37,5 · 9/25 = 13,5.",
  },
] as const;

function frame(index: number, step: number) {
  const coordinates = [
    { A: v(0, 0), B: v(9, 0), C: v(7.2, 9.6), k: 2 / 3 },
    { A: v(7, 10), B: v(0, 0), C: v(20, 0), k: 3 / 5 },
    { A: v(3, Math.sqrt(91)), B: v(0, 0), C: v(15, 0), k: 2 / 5 },
    { A: v(0, 10), B: v(0, 0), C: v(7.5, 0), k: 3 / 5 },
  ];
  const { A, B, C, k } = coordinates[index];
  const D = lerp(A, B, k), E = lerp(A, C, k);
  const parallelLengths = index === 0 || index === 2;
  const els: El[] = [poly([A, B, C], { fill: "a" }), poly([A, D, E], { fill: "b", tone: "b" })];
  if (parallelLengths) {
    els.push(par(D, E, 1, "b"), par(B, C, 1, "a"),
      pt(A, "A", "w"), pt(B, "B", "sw"), pt(C, "C", "ne"), pt(D, "D", "s"), pt(E, "E", "e"));
    if (index === 0) {
      els.push(dim(A, D, "6", C), dim(D, B, "3", C), dim(A, E, "8", B), dim(E, C, step === 2 ? "4" : "?", B, "b"));
    } else {
      els.push(dim(A, D, "4", C), dim(A, B, "10", C), dim(B, C, "15", A), dim(D, E, step === 2 ? "6" : "?", A, "b"));
    }
  } else {
    els.push(
      txt(lerp(lerp(D, E, 0.5), A, 0.22), index === 1 ? ["Küçük alan", "9 pay", "36 br²"][step] : "13,5 br²", "c", { tone: "b" }),
      txt(lerp(lerp(B, C, 0.5), A, 0.18), index === 1 ? (step === 2 ? "100 br² toplam" : "+64 br²")
        : (step === 2 ? "37,5 br² toplam" : "30 br çevre"), "c", { tone: "a" }),
    );
  }
  return { els, width: Math.max(B[0], C[0]), height: Math.max(A[1], C[1]) };
}

export const similarityApplicationsFigure: FigureDef = {
  caption: "Dört durumu seçebilirsin. Önce şekli oku ve işlemi dene. İpucunu ve cevabı sırayla aç.",
  alt: "Küçük üçgen büyük üçgenin tepesine hizalanmış. Seçim, verilen parçaları, kesiti, alan veya çevre bilgilerini gösterir.",
  picks: cases.map(({ label, prompt }) => ({ label, title: label, detail: [prompt] })),
  steps: ["Önce çöz", "İpucunu oku", "Cevabı denetle"],
  resetStepsOnPick: true,
  draw: (_, step, pick = -1) => {
    const index = Math.max(0, pick);
    const item = cases[index];
    const shape = frame(index, step);
    const spacing = Math.max(shape.width, shape.height);
    return {
      els: [...shape.els, ...cases.map(({ badge }, i) => txt(
        v(shape.width * (0.18 + (i % 2) * 0.66), shape.height + spacing * (i < 2 ? 0.35 : 0.13)), badge, "c", { pick: i },
      ))],
      readout: [item.prompt, ...[item.hint, item.result].slice(0, step)],
    };
  },
};

export const similarityApplicationsSupplement = {
  title: similarityApplicationsTitle, figureTitle: similarityApplicationsTitle, appendSection: true as const,
  paragraphs: ["Önce arananı işaretle. Parçadan bütüne geçerken verilen her kenarın hangi bütünün parçası olduğunu söyle. Alanla çalışırken oranı karesine yükseltmeden sayıları yerleştirme."],
  summary: "Benzerlikte parça / bütün uzunluk oranını koru. Köşeden ölçülen k, paralel kenarlara da aktarılır. Çevreden veya alan farkından giderken boy ve alan ölçeklerini ayrı yaz.",
};
