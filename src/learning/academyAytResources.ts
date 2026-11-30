import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytResources = [
  {
    id: "guc-istasyonunun-iki-sayaci",
    lessonId: "ayt-enerji-kaynaklari-gelismeler",
    title: "Güç İstasyonunun İki Sayacı",
    place: "Kimya Atölyesi enerji kontrol odası",
    hook: "Girdi enerjisiyle yararlı çıktıyı ayır. Enerji seçeneklerini aynı hizmet üzerinden karşılaştır.",
    scene: [
      { speaker: "Şebekeci", text: "En büyük giriş sayacının başına zafer bayrağı diktim. Çıkış sayacını okumadım." },
      { speaker: "Aion", text: "Okulun ihtiyacı girişte yazan sayı değil. Kullanılabilir çıkışı hesaplayalım." },
    ],
    method: "Yararlı çıktı = giriş enerjisi × verim. Kaynak seçerken aynı yararlı enerji veya aynı hizmet üzerinden karşılaştırma yapılır. Fosil yakıtlar, güneş, rüzgâr ve diğer seçeneklerin emisyonu, sürekliliği ve kaynak kullanımı ayrıca ölçülür. Tek bir verim yüzdesi bütün etkileri göstermez.",
    activity: { figureTitle: "Isıl değer ile verim farklıdır", instructions: "Modelde ısıl girdi ile dönüşüm verimini ayrı oku. Son çıkışın ikisine de bağlı olduğunu denetle." },
    example: { question: "100 kWh girişin %40’ı yararlı çıkış veriyor. Çıkış ne kadar?", steps: ["%40 = 0,40.", "100 × 0,40 = 40 kWh."] },
    challenge: {
      title: "Okulun Çıkış Sayacı",
      question: "A sistemi 120 kWh girişte %25, B sistemi 80 kWh girişte %50 verimle çalışıyor. Yararlı çıktı hakkında hangisi doğrudur?",
      answers: [
        { label: "B, A’dan 10 kWh fazla yararlı enerji verir.", correct: true, feedback: "A 30 kWh, B 40 kWh verir. Fark 10 kWh." },
        { label: "A, B’den 40 kWh fazla yararlı enerji verir.", feedback: "40 kWh giriş farkıdır. Yararlı çıktı hesaplanırken verimle çarpılır." },
        { label: "İki sistem de 60 kWh yararlı enerji verir.", feedback: "İki farklı verimi kendi girişlerine uygula. %25 ve %50 aynı çarpan değildir." },
      ],
    },
    ending: "Şebekeci bayrağı kaldırdı. Çıkış, maliyet ve çevre etkisi için üç ayrı satır açtı.",
  },
  {
    id: "bardak-hesabinin-kayip-paydatasi",
    lessonId: "ayt-surdurulebilirlik-geri-donusum",
    title: "Bardak Hesabının Kayıp Paydası",
    place: "Kimya Atölyesi yeniden kullanım gişesi",
    hook: "Tek kullanım ile tekrar kullanımı aynı hizmet sayısında karşılaştır.",
    scene: [
      { speaker: "Gişeci", text: "Bardağın ilk maliyetini gördüm. On kez kullanılsa da aynı etiket kalır." },
      { speaker: "Aion", text: "Her kullanımın payını ve başlangıç maliyetini aynı defterde göster." },
    ],
    method: "Yaşam döngüsü karşılaştırmasında önce eşit hizmeti tanımla. Tek kullanımlık üründe her hizmet bir yeni ürün gerektirir. Tekrar kullanımda başlangıç etkisi ile her yıkama veya bakımın etkisini birlikte say. Sonuç verilen sayı ve koşullara bağlıdır.",
    activity: { figureTitle: "Karşılaştırmanın işlevsel birimi", instructions: "Sürgüyle kullanım sayısını değiştir. Başlangıç etkisini ve tekrarlanan kullanım etkisini iki eğriden oku." },
    example: { question: "Tek kullanım 5, tekrar kullanımlık başlangıç 18 ve her kullanım 2 birim. İki kullanımda hangisi daha düşüktür?", steps: ["Tek kullanım toplamı 2·5 = 10.", "Tekrar kullanım 18 + 2·2 = 22. İki kullanımda 10 daha düşüktür."] },
    challenge: {
      title: "Sekiz İçecek İçin Karşılaştırma",
      question: "Verilen modelde tek kullanımlık bardak her içecek için 5 etki birimi. Tekrar kullanılabilir bardak için ilk üretim 18, her içecek için temizlik 2 birim. Sekiz içecekte hangisi ne kadar etki oluşturur?",
      answers: [
        { label: "Tekrar kullanım 34, tek kullanım 40 birim", correct: true, feedback: "18 + 8·2 = 34. Aynı sekiz hizmet için diğer toplam 8·5 = 40." },
        { label: "Tekrar kullanım 18, tek kullanım 40 birim", feedback: "18 yalnız üretim. Sekiz temizliğin etkisi de hesapta kalır." },
        { label: "Tekrar kullanım 34, tek kullanım 5 birim", feedback: "5 bir hizmetin etkisi. İki seçenekte de sekiz içeceği hesapla." },
      ],
    },
    ending: "Gişeci karşılaştırma fişinin başına hizmet sayısını yazdı.",
  },
  {
    id: "nanokupun-yeni-komsulari",
    lessonId: "ayt-nanoteknoloji-gelismeler",
    title: "Nanoküpün Yeni Komşuları",
    place: "Kimya Atölyesi yüzey maketi",
    hook: "Aynı maddenin küçük parçalara ayrılmasında hacim korunurken açık yüzeyin artmasını hesapla.",
    scene: [
      { speaker: "Küpçü", text: "Kütle aynı. Yeni parçaların tüm yüzleri toplandığında alan da aynı yazılmalı." },
      { speaker: "Aion", text: "Kesince içeride saklı kalan komşu yüzler dışarı açılır. Her küçük küpü ayrı say." },
    ],
    method: "Katı tek küpün her kenarını n eş parçaya bölüp parçaları ayırırsan n³ küçük küp oluşur. Her birinin yüzeyi eski küpün yüzeyinin 1/n²’si olur. Toplam açık alan n katına çıkar, toplam hacim aynıdır. Bu, bazı küçük parçacıkların çevreyle daha çok temas etmesini açıklar.",
    activity: { figureTitle: "Kesmeyle toplam yüzey artışı", instructions: "Parça sayısını değiştir. Tek parça yüzeyi azalırken bütün ayrılmış parçaların alan toplamını ve hacmini birlikte izle." },
    example: { question: "Bir kenar ikiye bölünürse açık alan nasıl değişir?", steps: ["Sekiz küçük küp oluşur; tek küpün yüzeyi eski yüzeyin dörtte biri.", "8/4 = 2. Toplam açık alan iki kat olur."] },
    challenge: {
      title: "Küpçünün Üçlü Kesimi",
      question: "Bir küpün her bir kenarı üç eş parçaya ayrılıyor. Küçük küpler tamamen birbirinden ayrıldığında toplam yüzey ve hacim ilk küpe göre nasıl değişir?",
      answers: [
        { label: "Yüzey üç katına çıkar, hacim aynı kalır.", correct: true, feedback: "27 küpün her biri ilk yüzeyin dokuzda birine sahip. 27/9 = 3. Hacim kaybı yok." },
        { label: "Yüzey aynı kalır, hacim üç katına çıkar.", feedback: "Kesim madde eklemiyor. Yeni açılan iç yüzler alanı artırıyor." },
        { label: "Yüzey 27 katına çıkar, hacim aynı kalır.", feedback: "27 parça sayısı. Her parçanın yüzeyi ilk küp kadar büyük değildir." },
      ],
    },
    ending: "Küpçü hacim etiketini korudu, yüzey etiketini yeniden hesapladı.",
  },
] satisfies AcademyEpisode[];
