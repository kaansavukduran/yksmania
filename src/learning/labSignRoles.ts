import type { GuideSection } from "./guides/types";

export const labSignRolesTitle = "Donanım ve çalışma alanı işaretleri";

export const labSignRoles = [
  { id: "gloves", name: "Koruyucu eldiven", role: "Donanım", detail: "Yapılan işe uygun eldiveni öğretmenin yönergesine göre seç. Her eldiven her kimyasala veya sıcaklığa uygun değildir." },
  { id: "goggles", name: "Koruyucu gözlük", role: "Donanım", detail: "Göze sıçrama ihtimali olan işlerde uygun koruyucu gözlük kullan. Normal gözlük aynı korumayı sağlamayabilir." },
  { id: "coat", name: "Laboratuvar önlüğü", role: "Donanım", detail: "Yönergeye göre önlük veya gerekli koruyucu giysiyi kullan. Giysi açıkta kalan bölgelerin ve gözün korunmasının yerini almaz." },
  { id: "toxic", name: "Toksik madde uyarısı", role: "Alan veya etkinlik uyarısı", detail: "Ürünün üzerindeki gerçek etiketi ve güvenlik bilgi formunu öğretmenle kontrol et. Toksik maddeyi kokusundan tanımaya çalışma." },
  { id: "sharp", name: "Kesici ve delici araç", role: "Alan veya etkinlik uyarısı", detail: "Kesici parçayı kontrolsüz bırakma. Kırık veya keskin parça varsa dokunmadan öğretmene bildir." },
  { id: "hot", name: "Sıcak yüzey", role: "Alan veya etkinlik uyarısı", detail: "Sıcak bir kap soğuk bir kapla aynı görünebilir. Öğretmenin belirttiği araç ve sıcaklık kontrolünü kullan." },
  { id: "glass", name: "Kırılabilir cam", role: "Alan veya etkinlik uyarısı", detail: "Camı çatlak olup olmadığına bakarak kontrol et. Ani sıcaklık değişiminden ve darbelerden koru." },
  { id: "fire", name: "Yangın tehlikesi", role: "Alan veya etkinlik uyarısı", detail: "Isı ve tutuşturucu kaynaklarla ilgili çalışma kurallarını oku. Bir ürünün alevlenirlik sınıfını kendi etiketinden doğrula." },
  { id: "electric", name: "Elektrik tehlikesi", role: "Alan veya etkinlik uyarısı", detail: "Açık iletken veya hasarlı kabloya dokunma. Ekipmanı kullanmadan öğretmene bildir." },
  { id: "radiation", name: "İyonlaştırıcı radyasyon", role: "Ayrı uyarı sistemi", detail: "Üç kanatlı işaret radyasyon tehlikesini belirtir. Kırmızı çerçeveli kimyasal GHS piktogramlarındaki dokuz koddan biri değildir." },
] as const;

export const labSignRolesTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İşaret", "İşlev", "İlk düşünce"],
  rows: labSignRoles.map(({ name, role, detail }) => [name, role, detail]),
};
