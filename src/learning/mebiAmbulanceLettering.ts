import type { GuideSection, WorkedExample } from "./guides/types";

export const ambulanceLetteringTitle = "Ambulans yazısı aynada neden okunur?";
export const ambulanceLetteringPhotoTitle = "Ambulans yazısı ve aynalanmış görünüşü";

export const ambulanceLetteringSection: GuideSection = {
  title: ambulanceLetteringTitle,
  figureTitle: ambulanceLetteringPhotoTitle,
  paragraphs: [
    "Ambulansın önündeki yazı, öndeki sürücü dikiz aynasında okuyabilsin diye aynalanmış olarak uygulanabilir. Fotoğrafın üstünde aracın üzerindeki yazıyı, altında aynı görüntünün yatay yansımasını görüyorsun. Alt kare dijital bir karşılaştırmadır.",
    "Yalnız harflerin sırasına bakma. E harfinin uzun dik çizgisi, üst karede harfin sağında görünür. Yansıma alt karede bu çizgiyi harfin soluna taşır. Hem harflerin yeri hem E gibi asimetrik harflerin şekli değişir.",
    "Düzlem ayna, cisimden aynaya dik yöndeki konumu ters çevirir. Önden görülen yazıyla aynadaki görünüşü karşılaştırınca yatay değişim fark edilir. Ayna yazıyı düzeltmek için harflerin ne anlama geldiğini bilmez.",
  ],
};

export const ambulanceLetteringExample: WorkedExample = {
  title: "Sadece harflerin sırasını ters yazmak yeterli mi?",
  prompt: "Bir tabela hazırlarken AMBULANCE sözcüğünün harf sırasını ters çeviriyorsun, fakat her harfi kendi normal şekliyle çiziyorsun. Düzlem aynada sözcüğün tüm harfleri normal biçiminde görünür mü?",
  strategy: "Harf sırasını ve her bir harfin kendi yansımasını ayrı denetle.",
  steps: [
    { label: "Sıra", explanation: "Yazı aynada önden okunuş sırasına dönebilir." },
    { label: "Harf şekli", explanation: "E gibi bir harf aynalanınca kendi şekli de değişir. Fotoğrafta aynı E’nin iki görünüme nasıl taşındığına bak.", figureTitle: ambulanceLetteringPhotoTitle },
  ],
  answer: "Hayır. Harflerin de aynalanmış biçimleri kullanılmalıdır.",
  check: "E’yi kâğıda yaz ve kâğıdı düşünsel olarak yansıt. Dik çizgisinin bulunduğu tarafı kontrol et.",
  pitfall: "Harf sırasını değiştirmeyi bütün yazıyı geometrik olarak yansıtmakla karıştırmak.",
};
