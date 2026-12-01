import type { AcademyEpisode } from "./academyEpisodes";
import { solubilityCoolingTitle } from "./solubilityCooling";

export const academyAytSolutions = [
  {
    id: "su-oklarinin-iyon-yonu",
    lessonId: "ayt-cozucu-cozunen",
    title: "Su Oklarının İyon Yönü",
    place: "Kimya Atölyesi çözünme odası",
    hook: "Kutuplu su molekülünün hangi ucunun hangi iyona yöneldiğini belirle.",
    scene: [
      { speaker: "Yöncü", text: "Su moleküllerinin bütün uçlarını sodyuma çevirdim. Daha çok ok daha iyi çözünme!" },
      { speaker: "Aion", text: "Suyun oksijen ve hidrojen uçlarında hangi kısmi yükler var? İyonun işaretini oku." },
    ],
    method: "Su kutuplu bir moleküldür. Oksijen ucu kısmi negatif, hidrojen uçları kısmi pozitiftir. Bir katyon çevresinde oksijen uçları, bir anyon çevresinde hidrojen uçları yönelir. Bu iyon–dipol etkileşimi suyla çevrelenmeye katkı sağlar.",
    activity: { figureTitle: "İyon çevresinde su nasıl yönelir?", instructions: "Na⁺ çevresinde merkeze dönük atomu bul. İleri ile Cl⁻ çevresine, sonra iki iyonu yan yana gösteren adıma geç." },
    example: { question: "Pozitif Na⁺ çevresinde suyun hangi ucu daha yakındır?", steps: ["Na⁺ pozitiftir.", "Kısmi negatif oksijen ucu pozitif iyona yönelir."] },
    challenge: {
      title: "İkinci Su Çemberi",
      question: "Negatif Cl⁻ iyonu çevresinde su moleküllerinin hangi ucu iyona yönelir?",
      answers: [
        { label: "Kısmi pozitif hidrojen uçları", correct: true, feedback: "Kısmi pozitif uçlar negatif iyona yönelir." },
        { label: "Kısmi negatif oksijen ucu", feedback: "Bu yönelme pozitif iyon çevresine uyar." },
        { label: "Uç ayrımı bulunmaz.", feedback: "Suyun kutupluluğu bir ucu kısmi negatif, öteki tarafı kısmi pozitif yapar." },
      ],
    },
    ending: "Yöncü bütün okları iyonun işaretine göre yeniden çevirdi.",
  },
  {
    id: "mol-gisesinin-son-hacmi",
    lessonId: "ayt-molarite",
    title: "Mol Gişesinin Son Hacmi",
    place: "Kimya Atölyesi ölçü kabı",
    hook: "Molarite hesabında çözücü hacmiyle toplam çözelti hacmini ayır.",
    scene: [
      { speaker: "Gişeci", text: "Kabın ilk su çizgisini yazdım. Çözelti hazırlanırken bir daha bakmıyorum." },
      { speaker: "Aion", text: "Molarite bir litre çözeltide ne kadar çözünen bulunduğunu sorar. Son hacmi oku." },
    ],
    method: "Molarite çözünen maddenin mol sayısının litre cinsinden toplam çözelti hacmine oranıdır. mL değerini 1000’e bölerek litreye çevir. Çözünen miktarı sabitken hacim artışı molariteyi azaltır.",
    activity: { figureTitle: "Bir litre çözeltinin payı", instructions: "Mol miktarı ve çözelti hacmi okumalarını ayır. Molarite için hangi hacmin litre cinsinden kullanıldığını söyle." },
    example: { question: "0,20 mol çözünen, 400 mL çözelti. Molarite nedir?", steps: ["400 mL = 0,40 L.", "0,20/0,40 = 0,50 mol/L."] },
    challenge: {
      title: "İkinci Ölçü Kabı",
      question: "0,30 mol çözünenle toplam 750 mL çözelti hazırlanıyor. Molarite nedir?",
      answers: [
        { label: "0,40 mol/L", correct: true, feedback: "750 mL = 0,750 L. 0,30/0,750 = 0,40 mol/L." },
        { label: "0,0004 mol/L", feedback: "mL değerini litreye dönüştürmeden bölmüşsün." },
        { label: "2,50 mol/L", feedback: "Bu hacmin mol sayısına oranı. Molaritede mol sayısı paya yazılır." },
      ],
    },
    ending: "Gişeci ilk su çizgisini sakladı ve son çözelti ölçüsünü ayrı yazdı.",
  },
  {
    id: "iyon-rafina-iki-anahtar",
    lessonId: "ayt-iyon-derisimi",
    title: "İyon Rafına İki Anahtar",
    place: "Kimya Atölyesi ayrışma rafı",
    hook: "Formül katsayılarını kullanarak her iyonun molaritesini ayrı hesapla.",
    scene: [
      { speaker: "Rafçı", text: "Bir mol tuz etiketi görüyorum. Öyleyse her iyonun rafında birer mol var." },
      { speaker: "Aion", text: "Formül birimi kaç tane o iyondan verir? Etiketteki küçük sayıları oku." },
    ],
    method: "Tam ayrıştığı varsayılan çözeltide her iyonun molaritesi, tuzun molaritesi ile o iyonun formüldeki sayısının çarpımıdır. İyonların tamamı aynı toplam çözelti hacmini paylaşır.",
    activity: { figureTitle: "Tuz M’si ile toplam iyon M’si", instructions: "Ayrışma oklarını izle. Tuz molaritesi ile tek iyon türünün ve bütün iyonların molaritelerini ayır." },
    example: { question: "0,10 M CaCl₂ tamamen ayrışıyor. Ca²⁺ ve Cl⁻ derişimleri nedir?", steps: ["Bir formül biriminden bir Ca²⁺ ve iki Cl⁻ gelir.", "Ca²⁺ 0,10 M, Cl⁻ 0,20 M."] },
    challenge: {
      title: "İkinci İyon Rafı",
      question: "0,20 M AlCl₃ çözeltisinde tam ayrışma varsayılıyor. Cl⁻ derişimi nedir?",
      answers: [
        { label: "0,60 M", correct: true, feedback: "Her formül birimi üç Cl⁻ verir. 3·0,20 = 0,60 M." },
        { label: "0,20 M", feedback: "Bu Al³⁺ derişimidir. Cl⁻ için formül katsayısı üç." },
        { label: "0,80 M", feedback: "Bu bütün iyonların toplamı olur. Soru yalnız Cl⁻ istiyor." },
      ],
    },
    ending: "Rafçı her iyon türüne formüldeki sayı kadar yer ayırdı.",
  },
  {
    id: "molalite-terazisinin-kilogrami",
    lessonId: "ayt-molalite-koligatif",
    title: "Molalite Terazisinin Kilogramı",
    place: "Kimya Atölyesi çözücü terazisi",
    hook: "Molalite paydasında çözücünün kilogramını kullan.",
    scene: [
      { speaker: "Terazici", text: "Molalite ve molarite aynı rafta. İkisine de litre kutusunu verdim." },
      { speaker: "Aion", text: "Biri çözeltinin hacmine, öteki çözücünün kütlesine bakıyor. Hangi tartı değeri verildi?" },
    ],
    method: "Molalite, çözünenin mol sayısının çözücünün kilogram cinsinden kütlesine oranıdır. Molarite ise çözeltinin litre cinsinden hacmini kullanır. Çözücü ile toplam çözelti kütlesini birbirine karıştırmamak gerekir.",
    activity: { figureTitle: "Aynı çözeltiyi iki farklı payda ile ölç", instructions: "Molalite ve molarite okumalarının paydalarını karşılaştır. Çözücü kütlesini çözelti hacminden ayrı bul." },
    example: { question: "0,50 mol madde 250 g suda çözülüyor. Molalite nedir?", steps: ["250 g su = 0,250 kg çözücü.", "0,50/0,250 = 2,0 mol/kg."] },
    challenge: {
      title: "İkinci Kilogram Fişi",
      question: "0,12 mol uçucu olmayan madde 300 g suda çözülüyor. Molalite nedir?",
      answers: [
        { label: "0,40 mol/kg", correct: true, feedback: "Çözücü 0,300 kg. 0,12/0,300 = 0,40 mol/kg." },
        { label: "0,0004 mol/kg", feedback: "Kütle gramdan kilograma dönüştürülmeli." },
        { label: "2,50 mol/kg", feedback: "İşlem ters kurulmuş. Çözünen molü, çözücü kilogramına böl." },
      ],
    },
    ending: "Terazici iki rafın ölçü birimlerini büyükçe yazdı.",
  },
  {
    id: "doymus-kabin-taban-fisi",
    lessonId: "ayt-cozunurluk",
    title: "Doymuş Kabın Taban Fişi",
    place: "Kimya Atölyesi doygunluk gözlemi",
    hook: "Sabit sıcaklıkta çözeltinin taşıyabildiği çözünen miktarı hesapla ve fazla katıyı ayır.",
    scene: [
      { speaker: "Kavanozcu", text: "Tabandaki bütün taneleri çözeltinin içinde sayıyorum. Kapağı kapatınca hepsi görünmüyor." },
      { speaker: "Aion", text: "Çözünen miktarı ile tabanda katı kalan miktarı ayrı ölç." },
    ],
    method: "Çözünürlük, belirli sıcaklıkta belirli miktar çözücünün denge halinde çözebildiği azami madde miktarıdır. Verilen değer 100 g su başınaysa su kütlesine göre ölçeklenir. Daha fazla madde eklenirse fazla miktar katı halde kalabilir.",
    activity: { figureTitle: "Doymamış ve doymuş sıvıyı tanı", instructions: "Sıvının taşıdığı miktar ile tabandaki katıyı ayrı izle. Doygunluk sınırına gelince ikisinin nasıl değiştiğini göster." },
    relatedActivity: { figureTitle: solubilityCoolingTitle, instructions: "Sıcaklığı 60 °C’den 20 °C’ye indir. Çözünmüş tuz ile oluşan kristalin kütlesini ayrı oku." },
    example: { question: "100 g suda en çok 20 g çözünen çözülüyor. 50 g suda sınır kaç gramdır?", steps: ["Su kütlesi yarıya indi.", "Sınır 10 g olur."] },
    challenge: {
      title: "İkinci Doygunluk Fişi",
      question: "Belirli sıcaklıkta çözünürlük 30 g/100 g su. 50 g suya 22 g madde ekleniyor ve dengeye geliyor. Tabanda kaç gram katı kalır?",
      answers: [
        { label: "7 g", correct: true, feedback: "50 g suda 15 g çözünür. Eklenen 22 g’den 15 g çıkarılınca 7 g kalır." },
        { label: "15 g", feedback: "Bu çözeltide çözünebilen miktardır. Katı kalanı bulmak için 22 g’den çıkar." },
        { label: "0 g", feedback: "22 g, 50 g su için bulunan 15 g sınırını aşıyor." },
      ],
    },
    ending: "Kavanozcu tabanı ve sıvıyı aynı fişte iki ayrı satıra yazdı.",
  },
] satisfies AcademyEpisode[];
