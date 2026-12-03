import type { GuideSection } from "./guides/types";

export const workplacePictogramsTitle = "Tehlike işaretinin içindeki biçimi oku";
export const workplacePictogramsSource = "https://www.osha.gov/hazcom/pictograms";

export const workplacePictograms = [
  { code: "GHS01", name: "Patlayan bomba", shape: "Merkezden dışarı saçılan parçalar", meaning: "Belirli patlama tehlikeleri.", sample: "Bir tehlike sınıfını belirtir. İşaretin yanında ürünün tehlike ifadelerini oku." },
  { code: "GHS02", name: "Alev", shape: "Yatay çizgi üzerinde tek alev", meaning: "Alevlenirlik ve ilgili fiziksel tehlikeler.", sample: "Etanol veya aseton içeren bazı ürünlerde görülebilir. Ürün etiketini kontrol et." },
  { code: "GHS03", name: "Çember üzerinde alev", shape: "Dolu alevin altında boş çember", meaning: "Oksitleyici tehlike.", sample: "Bazı ürünler başka maddelerin yanmasını şiddetlendirebilir. Çemberi alev işaretinden ayır." },
  { code: "GHS04", name: "Gaz tüpü", shape: "Eğik duran siyah tüp", meaning: "Basınç altında gaz.", sample: "Bir basınçlı gaz tüpünde görülebilir. Etikette gazın türü ve saklama bilgisi de bulunur." },
  { code: "GHS05", name: "Aşındırıcı", shape: "El ve yüzey üzerine damlayıp aşınma oluşturan iki tüp", meaning: "Ciddi deri veya göz hasarı ya da metallere aşındırıcı etki.", sample: "Bazı derişik ürünlerin etiketinde bulunur. Hangi etkinin sınıflandırıldığını ürün etiketinden öğren." },
  { code: "GHS06", name: "Kafatası ve çapraz kemikler", shape: "Bir kafatasının altında çapraz iki kemik", meaning: "Akut toksisitenin belirli kategorileri.", sample: "Kısa süreli maruziyetle oluşabilecek ciddi zehirlenme tehlikesini bildirir." },
  { code: "GHS07", name: "Ünlem", shape: "Siyah ünlem işareti", meaning: "Bazı tahriş, duyarlılık veya zararlı etki kategorileri.", sample: "İşaret tek başına hangi etkinin söz konusu olduğunu göstermez. Tehlike ifadesini birlikte oku." },
  { code: "GHS08", name: "Sağlık tehlikesi", shape: "Göğsünde yıldız biçimi olan insan silüeti", meaning: "Belirli ciddi sağlık tehlikeleri.", sample: "Uzun süreli veya belirli organları etkileyebilen bazı tehlikeler bu şekille gösterilir." },
  { code: "GHS09", name: "Sucul çevre tehlikesi", shape: "Kuru ağaç ve yana yatmış balık", meaning: "Sucul canlılara yönelik tehlike.", sample: "Her kimyasal bu işareti taşımaz. Ürünün sınıflandırması ve etiket bilgisi gerekir." },
] as const;

export const workplacePictogramsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kod", "Biçim", "Tehlike", "Etiketi okurken"],
  rows: workplacePictograms.map(({ code, shape, meaning, sample }) => [code, shape, meaning, sample]),
};
