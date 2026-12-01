import { turkeyAgePyramidTitle } from "./turkeyAgePyramid";
import type { AcademyEpisode } from "./academyEpisodes";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const pyramid = [
  { age: "65+", left: 5, right: 7 },
  { age: "15–64", left: 30, right: 30 },
  { age: "0–14", left: 14, right: 14 },
] as const;
const roles = "Sol sütun erkek, sağ sütun kadın. Bütün sayılar toplam nüfusun yüzdesidir.";

const ageFigure: FigureDef = {
  caption: "Temsilî bir yerleşmenin üç yaş grubuna ayrılmış nüfus piramidi. " + roles,
  alt: roles + " " + pyramid.map(({ age, left, right }) => `${age} yaşta ${left} ve ${right}`).join(". ") + ".",
  maxHeight: 330,
  draw: () => ({ els: [
    seg(v(-4, 0), v(4, 0)),
    seg(v(0, 0), v(0, 3.6), { tone: "ink", bold: true }),
    txt(v(-2.4, 3.3), "Erkek (%)", "n"),
    txt(v(2.4, 3.3), "Kadın (%)", "n"),
    ...pyramid.flatMap(({ age, left, right }, index) => {
      const y = 2.65 - index * 1.03;
      const bar = (x: number, tone: "a" | "b") => poly([
        v(0, y), v(x, y), v(x, y + 0.38), v(0, y + 0.38),
      ], { tone, fill: tone });
      return [
        bar(-left / 10, "a"), bar(right / 10, "b"),
        txt(v(0, y - 0.09), age, "s", { bold: true }),
        txt(v(-left / 10, y + 0.19), String(left), "w"),
        txt(v(right / 10, y + 0.19), String(right), "e"),
      ];
    }),
  ],
  readout: pyramid.map(({ age, left, right }) => `${age} yaş, erkek %${left}, kadın %${right}`),
  }),
};

