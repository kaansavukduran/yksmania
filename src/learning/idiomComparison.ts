export const idiomComparisonTitle = "Aynı olayı iki söyleyişle oku";

export const passages = [
  {
    title: "Ekip sözcüsü", actor: "Ekip", outcome: "Deniz’e verilen değer azalır", otherActor: "Deniz", otherOutcome: "Arkadaşlarının söylediklerini işitmez",
    opening: "Ekip, duyurusunu yazması için Deniz’i seçti. Deniz sonucu iki kez çarpıtarak aktardı.",
    subject: "Deniz, arkadaşlarının ",
    idiom: "gözünden düştü", plain: "gözünde değerini yitirdi", different: "söylediklerini duymadı",
    image: "Düşme hareketi, Deniz’e verilen değerin azalmasını göz önüne getiriyor.",
    meaning: "Arkadaşları Deniz’e eskisi kadar değer vermiyor.",
    difference: "Son söz Deniz’in başkalarını duymasını anlatır. Ekiptekilerin onun hakkındaki değerlendirmesini açıklamaz.",
    kind: "Deyim",
  },
  {
    title: "Balkondaki saksı", actor: "Komşu", outcome: "Çiçeklerin bakımını üstlenir", otherActor: "Komşu", otherOutcome: "Çiçeklere kısa süre bakar",
    opening: "Selin uzaktayken komşusu her gün saksıların toprağına baktı ve kuruyanları suladı.",
    subject: "Komşusu çiçeklere ",
    idiom: "göz kulak oldu", plain: "baktı ve onları gözetti", different: "uzaktan şöyle bir baktı",
    image: "Göz ve kulak birlikte anılınca sürekli gözetme işi canlanıyor.",
    meaning: "Komşu, çiçeklerin bakımını üstlendi.",
    difference: "Şöyle bir bakmak kısa bir gözlemdir. Günlerce bakım üstlenme anlamını taşımaz.",
    kind: "Deyim",
  },
  {
    title: "Sınıf kitaplığı", actor: "Haftalık küçük katkılar", outcome: "Zaman içinde birikim sağlar", otherActor: "Herhangi bir iş", otherOutcome: "Hemen sonuç verir",
    opening: "Her hafta kenara birkaç lira koyan öğrenciler dönem sonunda sınıflarına kitap aldı. Öğretmenleri olanı bir sözle anlattı.",
    subject: "",
    idiom: "Damlaya damlaya göl olur", plain: "Küçük birikimler zamanla büyür", different: "Bütün işler hemen sonuç verir",
    image: "Tek tek damlalardan bir göle geçiş, küçük katkıların toplamını görünür kılıyor.",
    meaning: "Küçük katkıların sürekliliği büyük bir birikim sağlayabilir.",
    difference: "Hemen sonuç almak, metindeki zaman içinde birikmenin tersidir.",
    kind: "Atasözü",
  },
] as const;

export const idiomComparisonSupplement = {
  title: idiomComparisonTitle, figureTitle: idiomComparisonTitle, appendSection: true as const,
  paragraphs: [
    "Bir sözün anlamını sınamak için geçtiği cümleyi koru. Önce kalıplaşmış sözü oku. Sonra yerine açık bir ifade koy. Aynı kişi hâlâ aynı işi mi yapıyor? Olay değişmeden de sözün uyandırdığı görüntü değişebilir.",
    "Deyim burada tek bir durumu anlatıyor. Atasözü örneğinde sınıfın yaşadığı olay daha genel bir gözleme bağlanıyor. İfadeye yalnız mecaz içerip içermediğine bakarak tür adı verme.",
  ],
  recall: [{
    prompt: "“Hatasını fark edince yüzü kızardı.” cümlesinde “utandı” karşılığına karar vermek için ne ararsın?",
    answer: "Olayın duygusal bağlamını ararım. Hatasından çekinmesi utanma anlamını destekler. Sıcakta yüzünün kızarması tek başına utanmanın kanıtı değildir.",
  }],
  summary: "Önce olayı ve kişileri sabit tut. Kalıbın yerine yalın bir karşılık koy. Kimin ne yaptığını ve söyleyişin hangi görüntüyü çağrıştırdığını ayrı ayrı karşılaştır.",
};
