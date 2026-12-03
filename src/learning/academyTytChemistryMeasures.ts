import { waterConservationTitle } from "./mebiWaterConservation";
import { brownMotionTitle } from "./mebiBrownMotion";
import { pollutionPreventionTitle } from "./mebiPollutionPrevention";
import { conservationBoundaryTitle } from "./mebiConservationBoundary";
import { multipleRatiosTitle } from "./mebiMultipleRatios";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytChemistryMeasures = [
  {
    id: "plazmanin-yuk-sayaci",
    lessonId: "gazlar-hal-degisim-plazma",
    title: "Plazma Sahnesinin Yük Sayacı",
    place: "Kimya Atölyesi ışıklı sahne",
    hook: "Bir gazda serbest yük taşıyıcıları oluşunca neyin değiştiğini izle.",
    scene: [
      { speaker: "Işıkçı", text: "Sahne parladı. İçerideki bütün tanecikler aynı işarete sahip olmalı." },
      { speaker: "Aion", text: "Elektronlar atomlardan ayrıldığında pozitif iyonlar ve serbest elektronlar birlikte bulunabilir." },
    ],
    method: "Plazma, hareketli iyonlar ve elektronlar içeren iyonlaşmış gazdır. Elektrik alan bu taşıyıcıların hareketini etkileyebilir. Plazmanın bütünü yaklaşık yüksüzken içinde farklı işaretli yükler bulunabilir.",
    activity: { figureTitle: "Plazmanın yük taşıyıcıları", instructions: "Modelde nötr tanecikleri, iyonları ve elektronları ayrı bul. Elektriksel davranışın hangi taneciklerden geldiğini açıkla." },
    relatedActivity: {
      figureTitle: brownMotionTitle,
      instructions: "Sahnedeki hareketli yükleri saydıktan sonra iki hareket izini karşılaştır. Hangisi tek gaz molekülünün, hangisi akışkanda askıda duran daha büyük taneciğin izi?",
    },
    example: { question: "Nötr gaz atomu bir elektron kaybeder. Hangi iki tanecik oluşur?", steps: ["Atom çekirdeğinde protonlar durur, elektron sayısı bir azalır.", "Pozitif iyon ile ayrılan elektron ayrı hareket edebilir."] },
    challenge: {
      title: "Sahnenin İkinci Kaydı",
      question: "Plazmanın elektrik alanla etkileşmesinde hareket eden iki temel yük taşıyıcısı hangileridir?",
      answers: [
        { label: "Serbest elektronlar ve iyonlar", correct: true, feedback: "Plazmada elektronlar ve iyonlar elektrik alanla yönlenebilir." },
        { label: "Yalnız nötr atomlar", feedback: "Nötr atomlar yük taşıyıcısı değildir. Plazmada yüklenmiş türler de var." },
        { label: "Yalnız ayrılmış protonlar", feedback: "Pozitif yük çoğu durumda iyonun kendisindedir. Ayrılmış elektronlar da taşıyıcıdır." },
      ],
    },
    ending: "Işıkçı yükleri iki renkle işaretledi. Işığı tek başına ölçüm saymadı.",
  },
  {
    id: "golun-oksijen-nobeti",
    lessonId: "doga-ve-kimya",
    title: "Gölün Oksijen Nöbeti",
    place: "Kimya Atölyesi göl gözlem istasyonu",
    hook: "Fazla besin girişinin gölde çözünmüş oksijenle ilişkisini izle.",
    scene: [
      { speaker: "Gözlemci", text: "Göldeki alg arttı. Balıklar için her zaman daha çok oksijen olacak." },
      { speaker: "Aion", text: "Algler öldüğünde organik madde ayrışır. O süreçte ne tüketildiğini de izle." },
    ],
    method: "Azot ve fosfor bileşiklerinin aşırı girişi alg artışına yol açabilir. Algler ölünce ayrıştırıcıların etkinliği çözünmüş oksijeni tüketebilir. Bu yüzden alg artışı, su canlıları için sürekli daha fazla oksijen anlamına gelmez.",
    activity: { figureTitle: "Suya besin fazlası ve oksijen dengesi", instructions: "Besin girişi, alg artışı ve ayrışmayı sırayla izle. Oksijenin hangi basamakta azaldığını bul." },
    relatedActivity: {
      figureTitle: pollutionPreventionTitle,
      instructions: "Gözlemci göle ulaşan atığı azaltmak istiyor. Arıtma oranı aynıyken, atık daha oluşmadan azaltılırsa göle ulaşan miktar nasıl değişir?",
    },
    example: { question: "Alg artışından sonra çok miktarda organik madde ayrışırsa çözünmüş oksijen nasıl etkilenebilir?", steps: ["Ayrıştırıcılar oksijen tüketebilir.", "Çözünmüş oksijen azalabilir. Sonuç gözlemle kontrol edilir."] },
    challenge: {
      title: "Oksijen Düşüşünü Açıkla",
      question: "Besin girişi arttıktan haftalar sonra algler azalıyor, göldeki çözünmüş oksijen düşüyor. Hangi süreç bunu açıklayabilir?",
      answers: [
        { label: "Ölü alg parçalarının oksijen tüketen ayrışması", correct: true, feedback: "Göldeki organik madde ayrışırken oksijen kullanılabilir." },
        { label: "Oksijenin mineral hâline dönüşmesi", feedback: "Gözlenen mekanizma için oksijenin mineral olması gerekmiyor. Ayrışmadaki tüketimi düşün." },
        { label: "Bitkilerin her koşulda sürekli daha çok oksijen üretmesi", feedback: "Bu tek başına gözlenen düşüşü açıklamaz. Ayrışma ve solunumu da hesaba kat." },
      ],
    },
    ending: "Gözlemci alg ve çözünmüş oksijeni ayrı grafiklerde izledi.",
  },
  {
    id: "muslugun-su-butcesi",
    lessonId: "su-hayat-cevre",
    title: "Musluğun Su Bütçesi",
    place: "Kimya Atölyesi sayaç odası",
    hook: "Debi ile açık kalma süresinden kullanılan su hacmini bul.",
    scene: [
      { speaker: "Sayaç", text: "Musluk bir dakika açık kalınca litreyi tek başına süreye yazdım." },
      { speaker: "Aion", text: "Bir dakikada kaç litre aktığını da bilmelisin. Hacim debiyle sürenin çarpımı." },
    ],
    method: "Debi birim zamandaki hacimdir. Değişmiyorsa kullanılan hacim = debi × süre. L/dk ile verilen debide süreyi dakikaya çevir, sonuç litre olur.",
    activity: { figureTitle: "Su bütçesi: hacmi debiden kur", instructions: "Debiyi veya süreyi ayrı değiştir. Toplam su hacmini aynı birimle karşılaştır." },
    relatedActivity: {
      figureTitle: waterConservationTitle,
      instructions: "Sayaç, kimse musluğu kullanmazken de ilerliyor. Kaçak debisini değiştir, bir gün sonunda kaç litre kaybolduğunu bul.",
    },
    example: { question: "6 L/dk debide musluk 30 saniye açık. Kaç litre?", steps: ["30 s = 0,5 dakika.", "6 × 0,5 = 3 litre."] },
    challenge: {
      title: "İki Kısa Açış",
      question: "8 L/dk debili musluk 15 saniye ve sonra 30 saniye açık kaldı. Toplam kaç litre kullanıldı?",
      answers: [
        { label: "45", feedback: "45 geçen saniye, litre değil. Saniyeyi dakikaya çevirmelisin." },
        { label: "6", correct: true, feedback: "45 s = 0,75 dk. Toplam 8 × 0,75 = 6 L." },
        { label: "4", feedback: "4 L yalnız 30 saniyede akar. İlk 15 saniyeyi de ekle." },
      ],
    },
    ending: "Sayaç suyu litreyle, açık kalmayı saniyeyle kaydetti.",
  },
  {
    id: "kapali-kutunun-artani",
    lessonId: "kutle-korunumu-sabit-oran",
    title: "Kapalı Kutunun Artanı",
    place: "Kimya Atölyesi madde terazisi",
    hook: "Ürünün kütlesiyle kutudaki toplam kütleyi ayrı hesapla.",
    scene: [
      { speaker: "Terazi", text: "Kutuda artan madde var. Ürün kütlesine onu da ekledim." },
      { speaker: "Aion", text: "Artan madde kutuda kalır ama ürün değildir. İki toplamı ayrı yaz." },
    ],
    method: "Kapalı sistemin toplam kütlesi korunur. Bir maddenin artması, o kısmın ürüne dönüşmediği anlamına gelir. Son karışım kütlesi, ürünler ve artanların toplamıdır.",
    activity: { figureTitle: "Ürün toplamı ile son karışım farklıdır", instructions: "Tepkime tamamlandığında ürün ve artanı ayrı tart. İki değerin toplamını başlangıçla karşılaştır." },
    relatedActivity: {
      figureTitle: conservationBoundaryTitle,
      instructions: "Terazi bu kez kabını açıyor. Kalay ve karbon örneklerinde giren ve çıkan maddeleri izle. Kalan katının kütlesi hangi örnekte artıyor?",
    },
    example: { question: "Başlangıç 36 g, artan 5 g. Tek ürünün kütlesi kaç gram?", steps: ["Kutu kapalı. Son toplam yine 36 g.", "Ürün 36 − 5 = 31 g."] },
    challenge: {
      title: "İkinci Kapalı Kutu",
      question: "Kapalı kutuda toplam 48 g ile başlandı. Tepkimeden sonra 8 g madde artıyor ve tek ürün oluşuyor. Ürün ve son karışım kütlesi nedir?",
      answers: [
        { label: "40 g ve 48 g", correct: true, feedback: "8 g artan ürüne katılmaz ama kutu içinde kalır. Ürün 40 g, toplam 48 g." },
        { label: "48 g ve 40 g", feedback: "Toplam kütle azalmaz. Artan 8 g toplamın içindedir." },
        { label: "48 g ve 56 g", feedback: "Artanı toplam kütleye ikinci kez ekledin. Başlangıçta zaten kutudaydı." },
      ],
    },
    ending: "Terazi ürün ve kutu için ayrı ölçüm etiketi bastı.",
  },
  {
    id: "kurabiye-modelinin-siniri",
    lessonId: "sinirlayici-artan-madde",
    title: "Kurabiye Modelinin Sınırı",
    place: "Kimya Atölyesi model fırın",
    hook: "Her malzemenin tek başına oluşturabileceği en fazla ürünü say.",
    scene: [
      { speaker: "Fırıncı", text: "En az sayıda olan malzemeyi seçtim. Hep o sınırlar." },
      { speaker: "Aion", text: "Bir ürün için her malzemeden aynı sayıda istemiyoruz. Adedi gereken oranla böl." },
    ],
    method: "Her reaktanın kullanılabilir miktarını tepkime katsayısına böl. En küçük değer tepkimenin ilerleyebileceği miktarı sınırlar. Diğer reaktanın kullanılamayan kısmı artar.",
    activity: { figureTitle: "Mümkün ürün miktarını iki yoldan bul", instructions: "Bir reaktanın miktarını değiştir. İki aday ürün miktarından küçüğünü seç." },
    example: { question: "2A + B → C modelinde 5 A ve 4 B var. Kaç tam C oluşur?", steps: ["A ile 2, B ile 4 tam C yapılabilir.", "A sınır koyar ve 2 C oluşur."] },
    challenge: {
      title: "İkinci Model Fırını",
      question: "Aynı 2A + B → C modelinde 8 A ve 3 B var. Kaç tam C oluşur ve kaç A artar?",
      answers: [
        { label: "4 C, 0 A", feedback: "Dört C için dört B gerekir. Yalnız üç B var." },
        { label: "3 C, 2 A", correct: true, feedback: "Üç B, üç C oluşturur ve altı A kullanır. 8 − 6 = 2 A artar." },
        { label: "3 C, 5 A", feedback: "Her C bir A değil iki A kullanır. Toplam altı A gerekir." },
      ],
    },
    ending: "Fırıncı model parçalarını oranlarına göre yerleştirdi. Artanı ayrı tepsiye koydu.",
  },
  {
    id: "oran-terazisinin-sabit-kefesi",
    lessonId: "katli-oranlar",
    title: "Oran Terazisinin Sabit Kefesi",
    place: "Kimya Atölyesi karşılaştırma terazisi",
    hook: "Önce bir elementin kütlesini eşitle, sonra diğer elementin oranını al.",
    scene: [
      { speaker: "Terazi", text: "İki bileşikte farklı miktarda A tarttım. B kütlelerinin oranını direkt yazdım." },
      { speaker: "Aion", text: "A kütleleri eşit olsun. B miktarlarını aynı referansın karşısında kıyasla." },
    ],
    method: "Aynı iki element birden fazla bileşik yaparsa birinin sabit kütlesine karşı diğerinin kütleleri küçük tam sayı oranıyla karşılaştırılabilir. Ham sayıları bölmeden önce ortak element kütlesini eşitle.",
    activity: { figureTitle: "Kütle verilerinden oran bul", instructions: "Referans kütleyi sabitle. İkinci örneği ölçekleyip diğer elementin oranını hesapla." },
    relatedActivity: {
      figureTitle: multipleRatiosTitle,
      instructions: "Gözlem defterinde CO ve CO₂’nin sırası sabit. Karbon yerine oksijeni eşitleyince hangi kütleleri karşılaştırdığını söyle.",
    },
    example: { question: "I’de 2 g A ve 3 g B. II’de 4 g A ve 9 g B. Eşit A için B oranı I : II?", steps: ["I’i ikiyle çarp. Aynı 4 g A’ya 6 g B gelir.", "B oranı 6 : 9 = 2 : 3."] },
    challenge: {
      title: "İkinci Terazi",
      question: "I’de 3 g A ve 4 g B, II’de 6 g A ve 6 g B var. Eşit A kütlesinde B oranı I : II nedir?",
      answers: [
        { label: "2 : 3", feedback: "Bu 4 ile 6’nın ham oranı. Önce A kütlesini eşitle." },
        { label: "1 : 1", feedback: "6 g A ile II 6 g B alıyor. I aynı A için 8 g B alıyor." },
        { label: "4 : 3", correct: true, feedback: "I’i ikiye katla: 6 g A ve 8 g B. B oranı 8 : 6 = 4 : 3." },
      ],
    },
    ending: "Terazi iki denemede aynı A’yı kullandı. B oranını sonra yazdı.",
  },
] satisfies AcademyEpisode[];
