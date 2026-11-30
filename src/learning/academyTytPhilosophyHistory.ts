import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytPhilosophyHistory = [
  {
    id: "arkhe-torbasi-ilk-madde",
    lessonId: "ilk-cag-felsefesi",
    title: "Arkhe Torbasının İlk Maddesi",
    place: "Felsefe Meydanı eski doğa atölyesi",
    hook: "Çeşitli doğa olaylarının altında hangi ortak ilkenin düşünüldüğünü ayır.",
    scene: [
      { speaker: "Torbacı", text: "Su da ateş de yerde duruyor. Hepsini sıraya koyunca ilk gördüğümü ilk neden ilan ettim." },
      { speaker: "Aion", text: "İlk neden burada gözlem sırası değil. Filozof çeşitliliği neyle açıklıyor?" },
    ],
    method: "Arkhe sorusu, değişik varlıkların altında hangi temel ilke ya da ilkelerin düşünülebileceğini araştırır. Bazı İlk Çağ filozofları tek bir başlangıç, bazıları birden fazla temel unsur önerir.",
    activity: { figureTitle: "Arkhe: çokluğun ortak ilkesi", instructions: "Farklı ilk neden kartlarını karşılaştır. Her görüşün kaç temel unsur öne sürdüğünü söyle." },
    example: { question: "Bir görüş, varlıkları tek maddeyle açıklıyor. Başka bir görüş birkaç temel unsurun birleşip ayrıldığını söylüyor. Bu görüşler hangi soruda buluşur?", steps: ["İkisi de doğadaki çeşitliliği açıklamaya çalışır.", "Fark, açıklamayı tek veya birden çok ilkeye dayandırmalarıdır."] },
    challenge: {
      title: "İkinci İlk Neden Kaydı",
      question: "Bir düşünür doğadaki değişimleri toprak, su, hava ve ateşin farklı oranlarda birleşip ayrılmasıyla açıklar. Bu görüşün ayırt edici özelliği nedir?",
      answers: [
        { label: "Doğayı tek bir temel unsurla açıklar.", feedback: "Dört ayrı unsur sayılıyor." },
        { label: "Değişimi birden çok temel unsurla açıklar.", correct: true, feedback: "Birleşme ve ayrılma dört temel unsura dayanıyor." },
        { label: "Doğal olaylarda hiçbir temel ilke aramaz.", feedback: "Verilen unsurlar tam bu açıklamanın temeli olarak kullanılıyor." },
      ],
    },
    ending: "Torbacı gözlem sırası ile açıklama ilkesini iki ayrı fişte tuttu.",
  },
  {
    id: "tumelin-sandalyeler-listesi",
    lessonId: "orta-cag-felsefesi",
    title: "Tümelin Sandalyeler Listesi",
    place: "Felsefe Meydanı tümeller salonu",
    hook: "Tek tek varlıklarla çok sayıda örneğe uygulanan ortak kavramı ayır.",
    scene: [
      { speaker: "Saloncu", text: "Her sandalyeye tek tek baktım. Katalogdaki ‘sandalye olma’ adı için de bir koltuk ayırdım." },
      { speaker: "Aion", text: "Ortak kavramın tek tek sandalyeler gibi ayrıca var olup olmadığı tam tartışma konusu." },
    ],
    method: "Bir tümel, birden çok örneğe uygulanabilen ortak bir kavram veya nitelik olarak tartışılır. Tümeller tartışması, böyle bir ortaklığın ayrı bir varlık mı, nesnelerde ortak bir özellik mi, yoksa kavram veya ad düzeyinde mi ele alınacağını sorar.",
    activity: { figureTitle: "Tümel nedir?", instructions: "İki yaklaşımı aç. Birçok tekile uygulanan ortak kavramın statüsünü nasıl farklı açıkladıklarını karşılaştır." },
    example: { question: "Bir sınıfta üç ayrı üçgen çizilmiş. ‘Üçgen’ ile tahtadaki her çizim arasında nasıl bir fark var?", steps: ["Her çizim belirli bir örnektir.", "Üçgen kavramı, çizimlerin hepsine ve başka örneklere de uygulanır."] },
    challenge: {
      title: "İkinci Tümel Fişi",
      question: "Bir görüş, tek tek ağaçların var olduğunu ama ‘ağaçlık’ diye onlardan ayrı bağımsız bir varlığın bulunduğunu kabul etmiyor. Bu görüş hangi problemi ele alıyor?",
      answers: [
        { label: "Çağdaş bilimde bir deneyin süresini", feedback: "Metin deney süresi vermiyor. Tekil örnekler ve ortak kavramı karşılaştırıyor." },
        { label: "Bir ağacın ne kadar su tükettiğini", feedback: "Görüş biyolojik bir ölçüm yapmıyor. Ortak kavramın varlık statüsünü sorguluyor." },
        { label: "Tümellerin varlık statüsünü", correct: true, feedback: "Sorulan, ortak kavramın tekil örneklerden bağımsız var olup olmadığıdır." },
      ],
    },
    ending: "Saloncu tekil sandalyeleri yerinde bıraktı, tümel için tartışma panosu açtı.",
  },
  {
    id: "ceviri-masasinin-acilan-penceresi",
    lessonId: "ronesans-felsefesi",
    title: "Çeviri Masasının Açılan Penceresi",
    place: "Felsefe Meydanı metin atölyesi",
    hook: "Çeviriyle kaynaklara erişmenin düşünceyi nasıl genişletebildiğini incele.",
    scene: [
      { speaker: "Kâtip", text: "Yeni çeviri geldi. Bir metin açılınca diğer bütün metinleri çöpe atıyorum!" },
      { speaker: "Aion", text: "Yeni erişim, eskisini inceleme ve karşılaştırma olanağı verir. Araştırmacılar bu metinlerle ne yaptı?" },
    ],
    method: "Rönesans düşüncesi antik kaynakların yeniden okunması, hümanizm, bilimsel araştırmalar ve eğitimde değişim gibi birden fazla etkenle gelişti. Çeviriler ve basım, düşünürlere metinleri karşılaştırma ve kaynaklara erişme olanağı sağladı.",
    activity: { figureTitle: "Çeviri metne erişimi değiştirir", instructions: "Bir metnin dar dolaşımı ile yeni okurlara ulaşmasını karşılaştır. Tartışmanın hangi adımda genişlediğini söyle." },
    example: { question: "Bir antik metnin çevrilmesi daha çok okura ulaşıyor. Bundan hemen hangi değişim çıkar?", steps: ["Okurlar birinci elden daha çok metin görebilir.", "Karşılaştırma olanağı genişler. Herkesin aynı görüşe geçmesi gerekmez."] },
    challenge: {
      title: "İkinci Okuma Ağı",
      question: "Bir dönemde antik metinlerin çevirileri dolaşıma giriyor. Araştırmacılar eski açıklamaları karşılaştırıp kendi sorularını kuruyor. Süreci hangi ifade en iyi açıklar?",
      answers: [
        { label: "Metin erişimi karşılaştırmalı incelemeyi destekliyor.", correct: true, feedback: "Çeviri daha çok kaynağa ulaşmayı ve kaynaklar arasında karşılaştırmayı mümkün kılıyor." },
        { label: "Bütün tarihsel birikim bir anda yok ediliyor.", feedback: "Verilen metinler yeniden okunuyor. Birikimin yok edilmesi anlatılmıyor." },
        { label: "Yeni soru sormak imkânsız hâle geliyor.", feedback: "Araştırmacıların yeni sorular kurduğu açıkça belirtilmiş." },
      ],
    },
    ending: "Kâtip masada karşılaştırma yapmaya yetecek kadar pencere açtı.",
  },
  {
    id: "sozlesme-salonunun-haritasiz-ulkesi",
    lessonId: "15-17-yuzyil-felsefesi",
    title: "Sözleşme Salonunun Haritasız Ülkesi",
    place: "Felsefe Meydanı düşünce deneyi",
    hook: "Bir düşünce deneyinin tarihsel kayıt ile gerekçe modeli arasındaki yerini ayırt et.",
    scene: [
      { speaker: "Haritacı", text: "Ortak yönetim kurulmadan önceki haritayı arıyorum. Hobbes’a göre bunu arşivde görmüş olmalıyız!" },
      { speaker: "Aion", text: "Önce şunun ne işe yaradığını düşün. Ortak otorite yokmuş gibi varsaymak bir gerekçeyi açıklayabilir." },
    ],
    method: "Hobbes’un doğal durum tasviri, ortak bir otoritenin yokluğunu düşünerek güvenlik ve siyasal düzen problemini açar. Toplum sözleşmesi, insanların ortak otoriteyi hangi gerekçeyle kabul edebileceklerini açıklayan bir modeldir.",
    activity: { figureTitle: "Hobbes: doğal durum bir düşünsel model", instructions: "Ortak otorite, güvenlik ve sözleşme adımlarını sırayla aç. Her adımı bir gerekçeyle bağla." },
    example: { question: "Bir model ‘ortak kurallar olmasaydı ne olurdu?’ diye başlar. Hangi işi yapabilir?", steps: ["Mevcut düzenin bir öğesini düşüncede çıkarır.", "Bu öğenin hangi soruna çözüm getirdiğini tartışmaya açar."] },
    challenge: {
      title: "İkinci Sözleşme Kartı",
      question: "Bir düşünür, ortak otorite yokmuş gibi varsayarak insanların neden güvenlik sağlayan ortak kuralları kabul edebileceğini açıklıyor. Bu varsayım hangi işlevi görüyor?",
      answers: [
        { label: "Bir antlaşmanın kesin tarihini kanıtlıyor.", feedback: "Tarih, arşiv belgesi veya olay kaydı sunulmuyor." },
        { label: "Siyasal otorite için gerekçe kuran bir düşünce deneyi oluyor.", correct: true, feedback: "Varsayılan koşul, ortak otoritenin hangi sorunu çözebileceğini aydınlatıyor." },
        { label: "Dünyadaki bütün toplumları sayıyor.", feedback: "Metin sayım yapmıyor. Bir kurumu gerekçelendiriyor." },
      ],
    },
    ending: "Haritacı olmayan ülkeyi aramak yerine düşünce deneyinin koşullarını çizdi.",
  },
] satisfies AcademyEpisode[];
