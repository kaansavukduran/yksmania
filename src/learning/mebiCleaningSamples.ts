import type { GuideSection, WorkedExample } from "./guides/types";

export const cleaningComparisonTitle = "Sabun ve deterjanı koşullarıyla karşılaştır";
export const dropletRinseTitle = "Kirin çevrelenmesinden durulamaya";

export const cleaningSamples = [
  {
    title: "Yıkamada su ve köpük",
    observed: "Lavabo başında avuçları birbirine sürten iki el, eldeki köpük ve açık musluktan akan su görülüyor.",
    teaching: "Fotoğraf temas ve durulama ortamını gösterir. Başın suya, kuyruğun yağlı kire yönelmesini ayrı tanecik çiziminde izle.",
    author: "Amanda Mills",
    source: "https://wwwn.cdc.gov/phil/details.aspx?pid=13532",
    credit: "Amanda Mills · CDC PHIL 13532 · Kamu malı · Boyutlandırılmış WebP",
  },
  {
    title: "Toz deterjanın görünen yapısı",
    observed: "Beyaz tanecikler arasında küçük mavi noktalar ve tozun içindeki açık renkli ölçek görülüyor.",
    teaching: "Görünen taneler tek bir kimyasal yapı olduğunu göstermez. Yüzey etkin madde ve yardımcı bileşenlerin görevini ürüne ait içerik bilgisinden ayır.",
    author: "Lebacno",
    source: "https://commons.wikimedia.org/w/index.php?title=File:Plastic_spoon_n_Laundry_detergent_n_Washing_powder_in_white.jpg&oldid=1177894210",
    credit: "Lebacno · Wikimedia Commons · Boyutlandırılmış WebP",
    licence: { label: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
  {
    title: "İki katı sabun örneği",
    observed: "Yüzeylerinde yazı ve damgalar olan açık yeşil ve kahverengi iki katı sabun kalıbı görülüyor.",
    teaching: "Katı biçim görünüşten anlaşılır. Yağ asidi türü, katkılar ve cilt üzerindeki etki için içerik ile kullanım koşulu gerekir.",
    author: "DimiTalen",
    source: "https://commons.wikimedia.org/w/index.php?title=File:Bars_of_pure_Marseille_and_Aleppo_soap%2C_2024.jpg&oldid=1132872874",
    credit: "DimiTalen · Wikimedia Commons · Boyutlandırılmış WebP",
    licence: { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
] as const;

export const cleaningComparisonTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Karşılaştırma", "Sabun örneği", "Deterjan örneği"],
  rows: [
    ["Baş grubu", "Uzun zincirli yağ asidinin karboksilat başı", "Bazı ürünlerde sülfat veya sülfonat başı. Başka türler de vardır."],
    ["Hammadde", "Yağ asitleri bitkisel veya hayvansal kaynaklardan gelebilir.", "Yüzey etkin maddeye göre fosil veya yenilenebilir kaynak kullanılabilir."],
    ["Sert su", "Ca²⁺ veya Mg²⁺ az çözünen tuz oluşumuna katkı verebilir.", "Bazı formüller sert sudaki etkisini daha iyi korur. Karşılaştırma formüle bağlıdır."],
    ["Ambalaj ve formül", "Kalıpta da sıvı üründe de yardımcı maddeler bulunabilir.", "Yüzey etkin maddeye ek olarak başka amaçlı bileşenler bulunabilir."],
    ["Çevre ve cilt", "Kullanım miktarı, temas ve arıtma önemlidir.", "Bileşim, temas ve arıtma önemlidir. Ürün sınıfı tek başına sonuç vermez."],
  ],
};

export const cleaningExample: WorkedExample = {
  title: "Yağ damlasında baş hangi tarafa bakar?",
  prompt: "Yüzeyden ayrılan yağ damlası suyun içinde yüzey etkin taneciklerle çevreleniyor. Başların ve kuyrukların yönlerini belirt.",
  strategy: "İki bölgenin hangi ortamla daha elverişli etkileştiğini düşün.",
  steps: [
    { label: "Yağ tarafı", explanation: "Apolar kuyruklar yağlı iç bölgeye yönelir.", figureTitle: dropletRinseTitle },
    { label: "Su tarafı", explanation: "Su ile etkileşebilen başlar dışta kalır. Durulama, dağılmış damlayı yüzeyden taşır." },
  ],
  answer: "Kuyruklar yağda, başlar çevredeki suya dönük olur.",
  check: "Çizimde başların suyla teması, kuyruğun yağlı bölgeyle teması sürer.",
  pitfall: "Köpüğe bakıp yağın tamamen çözündüğünü veya yüzeyin steril olduğunu varsaymak.",
};

export const cleaningPhotoSupplements = cleaningSamples.map((sample) => ({
  title: sample.title,
  figureTitle: sample.title,
  paragraphs: [sample.observed, sample.teaching],
  summary: sample.teaching,
  appendSection: true as const,
}));
