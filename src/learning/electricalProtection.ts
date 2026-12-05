import type { WorkedExample } from "./guides/types";

export const electricalProtectionTitle = "Çarpılma, ısınma ve elektrik koruması";
export const electricalProtectionExampleTitle = "Akım iki katına çıkarsa kablo nasıl ısınır?";
export const electricalProtectionCases = [
  {
    title: "Çarpılma",
    reading: "Vücut iletken bir yolun parçası olursa üzerinden akım geçebilir. Risk akımın büyüklüğüne, yoluna ve temas süresine bağlıdır.",
  },
  {
    title: "Aşırı ısınma",
    reading: "Aynı kabloda akım iki katına çıkınca I²R kaybı dört katına çıkar. Aşırı akım ve ark yanıcı maddeleri tutuşturabilir.",
  },
  {
    title: "Koruyucu topraklama",
    reading: "Koruma iletkeni bir gövde arızasında arıza akımına düşük dirençli bir dönüş yolu sağlar ve koruma düzeninin çalışmasına yardım eder.",
  },
  {
    title: "Sigorta ve kaçak akım koruması",
    reading: "Sigorta aşırı akıma, kaçak akım koruma cihazı giden ve dönen akım arasındaki farka tepki verir. Bu düzenekler farklı riskleri azaltır.",
  },
] as const;

export function heatingRatio(currentFactor: number) {
  return currentFactor ** 2;
}

const example: WorkedExample = {
  title: electricalProtectionExampleTitle,
  prompt: "Aynı kabloda direnç değişmeden akım iki katına çıkıyor. Isı olarak harcanan güç kaç katına çıkar?",
  strategy: "Kablonun ısınmasını P = I²R ile karşılaştır. İki durumda da R aynı.",
  steps: [
    { label: "İlk durum", expression: "P₁ = I²R", explanation: "Her saniyedeki ısı kaybı akımın karesiyle artar." },
    { label: "Akımı değiştir", expression: "P₂ = (2I)²R = 4I²R", explanation: "Karenin içinde 2 de vardır." },
    { label: "Oranı bul", expression: "P₂/P₁ = 4", explanation: "Beş saniye gibi eşit bir süre için ısı enerjisi de dört kat olur.", figureTitle: electricalProtectionExampleTitle },
  ],
  answer: "Isı olarak harcanan güç dört katına çıkar.",
  check: "Örneğin 1 A ve 1 Ω için 1 W, 2 A ve aynı 1 Ω için 4 W.",
  pitfall: "Akım iki katına çıktı diye güç de iki katına çıktı sanma.",
};

export const electricalProtectionSupplement = {
  title: electricalProtectionTitle,
  figureTitle: electricalProtectionTitle,
  paragraphs: [
    "Arızanın etkisini incelemek için dört şemayı sırayla aç. İlk şema vücudun akım yoluna katılmasını, ikinci şema fazla ısıyı gösterir.",
    "Koruyucu topraklama ve uygun koruma düzenekleri birlikte kullanılır. Topraklama iletkeni normal yük akımını taşımak için kullanılmaz. Arıza olduğunda koruma davranışı tesisata ve arıza türüne bağlıdır.",
    "Sigorta aşırı yük ve kısa devrede devreyi keserek tesisatı korur. Kaçak akım koruma cihazı belirli çarpılma risklerini azaltır. Elektrik arızasına yaklaşmadan ve dokunmadan yetkili yardım iste.",
  ],
  summary: "Çarpılma için akım yolu, ısınma için I²R, topraklama için koruyucu dönüş yolu, sigorta için aşırı akım ve kaçak akım koruması için akım farkı düşün.",
  table: {
    headers: ["Durum", "Neyi izle?"],
    rows: electricalProtectionCases.map(({ title, reading }) => [title, reading]),
  },
  examples: [example],
  appendSection: true as const,
};
