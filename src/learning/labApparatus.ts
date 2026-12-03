import type { GuideSection } from "./guides/types";

export const labApparatusTitle = "Laboratuvar aracını biçimi ve göreviyle tanı";
export const labApparatusComparisonsTitle = "Benzer görünen üç araç çifti";

export const labApparatus = [
  { id: "flask", name: "Cam balon", form: "Yuvarlak gövde ve uzun boyun", material: "Cam", purpose: "Uygun türü bir deney düzeneğinde sıvıyla çalışmak veya sıvıyı ısıtmak için kullanılabilir." },
  { id: "crucible", name: "Kroze", form: "Küçük derin kap", material: "Porselen veya uygun metal", purpose: "Yüksek sıcaklığa uygun küçük örnek kabıdır." },
  { id: "spatula", name: "Spatül", form: "Uzun sap ve küçük düz uç", material: "Metal, plastik veya cam", purpose: "Katı örneğin küçük bir bölümünü almak ve aktarmak için kullanılır." },
  { id: "separator", name: "Ayırma hunisi", form: "Armut gövde, musluk ve alt çıkış", material: "Cam", purpose: "Birbirine karışmayan sıvı fazları ayrı toplamak için kullanılır." },
  { id: "funnel", name: "Huni", form: "Geniş ağızdan daralan koni", material: "Cam veya uygun plastik", purpose: "Sıvıyı dar ağızlı kaba aktarmaya, uygun filtre eklenince süzmeye yardım eder." },
  { id: "tripod", name: "Sacayak", form: "Üç ayağın taşıdığı üst halka", material: "Metal", purpose: "Isıtma düzeninde üstteki uygun kabı destekler." },
  { id: "rod", name: "Baget", form: "Düz, ince çubuk", material: "Cam", purpose: "Sıvıların karıştırılmasında veya bazı aktarmalarda kullanılır." },
  { id: "lamp", name: "İspirto ocağı", form: "Fitilli küçük yakıt kabı", material: "Gövde cam veya metal olabilir", purpose: "Uygun, gözetimli düzeneklerde ısı kaynağı olarak kullanılır." },
  { id: "watch", name: "Saat camı", form: "Sığ ve içbükey yuvarlak yüzey", material: "Cam", purpose: "Küçük katı örneği tutmak veya uygun koşullarda kurutmak için kullanılır." },
  { id: "thermometer", name: "Termometre", form: "Ölçekli sıcaklık göstergesi", material: "Türüne göre değişir", purpose: "Sıcaklığı ölçer. Dereceli bir sıvı yüksekliği hacim ölçeğiyle karıştırılmamalıdır." },
  { id: "tube", name: "Deney tüpü", form: "Dar ağız ve yuvarlak dip", material: "Cam veya uygun plastik", purpose: "Küçük örneklerle çalışmaya yarar. Isıya dayanım kullanılan türe bağlıdır." },
  { id: "mortar", name: "Havan ve tokmak", form: "Kalın çanak ve öğütme parçası", material: "Porselen, cam veya uygun metal", purpose: "Uygun katı örneği daha küçük parçalara öğütmeye yarar." },
] as const;

export const labInstrumentPairs = [
  { left: "Cam balon", right: "Balon joje", feature: "Joje boynunda belirli son hacim çizgisi.", use: "Joje, belirli toplam hacme hazırlamak için kullanılır." },
  { left: "Pipet", right: "Mezür", feature: "Pipet bir alma ve aktarma aracı. Mezürün haznesi dereceli bir silindir.", use: "Belirli küçük hacmi aktarmak için uygun pipet, yaklaşık okumalar için mezür seçilebilir." },
  { left: "Ayırma hunisi", right: "Büret", feature: "İkisinde de musluk olabilir. Huni geniş gövdeli, büret uzun ve dereceli.", use: "Huni iki sıvı fazı ayırır. Büret verilen sıvı hacmini ölçmeye yardım eder." },
] as const;

export const labApparatusTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Araç", "Ayırt edici biçim", "Malzeme örneği", "Başlıca görevi"],
  rows: labApparatus.map(({ name, form, material, purpose }) => [name, form, material, purpose]),
};

export const labApparatusComparisons: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Karşılaştırılan araçlar", "Biçimde aranacak fark", "Göreve göre seçim"],
  rows: labInstrumentPairs.map(({ left, right, feature, use }) => [`${left} ve ${right}`, feature, use]),
};
