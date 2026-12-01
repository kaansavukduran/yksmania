import type { WorkedExample } from "./guides/types";

export const photosynthesisStagesTitle = "İki evre birbiriyle bağlantılıdır";
export const fermentationProductsTitle = "Ekmek ve yoğurtta ürünleri izle";
export const photosynthesisExtraPractice = "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır.";
export const respirationExtraPractice = "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır.";

export const lightAndWaterExample: WorkedExample = {
  title: "Fotosentezde açığa çıkan oksijenin kaynağını bul",
  prompt: "Bitki ışıkta oksijen çıkarırken hem sudan hem karbondioksitten yararlanır. Açığa çıkan oksijen gazının kaynağı hangisidir?",
  strategy: "Şemada su okunu ve hangi bölümden oksijen oku çıktığını izle.",
  steps: [
    { label: "Suyun yerini bul", explanation: "Su, ışığa bağlı tepkimelerin gerçekleştiği tilakoitte parçalanır. Bu aşamada oksijen gazı açığa çıkar.", figureTitle: photosynthesisStagesTitle },
    { label: "Karbondioksiti izle", explanation: "Karbondioksitin karbonu, stromadaki tepkimelerde organik ürünlere katılır." },
  ],
  answer: "Oksijen gazının kaynağı sudur.",
  check: "Şemadaki oksijen oku tilakoitteki suyun parçalanmasıyla aynı aşamada başlar.",
  pitfall: "CO₂ molekülündeki oksijen harfini görünce çıkan gazın kaynağını CO₂ sanma.",
};

export const photosynthesisProductsExample: WorkedExample = {
  title: "Fotosentezin iki evresini ürünlerinden tanı",
  prompt: "Bir evrede oksijen açığa çıkıyor ve ATP ile NADPH kullanıma hazır hâle geliyor. Öteki evre CO₂’nin karbonunu organik ürüne katıyor. Hangi ürün hangi evreyle ilişkilidir?",
  strategy: "Ürün oklarını tilakoit ve stroma şemalarında ayrı takip et.",
  steps: [
    { label: "Işığa bağlı evreyi tanı", explanation: "Işık ve su kullanılır. Oksijen açığa çıkar. ATP ve NADPH oluşur.", figureTitle: photosynthesisStagesTitle },
    { label: "Stromadaki evreyi tanı", explanation: "ATP ve NADPH kullanılarak CO₂’nin karbonu organik ürüne katılır. Taşıyıcılar yeniden kullanılacak biçimlerine döner." },
  ],
  answer: "Oksijen, ATP ve NADPH ışığa bağlı evreyle ilişkilidir. CO₂’nin karbonunu organik ürüne katan evre stromada çalışır.",
  check: "ATP ve NADPH’nin hazırlandığı yerle kullanıldığı yeri iki ayrı okla göster.",
  pitfall: "Işıktan doğrudan yararlanmayan evrenin karanlıkta süresiz çalışacağını varsayma.",
};

export const respirationStagesExample: WorkedExample = {
  title: "Glikozdan oksijene giden yolu bölmelerde izle",
  prompt: "Ökaryot hücrede glikoz işlenirken oksijen hangi evrede kullanılır? O evre hücrenin hangi bölümünde gerçekleşir?",
  strategy: "Glikoliz, Krebs ve elektron taşıma sistemini şemada sırayla bul.",
  steps: [
    { label: "Evrelerin yerini işaretle", explanation: "Glikoliz sitozolde başlar. Krebs döngüsü mitokondri matriksinde, elektron taşıma sistemi iç zarında gerçekleşir.", figureTitle: "Hangi evre hangi bölmede?" },
    { label: "Oksijenin işini söyle", explanation: "Oksijen elektron taşıma sisteminin son alıcısıdır. Elektron ve protonlarla suya dönüşür." },
  ],
  answer: "Oksijen mitokondrinin iç zarındaki elektron taşıma sisteminin sonunda kullanılır.",
  check: "Oksijen alan basamağı, CO₂ çıkan basamaklardan ayrı göster.",
  pitfall: "Glikolizin doğrudan oksijen kullandığını düşünme.",
};

export const fermentationProductsExample: WorkedExample = {
  title: "Ekmek kabarırken yoğurt neden ekşir?",
  prompt: "Ekmek hamurunda kabarcıklar, yoğurtta asitlik artışı görülüyor. Bu iki gözlem hangi fermantasyon ürünleriyle ilişkilidir?",
  strategy: "Her yolun baskın ürününü, günlük hayatta görülen etkisiyle eşleştir.",
  steps: [
    { label: "Hamurdaki gazı tanı", explanation: "Mayada etanol oluşan yolda CO₂ de çıkar. Gaz kabarcıkları hamurun kabarmasına katkı verir.", figureTitle: fermentationProductsTitle },
    { label: "Yoğurttaki değişimi tanı", explanation: "Laktik asit bakterilerinin oluşturduğu laktik asit ortamın asitliğini artırır." },
  ],
  answer: "Hamurdaki kabarcıklar CO₂, yoğurttaki asitlik artışı laktik asitle ilişkilidir.",
  check: "İki gözlemi ürün adlarıyla ayrı eşleştir.",
  pitfall: "Bütün fermantasyon yollarının aynı ürünleri verdiğini sanma.",
};
