import { floodMapTitle } from "./floodMapLayers";
import type { AcademyEpisode } from "./academyEpisodes";
import { ang, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const latitude = 40;
const declination = -10;
const signedDegrees = (value: number) => `${value < 0 ? "−" : "+"}${Math.abs(value)}°`;
const zenithDistance = Math.abs(latitude - declination);
const noonHeight = 90 - zenithDistance;
const noonAngle = noonHeight * Math.PI / 180;
const observer = v(1.5, 0);
const sunRay = v(1.5 + 4.5 * Math.cos(noonAngle), 4.5 * Math.sin(noonAngle));
const noonFigure: FigureDef = {
  caption: "Şemada yükselti açısı, ufuk ile Güneş yönünün arasında ölçülür.",
  alt: `Yerel öğle şeması. Gözlemcinin enlemi ${signedDegrees(latitude)}, Güneş deklinasyonu ${signedDegrees(declination)}. Sorulan açı yatay ufuk ile Güneş yönü arasında.`,
  maxHeight: 310,
  draw: () => ({ els: [
    seg(v(-1, 0), v(6.8, 0), { tone: "ink", bold: true }),
    seg(observer, sunRay, { tone: "warn", bold: true }),
    ang(observer, v(5.1, 0), sunRay, "?", { tone: "a" }),
    txt(v(-0.8, 0), "Ufuk", "s"),
    txt(sunRay, "Güneş yönü", "ne"),
  ] }),
};

export const academyTytGeographyOrientation = [
  {
    id: "uc-cetvelli-akarsu-mufettisi",
    lessonId: "doga-insan-cografya",
    title: "Üç Cetvelli Akarsu Müfettişi",
    place: "İklim Takımadası havza masası",
    hook: "Aynı akarsuyun suyu, vadisi ve kıyı yerleşmeleri için üç ayrı soru sor.",
    scene: [
      { speaker: "Müfettiş", text: "Akarsuyu çizdik. Kenardaki kasabayı silin, haritaya sığmıyor." },
      { speaker: "Aion", text: "Kasabayı silersen taşkından kimin etkilendiğini de silersin. Aynı yere üç gözle bakalım." },
    ],
    method: "Coğrafya bir olayın nerede görüldüğünü, neden o yerde görüldüğünü ve diğer olaylarla ilişkisini araştırır. Aynı akarsuda akım rejimi, vadinin oluşumu ve kıyıdaki yerleşme tercihleri farklı araştırma sorularıdır.",
    activity: { figureTitle: "Aynı akarsuyu üç farklı soruyla incele", instructions: "Akarsu boyunca su, vadi ve yerleşme incelemelerini karşılaştır." },
    example: { question: "Yeni yapılan setlerden sonra bir köyün taşkın riski neden yeniden ölçülür?", steps: ["Set insanın akarsu çevresine yaptığı müdahaledir.", "Akış ve suyun yayıldığı alan değişebilir. Köyün konumunu yeni taşkın alanıyla birlikte karşılaştırırsın."] },
    challenge: {
      title: "Müfettişin İkinci Havzası",
      question: "Bir ekip taşkın sonrası konutların hangi mahallelerde yoğunlaştığını ve konutların neden yeniden akarsu kıyısına kurulduğunu araştırıyor. Bu çalışmada hangi konu doğrudan inceleniyor?",
      answers: [
        { label: "Yeryüzündeki kayaçların kimyasal yapısı", feedback: "Ekip kayaç örneği veya bileşim verisi toplamıyor. Sorular konutların dağılışıyla ilgili." },
        { label: "Yerleşme dağılışı ile taşkın riski arasındaki ilişki", correct: true, feedback: "Konutların nerede olduğu ve akarsu koşullarıyla ilişkisi birlikte inceleniyor." },
        { label: "Akarsuyun yalnızca su sıcaklığı", feedback: "Sıcaklık verisi yok. Konutların seçtiği yer ve taşkın tehlikesi soruluyor." },
      ],
    },
    ending: "Müfettiş kasabayı haritaya geri koydu ve üç cetveli de kendi sorusuna bağladı.",
  },
  {
    id: "pusulanin-karisan-muze-etiketi",
    lessonId: "cografyanin-tarihi-gelisimi",
    title: "Pusulanın Karışan Müze Etiketi",
    place: "İklim Takımadası harita arşivi",
    hook: "Coğrafi bir eseri dönemiyle ve çözmeye çalıştığı sorunla eşleştir.",
    scene: [
      { speaker: "Arşivci", text: "Bu iki eserde de yer isimleri var. İkisi de aynı denizciye ait olmalı." },
      { speaker: "Aion", text: "Yeryüzünü ölçmek, seyir için kıyı çizmek ve yerleri anlatmak ayrı işler. Esere yeniden bak." },
    ],
    method: "Coğrafya tarihini yalnız isim sıralayarak okumak güçtür. Her kayıtta kullanılan kanıtı, yöntemi, dönemi ve ortaya çıkan ürünü ayır. Aynı haritacının farklı amaçla hazırladığı ürünler de olabilir.",
    activity: { figureTitle: "Tarih şeridini kanıtla oku", instructions: "Şeritte bir çalışma seç. Kişinin adıyla birlikte yöntemi veya ürünü de söyle." },
    example: { question: "Eratosthenes’in farklı yerlerdeki gölge açılarını ve yerler arasındaki mesafeyi karşılaştırması ne amaçlar?", steps: ["Gölge açısı farkı, uygun varsayımlarla Dünya merkezindeki açıya bağlanır.", "Bilinen mesafe çemberin bir parçasıdır. Bu paydan tüm çevre tahmin edilir."] },
    challenge: {
      title: "Arşivde İkinci Yanlış Etiket",
      question: "Arşivde bir kentte öğle gölgesinin çok kısa olduğu, başka bir kentte aynı gün ölçülen gölgenin belirli bir açı verdiği yazıyor. Kentler arası mesafe biliniyor. Kayıt hangi çalışmanın yöntemini anlatır?",
      answers: [
        { label: "Kıyıların gemiyle dolaşılıp seyir rehberine yazılması", feedback: "Not gemi veya kıyı gözlemi vermiyor. Açı ve kentler arası mesafe ölçülüyor." },
        { label: "Bölgelerin bitki örtüsüne göre sınıflandırılması", feedback: "Kayıtta bitki ve iklim karşılaştırması yok." },
        { label: "Dünya çevresinin gölge ve mesafe yardımıyla tahmin edilmesi", correct: true, feedback: "Açı farkıyla görülen çember payı, kentler arası mesafeyle birleştirilir." },
      ],
    },
    ending: "Arşivci müze etiketlerine eserlerin neyi ölçtüğünü yazdı.",
  },
  {
    id: "egik-masanin-golgesi",
    lessonId: "dunya-sekli-hareket",
    title: "Eğik Masanın Gölgesi",
    place: "İklim Takımadası Güneş tezgâhı",
    hook: "Enlem ve Güneş deklinasyonundan yerel öğledeki Güneş yüksekliğini çıkar.",
    scene: [
      { speaker: "Meridyen", text: "Gölge uzadıysa herhalde Güneş azıcık geri kaçmıştır." },
      { speaker: "Aion", text: "Dik çubuğu oynatma. Işının geliş açısını ölç, sonra gölgeyi karşılaştır." },
    ],
    method: "İdeal yerel öğlede zenit uzaklığı, enlem ile Güneş deklinasyonunun farkının mutlak değeridir. Ufuktan ölçülen Güneş yüksekliği 90° eksi bu farktır. Güneş ufkun üstündeyken yüksekliği arttıkça dik çubuğun gölgesi kısalır.",
    activity: { figureTitle: "Öğle yüksekliğini ve gölgeyi hesapla", instructions: "Modelde enlemi veya deklinasyonu değiştir. Işın yüksekliği ile gölgeyi birlikte izle." },
    example: { question: "Yerel öğlede enlem +25°, deklinasyon +15° ise Güneş yüksekliği nedir?", steps: ["Enlem ve deklinasyon arasındaki fark |25 − 15| = 10°.", "Yükseklik 90 − 10 = 80°." ] },
    challenge: {
      title: "Gölge Nöbetinin İkinci Ölçümü",
      question: `İdeal bir Dünya modelinde enlem ${signedDegrees(latitude)}, Güneş deklinasyonu ${signedDegrees(declination)} ölçülüyor. Yerel öğlede Güneş’in ufuktan yüksekliği kaç derecedir?`,
      figure: noonFigure,
      answers: [
        { label: `${noonHeight}°`, correct: true, feedback: `Zenit uzaklığı ${zenithDistance}°. Ufuktan yükseklik 90° − ${zenithDistance}° = ${noonHeight}°.` },
        { label: "50°", feedback: "50° tepe noktasından ölçülen açıdır. Ufuktan ölçüm için 90°’den çıkar." },
        { label: "60°", feedback: "−10° güneyi gösterir. 40° ile −10° arasındaki ayrım 30° değildir." },
      ],
    },
    ending: "Meridyen mesafe çizelgesini kapatıp açı ve gölgeyi aynı deftere yazdı.",
  },
  {
    id: "bir-derecelik-cift-bilet",
    lessonId: "cografi-konum",
    title: "Bir Derecelik Çift Bilet",
    place: "İklim Takımadası koordinat gişesi",
    hook: "Bir derece enlemle bir derece boylamın haritada aynı uzaklık olup olmadığını denetle.",
    scene: [
      { speaker: "Biletçi", text: "Bu iki kutuda da 1° yazıyor. Yürüyüş bileti ikisine de eşit olsun." },
      { speaker: "Aion", text: "Biri kuzey–güney, diğeri doğu–batı. Enlemi de ölçmeden fiyat basma." },
    ],
    method: "Küresel yaklaşımda bir enlem derecesi yaklaşık 111 km’dir. Bir boylam derecesi Ekvator’da yaklaşık 111 km, 60° enleminde yaklaşık yarısıdır. Aynı meridyen farkının Güneş saati etkisi, paralelde alınan fiziksel mesafeden ayrı bir hesaplamadır.",
    activity: { figureTitle: "Bir derecenin iki farklı mesafesi", instructions: "Enlem değiştikçe bir derecelik boylam yay uzunluğunu karşılaştır." },
    example: { question: "60° kuzeyde 2° boylam farkına karşılık gelen paralel yayı yaklaşık kaç kilometredir?", steps: ["60°’de bir boylam derecesi yaklaşık 111 × 0,5 = 55,5 km yapar.", "Aynı paralelde iki derece yaklaşık 111 km’dir."] },
    challenge: {
      title: "Biletçinin İkinci Gişesi",
      question: "A rotası Ekvator üzerinde 1° doğuya, B rotası 60° kuzey paralelinde 1° doğuya gidiyor. Küresel yaklaşımda doğu–batı uzaklıkları için hangisi doğrudur?",
      answers: [
        { label: "İki rota yaklaşık 111 km’dir.", feedback: "Meridyenler Ekvator’dan kutba doğru yaklaşır. Aynı boylam açıklığının yayı kısalır." },
        { label: "A yaklaşık 111 km, B yaklaşık 55,5 km’dir.", correct: true, feedback: "60° paralelinin yarıçapı küresel yaklaşımda Ekvator yarıçapının yarısıdır." },
        { label: "B yaklaşık iki kat daha uzundur.", feedback: "Kuzeye gidildikçe doğu–batı yönünde aynı açı daha kısa yaya karşılık gelir." },
      ],
    },
    ending: "Biletçi açıyı ve yol uzunluğunu fişte ayrı satırlara aldı.",
  },
  {
    id: "meridyen-vapurunun-kacirdigi-gece",
    lessonId: "yerel-saat",
    title: "Meridyen Vapurunun Kaçırdığı Gece",
    place: "İklim Takımadası saat istasyonu",
    hook: "Yerel Güneş saati farkının yönünü bul ve gece yarısı değişimini koru.",
    scene: [
      { speaker: "Meridyen", text: "Saat 23.40’a 40 dakika ekledim. Yeni saat 23.80." },
      { speaker: "Aion", text: "Altmış dakika dolunca saat büyür. Yirmi dört saat dolunca takvim de değişir." },
    ],
    method: "İdeal yerel Güneş saatinde 360° dönüş 24 saat sürer. Bir derece 4 dakika yapar. Hedef boylam başlangıcın doğusundaysa fark eklenir, batısındaysa çıkarılır. Gün değişimini ayrıca yaz. Bu hesap ülkenin resmî saat dilimini vermez.",
    activity: { figureTitle: "Dakikayı taşı; günü kaybetme", instructions: "Başlangıç saatini gece yarısına yaklaştır. Hedef boylam değişince tarih aktarma işaretini izle." },
    example: { question: "25° D’de 23.50 iken 30° D’de yerel Güneş saati nedir?", steps: ["Hedef 5° doğudadır. 5 × 4 = 20 dakika eklenir.", "23.50’ye 20 dakika eklenince ertesi gün 00.10 olur."] },
    challenge: {
      title: "Vapurun İkinci Seferi",
      question: "12° D’de yerel Güneş saati 00.12. Aynı anda 3° D’de yerel Güneş saati nedir?",
      answers: [
        { label: "Aynı gün 00.48", feedback: "Hedef daha küçük doğu boylamında, yani batıda. Eklemek yerine çıkar." },
        { label: "Önceki gün 23.36", correct: true, feedback: "9° × 4 = 36 dakika. 00.12’den 36 çıkarınca önceki günün 23.36’sına geçilir." },
        { label: "Aynı gün 23.36", feedback: "Sayısal saat doğru. Geri giderken gece yarısı aşılır ve önceki güne geçilir." },
      ],
    },
    ending: "Vapurun tabelası önceki günün yolcularını doğru saate çağırdı.",
  },
  {
    id: "harita-fotokopisinin-kucuk-daglari",
    lessonId: "harita-bilgisi",
    title: "Harita Fotokopisinin Küçük Dağları",
    place: "İklim Takımadası harita atölyesi",
    hook: "Bir harita büyüyüp küçülünce basılı kesir ve grafik ölçeğin nasıl davrandığını bul.",
    scene: [
      { speaker: "Fotokopici", text: "Haritayı yarıya indirdim. Üstündeki 1/100.000 yazısı aynen duruyor, işe yarar." },
      { speaker: "Aion", text: "Kâğıt değişirken gerçek arazi değişmedi. Bir santimetre artık neyi gösteriyor?" },
    ],
    method: "Kesir ölçekte 1:n, harita üzerindeki bir birimin arazide n aynı birim olduğunu söyler. Haritayı yarı boyuta indirmek kesir ölçeğin paydasını iki katına çıkarır. Haritayla birlikte orantılı küçülen grafik ölçek doğru okumayı korur.",
    activity: { figureTitle: "Boyut değişirse hangi ölçek geçerli?", instructions: "Haritanın boyutunu değiştir. Harita çizgisi, basılı sayı ve ölçek çubuğunu karşılaştır." },
    relatedActivity: { figureTitle: floodMapTitle, instructions: "Aion’un haritasında noktaları, çizgileri ve alanı ayrı katmanlar olarak aç. Taşkınla hangi yolun kesiştiğini karşılaştır." },
    example: { question: "1:50.000 ölçekli haritayı doğrusal olarak iki kat büyütünce yeni kesir ölçek nedir?", steps: ["Aynı arazi aralığı artık kâğıtta iki kat uzun.", "Bir kâğıt biriminin karşılığı yarıya iner; yeni ölçek 1:25.000 olur."] },
    challenge: {
      title: "Atölyenin İkinci Fotokopisi",
      question: "1:80.000 ölçekli haritanın tüm doğrusal ölçüleri %50’ye indiriliyor. Küçültülmüş kâğıtta 3 cm ölçülen yol arazide kaç kilometredir?",
      answers: [
        { label: "2,4 km", feedback: "Bu, 3 cm’ye eski payda 80.000’i uyguluyor. Küçülmüş kâğıtta yeni payda geçerlidir." },
        { label: "1,2 km", feedback: "Kâğıt küçüldüğünde payda küçülmez. Her kâğıt santimetresi daha çok arazi gösterir." },
        { label: "4,8 km", correct: true, feedback: "Yeni payda 160.000. 3 × 160.000 = 480.000 cm = 4,8 km." },
      ],
    },
    ending: "Fotokopici eski sayı etiketini değiştirdi ve grafik ölçek çubuğunu aynı oranda küçülttü.",
  },
] satisfies AcademyEpisode[];