export const academyTytSettlementPopulation = [
  {
    id: "posta-kutularinin-iki-koyu",
    lessonId: "dunya-yerlesmeleri",
    title: "Posta Kutularının İki Köyü",
    place: "İklim Takımadası yerleşme haritası",
    hook: "Evlere ulaşma yolunu çizerek yerleşmenin toplu veya dağınık dokusunu ayır.",
    scene: [
      { speaker: "Postacı", text: "Evler aynı sayıda. İki köye de aynı teslimat süresini yazdım." },
      { speaker: "Aion", text: "Evler yan yana mı, ayrı yamaçlarda mı? Sayıya ek olarak konumlarını oku." },
    ],
    method: "Toplu dokuda evler göreli olarak birbirine yakın kümelenir. Dağınık dokuda evler geniş bir alana yayılabilir. Su kaynağı, topografya, tarım alanı ve kullanım alışkanlıkları dokuya birlikte etki edebilir.",
    activity: { figureTitle: "Toplu ve dağınık doku", instructions: "Aynı sayıda yapının yerleşimini değiştir. İki görünümde aynı sekiz yapının ne kadar geniş alana yayıldığını karşılaştır." },
    example: { question: "Evler tek pınarın çevresine yakın kurulmuş. Bu hangi dokuya örnektir?", steps: ["Yapılar ortak noktada kümelenmiş.", "Kümelenme toplu yerleşme dokusunu destekler."] },
    challenge: {
      title: "İkinci Köy Rota Fişi",
      question: "İki köyün de 25 evi var. A’nın evleri pazar çevresinde kümelenmiş. B’nin evleri ayrı tarım parsellerine yayılmış. A ve B’nin dokusu sırasıyla nedir?",
      answers: [
        { label: "Toplu ve dağınık", correct: true, feedback: "A tek merkezde kümeleniyor. B birden çok parsele yayılmış." },
        { label: "Dağınık ve toplu", feedback: "Doku yönleri ters yazılmış. A’da merkez, B’de dağılım var." },
        { label: "İkisi de aynı doku", feedback: "Ev sayısı eşit. Dokuyu evlerin birbirine göre konumu belirler." },
      ],
    },
    ending: "Postacı sayı fişinin yanına bir de rota haritası koydu.",
  },
  {
    id: "yayla-anahtarinin-iki-mevsimi",
    lessonId: "turkiye-yerlesmeleri",
    title: "Yayla Anahtarının İki Mevsimi",
    place: "İklim Takımadası yayla geçidi",
    hook: "Bir yerin sürekli mi mevsimlik mi kullanıldığını yıl içindeki hareketten çıkar.",
    scene: [
      { speaker: "Muhtar", text: "Yazın kepenkler açık diye anahtara ‘bütün yıl kullanılır’ yazdım." },
      { speaker: "Aion", text: "Takvimde kış aylarına da bak. Yaz kaydı kış için yeterli olmaz." },
    ],
    method: "Sürekli yerleşme yıl boyu barınma ve günlük faaliyetleri sürdürür. Bazı yaylalar otlatma veya konaklama için yılın belirli dönemlerinde kullanılır. Bir yerin yükseltisi, tek başına, bütün yılın kullanım biçimini açıklamaz.",
    activity: { figureTitle: "Yayla ve başka mevsimlik kullanımlarda takvim", instructions: "İki çubuğun uzunluğunu karşılaştır. Beş ve on iki ayın örnekte hangi kullanım türlerini temsil ettiğini söyle." },
    example: { question: "Bir aile yaz boyunca sürüyle yüksekte kalıp kışın köye dönüyor. İki yerde kullanım aynı mı?", steps: ["Yüksek alan yazın kullanılıyor.", "Yıl boyu yaşanan köy ile yaz otlağı kullanım süreleriyle ayrılır."] },
    challenge: {
      title: "İkinci Yayla Ziyaret Defteri",
      question: "Defterde ailelerin haziran–eylül arasında yüksek yerde kaldığı, geri kalan aylarda köylerine döndüğü yazıyor. Yüksek yer için hangi tanım uygundur?",
      answers: [
        { label: "Sürekli kent yerleşmesi", feedback: "Kayıt yılın tamamında orada oturulduğunu söylemiyor." },
        { label: "Mevsimlik kullanılan yayla yerleşmesi", correct: true, feedback: "Yüksek yer her yıl sınırlı bir dönem kullanılıyor." },
        { label: "Kullanılmayan yerleşme", feedback: "Defter dört ay boyunca kullanıldığını gösteriyor." },
      ],
    },
    ending: "Muhtar anahtara yaylanın açık olduğu ayları yazdı.",
  },
  {
    id: "kalabalik-sayacinin-yanlis-paydasi",
    lessonId: "nufus-onemi-ozellikleri",
    title: "Kalabalık Sayacının Yanlış Paydası",
    place: "İklim Takımadası yaş grubu sayacı",
    hook: "Bir yaş grubunun payını gerçek kişi sayısına çevirmek için toplamı hesaba kat.",
    scene: [
      { speaker: "Sayaççı", text: "İki kentin kartında da %20 var. İkisine eşit sayıda sandalye gönderiyorum." },
      { speaker: "Aion", text: "Pay eşit olabilir. Sandalye sayısı için her kentin toplam nüfusunu oku." },
    ],
    method: "Bir grubun kişi sayısını bulmak için toplam nüfusu grubun yüzdesiyle çarp. Payları karşılaştırırken aynı grubu ve aynı payda tanımını kullan. Eşit paylar, toplamlar farklıysa farklı kişi sayılarına karşılık gelir.",
    activity: { figureTitle: "Pay ile kişi sayısını ayrı hesapla", instructions: "Aynı yüzdeyi koruyup toplamı değiştir. Sonuçtaki kişi sayısını izle." },
    example: { question: "Toplamı 20.000 olan yerin %25’i 0–14 yaşında. Bu grupta kaç kişi var?", steps: ["%25 = 0,25.", "20.000 × 0,25 = 5.000 kişi."] },
    challenge: {
      title: "İkinci Yaş Grubu Siparişi",
      question: "K kentinde 20.000 kişinin %30’u, L kentinde 50.000 kişinin %20’si aynı yaş grubunda. Hangi kentte bu grupta daha çok kişi var?",
      answers: [
        { label: "K, çünkü %30 daha büyük.", feedback: "Bu, yalnız oranı karşılaştırır. K’nın toplamı daha küçük." },
        { label: "İki kent eşit.", feedback: "K için 20.000 × 0,30, L için 50.000 × 0,20 farklı sonuç verir." },
        { label: "L, çünkü 10.000 kişi 6.000 kişiden büyük.", correct: true, feedback: "Yüzdeler kendi toplamlarına uygulanınca sonuç L’de daha büyüktür." },
      ],
    },
    ending: "Sayaççı depodan gönderilecek sandalyeyi kişi sayısı üzerinden hazırladı.",
  },
  {
    id: "haritanin-kilometrekare-tartisi",
    lessonId: "dunya-nufus-dagilisi",
    title: "Haritanın Kilometrekare Tartısı",
    place: "İklim Takımadası nüfus haritası",
    hook: "Toplam nüfusu ve yüzölçümünü bölerek aritmetik nüfus yoğunluğunu hesapla.",
    scene: [
      { speaker: "Haritacı", text: "A ülkesinin nüfusu daha fazla. Gölgelendirmeyi otomatik en koyu yaptım." },
      { speaker: "Aion", text: "Harita toplamı mı yoğunluğu mu veriyor? Yolun başında lejantı kontrol et." },
    ],
    method: "Aritmetik nüfus yoğunluğu toplam nüfusun yüzölçümüne oranıdır. Birim kişi/km²’dir. Ortalamanın aynı olması, insanların alanın her bölümünde eşit dağıldığını göstermez.",
    activity: { figureTitle: "Yoğunluğun pay ve paydasını kur", instructions: "Nüfusu yüzölçümüne böl ve bir kilometrekareyi temsil eden karedeki noktaları hesapla karşılaştır." },
    example: { question: "Bir bölge 300 kişi ve 12 km². Aritmetik yoğunluk nedir?", steps: ["300 kişiyi 12 km²’ye böl.", "Sonuç 25 kişi/km²." ] },
    challenge: {
      title: "İkinci Harita Lejantı",
      question: "A 4.000 kişi ve 20 km², B 3.000 kişi ve 10 km². Aritmetik nüfus yoğunluğu hangisinde daha yüksek?",
      answers: [
        { label: "B, 300 kişi/km²", correct: true, feedback: "B 3.000/10 = 300. A 4.000/20 = 200 kişi/km²." },
        { label: "A, çünkü nüfusu daha fazla.", feedback: "A’nın nüfusu fazla ama alanı da büyük. Oranı karşılaştır." },
        { label: "İkisinde eşit.", feedback: "4000/20 ve 3000/10 aynı sonuca ulaşmaz." },
      ],
    },
    ending: "Haritacı toplam ve yoğunluk için ayrı gölgelendirme ölçekleri hazırladı.",
  },
  {
    id: "piramitin-ayna-kutulari",
    lessonId: "nufus-piramitleri",
    title: "Piramidin Ayna Kutuları",
    place: "İklim Takımadası yaş grafiği",
    hook: "Bir yaş grubunun toplam payı için aynı satırdaki iki tarafın değerini oku.",
    scene: [
      { speaker: "Grafikçi", text: "Sol taraf eksiye çizilmiş. O insanları sağ taraftan çıkarıyorum." },
      { speaker: "Aion", text: "Sola çizmek bir yerleşim kuralı. İki tarafta da insan sayısı ve pay pozitiftir." },
    ],
    method: "Nüfus piramidi yaş gruplarını dikeyde gösterir. Sol ve sağ sütunlar ayrı grupları temsil eder. İki tarafın değerleri aynı toplam nüfus üzerinden yüzdeyse bir yaş grubunun toplam payı için toplanır.",
    activity: { figureTitle: "İçe çökük ve düzgün üçgen tipleri", instructions: "Aynı yaş satırını iki yanda bul. Grafiğin taban ve tepe bölümleri arasındaki farkı gözle." },
    relatedActivity: { figureTitle: turkeyAgePyramidTitle, instructions: "1 Ocak 2025 Türkiye tablosunun yaş satırlarını sırayla ekle. Sağ ve sol eksenin aynı milyon kişi ölçeğinde kaldığını kontrol et." },
    example: { question: "Bir yaş satırında toplam nüfusa göre sol %8 ve sağ %9. Bu satırın payı kaçtır?", steps: ["İki değer aynı yaş grubu ve aynı payda ile verilmiştir.", "%8 + %9 = %17." ] },
    challenge: {
      title: "İkinci Yaş Grafiği",
      question: "Verilen nüfus piramidinde 65 ve üzeri yaş grubu toplam nüfusun yüzde kaçını oluşturur?",
      figure: ageFigure,
      answers: [
        { label: "%2", feedback: "Bu, iki tarafın farkı. Yaş grubunun toplamı için iki tarafı topla." },
        { label: "%12", correct: true, feedback: "65+ satırındaki %5 ile %7’nin toplamı %12’dir." },
        { label: "%7", feedback: "Yalnız sağdaki değer okunmuş. Soldaki %5’i de hesaba kat." },
      ],
    },
    ending: "Grafikçi sol kutuya eksi etiketini değil doğru grup adını yazdı.",
  },
  {
    id: "ortanca-sirasinin-kayip-bileti",
    lessonId: "turkiye-nufusu",
    title: "Ortanca Sırasının Kayıp Bileti",
    place: "İklim Takımadası nüfus kayıt masası",
    hook: "Ortanca yaşı tek bir kişinin yaşı veya yaşam süresi olarak okumadan iki yılı karşılaştır.",
    scene: [
      { speaker: "Defterci", text: "Ortanca yaş büyümüş. Bu bilet herkese aynı sayıda yıl ekliyor!" },
      { speaker: "Aion", text: "Bileti yaş sırasının ortasına yerleştir. Bu bir topluluk özeti." },
    ],
    method: "Ortanca yaş, nüfusu yaşa göre sıraladığında ortadaki konumu temsil eder. Nüfusun yaş dağılımına ilişkin bir göstergedir. Aynı tarihte ve aynı kapsamda verilen bir grubu başka yılla karşılaştırırken birimi yıl olarak koru.",
    activity: { figureTitle: "Yaş yapısı ve ortanca yaş", instructions: "İleri ile ikinci yılı aç. Yaş grubu paylarının çubuklarda, ortanca yaşların ise açıklamada verildiğine dikkat et." },
    example: { question: "Bir grubun 2024 ortanca yaşı 31,7, 2025 değeri 32,1. Ne değişmiştir?", steps: ["32,1 − 31,7 = 0,4 yıl.", "Değişen, bu grubun yaş sırasındaki orta konumun özet değeridir."] },
    challenge: {
      title: "İkinci Ortanca Yaş Fişi",
      question: "TÜİK ADNKS 2025 bülteninde erkeklerde ortanca yaş 33,7’den 34,2’ye, kadınlarda 35,2’den 35,7’ye yükseldi. İki grubun değişimi için hangi yorum doğrudur?",
      answers: [
        { label: "Her iki grubun ortanca yaşı da 0,5 yıl arttı.", correct: true, feedback: "34,2 − 33,7 ve 35,7 − 35,2 işlemlerinin ikisi de 0,5 yıl verir." },
        { label: "Yalnız kadınların ortanca yaşı arttı.", feedback: "Erkeklerdeki değer de 33,7’den 34,2’ye yükselmiş." },
        { label: "Beklenen yaşam süresi 0,5 yıl arttı.", feedback: "Verilen gösterge ortanca yaş. Yaşam süresiyle ilgili veri verilmemiş." },
      ],
    },
    ending: "Defterci her göstergeyi kendi sırasına aldı.",
  },
] satisfies AcademyEpisode[];
