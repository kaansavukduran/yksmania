export const passageLayersTitle = "Anlatım biçimi ve dayanağını ayır";
export const modes = ["Açıklama", "Tartışma", "Betimleme", "Öyküleme"] as const;
export const methods = ["Örnekleme", "Karşılaştırma", "Tanık gösterme"] as const;
export type Mode = typeof modes[number];
export type Method = typeof methods[number];

interface Support {
  sentence: string;
  method: Method;
  reason: string;
}

export interface Passage {
  title: string;
  scene: "ledger" | "desk";
  opening: string;
  other: string;
  supportIndex: 1 | 2;
  versions: [Support, Support];
  mode: Mode;
  purpose: string;
  evidenceHint: string;
}

export const passages: Passage[] = [
  {
    title: "Ödünç defteri", scene: "ledger",
    opening: "Kütüphanede ödünç verilen bir kitabın izini defterdeki kayıttan sürebiliriz.",
    other: "Görevli her kitabın yanına onu alan kişinin adını ve geri getireceği günü yazar.",
    supportIndex: 2,
    versions: [
      {
        sentence: "Söz gelimi son satırdan, Göl Yolu adlı romanı Ece’nin cuma günü getireceğini öğreniriz.",
        method: "Örnekleme",
        reason: "Ece’nin kaydı, defterin nasıl okunduğunu tek bir durum üzerinden gösteriyor.",
      },
      {
        sentence: "Raftaki listede yalnız kitap adları varken defterde kitabın kimde olduğu da görülür.",
        method: "Karşılaştırma",
        reason: "Raf listesi ile defter, verdikleri bilgi bakımından karşılaştırılıyor.",
      },
    ],
    mode: "Açıklama",
    purpose: "Yazar, ödünç defterinin nasıl işlediğini öğretiyor.",
    evidenceHint: "Defterin ne işe yaradığını anlatan genel bilgiyi buldun. Bu bilgiyi somutlaştıran cümleyi ara.",
  },
  {
    title: "Okuma köşesi", scene: "desk",
    opening: "Kütüphanedeki sessiz okuma köşesini kaldırma önerisine katılmıyorum.",
    other: "Evinde çalışacak yer bulamayan öğrenciler için bu köşeyi korumalıyız.",
    supportIndex: 1,
    versions: [
      {
        sentence: "Öğrenciler kalabalık bir evde sık sık bölünen çalışmalarını burada kesintisiz sürdürebiliyor.",
        method: "Karşılaştırma",
        reason: "Ev ve okuma köşesi, çalışmayı sürdürebilme açısından karşılaştırılıyor.",
      },
      {
        sentence: "Örneğin evinde çalışma masası olmayan Deniz, her gün ödevlerini burada tamamlıyor.",
        method: "Örnekleme",
        reason: "Deniz’in durumu, köşenin öğrencilere nasıl yarar sağladığını somutlaştırıyor.",
      },
    ],
    mode: "Tartışma",
    purpose: "Yazar, köşenin kaldırılmasına karşı çıkıyor ve korunması gerektiğini savunuyor.",
    evidenceHint: "Yazarın hangi görüşü savunduğunu buldun. Bu görüşün öğrenci açısından dayanağını ara.",
  },
];

export function passageLines(passage: Passage, version: 0 | 1) {
  const lines = [passage.opening, passage.other];
  lines.splice(passage.supportIndex, 0, passage.versions[version].sentence);
  return lines;
}

export function inspectPassage(passage: Passage, version: 0 | 1, mode: Mode, line: number, method: Method) {
  const support = passage.versions[version];
  if (mode !== passage.mode) return { correct: false, note: "Bütün parçaya dön. Yazarın okurda nasıl bir değişiklik istediğini düşün." };
  if (line !== passage.supportIndex) return { correct: false, note: passage.evidenceHint };
  if (method !== support.method) return { correct: false, note: method === "Tanık gösterme"
    ? "Bir kişinin adının geçmesi tanık gösterme için yeterli mi? Görüşüne başvurulan birinin sözünü ara."
    : "Seçtiğin cümle özel bir durumu mu anlatıyor, iki şeyi ortak bir ölçüte göre mi ele alıyor?" };
  return { correct: true, note: passage.purpose + " " + support.reason };
}

export const passageLayersSupplement = {
  title: passageLayersTitle, figureTitle: passageLayersTitle, appendSection: true as const,
  paragraphs: [
    "Anlatım biçimini bulmak için parçanın tamamına bak. Yazar bir işleyişi öğretmek, bir görüşü savunmak, bir manzarayı canlandırmak ya da bir olayı anlatmak isteyebilir.",
    "Sonra düşünceyi geliştiren cümleyi incele. Yazar bir örnek verebilir, iki durumu karşılaştırabilir veya bir uzmanın sözünden yararlanabilir. Destek cümlesini değiştirince parçanın amacı da değişiyor mu?",
  ],
  recall: [{
    prompt: "Bir metinde iki ulaşım yolu karşılaştırılmışsa metnin tartışmacı olduğunu kesin olarak söyleyebilir misin?",
    answer: "Hayır. Karşılaştırma iki yolun nasıl işlediğini açıklamak için de birinin seçilmesi gerektiğini savunmak için de kullanılabilir.",
  }],
  summary: "Parçanın amacı anlatım biçimini belirler. Belirli bir cümlenin bu amaca nasıl hizmet ettiğini incelersen düşünceyi geliştirme yolunu bulursun.",
};
