import type { AcademyEpisode } from "./academyEpisodes";

export const academyFoundations = [
  {
    id: "parantez-isyani",
    lessonId: "temel-mat-islem-onceligi",
    foundation: true,
    title: "Parantez İsyanı",
    place: "Temel İnşa fotokopi odası",
    hook: "Makine işlemleri ters sırada yapıyor. Hangi tuşun önce çalışacağını bul.",
    scene:
      "Neon sos fotokopi makinesine sıçradı. Şimdi makine 2 + 3 × 4 işlemini her basışta 20 çıkarıyor. Aion, hangi işlemin öne alınacağını gösterirsen hatayı geri alabileceğini söylüyor.",
    method:
      "Önce parantez içi, sonra üs, ardından çarpma ve bölme, en son toplama ve çıkarma yapılır. Aynı basamaktaki işlemleri soldan sağa oku. Her adımda bir işlemi yapıp sonucunu aynı yere yaz.",
    activity: {
      figureTitle: "Uzun işlemde sıra",
      instructions:
        "Parantezden başlayıp adımları sırayla aç. Bölme düğmesinde ekrandaki 12’nin nereden geldiğini söyle.",
    },
    example: {
      question: "18 ÷ 3 × (7 − 5) + 1 kaçtır?",
      steps: [
        "Önce 7 − 5 = 2. İfade 18 ÷ 3 × 2 + 1.",
        "Bölme ve çarpma aynı öncelikte. Soldan sağa 18 ÷ 3 = 6, sonra 6 × 2 = 12.",
        "En son 12 + 1 = 13.",
      ],
    },
    challenge: {
      title: "Ters Sıra Düğmesi",
      question: "15 − 12 ÷ 3 × (6 − 4) işleminin sonucu kaçtır?",
      answers: [
        {
          label: "13",
          feedback:
            "12 ÷ (3 × 2) yapınca işlem değişir. Bölme solda olduğu için önce 12 ÷ 3 yapılır.",
        },
        {
          label: "7",
          correct: true,
          feedback:
            "Parantez 2. Bölme ve çarpma soldan sağa 4 × 2 = 8 verir. Son adım 15 − 8 = 7.",
        },
        {
          label: "2",
          feedback:
            "2 yalnızca parantezin değeri. Bu değeri ifadeye yerleştirip bölme, çarpma ve çıkarmayı sürdür.",
        },
      ],
    },
    ending:
      "Makine artık çarpmayı zamanında yapıyor. Ödül olarak kendi servis fişini düzgün sırayla yazdı.",
  },
  {
    id: "bodrumun-eksi-kati",
    lessonId: "temel-mat-negatif-sayilar",
    foundation: true,
    title: "Bodrumun Eksi Katı",
    place: "Temel İnşa asansörü",
    hook: "Bodrumdaki asansör eksi işaretlerini karıştırdı. Sıfırın iki tarafında yön bul.",
    scene:
      "Asansörün −2. kat düğmesi, “Üç çıkar dersen aşağı mı ineyim, yukarı mı çıkayım?” diye sordu. Aion düğmelere sayı doğrusu taktı. Bir kat, doğrunun üzerinde bir birim.",
    method:
      "Sayı doğrusunda pozitif sayı eklemek sağa, negatif sayı eklemek sola götürür. Çıkarmayı önce zıttını eklemeye çevir. Negatif bir sayıyı çıkarmak, pozitif sayıyı eklemekle aynı işlemdir.",
    activity: {
      figureTitle: "Sayı doğrusu ve yön",
      instructions:
        "Sürgüyle önce −3, sonra +3 ekle. Başlangıç noktası her iki denemede de −2.",
    },
    example: {
      question: "−2 − (−3) hangi kata götürür?",
      steps: [
        "Çıkarılan sayı −3. Onun zıttı +3.",
        "−2 + 3 işlemi, −2’den sağa üç birim gitmek demektir.",
        "−1, 0, 1 noktalarından geçersin. Sonuç +1.",
      ],
    },
    challenge: {
      title: "Asansörün Yeni Emri",
      question: "Asansör −4’te. İşlem −4 − (−6). Son durak hangisi?",
      answers: [
        {
          label: "−10",
          feedback:
            "Bu, −4’e −6 ekleyince bulunur. Burada −6 çıkarılıyor, bu yüzden +6 ekle.",
        },
        {
          label: "−2",
          feedback:
            "Sağa doğru hareket edip sıfırı geçersin. Dördüncü adım sıfır, sonra iki adım daha var.",
        },
        {
          label: "2",
          correct: true,
          feedback:
            "−6’nın zıttı +6. −4’ten sağa altı birim gidince 2’ye ulaşırsın.",
        },
      ],
    },
    ending:
      "Asansör sıfırı geçince alkış bekledi. Aion kat numarasını kontrol edip kapıyı açtı.",
  },
  {
    id: "kesir-terazisi",
    lessonId: "temel-mat-kesirler",
    foundation: true,
    title: "Kesir Terazisi",
    place: "Temel İnşa kantini",
    hook: "Kantin iki eşit tepsiyi farklı dilimledi. Dilim sayısına bakıp karar vermeden büyüklükleri eşitle.",
    scene:
      "Kantin robotu yarım tepsi ile üçte bir tepsiyi toplayıp “Beşte iki tepsi!” diye fiş kesti. Aion iki tepsiyi yan yana koydu. İkisi de aynı büyüklükte, robotun saydığı parçalar farklı büyüklükte.",
    method:
      "Bir kesrin paydası eşit parçaların büyüklüğünü belirler. Aynı bütün için toplama yaparken aynı büyüklükte parçalar kullan. Payı ve paydayı sıfırdan farklı aynı tam sayıyla çarpmak kesrin değerini değiştirmez.",
    activity: {
      figureTitle: "Kesir ne anlatır?",
      instructions:
        "Genişletme katsayısını değiştir. Parça sayısı artarken boyalı uzunluğun sabit kaldığına bak.",
    },
    example: {
      question: "Yarım tepsi ile üçte bir tepsi toplam kaç tepsidir?",
      steps: [
        "Ortak parça boyutu altıda bir. 1/2 = 3/6 ve 1/3 = 2/6.",
        "Aynı büyüklükte 3 ve 2 parça var. 3/6 + 2/6 = 5/6.",
        "Sonuç yarımdan büyük ve bir bütünden küçük olmalı. 5/6 bu aralıkta.",
      ],
    },
    challenge: {
      title: "Fişi Onar",
      question:
        "Kasa 3/4 ve 1/6 tepsiyi topluyor. İki tepsi eşit büyüklükte. Doğru sonuç hangisi?",
      answers: [
        {
          label: "11/12",
          correct: true,
          feedback: "3/4 = 9/12 ve 1/6 = 2/12. Sonuç on ikide birlik 11 parça.",
        },
        {
          label: "4/10",
          feedback:
            "Paydalar toplanmaz. Ayrıca 4/10, ekleme yaptığın başlangıç miktarı 3/4’ten küçük.",
        },
        {
          label: "4/12",
          feedback:
            "Parça boyutunu on ikide bire çevirince parça sayısı da değişir. 3 ve 1 sayıları aynı kalmaz.",
        },
      ],
    },
    ending:
      "Robot fişi düzeltti. Aion kalan bir on ikide biri görünce “Bunu kim yiyecek?” diye sordu.",
  },
] satisfies readonly AcademyEpisode[];
