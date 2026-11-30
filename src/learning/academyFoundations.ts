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
  {
    id: "kacan-virguller",
    lessonId: "temel-mat-ondalik",
    foundation: true,
    title: "Kaçan Virgüller",
    place: "Temel İnşa etiket tezgâhı",
    hook: "Fiyat etiketlerindeki virgüller yer değiştirdi. Yüz parçalı tezgahta doğru büyüklüğü bul.",
    scene:
      "Kantin kasası 0,8’i 0,75’ten küçük sandı ve 80 yüz parçayı 75 diye etiketledi. Aion bozuk etiketi ayırmak için aynı büyüklükte yüz karelik bir ızgara çıkardı.",
    method:
      "Yüzde bir, bir bütünün yüz eşit parçasından biri. Bir ondalık sayıyı sonuna sıfır ekleyerek aynı paydada yazabiliriz. Karşılaştırırken iki sayının aynı basamağındaki rakamlara bak.",
    activity: {
      figureTitle: "Virgülden sonra ne var?",
      instructions:
        "Boyalı kareleri sürgüyle değiştir. Yüzde bir adımın hem kesirdeki payı hem ondalık gösterimi nasıl değiştirdiğine bak.",
    },
    example: {
      question: "0,8 mi, 0,75 mi daha büyük?",
      steps: [
        "0,8 = 0,80. Sekiz onda bir, seksen yüzde bir eder.",
        "80 yüzdelik, 75 yüzdelikten büyük. Bu nedenle 0,8 > 0,75.",
      ],
    },
    challenge: {
      title: "Etiketi Bas",
      question:
        "Izgarada 100 karenin 36’sı boyalı. Hangi etiket aynı oranı iki biçimde doğru gösterir?",
      answers: [
        {
          label: "0,36 ve %36",
          correct: true,
          feedback: "36/100 hem 0,36 hem de %36 yazılır.",
        },
        {
          label: "0,036 ve %36",
          feedback:
            "0,036 binde 36’dır. Izgara bin değil, yüz eşit kareye ayrılmış.",
        },
        {
          label: "0,36 ve %3,6",
          feedback:
            "0,36 = 36/100. Yüzde işareti yüzdelik birimleri sayar, sonuç %36.",
        },
      ],
    },
    ending:
      "Aion doğru etiketi yapıştırdı. Kasa virgülleri geri getirdi ve yüzde işaretini yerlere saçmamaya söz verdi.",
  },
  {
    id: "kuvvet-robotu",
    lessonId: "temel-mat-uslu-koklu-giris",
    foundation: true,
    title: "Kuvvet Robotu ve Kök Kapısı",
    place: "Temel İnşa kareler odası",
    hook: "Robot üsleri çarpan sanıyor. Doğru alanı bulup kare kapının kenarını ölç.",
    scene:
      "Robot laboratuvar zeminini kare fayansla kaplıyor. Dosyada ‘Alan 4³’ yazıyor. Robot bunu 4 × 3 okuyup 12 fayans istedi. Aion metreyi açıp önce alanı hesaplamanı bekliyor.",
    method:
      "Pozitif tam sayı üs, tabanın kaç eş çarpan olarak yazıldığını söyler. Kare bir yüzeyde alan, kenarın karesidir. Karenin kenarını alanın negatif olmayan karekökü verir.",
    activity: {
      figureTitle: "Karekök: kareyi geri al",
      instructions:
        "Karenin kenarını değiştir. Her durumda kenarı kendisiyle çarptığında gösterilen alanı elde ettiğini kontrol et.",
    },
    example: {
      question: "Kare zeminin alanı 4³ birimkareyse kenarı kaç birimdir?",
      steps: [
        "4³ = 4 × 4 × 4 = 64.",
        "8 × 8 = 64. Kenar uzunluğu negatif olamayacağı için √64 = 8.",
      ],
    },
    challenge: {
      title: "Fayans Siparişi",
      question: "Kare kapının alanı 3⁴ birimkare. Kenarı kaç birim?",
      answers: [
        {
          label: "12",
          feedback:
            "3 ve 4’ü doğrudan çarptın. 3⁴, 3’ün dört eş çarpan olarak yazılmasıdır.",
        },
        {
          label: "9",
          correct: true,
          feedback: "3⁴ = (3 × 3) × (3 × 3) = 81. 9 × 9 = 81, kenar 9.",
        },
        {
          label: "81",
          feedback:
            "81 alanın değeri. Kenar uzunluğu için 81’in karekökünü bul.",
        },
      ],
    },
    ending:
      "Kare kapı açıldı. Robot yeni görevine ‘Kök almadan önce alanı oku’ diye not düştü.",
  },
  {
    id: "x-terazisi",
    lessonId: "temel-mat-harfli-ifade-terazi",
    foundation: true,
    title: "X’i Yalnız Bırak",
    place: "Temel İnşa terazi atölyesi",
    hook: "Aynı kutulardan birinin kütlesini bulurken iki kefeyi dengede tut.",
    scene:
      "Atölye terazisinin solunda iki aynı sürpriz kutusu ve 3 kg, sağında 13 kg var. X, kutulardan birinin kütlesinin adı. Aion terazinin iki yanına aynı işlemi yapmanı istiyor.",
    method:
      "Bir eşitliğin iki tarafına aynı miktarı ekler veya iki taraftan aynı miktarı çıkarırsan eşitlik korunur. Sonra her iki tarafı sıfırdan farklı aynı sayıya bölebilirsin. Böylece katsayısı 1 olan bilinmeyeni yalnız bırakırsın.",
    activity: {
      figureTitle: "Denklem: terazi dengesi",
      instructions:
        "Modeldeki terazinin adımlarını aç. Bir kefeden 3 birim çıkarken öteki kefede ne yapıldığını izle.",
    },
    example: {
      question: "2x + 3 = 13 ise x nedir?",
      steps: [
        "İki taraftan 3 çıkar. 2x = 10.",
        "İki tarafı 2’ye böl. x = 5.",
        "Kontrol. 2 × 5 + 3 = 13.",
      ],
    },
    challenge: {
      title: "Atölye Fişi",
      question: "Yeni denge 4x + 6 = 22. Bir kutu kaç kg?",
      answers: [
        {
          label: "7",
          feedback:
            "6’yı sağ tarafta ekleme. Sol kefeden 6 çıkardıysan sağ kefeden de 6 çıkar.",
        },
        {
          label: "16",
          feedback:
            "16, dört kutunun toplam kütlesidir. Bir kutu için 4’e böl.",
        },
        {
          label: "4",
          correct: true,
          feedback: "22 − 6 = 16. Dört kutu 16 kg ise tek kutu 4 kg.",
        },
      ],
    },
    ending:
      "Terazi tekrar dengede. Sürpriz kutunun içinden küçük bir terazi çıktı. Aion onun fişini yarına bıraktı.",
  },
  {
    id: "alan-korsani",
    lessonId: "temel-mat-carpanlara-ayirma-alan",
    foundation: true,
    title: "Alanı Saklayan Korsan",
    place: "Temel İnşa kâğıt limanı",
    hook: "Alanı üç terime ayıran korsanın dikdörtgenini yeniden kur.",
    scene:
      "Korsan dikdörtgen haritanın kenar etiketlerini götürdü. Masada sadece x², 7x ve 12 yazılı alan parçaları kaldı. Aion, sabit iki kenar payının toplamını ve çarpımını birlikte kontrol ediyor.",
    method:
      "(x + a)(x + b) açılınca x² + (a + b)x + ab elde edilir. x’in katsayısı kenarlara eklenen sayıları toplar. Sabit terim bu iki sayıyı çarpar. Alan örneklerinde kenar uzunluklarının uygunluğu ayrıca gözetilir.",
    activity: {
      figureTitle: "Çarpımı ve toplamı tutan çift",
      instructions:
        "Aynı çarpımı veren çiftleri değiştir. Toplamın hangi x katsayısını oluşturduğunu karşılaştır.",
    },
    example: {
      question: "x² + 7x + 12 hangi iki çarpana ayrılır?",
      steps: [
        "Çarpımı 12, toplamı 7 olan çift 3 ve 4.",
        "Çarpanlar (x + 3) ve (x + 4).",
        "Açınca x² + 4x + 3x + 12 = x² + 7x + 12.",
      ],
    },
    challenge: {
      title: "Kalan Harita",
      question: "x² + 9x + 20 ifadesinin çarpanları hangileri?",
      answers: [
        {
          label: "(x + 4)(x + 5)",
          correct: true,
          feedback:
            "4 + 5 = 9 ve 4 × 5 = 20. Hem orta terim hem sabit terim tutuyor.",
        },
        {
          label: "(x + 2)(x + 10)",
          feedback: "2 × 10 = 20 doğru ama 2 + 10 = 12. Orta terim 12x olur.",
        },
        {
          label: "(x + 3)(x + 6)",
          feedback: "3 + 6 = 9 doğru ama 3 × 6 = 18. Sabit terim 20 olmalı.",
        },
      ],
    },
    ending:
      "Korsan haritayı geri verdi. Aion kayıp kenarları bulduğunda korsan ‘çarpanlarımı saydın’ diye şikâyet etti.",
  },
] satisfies readonly AcademyEpisode[];
