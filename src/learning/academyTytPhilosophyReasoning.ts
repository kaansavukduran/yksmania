import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytPhilosophyReasoning = [
  {
    id: "soru-makinesinin-iki-cekmecesi",
    lessonId: "felsefeyi-tanima",
    title: "Soru Makinesinin İki Çekmecesi",
    place: "Felsefe Meydanı soru atölyesi",
    hook: "Bir sorunun gözlemle mi, kavram ve gerekçe tartışmasıyla mı açıldığını incele.",
    scene: [
      { speaker: "Usta", text: "‘Adil olmak nedir?’ kâğıdı sayım kutusuna düştü. Acaba adalet kaç tane?" },
      { speaker: "Aion", text: "Ölçülen sayıyla savunulması gereken ölçütü ayrı çekmecelere koy." },
    ],
    method: "Bazı sorular belirli olgular hakkında ölçüm ve gözlem ister. Felsefi sorular kavramların anlamını, varsayımları veya gerekçeleri sorgulayabilir. Bir tartışma iki tür soruyu birlikte de kullanabilir.",
    activity: { figureTitle: "Felsefi soru ile olgu sorusunu ayır", instructions: "İki soru seç. Yanıt için hangi tür kanıt veya gerekçenin gerektiğini karşılaştır." },
    example: { question: "‘Sınıfta kaç kişi var?’ ve ‘Söz hakkını nasıl adil dağıtırız?’ farklı yollarla nasıl yanıtlanır?", steps: ["İlk soru sayımla yanıtlanabilir.", "İkincisi, adil dağıtım için hangi ölçütün gerekçelendirileceğini sorar."] },
    challenge: {
      title: "İkinci Soru Kartı",
      question: "Hangisi doğrudan bir kavramı ve onun gerekçesini tartışmaya açar?",
      answers: [
        { label: "Karara uymayı hangi koşullarda adil sayabiliriz?", correct: true, feedback: "Adaletin ölçütünü ve bu ölçütü savunacak gerekçeleri istiyor." },
        { label: "Bu karar toplantıda kaç oy aldı?", feedback: "Oy kaydı veya sayım soruyu yanıtlar." },
        { label: "Toplantı kaç dakika sürdü?", feedback: "Saat ve başlangıç–bitiş bilgisi yeterlidir." },
      ],
    },
    ending: "Usta adaleti saymaya çalışmak yerine gerekçe çekmecesini açtı.",
  },
  {
    id: "mantik-koprusu-yanlis-tuglasi",
    lessonId: "felsefe-ile-dusunme",
    title: "Mantık Köprüsünün Yanlış Tuğlası",
    place: "Felsefe Meydanı akıl yürütme köprüsü",
    hook: "Öncüller doğru kabul edildiğinde sonucun zorunlu olup olmadığını denetle.",
    scene: [
      { speaker: "Köprücü", text: "Bir taşın boyası yanlış. Köprünün düzeni de mutlaka yanlış!" },
      { speaker: "Aion", text: "Taşların doğruluğuyla taşların birbirine bağlanışını aynı testte karıştırma." },
    ],
    method: "Tümdengelimde geçerlilik, bütün öncüllerin doğru olduğu bir durumda sonucun yanlış olamamasıdır. Önermelerin gerçek hayattaki doğruluğu ayrı incelenir. Geçerli çıkarımda yanlış öncül bulunabilir.",
    activity: { figureTitle: "Geçerlilik ile doğruluğu ayır", instructions: "Bir örnek seç. Önce öncüllerin gerçekliğini, sonra öncüller doğru olsaydı sonucun zorunlu olup olmayacağını incele." },
    example: { question: "Bütün balıklar memelidir. Hamsi balıktır. Öyleyse hamsi memelidir. Bağlantı nasıl değerlendirilir?", steps: ["Birinci öncül gerçek hayatta yanlıştır.", "Öncüller doğru olsaydı sonuç zorunlu olurdu. Biçim geçerlidir."] },
    challenge: {
      title: "İkinci Çıkarım Köprüsü",
      question: "‘Tüm kuşlar uçar. Penguen bir kuştur. O hâlde penguen uçar.’ Bu akıl yürütme için hangisi uygundur?",
      answers: [
        { label: "Sonuç yanlış olduğu için çıkarım biçimi geçersizdir.", feedback: "Geçerlilik öncüller varsayıldığında sonucun zorunluluğuna bakar." },
        { label: "Biçim geçerli, ilk öncül yanlıştır.", correct: true, feedback: "Bütün kuşlar uçsaydı penguen de uçardı. İlk öncül gerçekte yanlıştır." },
        { label: "Çıkarım geçerli olduğu için bütün öncüller doğrudur.", feedback: "Biçim bir önermenin doğadaki gerçekliğini tek başına belirlemez." },
      ],
    },
    ending: "Köprücü bağlantı planıyla tuğla ölçümünü iki ayrı kutuya kaldırdı.",
  },
  {
    id: "gizli-onculun-kayip-pulu",
    lessonId: "felsefi-okuma-ve-yazma",
    title: "Gizli Öncülün Kayıp Pulu",
    place: "Felsefe Meydanı argüman postası",
    hook: "Açıkça söylenmeyen varsayımı bularak öncül ve sonuç arasındaki bağı sına.",
    scene: [
      { speaker: "Postacı", text: "Gerekçe var, sonuç var. Peki aralarındaki yol pulunu kim çıkardı?" },
      { speaker: "Aion", text: "Sonuca ulaşmak için hangi görünmeyen kuralın doğru olması gerekiyor?" },
    ],
    method: "Örtük öncül, yazarın açıkça yazmadığı ancak kullandığı varsayımdır. Gerekçeyle sonucu ayır. Sonucu gerçekten desteklemek için hangi ek önermenin gerektiğini en az varsayımla ifade et.",
    activity: { figureTitle: "Örtük öncülü görünür kıl", instructions: "İleri ile boş bağlantıyı aç. Çoğunluk kararıyla adalet iddiasını birbirine bağlayan örtük öncülü oku." },
    example: { question: "‘Bu ölçüm tekrarlanamadı, o hâlde bulguya hemen güvenmemeliyiz.’ Hangi varsayım aradaki bağı kurar?", steps: ["Öncül, ölçümün tekrarlanamadığını söylüyor.", "Varsayım, tekrar edilmemiş ölçümlere temkinli yaklaşmanın yerinde olduğunu belirtir."] },
    challenge: {
      title: "İkinci Argüman Pulu",
      question: "‘Bir karar en az etkilenen grubun fikrini aldı. O hâlde adil olduğunu söylemek için yeterli kanıt yok.’ Bu gerekçeyi hangisi en doğrudan destekler?",
      answers: [
        { label: "Kararlar yalnız sayılarla açıklanabilir.", feedback: "En çok etkilenen grupların dinlenmesiyle adalet arasında bağ kurmuyor." },
        { label: "En az etkilenen grubun fikri her zaman yeterlidir.", feedback: "Bu varsayım, yazarın sonucun yetersiz olduğu yönündeki iddiasını desteklemez." },
        { label: "Adaleti değerlendirmek için daha çok etkilenenlerin gerekçeleri de önemlidir.", correct: true, feedback: "Bu öncül yalnız en az etkilenen gruba danışmanın neden yetersiz olabileceğini açıklar." },
      ],
    },
    ending: "Postacı görünmeyen pulu dürüstçe zarfın dışına yazdı.",
  },
  {
    id: "varlik-dolabi-temel-rafi",
    lessonId: "varlik-felsefesi",
    title: "Varlık Dolabının Temel Rafı",
    place: "Felsefe Meydanı varlık arşivi",
    hook: "Bir açıklamanın varlık bakımından neyi temel kabul ettiğini bul.",
    scene: [
      { speaker: "Arşivci", text: "Fikir de taş da dolaba giriyor. Hangi rafın altta olduğu önemli değil." },
      { speaker: "Aion", text: "Görüşler birbirini neyle açıkladıklarına göre ayrılabilir. Temel rafı oku." },
    ],
    method: "Varlık felsefesi var olanın niteliği ve varlık türleri hakkında sorular sorar. Materyalist açıklamada fiziksel varlık temel alınır. Bazı idealist açıklamalarda düşünce, zihin veya idealar temeldir. Ayrımda her görüşün kendi öncülüne bakılır.",
    activity: { figureTitle: "Nitelik sorusu: temel olan nedir?", instructions: "Bir açıklama seç. Açıklayan temel ile açıklanmaya çalışılan görüngüyü ayır." },
    example: { question: "Bir düşünür, zihinsel olayları fiziksel süreçlere dayanarak açıklıyor. Temel olarak neyi alıyor?", steps: ["Açıklanan olay zihinseldir.", "Açıklayan temel fiziksel süreçlerdir."] },
    challenge: {
      title: "İkinci Varlık Rafı",
      question: "Bir düşünür, zihinsel olayların fiziksel süreçlerle açıklanması gerektiğini ve fiziksel varlığın temel olduğunu savunuyor. Hangi yaklaşım daha uyumludur?",
      answers: [
        { label: "Materyalist açıklama", correct: true, feedback: "Düşünür açıklamanın temeline fiziksel varlığı koyuyor." },
        { label: "Fiziksel olanı düşünceden türeten idealist açıklama", feedback: "Sorudaki yaklaşım zihinsel olanı fiziksel süreçle açıklıyor. Yön ters." },
        { label: "Varlığın ne olduğunu sormayan bir yazım kuralı", feedback: "Verilen görüş varlığın niteliği ve önceliğiyle ilgileniyor." },
      ],
    },
    ending: "Arşivci ‘neyin neyle açıklandığını’ rafın üzerine yazdı.",
  },
  {
    id: "bilgi-dedektifinin-uc-damgasi",
    lessonId: "bilgi-felsefesi",
    title: "Bilgi Dedektifinin Üç Damgası",
    place: "Felsefe Meydanı bilgi masası",
    hook: "İnanmak, doğru çıkmak ve gerekçeye sahip olmak arasındaki farkı gör.",
    scene: [
      { speaker: "Dedektif", text: "Zili tahmin ettim ve doğru çıktı. Tahmin kâğıdına ‘kesin olarak biliyordum’ yazdım." },
      { speaker: "Aion", text: "Tahminin doğru olmuş. Bu sonucu önceden destekleyen bir dayanağın var mıydı?" },
    ],
    method: "Bilgi felsefesi bilginin imkânını, kaynağını ve doğruluk ölçütlerini inceler. Doğru çıkan inanç, gerekçeli bilgi olma koşullarını kendiliğinden karşılamaz. Geleneksel yaklaşım inanç, doğruluk ve gerekçeyi ayrı sınar.",
    activity: { figureTitle: "Dört temel soruyu aynı örnekte ayır", instructions: "Aynı örnekte bilginin imkânı, kaynağı ve doğrulukla ilgili farklı soruları aç." },
    example: { question: "Bir öğrenci zarın altı geleceğini kanıtsız öngörüyor, zar altı geliyor. Hangi öğe açıkça eksik?", steps: ["Öğrenci sonucu öngörmüş ve sonuç doğru çıkmış.", "Öngörüyü önceden destekleyen gerekçe verilmemiş."] },
    challenge: {
      title: "İkinci Bilgi Dosyası",
      question: "Elif perde arkasındaki kutunun mavi olduğunu rastgele söylüyor. Perde açıldığında kutu gerçekten mavi. Bu olayda hangi ayrım gösteriliyor?",
      answers: [
        { label: "Elif yanlış bir inanca sahipti.", feedback: "Kutu gerçekten mavi. İnanç sonuç olarak doğru çıkmıştır." },
        { label: "Doğru çıkan tahminin gerekçesi ayrıca aranır.", correct: true, feedback: "Doğruluk var. Tahmin öncesinde Elif’in neye dayandığına dair gerekçe yok." },
        { label: "Rastgele her tahmin bilgi sağlar.", feedback: "Bir tahminin doğru çıktığı tek örnek, bütün tahminlere genellenemez." },
      ],
    },
    ending: "Dedektif doğru damgasının yanına gerekçe için ayrı bir kutu ekledi.",
  },
] satisfies AcademyEpisode[];
