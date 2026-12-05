import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const bayezidPortraitTitle = "Yıldırım Bayezid’in 1596 tarihli portresi";
export const bayezidPortraitSource = "https://id.rijksmuseum.nl/200437156";
export const bayezidPortraitLicence = "https://creativecommons.org/publicdomain/mark/1.0/";

export const bayezidPortraitImage = {
  kind: "image",
  title: bayezidPortraitTitle,
  alt: "Açık renkli kâğıt üzerinde, dikdörtgen çerçevede sola bakan sarıklı ve uzun sakallı bir erkek profili. Çerçevenin altında Baiazete I Sig di Turchi yazıyor.",
  src: `${import.meta.env?.BASE_URL ?? "./"}assets/history/rijks-bayezid-engraving-1596-1000.jpg`,
  width: 1000,
  height: 1006,
  assetSHA256: "a60fe4267beb54650c393602c963aaace0c4573c1ddef4b90cd04588bae12915",
} satisfies Extract<SourceQuestionFigureSpec, { kind: "image" }>;

export const bayezidPortraitExample: WorkedExample = {
  title: "Bir portrede kişi ile baskı tarihini ayır",
  prompt: "1596 tarihli bir kitap resminde “Baiazete I” yazıyor. Bir öğrenci, bu tarihin Bayezid’in hüküm sürdüğü bir yıl olduğunu düşünüyor. Adı ve tarihi nasıl kontrol edersin?",
  strategy: "Kişiyi yazıdan, eserin yapımını müze kaydından, hükümdarlık dönemini tarih kaynağından bul.",
  steps: [
    { label: "Yazıya bak", explanation: "Resmin altındaki Baiazete I adı, eserin Yıldırım Bayezid’i temsil ettiğini gösterir.", figureTitle: bayezidPortraitTitle },
    { label: "Baskıyı tarihle", explanation: "Rijksmuseum, gravürün 1596’da Roma’da basıldığını kaydeder. Gravür, oyulmuş bir yüzeyden baskı alma tekniğidir.", figureTitle: bayezidPortraitTitle },
    { label: "Saltanatla karşılaştır", explanation: "Bayezid’in hükümdarlığı 1389–1402 arasındadır. 1596, baskının tarihidir. Portre daha sonraki bir tasvirdir." },
  ],
  answer: "1596 portre baskısının tarihidir. Eser, daha önce hüküm süren I. Bayezid’i temsil eder.",
  check: "Kişinin adı ile gravürün basılış tarihini farklı cümlelerle söyleyebiliyor musun?",
  pitfall: "Geç bir tasvirin üstündeki tarihi tasvir edilen kişinin yaşadığı bir yıl sanmak.",
};

export const bayezidPortraitSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: bayezidPortraitTitle,
  figureTitle: bayezidPortraitTitle,
  paragraphs: [
    "OGM Tarih 10’un 67. sayfasında Yıldırım Bayezid temsili bir portreyle tanıtılır. Burada aynı hükümdarı, Rijksmuseum koleksiyonundaki Aliprando Caprioli’nin başka bir portresiyle inceleyebilirsin. Gravür 1596’da Roma’da basıldı.",
    "Önce portrede sarığın çizgilerini ve “Baiazete I” yazısını bul. İsim temsil edilen kişiyi belirtir. Baskının tarihi, Bayezid’in hükümdarlık dönemi 1389–1402’den sonradır.",
  ],
  summary: "I. Bayezid 1389–1402’de hüküm sürdü. Caprioli gravürü 1596’da Roma’da basıldı. Portre, hükümdarın daha sonraki bir tasviridir.",
  examples: [bayezidPortraitExample],
};
