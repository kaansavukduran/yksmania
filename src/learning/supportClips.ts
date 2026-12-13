export const supportTitle = "Bir cümle çıkınca hangi düşünce dayanaksız kalır?";

export const mainIdea = "Mahalle kütüphanesi kitaplara ulaşmayı farklı yollarla kolaylaştırıyor.";

export const evidence = [
  { id: "I", text: "Salı günleri işten geç çıkanlar saat 22.00’ye kadar kitap ödünç alabiliyor.", claim: "evening" },
  { id: "II", text: "Perşembe günleri de saat 21.00’e kadar ödünç kitap veriliyor.", claim: "evening" },
  { id: "III", text: "Görevliler, evinden çıkamayan okurların kitaplarını evlerine götürüyor.", claim: "delivery" },
] as const;
export type ClipId = typeof evidence[number]["id"];
export const claims = [
  { key: "evening", short: "Akşam", text: "Akşam saatlerinde de kitap ödünç alınabiliyor." },
  { key: "delivery", short: "Teslim", text: "Bazı okurlara evde teslim hizmeti sunuluyor." },
] as const;

export function readSupports(removed: readonly ClipId[]) {
  const kept = evidence.filter(e => !removed.includes(e.id));
  const plates = claims.map(claim => ({
    ...claim,
    clips: kept.filter(e => e.claim === claim.key).map(e => e.id),
  }));
  const [evening, delivery] = plates;
  const reasons = [
    evening.clips.length === 2 ? "I ve II ayrı ayrı akşam ödünç almayı gösteriyor."
      : evening.clips.length === 1 ? (evening.clips[0] === "I"
        ? "I’deki 22.00 bilgisi akşam ödünç almayı tek başına destekliyor."
        : "II’deki 21.00 bilgisi akşam ödünç almayı tek başına destekliyor.")
      : "Akşam ödünç alma için artık bir saat bilgisi yok.",
    delivery.clips.length ? "III, kitapların bazı okurların evine götürüldüğünü belirtiyor."
      : "Eve teslimi yalnız III belirtiyordu. Kalan metinden bu hizmetin hiç verilmediği de çıkarılamaz.",
  ];
  const count = plates.filter(p => p.clips.length > 0).length;
  return { plates, reasons, count, kept, description: plates.map(p =>
    p.short + (p.clips.length ? " levhasını " + p.clips.join(" ve ") + " tutuyor." : " levhası aşağıda. Dayanak kalmadı.")
  ).join(" ") };
}

export const supportSupplement = {
  title: supportTitle, appendSection: true as const, figureTitle: supportTitle,
  paragraphs: [
    "Ana düşünce yazarın asıl iletisidir. Yardımcı düşünce bu iletiyi bir yönüyle açıklar. Bir yardımcı düşünceyi destekleyen birden çok cümle olabilir.",
    "Önce akşam kitap almayı hangi cümlelerin gösterdiğini bul. Sonra I’i çıkar. Perşembe gününe ilişkin bilgi tek başına yeter mi? Aynı deneyi eve teslim için III ile yap.",
  ],
  summary: "Bir düşünceyi destekleyen bütün cümleleri bul. Son dayanak da çıkarsa o düşünce artık metinden çıkarılamaz. Tersinin doğru olduğu da söylenemez.",
  recall: [{
    prompt: "Bir müzenin hem cumartesi hem pazar açık olduğunu okudun. Pazar bilgisi çıkarılırsa hafta sonu ziyaretin mümkün olduğunu hâlâ söyleyebilir misin?",
    answer: "Evet. Cumartesi gününün açık olması yeter. Ama hafta sonunun iki günü de açık olduğu artık söylenemez.",
  }],
};
