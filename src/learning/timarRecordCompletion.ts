import type { GuideSection, WorkedExample } from "./guides/types";
import { node } from "./sectionFigures/historyFigures059Kit";
import { txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { timarServiceSource } from "./ottomanAuthorityEvidence";

export const timarRecordCompletionTitle = "Eksik tımar kaydını tamamla";

const entries = [
  { role: "Gelir türü", clue: "Gelir, taşradaki vergi payından hizmet karşılığında geliyor.", correction: "Dirlik geliri", detail: "Görevliye hizmet karşılığında dirlik geliri tahsis edilebilir. Örnekteki devlet uygulaması tımardır." },
  { role: "Yetiştirilen asker", clue: "Görevli, yükümlülüğüne göre sefere donanımlı atlı getiriyor.", correction: "Cebelü", detail: "Tımarlı sipahinin yetiştirdiği bu atlılara cebelü denir." },
  { role: "Hazineye etkisi", clue: "Bu atlılar için gelir taşrada kullanılıyor.", correction: "Doğrudan maaş yükü azalır", detail: "Yerel gelirden karşılanan hizmet, merkez hazinesinin bu birlikler için doğrudan maaş ödeme yükünü azaltır." },
  { role: "Mülkiyet sınırı", clue: "Yetki yazısında yalnız belirli gelirin toplanması var.", correction: "Toprağın mülkiyeti geçmez", detail: "Gelirin tahsisi sipahiyi toprağın özel mülk sahibi yapmaz." },
];

const result = "Kayıtta tımar düzeni vardır. Gelir hizmet karşılığında tahsis edilir, cebelü yetiştirilir. Doğrudan maaş yükü azalır, toprağın mülkiyeti devredilmez.";

export const timarRecordCompletionFigure: FigureDef = {
  caption: "İlk görünümde dört boşluk var. Her adımdan önce ilgili satırın cevabını düşün, sonra İleri ile denetle.",
  alt: "Dikey dört satır gelir türü, yetiştirilen asker, hazine etkisi ve mülkiyet sınırını sorar. Her sonraki adım bir satırın cevabını açar.",
  steps: ["Dört boşluğu incele", ...entries.map(({ role }) => role)],
  source: { label: "OGM Tarih 10 · Tımarın gelir ve hizmet bağı", url: timarServiceSource },
  draw: (_value, step) => {
    const revealed = entries.slice(0, step);
    return {
      els: [
        ...entries.flatMap(({ role, correction }, index) => {
          const y = (entries.length - index - 1) * 1.7 + 0.55;
          return [
            txt(v(4.5, y + 0.72), role, "c", { bold: true }),
            ...node(v(4.5, y), 7.8, 0.82, index < step ? correction : "?", index < step ? "c" : "muted", { small: false }),
          ];
        }),
        txt(v(0, 6.65), " ", "c"), txt(v(9.0, -0.2), " ", "c"),
      ],
      readout: revealed.length
        ? revealed.map(({ role, detail }) => `${role}: ${detail}`)
        : ["Kaydı okuyup bu dört başlığı kendi cümlenle tamamla."],
    };
  },
};

export const timarRecordCompletionExample: WorkedExample = {
  title: "Taşradaki eksik görev kaydını çöz",
  prompt: "Bir görevli, defterde belirtilen köy gelirini devlet hizmeti karşılığında topluyor. Sefer sırasında yetiştirdiği atlılarla katılıyor. Toprağı satmaya ilişkin bir hak yazmıyor. Gelirin ve atlıların adını, hazineye etkisini ve mülkiyet sınırını bul.",
  strategy: "Kanıttaki her bilgiyi ayrı bir başlıkla etiketle. Dört cevap için birer cümle kur.",
  steps: entries.map(({ role, detail }, index) => ({
    label: role,
    explanation: detail,
    ...(index === 0 ? { figureTitle: timarRecordCompletionTitle } : {}),
  })),
  answer: result,
  check: "Taşrada karşılanan hizmetin merkez hazinesinin bütün askerî harcamalarını kaldırdığı sonucuna varabilir misin?",
  pitfall: "Maaş yükünün azalmasını bütün askerî harcamaların yok olması veya gelir tahsisini özel mülkiyet saymak.",
};

export const timarRecordCompletionSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: timarRecordCompletionTitle,
  figureTitle: timarRecordCompletionTitle,
  paragraphs: [
    "Bir görev kaydında devlet, köy vergisinin belirli kısmını hizmete ayırıyor. Görevli, bu gelirle yetiştirdiği donanımlı atlılarla sefere katılıyor. Yazı toprağın satılması veya miras bırakılması için yetki vermiyor.",
    "Şemayı ilerletmeden önce her başlık için kayıttaki kanıtı bul. Bir bilgiyi tamamlayamadığında onu söyleyen cümleye dön.",
  ],
  summary: "Defter, köy gelirinin hizmet için ayrıldığını ve görevlinin yetiştirdiği atlılarla sefere gittiğini söylüyor. Eksik dört bilgiyi kayda dayanarak tamamla.",
  table: {
    headers: ["Tamamlanacak bilgi", "Kayıttaki ipucu"],
    rows: entries.map(({ role, clue }) => [role, clue]),
    layout: "table",
    rowHeaders: true,
  },
  examples: [timarRecordCompletionExample],
};
