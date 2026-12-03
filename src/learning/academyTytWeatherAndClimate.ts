import { seasonalClimateTitle } from "./mgmClimateNormals334";
import type { AcademyEpisode } from "./academyEpisodes";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

// MGM, Köppen İklim Sınıflandırması, fiziksel sayfa 9, Tablo 5.
const months = [
  ["Ocak", 9.8, 203.8], ["Şubat", 10.8, 112.5], ["Mart", 13.1, 89.1],
  ["Nisan", 16.4, 63.2], ["Mayıs", 20.9, 38.2], ["Haziran", 25.7, 9.8],
  ["Temmuz", 28.9, 2.5], ["Ağustos", 29, 2.3], ["Eylül", 25.6, 19.8],
  ["Ekim", 20.9, 87.6], ["Kasım", 15.3, 143.6], ["Aralık", 11.4, 261.2],
] as const;
const number = new Intl.NumberFormat("tr", { minimumFractionDigits: 1 });
const comparedMonths = [7, 11] as const;

const antalyaClimate: FigureDef = {
  caption: "Antalya, 1991–2020. Çizgi ortalama sıcaklığı, sütunlar aylık toplam yağış ortalamasını gösterir. Veriler MGM’nin Köppen İklim Sınıflandırması belgesindeki Tablo 5’ten alınmıştır.",
  alt: "Antalya aylık iklim grafiği. " + months.map(([month, degrees, rainfall]) =>
    `${month} ${number.format(degrees)} °C ve ${number.format(rainfall)} mm`,
  ).join(". ") + ".",
  maxHeight: 370,
  draw: () => ({
    readout: comparedMonths.map((index) => {
      const [month, degrees, rainfall] = months[index];
      return `${month}, ${number.format(degrees)} °C ve ${number.format(rainfall)} mm`;
    }),
    els: [
      seg(v(0, 0), v(12, 0)),
      seg(v(0, 0), v(0, 3.1), { tone: "warn" }),
      seg(v(12, 0), v(12, 3.1), { tone: "b" }),
      txt(v(0, 4.7), "Sıcaklık (°C)", "e", { tone: "warn" }),
      txt(v(12, 4.7), "Yağış (mm)", "w", { tone: "b" }),
      ...[0, 1, 2, 3].flatMap((height) => [
        seg(v(0, height), v(12, height), { tone: "muted", thin: true }),
        txt(v(0, height), String(height * 10), "w", { small: true }),
        txt(v(12, height), String(height * 100), "e", { small: true }),
      ]),
      ...months.map(([, , rainfall], index) => {
        const x = index + 0.5;
        return poly([
          v(x - 0.27, 0), v(x + 0.27, 0),
          v(x + 0.27, rainfall / 100), v(x - 0.27, rainfall / 100),
        ], { tone: "b", fill: "b" });
      }),
      poly(months.map(([, degrees], index) => v(index + 0.5, degrees / 10)),
        { open: true, tone: "warn", bold: true }),
      ...[0, 3, 7, 11].map((index) =>
        txt(v(index + 0.5, -0.22), months[index][0], "s", { small: true })),
      ...comparedMonths.map((index) =>
        txt(v(index + 0.5, months[index][2] / 100 + 0.11),
          number.format(months[index][2]), "n", { bold: true })),
    ],
  }),
};

