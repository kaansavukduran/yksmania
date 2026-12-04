import type { GuideSection, WorkedExample } from "./guides/types";

export const baseIsolationTitle = "Zemin ile yapı arasında sismik yalıtım";
export const baseIsolationPhotoTitle = "Pasadena Belediye Binasındaki izolatör";
export const baseIsolationExampleTitle = "Temel kayarken iki bağlantıyı karşılaştır";

export const baseIsolationStages = [
  { label: "Başlangıç", ground: 0, isolated: 0, detail: "İki çizimde de yapı ve temel başlangıç konumunda. Sağdaki yapıda arada bir yalıtım katmanı var." },
  { label: "Temel sağa gider", ground: 27, isolated: 8, detail: "Kesintisiz bağlantıda yapı tabanı temelle birlikte gider. Esnek bağlantıda temel ile yapı tabanı arasında hareket farkı oluşabilir." },
  { label: "Temel sola gider", ground: -27, isolated: -8, detail: "Hareket yönü değiştiğinde yalıtım katmanının yatay şekil değiştirmesi de yön değiştirir." },
] as const;

export const baseIsolationSection: GuideSection = {
  title: baseIsolationTitle,
  figureTitle: baseIsolationTitle,
  paragraphs: [
    "Deprem sırasında zemin hareketi temele ulaşır. Yapı temele doğrudan bağlıysa yapının tabanı temel ile birlikte hareket eder. Katların hareketi ayrıca yapının özelliklerine bağlıdır.",
    "Sismik izolatör, temel ile üst yapı arasındaki bağlantının yatayda esnemesine veya kaymasına izin verebilir. Böylece uygun tasarımda zemindeki hızlı hareketin üst yapıya aktarımı azaltılabilir. Yalıtım katmanının sağa ve sola hareketine yer bırakılması gerekir.",
    "Şekilde iki aynı bina silüeti üzerinden bağlantıyı karşılaştır. Konumlar öğretim için seçilmiştir. Gerçek bir binanın sarsıntısı, güvenliği ve hasarı bu şemadan hesaplanamaz. Yalıtım depremin kaynak büyüklüğünü değiştirmez.",
  ],
};

export const baseIsolationPhotoSection: GuideSection = {
  title: "Temelin üzerindeki gerçek bağlantı",
  figureTitle: baseIsolationPhotoTitle,
  paragraphs: [
    "Pasadena Belediye Binasının güçlendirilmesi sırasında çekilen fotoğrafta, mavi plaka kenarları arasındaki koyu renkli silindir bir sismik izolatördür. Fotoğraf bağlantının yerini, önceki kesit temel ile yapı arasındaki olası göreli hareketi gösterir.",
  ],
};

export const baseIsolationExample: WorkedExample = {
  title: "Aynı deprem iki yapıda niye farklı hissedilebilir?",
  prompt: "Aynı zemindeki iki yapının birinde yatay harekete izin veren sismik yalıtım var. Deprem sırasında iyi tasarlanmış yalıtımlı yapıya iletilen sarsıntı azalırsa depremin büyüklüğü de değişir mi?",
  strategy: "Depremin kaynağını, zeminin hareketini ve yapının tepkisini ayrı düşün.",
  steps: [
    { label: "Kaynak", explanation: "İki yapı da aynı depremden etkilenir. Kaynak büyüklüğü ortak olayın özelliğidir." },
    { label: "Bağlantı", explanation: "Esnek bağlantı temel ile üst yapının yatay hareketlerinin ayrılmasına izin verir. Bu, yapıya iletimi değiştirir.", figureTitle: baseIsolationExampleTitle },
  ],
  answer: "Büyüklük değişmez. Yalıtım üst yapının sarsıntıya verdiği tepkiyi değiştirebilir.",
  check: "Kesitte zemin ve yapı tabanı işaretlerini karşılaştır. İzolatör yapının altında, deprem kaynağında değil.",
  pitfall: "Aynı depremde daha az hasar gözlenmesi, kaynak büyüklüğünün daha küçük olduğunu göstermez.",
};
