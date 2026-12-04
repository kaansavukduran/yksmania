export const chromatinPackagingTitle = "DNA hücrede nerede ve nasıl paketlenir?";

export const chromatinPackagingSteps = [
  { name: "Gen ve DNA", detail: "Gen, işlevli bir RNA ya da protein ürünüyle ilişkili bir DNA bölgesidir. Çizimde renkli işaret DNA’nın yalnız bir bölümünü seçer." },
  { name: "Nükleozom", detail: "DNA, histon proteinlerinden oluşan çekirdeğin çevresine sarılır. DNA ile histon çekirdeği birlikte nükleozomu oluşturur." },
  { name: "Kromatin", detail: "Nükleozomlar ve aralarındaki DNA bağları daha büyük ve değişebilen kromatin düzenine katılır. Histonlar DNA dizisinin parçaları değildir." },
  { name: "Yoğun kromozom", detail: "Bölünme sırasında kromatin daha yoğun görünür. Çizimdeki X, iki kardeş kromatit taşıyan tek eşlenmiş kromozomdur." },
] as const;

export const chromatinPackagingSupplement = {
  title: chromatinPackagingTitle,
  figureTitle: chromatinPackagingTitle,
  paragraphs: ["Görüntüyü dört adımda değiştir. İlk adımda genin DNA üzerindeki yerini, ikinci adımda DNA’nın histonla ilişkisini göster. Son adımda iki kardeş kromatidin birlikte nasıl tek eşlenmiş kromozom olarak sayıldığını kontrol et."],
  summary: "Gen DNA’nın bir bölgesidir. Nükleozom DNA ile histonlardan oluşur. Kromozomun çizimde yoğunlaşmış görünümü, DNA’nın farklı bir maddeye dönüştüğü anlamına gelmez.",
};