export const academyTytWeatherAndClimate = [
  {
    id: "gokyuzu-asansorunun-kirik-termometresi",
    lessonId: "atmosfer-katmanlari",
    title: "Gökyüzü Asansörünün Kırık Termometresi",
    place: "İklim Takımadası atmosfer asansörü",
    hook: "Atmosfer katmanlarını sıcaklığın yükseltiye göre nasıl değiştiğinden ayır.",
    scene: [
      { speaker: "Asansörcü", text: "Yukarıdaki her kat daha soğuk. Termometre öyle demiyorsa vidasını sıkalım." },
      { speaker: "Aion", text: "Hangi katmanda olduğumuzu bul. Bazı yüksekliklerde sıcaklık eğilimi tersine döner." },
    ],
    method: "Bu sınıflandırmada troposfer, stratosfer, mezosfer ve termosfer sıcaklığın yükseklikle değişimine göre ayrılır. Troposferde genel eğilim azalış, stratosferde artıştır. Hava olaylarının büyük bölümü su buharının yoğun olduğu alt katmanda gözlenir.",
    activity: { figureTitle: "Ekzosfer ve şema sınırları", instructions: "Katman şemasında sıcaklık eğilimi değişen sınırları bul. Şemadaki son gösterimle keskin bir fiziksel duvarı karıştırma." },
    example: { question: "Yüzeye yakın katmanda bulut ve yağışın sık görülmesini hangi özellik destekler?", steps: ["Atmosferdeki su buharının çoğu yüzeye yakın troposferdedir.", "Su buharı soğuyup doygunluğa ulaşınca bulut damlacıklarının oluşmasına katkı verir."] },
    challenge: {
      title: "İkinci Katman Raporu",
      question: "Öğrenci troposferden stratosfere çıktı ve stratosfer içinde genel sıcaklık eğilimini not etti. Hangi ifade uygundur?",
      answers: [
        { label: "Yükselti arttıkça genel olarak artar.", correct: true, feedback: "Stratosferde ozonun güneş ışınımını soğurması sıcaklık profilindeki artışa katkı verir." },
        { label: "Bütün atmosferde olduğu gibi sürekli azalır.", feedback: "Troposferdeki genel azalış bütün katmanlara yayılamaz." },
        { label: "Her yükseklikte yüzey sıcaklığına eşittir.", feedback: "Sıcaklık profili katmanlara ve yüksekliğe göre değişir." },
      ],
    },
    ending: "Asansörcü vidayı bıraktı ve her kata kendi sıcaklık profilini astı.",
  },
  {
    id: "egik-fenerin-yayilan-isigi",
    lessonId: "cografya-sicaklik",
    title: "Eğik Fenerin Yayılan Işığı",
    place: "İklim Takımadası enerji sahnesi",
    hook: "Işın aynı enerjiyi daha geniş yüzeye yaydığında birim alanın ne aldığını bul.",
    scene: [
      { speaker: "Fenerci", text: "Işığı eğdim, daire büyüdü. Birim alana daha çok enerji düşmeli!" },
      { speaker: "Aion", text: "Toplam enerjiyi sabit tut. Genişleyen alanın her parçası aynı payı mı alır?" },
    ],
    method: "Diğer koşullar aynıyken ışınların geliş açısı ufka göre büyüdüğünde verilen enerji daha küçük alana düşer. Aynı toplam enerji daha geniş alana yayılırsa birim alana düşen enerji azalır. Bu basit model sıcaklığın tek belirleyicisi olarak açıyı kullanmaz.",
    activity: { figureTitle: "Işının açısı ve yayılma alanı", instructions: "Açıyı değiştir, aynı ışın demetinin kapladığı alanı karşılaştır." },
    example: { question: "Aynı toplam enerji önce 2 m², sonra 4 m² alana yayılıyor. İkinci durumda birim alana düşen enerji nasıl değişir?", steps: ["Birim alan payı toplam enerjinin alana bölümüdür.", "Alan iki katına çıkınca birim alanın payı yarıya iner."] },
    challenge: {
      title: "İkinci Fener Ölçümü",
      question: "90 birim enerjili bir demet A yüzeyinde 3 m², B yüzeyinde 6 m² kaplıyor. Birim alan başına düşen enerji hangisinde kaç kat fazladır?",
      answers: [
        { label: "B’de 2 kat", feedback: "B alanı iki kat geniştir. Aynı enerji bölüşüldüğünde birim alan payı azalır." },
        { label: "A’da 2 kat", correct: true, feedback: "A’da 90/3 = 30, B’de 90/6 = 15 birim/m². Oran 2’dir." },
        { label: "İkisinde eşit", feedback: "Toplam eşit, alanlar farklı. Birim alana düşen paylar eşit olmaz." },
      ],
    },
    ending: "Fenerci enerji biletini alan kadar paya böldü.",
  },
  {
    id: "barometre-lordunun-kisa-koridoru",
    lessonId: "basinc-ruzgarlar",
    title: "Barometre Lordu’nun Kısa Koridoru",
    place: "İklim Takımadası basınç koridoru",
    hook: "Basınç farkını tek başına okumak yerine farkı yatay uzaklığa böl.",
    scene: [
      { speaker: "Barometre Lordu", text: "Bu koridorda fark daha büyük. Uzunluğunu sormadan kuvveti yazdım." },
      { speaker: "Aion", text: "Fark kaç kilometrede oluşuyor? Birim uzaklık başına değişimi karşılaştır." },
    ],
    method: "Yatay basınç gradyanının büyüklüğü basınç değişiminin yatay uzaklığa oranıyla karşılaştırılabilir. Daha sık izobarlar daha yüksek gradyan gösterir. Rüzgârın gerçek hızı ve yönü için sürtünme ve Dünya’nın dönüşü gibi etkiler de hesaba katılır.",
    activity: { figureTitle: "Basınç farkını uzaklıkla birlikte oku", instructions: "Sabit basınç farkında iki merkez arasındaki uzaklığı değiştir. Gradyanı karşılaştır." },
    example: { question: "100 km’de 4 hPa ve 200 km’de 4 hPa değişimi hangisinde daha güçlü gradyandır?", steps: ["İlk oran 0,04 hPa/km, ikinci oran 0,02 hPa/km.", "Aynı fark kısa aralıkta daha güçlü gradyan oluşturur."] },
    challenge: {
      title: "İkinci Basınç Koridoru",
      question: "X koridorunda 50 km’de 6 hPa, Y koridorunda 100 km’de 10 hPa değişim ölçüldü. Gradyanın büyüklüğü için hangi yorum doğrudur?",
      answers: [
        { label: "Y daha güçlüdür çünkü 10, 6’dan büyüktür.", feedback: "Sayı farkı tek başına yeterli değil. 10 hPa daha uzun mesafeye yayılıyor." },
        { label: "X ve Y eşittir.", feedback: "X için 6/50, Y için 10/100 hesaplanır. Oranlar farklıdır." },
        { label: "X daha güçlüdür çünkü 0,12 > 0,10 hPa/km.", correct: true, feedback: "X’in toplam farkı küçük, birim uzaklıktaki değişimi daha büyüktür." },
      ],
    },
    ending: "Lord koridor uzunluklarını haritaya geri çizdi.",
  },
  {
    id: "bulut-caycisinin-doygunluk-fisi",
    lessonId: "nem-yagis",
    title: "Bulut Çaycısının Doygunluk Fişi",
    place: "İklim Takımadası bulut mutfağı",
    hook: "Hava soğurken su buharı miktarı ile doygunluk miktarını ayrı izle.",
    scene: [
      { speaker: "Çaycı", text: "Daha su eklemeden bağıl nem arttı. Ölçer fişe fazladan su yazmış!" },
      { speaker: "Aion", text: "Buhar miktarı sabit kalabilir. Sıcaklık düşünce doygunluk için gereken miktara ne oluyor?" },
    ],
    method: "Basitleştirilmiş modelde bağıl nem, havadaki su buharı miktarının aynı sıcaklıktaki doygunluk miktarına oranıdır. Soğuma doygunluk miktarını düşürür. Hava doygunluğa ulaştıktan sonra daha çok soğursa, uygun koşullarda fazla buhar yoğuşabilir.",
    activity: { figureTitle: "Soğuma ve yoğuşmayı miktarla izle", instructions: "Modelde havayı soğut. Doygunluğa gelene kadar ve geçtikten sonra suyun hangi hâlde olduğunu karşılaştır." },
    example: { question: "Bir hava örneği 8 birim buhar içeriyor. Doygunluk miktarı 16 birim ise bağıl nem yaklaşık kaçtır?", steps: ["Bağıl nem 8/16 × 100 ile bulunur.", "Sonuç %50’dir."] },
    challenge: {
      title: "Mutfağın İkinci Hava Örneği",
      question: "Bir hava örneği 9 birim su buharıyla soğuyor. Yeni sıcaklıkta doygunluk miktarı 12 birim. Bu aşamada bağıl nem nedir?",
      answers: [
        { label: "%75", correct: true, feedback: "9/12 × 100 = %75. Örnek henüz doygunluğa ulaşmadı." },
        { label: "%25", feedback: "Doygunluğa kalan pay %25. Sorulan, mevcut buharın doygunluk miktarına oranı." },
        { label: "%100", feedback: "Doygunlukta mevcut buhar miktarı ve doygunluk miktarı eşit olur. 9, 12’den küçük." },
      ],
    },
    ending: "Çaycı fişe hem buharı hem doygunluk sınırını yazdı.",
  },
  {
    id: "iklim-jurisinin-iki-ekseni",
    lessonId: "buyuk-iklim-tipleri",
    title: "İklim Jürisinin İki Ekseni",
    place: "İklim Takımadası grafik mahkemesi",
    hook: "Yağışın yıl içindeki düzenini ve sıcaklığı grafiğin kendi ekseninden oku.",
    scene: [
      { speaker: "Jüri", text: "Çizgi sütunun üstünde, demek ki 18 derece 60 milimetreden büyük!" },
      { speaker: "Aion", text: "Birimleri farklı. Hangi eksen hangi değişkeni ölçüyor?" },
    ],
    method: "Klimografta ayları, sıcaklığın birimini ve yağışın birimini belirle. Sıcaklık ve yağışın yüksek ya da düşük olduğu ayları kendi ölçeklerinde karşılaştır. Aynı yıllık toplam, farklı yağışlı ve kurak dönemlere dağılmış olabilir.",
    activity: { figureTitle: "Klimografın iki eksenini ayrı oku", instructions: "Sıcaklık çizgisi ile yağış sütunlarının bağlı olduğu eksenleri izle. En yağışlı ayı kendi ekseninde bul." },
    relatedActivity: { figureTitle: seasonalClimateTitle, instructions: "Jürinin önünde bu kez iki il var. Ayı aynı tutup il değiştir. Kış yağışının toplam yağış içindeki payını karşılaştır." },
    example: { question: "Bir yerde yağış kışın en yüksek, yazın belirgin biçimde düşük. Tek başına yıllık toplam neden yeterli değildir?", steps: ["Toplam, yağışın hangi ayda geldiğini saklayabilir.", "Yaz kuraklığını aylık dağılış ortaya çıkarır."] },
    challenge: {
      title: "Jürinin İkinci Aylık Kaydı",
      question: "Antalya grafiğinde aralık ayının yağış ortalaması, ağustos ayının ortalamasından kaç milimetre yüksektir?",
      figure: antalyaClimate,
      answers: [
        { label: "17,6 mm", feedback: "17,6 sıcaklık farkının sayısal değeridir ve birimi °C’dir. Yağış için sağ eksen ve sütunları oku." },
        { label: "258,9 mm", correct: true, feedback: "Aralık 261,2 mm, ağustos 2,3 mm. Yağış farkı 261,2 − 2,3 = 258,9 mm." },
        { label: "263,5 mm", feedback: "Bu sayı iki değerin toplamı. Sorulan fark için küçük değeri büyük değerden çıkar." },
      ],
    },
    ending: "Jüri milimetreyi milimetreyle, dereceyi dereceyle karşılaştırdı.",
  },
  {
    id: "dagin-yagmur-semsiyesi",
    lessonId: "turkiye-iklimi",
    title: "Dağın Yağmur Şemsiyesi",
    place: "İklim Takımadası kıyı geçidi",
    hook: "Nemli hava bir dağ sırasını geçerken iki yamaçtaki yağış farkını açıkla.",
    scene: [
      { speaker: "Meridyen", text: "Dağ her iki yanında da aynı. Yağmur fişlerini eşit dağıttım!" },
      { speaker: "Aion", text: "Rüzgâr önce hangi yamaca ulaşıyor? Havayı tepeye çıkarken ve inerken izle." },
    ],
    method: "Nemli hava rüzgâr önü yamacında yükselip soğuyabilir. Doygunluk sağlanırsa bu tarafta yağış artabilir. Diğer yamaçta alçalan hava ısınırken bağıl nem azalabilir. Kıyıya paralel sıradağlar deniz etkisinin iç kesime ulaşmasını da sınırlayabilir.",
    activity: { figureTitle: "Dağların uzanışı ve yağış gölgesi", instructions: "Denizden gelen akışı iki yamaçta izle. Rüzgâr yönü değişirse rüzgâr önü yamacını yeniden seç." },
    example: { question: "Kıyıdan sıradağa ulaşan nemli hava yükselirken bağıl nemi neden artabilir?", steps: ["Yükselen hava genellikle genleşip soğur.", "Soğuyunca doygunluk için gereken buhar miktarı azalır."] },
    challenge: {
      title: "Geçidin İkinci Yağış Kaydı",
      question: "Denizden gelen nemli hava önce A yamacını tırmanıyor, sırtı geçince B yamacında alçalıyor. Diğer koşullar benzerken yağış için hangi yorum beklenir?",
      answers: [
        { label: "B yamacında alçalma havayı daha çok soğutur.", feedback: "Alçalan hava genellikle sıkışıp ısınır. Soğuma yükseliş sırasında beklenir." },
        { label: "Dağın iki tarafında yağış mutlaka eşittir.", feedback: "Rüzgârın iki yamaçtaki hareketi ve nem koşulları farklıdır." },
        { label: "A yamacında yükselme ve soğuma yağışı destekler.", correct: true, feedback: "A rüzgâr önüdür. Hava yeterince soğursa doygunluğa ulaşabilir." },
      ],
    },
    ending: "Meridyen yağmur fişinin yönünü rüzgâra göre değiştirdi.",
  },
] satisfies AcademyEpisode[];
