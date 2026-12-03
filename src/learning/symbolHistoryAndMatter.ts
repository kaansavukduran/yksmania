import type { GuideSection, WorkedExample } from "./guides/types";

export const matterTreeTitle = "Örneği bileşimine göre sınıflandır";
export const goldSignTitle = "Altının işaretleri nasıl değişti?";
export const pureMatterTitle = "Saf maddede element ve bileşik";

export const matterClassification = [
  { label: "Element", category: "Saf madde", example: "O₂", description: "Oksijen gazı iki atomlu tanecikler içerse de atomların ikisi de aynı element türündendir." },
  { label: "Bileşik", category: "Saf madde", example: "NaCl", description: "Sodyum ve klorun oranı saf sodyum klorürde sabittir. Katıda iyonlar örgü halinde düzenlenir." },
  { label: "Homojen karışım", category: "Karışım", example: "Tuzlu su", description: "Tuz tamamen çözündüğünde, tek sıvı fazdaki derişim örneğin içinde aynıdır. Başka bir çözelti farklı oranda hazırlanabilir." },
  { label: "Heterojen karışım", category: "Karışım", example: "Su ve yağ", description: "Su ile yağ ayrı sıvı fazlar oluşturur. Örneğin üstünden ve altından alınan parçalar aynı bileşime sahip olmayabilir." },
] as const;

export const pureMatterTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Özellik", "Element örneği", "Bileşik örneği"],
  rows: [
    ["Element türü", "O₂ ve He tek tür atom içerir.", "H₂O iki, NaCl iki element türünden oluşur."],
    ["Gösterim", "O ve He element sembolleridir. O₂ oksijen gazının molekül gösterimidir.", "H₂O molekül formülü, NaCl formül birimi oranıdır."],
    ["Bileşimin değişmesi", "Kimyasal işlem bir elementi daha basit maddelere ayırmaz.", "Bileşik, uygun bir kimyasal süreçte başka maddelere dönüşebilir."],
    ["Ayırt edici özellik", "Sabit basınçta saf örneğin hâl değişim sıcaklığı belirli olabilir.", "Saf bileşiğin özellikleri, onu oluşturan elementlerin özelliklerinden farklı olabilir."],
  ],
};

export const goldSigns = [
  { id: "sun", period: "1500’ler", sign: "Güneş simgesi", description: "Tarihsel simya gösterimlerinde altın Güneş ile ilişkilendirildi." },
  { id: "dot", period: "1783 örneği", sign: "Noktalı çember", description: "MEBİ’deki tarihsel örnekte çemberin ortasında nokta bulunur." },
  { id: "letter", period: "1808", sign: "Çember içinde G", description: "Dalton’un gösterim tablosunda altın çember içindeki G ile temsil edilir." },
  { id: "modern", period: "Bugün", sign: "Au", description: "Güncel element sembolü, Latince aurum adından gelen büyük A ve küçük u ile yazılır." },
] as const;

export const goldSignsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Tarihsel örnek", "Gösterim", "Okuma"],
  rows: goldSigns.map(({ period, sign, description }) => [period, sign, description]),
};

export const pureWaterMassExample: WorkedExample = {
  title: "Suda atom oranı ve kütle oranı",
  prompt: "Saf suyun bir molekülünde 2 H ve 1 O var. H atomunun yaklaşık bağıl kütlesi 1, O atomunun 16. Hidrojen kütlesinin oksijen kütlesine oranı nedir?",
  strategy: "Her elementin atom sayısını, o elementin bir atomunun yaklaşık bağıl kütlesiyle çarp.",
  steps: [
    { label: "Hidrojenin katkısı", expression: "2 × 1 = 2", explanation: "İki hidrojen atomu toplam 2 birim katkı yapar." },
    { label: "Oksijenin katkısı", expression: "1 × 16 = 16", explanation: "Bir oksijen atomu toplam 16 birim katkı yapar." },
    { label: "Oranı kur", expression: "m(H) / m(O) = 2 / 16 = 1 / 8", explanation: "Oksijenin kütle katkısı yaklaşık sekiz kat büyüktür. Atom sayısı oranı ise 2’ye 1’dir." },
  ],
  answer: "Yaklaşık 1/8.",
  check: "Hidrojen toplamın 2/18’i, oksijen 16/18’idir. Bu iki payın oranı da 1/8’dir.",
  pitfall: "Atom sayısının 2’ye 1 olmasını doğrudan kütle oranı sanmak.",
};
