export const questionRoleTitle = "“Ne” sözcüğü hangi bilgiyi istiyor?";
export const roles = ["Soru zamiri", "Soru zarfı"] as const;
export type Role = (typeof roles)[number];

export interface Dialogue {
  scene: "bag" | "shiver" | "laugh" | "break";
  context: string;
  verb: string;
  role: Role;
  answer: string;
  predicate: string;
  reason: string;
  mismatch: string;
}

export const dialogues: Dialogue[][] = [
  [
    {
      scene: "bag",
      context: "Kamp yolunda arkadaşın çantana bir şey koyduğunu gördü. Elindekini seçemedi.",
      verb: "koydun?",
      role: "Soru zamiri",
      answer: "Bir pusula",
      predicate: "koydum.",
      reason: "“Bir pusula” çantaya konan şeyin adı. “Ne” bu adın yerinde ve cümlenin nesnesi.",
      mismatch: "Üşüdüğünü söylemen arkadaşına çantanın içine ne girdiğini bildiriyor mu?",
    },
    {
      scene: "shiver",
      context: "Aynı arkadaşın şimdi titrediğini fark ediyor. Niçin titrediğini merak ediyor.",
      verb: "titriyorsun?",
      role: "Soru zarfı",
      answer: "Üşüdüğüm için",
      predicate: "titriyorum.",
      reason: "“Üşüdüğüm için” titremenin nedenini açıklıyor. “Ne” burada “niçin” anlamıyla fiile bağlanıyor.",
      mismatch: "Pusula bir eşya. Arkadaşın titremenin nedenini de bu yanıttan anlayabilir mi?",
    },
  ],
  [
    {
      scene: "laugh",
      context: "Kuliste birden kahkaha attın. Arkadaşın seni neyin güldürdüğünü öğrenmek istiyor.",
      verb: "gülüyorsun?",
      role: "Soru zarfı",
      answer: "Palyaço takla attığı için",
      predicate: "gülüyorum.",
      reason: "“Palyaço takla attığı için” gülmenin nedenini bildiriyor. “Niçin gülüyorsun?” diye sorsan da aynı yanıtı alırsın.",
      mismatch: "Fincanın adını duydun. Ama ne oldu da güldün? Yanıtın olayı açıklamalı.",
    },
    {
      scene: "break",
      context: "Sahne arkasından bir çatırtı duyuldu. Arkadaşın kırılan eşyayı göremiyor.",
      verb: "kırıldı?",
      role: "Soru zamiri",
      answer: "Bir fincan",
      predicate: "kırıldı.",
      reason: "Kırılan şey bir fincan. “Ne” bu adın yerinde, bu kez cümlenin öznesi. Soru zamiri özne de olabilir.",
      mismatch: "Takla atılması bir neden olabilir. Yerde parçalarını gördüğün eşyanın adı ne?",
    },
  ],
];

export function checkReply(question: Dialogue, answer: Dialogue, role: Role) {
  if (question.scene !== answer.scene) return { matches: false, feedback: question.mismatch };
  if (role !== question.role) return {
    matches: false,
    feedback: question.role === "Soru zamiri"
      ? "Yanıt uyuyor. Verdiğin söz bir varlığın adı. Bir adın yerini tutan sözcüğün türünü yeniden düşün."
      : "Yanıt uyuyor. “İçin” ile biten bölüm fiilin nedenini açıklıyor. Neden soran sözcüğün türünü yeniden düşün.",
  };
  return { matches: true, feedback: question.role + ". " + question.reason };
}

export const questionRoleSupplement = {
  title: questionRoleTitle, figureTitle: questionRoleTitle, appendSection: true as const,
  paragraphs: [
    "Birisi “Ne?” diye sorduğunda hangi bilgiyi tamamlamanı istiyor? Önce soruya kısa bir yanıt ver. “Ne” bir adın yerini tutuyorsa soru zamiridir. Fiile “niçin” anlamıyla bağlanıyorsa soru zarfıdır.",
    "“Ne pişiyor?” sorusunu “Çorba pişiyor.” diye yanıtla. “Ne”nin yerine yemeğin adını koydun. Şimdi gözleri dolan aşçıya nedenini soruyorsun. “Ne ağlıyorsun?” sorusuna “Soğan doğradığım için ağlıyorum.” diyor. Bu kez “ne” ile ağlamanın nedenini sordun.",
  ],
  summary: "Yanıtı cümleye yerleştir. “Ne pişiyor?” sorusundaki “ne”, “çorba” adının yerini tuttuğu için soru zamiridir. “Ne ağlıyorsun?” sözü “Niçin ağlıyorsun?” anlamındaysa “ne” soru zarfıdır. Bu iki görevi ayırırken konuşanın amacına bak.",
  recall: [{
    prompt: "“Ne kayboldu?” sorusundaki “ne”nin görevini “Anahtar kayboldu.” yanıtından nasıl çıkarırsın?",
    answer: "Kaybolan varlığın adı anahtar. “Ne” bu adın yerini tuttuğu için soru zamiridir. Cümlede özne görevindedir.",
  }],
};
