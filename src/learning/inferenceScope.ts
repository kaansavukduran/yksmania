export const inferenceScopeTitle = "Cümlenin izin verdiği sonuçları bul";

export const verdicts = {
  required: "Kesin",
  possible: "Olabilir ama kesin değil",
  impossible: "Metinle çelişir",
} as const;
export type Verdict = keyof typeof verdicts;

export const total = 6;

interface Claim {
  text: string;
  holds: (count: number) => boolean;
  reason: string;
}

export interface Report {
  scene: "boats" | "lights";
  title: string;
  evidence: string;
  snapshot: string;
  detail: string;
  detailHint: string;
  bound: "minimum" | "maximum";
  limit: number;
  countLabel: string;
  describe: (count: number) => string;
  claims: Claim[];
}

export const reports: Report[] = [
  {
    scene: "boats", title: "Sabah seferi",
    evidence: "İskeledeki altı tekneden en az dördü denize açıldı.",
    snapshot: "Çizim, teknelerin yola çıktığı anı gösterir. Not, sonradan kaçının döndüğünü söylemez.",
    detail: "İskele saat sekizde açıldı.",
    detailHint: "İskelenin açılış saati, toplam kaç teknenin denize açıldığını belirlemez.",
    bound: "minimum", limit: 4, countLabel: "Denize açılan tekne sayısı",
    describe: n => `${n} tekne denizde, ${total - n} tekne iskelede.`,
    claims: [
      { text: "Tam dört tekne denize açıldı.", holds: n => n === 4,
        reason: "Dört tekne açılmış olabilir. Beş tekne de “en az dört” koşuluna uyar. Beşinci tekne, tam dört yargısının kesin olmadığını gösterir." },
      { text: "Teknelerin çoğu denize açıldı.", holds: n => n > total / 2,
        reason: "Altının yarısı üçtür. En az dört tekne yola çıktığı için teknelerin çoğu denize açılmıştır. Sonradan dönmeleri bu sonucu değiştirmez." },
      { text: "En fazla üç tekne denize açıldı.", holds: n => n <= 3,
        reason: "Üç ve daha küçük sayılar, cümlenin verdiği alt sınırın dışında kalır." },
    ],
  },
  {
    scene: "lights", title: "Akşam ışıkları",
    evidence: "İskeledeki altı lambadan en çok ikisi yandı.",
    snapshot: "Çizim, görevlinin düğmeye bastığı anı gösterir. Sonradan hangi lambaların söndüğünü bilmiyoruz.",
    detail: "Lambaları geçen hafta boyadılar.",
    detailHint: "Boyama zamanı, kaç lambanın yandığını göstermez.",
    bound: "maximum", limit: 2, countLabel: "Yanan lamba sayısı",
    describe: n => `${n} lamba yanıyor, ${total - n} lamba sönük.`,
    claims: [
      { text: "En az dört lamba sönük kaldı.", holds: n => total - n >= 4,
        reason: "En fazla iki lamba yanarsa altı lambanın en az dördü sönük kalır. Daha az lamba yanarsa sönük kalanların sayısı artar." },
      { text: "Lambaların çoğu yandı.", holds: n => n > total / 2,
        reason: "Çoğunluk için en az dört lambanın yanması gerekir. Bu sayı verilen üst sınırı aşar." },
      { text: "Hiçbir lamba yanmadı.", holds: n => n === 0,
        reason: "“En çok iki” ifadesi sıfıra da izin verir. Bir ya da iki lambanın yanması da mümkündür." },
    ],
  },
];

export function inferenceRange(report: Report, claim: Claim) {
  const allowed = Array.from({ length: total + 1 }, (_, n) => n)
    .filter(n => report.bound === "minimum" ? n >= report.limit : n <= report.limit);
  const matches = allowed.filter(claim.holds);
  const verdict: Verdict = matches.length === allowed.length ? "required" : matches.length ? "possible" : "impossible";
  return { allowed, matches, verdict };
}

export function inspectInference(report: Report, claim: Claim, evidence: string, guess: Verdict) {
  if (evidence !== report.evidence) return { correct: false, note: report.detailHint };
  const { verdict } = inferenceRange(report, claim);
  if (guess !== verdict) {
    const hint = guess === "required" ? "Cümleye uyan ama yargıyı bozan bir sayı bulabilir misin?"
      : guess === "impossible" ? "Hem cümleye hem yargıya uyan bir sayı ara."
      : "Cümleye uyan sayıları tek tek dene. Yargı bunların hepsinde mi, hiçbirinde mi, yalnız bir kısmında mı doğru?";
    return { correct: false, note: hint };
  }
  return { correct: true, note: claim.reason };
}

export const inferenceScopeSupplement = {
  title: inferenceScopeTitle, figureTitle: inferenceScopeTitle, appendSection: true as const,
  paragraphs: [
    "Bir cümleden çıkardığın sonuç, o cümlenin doğru olduğu her durumda geçerliyse kesindir. Tek bir karşı örnek bulman bile sonucun kesinliğini bozar.",
    "İskele görevlisinin notunda sayıyı sınırlayan cümleyi bul. “En az” alt sınırı, “en çok” üst sınırı verir. Çizimde farklı sayıları dene. Her denemede hem notun hem de seçtiğin yargının doğru olup olamayacağını düşün.",
  ],
  recall: [{
    prompt: "“Sekiz başvurudan en az beşi kabul edildi.” cümlesinden tam üç başvurunun reddedildiği çıkar mı?",
    answer: "Hayır. Altı başvuru da kabul edilmiş olabilir. Ayrıca diğer başvuruların reddedildiği söylenmiyor, incelemeleri sürebilir.",
  }],
  summary: "İzin verilen her durumda doğru olan sonuç kesindir. Bazı durumlarda doğruysa yalnızca mümkün, hiçbirinde doğru değilse metinle çelişkilidir.",
};
