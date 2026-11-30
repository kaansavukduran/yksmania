import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytReligionTraditions = [
  {
    id: "kitapligin-dort-ince-cekmecesi",
    lessonId: "yahudilik-ve-hristiyanlik",
    title: "Kitaplığın Dört İnce Çekmecesi",
    place: "Kavram Arşivi metin kitaplığı",
    hook: "Bir kutsal kitabın bütününü, ana bölümlerini ve içlerindeki metinleri ayrı say.",
    scene: [
      { speaker: "Kitapçı", text: "Dört İncil için dört çekmece var. Bunları görünce Yeni Ahit kitaplığının tamamını gördüğümü sandım." },
      { speaker: "Aion", text: "Çekmeceler hangi rafın içinde? O rafta başka metinler de bulunuyor mu?" },
    ],
    method: "Hristiyanlıkta Kitab-ı Mukaddes Eski Ahit ve Yeni Ahit bölümlerinden oluşur. Matta, Markos, Luka ve Yuhanna İncilleri Yeni Ahit içindedir. Yeni Ahit'te bunların yanında başka metinler de vardır. Yahudilikteki Tanah kendi geleneğindeki bölümleme ve adlandırmayla ele alınır.",
    activity: { figureTitle: "Kitab-ı Mukaddesin kapsamı", instructions: "İç içe bölümleri izle. Dört İncilin bulunduğu bölümü ve o bölümdeki başka metinleri ayır." },
    example: { question: "Matta İncili hangi ana bölümde yer alır?", steps: ["Matta dört İncil arasında sayılır.", "Dört İncil Yeni Ahit içindedir."] },
    challenge: {
      title: "İkinci Kitaplık Kayıt Kartı",
      question: "Dört İncil Yeni Ahit'te yer alıyor. Elçilerin İşleri de aynı ana bölümde ve dört İncil arasında değil. Bu bilgi hangi sonucu destekler?",
      answers: [
        { label: "Dört İncil Eski Ahit'in tamamıdır.", feedback: "Soruda dört İncilin Yeni Ahit'te olduğu açıkça veriliyor." },
        { label: "Yeni Ahit dört İncilin yanında başka metinler de içerir.", correct: true, feedback: "Elçilerin İşleri aynı ana bölümde bulunan ayrı bir metindir." },
        { label: "Yeni Ahit yalnızca Elçilerin İşleri'nden oluşur.", feedback: "Soruda aynı bölümde dört İncilin de bulunduğu belirtiliyor." },
      ],
    },
    ending: "Kitapçı en dış kutuya bütünün adını, çekmecelere içlerindeki metinlerin adını yazdı.",
  },
  {
    id: "dort-gelenekli-harita-dolabi",
    lessonId: "hint-ve-cin-dinleri",
    title: "Dört Gelenekli Harita Dolabı",
    place: "Kavram Arşivi karşılaştırma masası",
    hook: "Dört gelenek arasında ayırt edici kavramı kaynak ve coğrafya bağlamıyla eşleştir.",
    scene: [
      { speaker: "Haritacı", text: "Dört kart aynı çekmeceye sığıyor. ‘Asya’ yazayım, hepsini aynı sanırız." },
      { speaker: "Aion", text: "Bölgenin geniş adı yararlı. Her kartın kendi kavramını ve geleneğini de ayır." },
    ],
    method: "Ders, Hinduizm ve Budizmin Hint altkıtasıyla, Konfüçyanizm ve Taoizmin Çin'le bağlantılı tarihî oluşumlarını ele alır. Gelenekler başladıkları bölgenin dışına yayılabilir. Budizmde Dört Yüce Gerçek ve Sekiz Aşamalı Yol birbirine bağlı öğretim başlıklarıdır.",
    activity: { figureTitle: "Dört geleneğin çerçevesi", instructions: "Dört geleneğin kartlarını aç. Ortaya çıktığı coğrafyayla ayırt edici kavramı iki ayrı ölçüt olarak oku." },
    example: { question: "Hint altkıtası ipucu tek başına Hinduizm ve Budizm arasında kesin seçim sağlar mı?", steps: ["İki gelenek de bu bölgeyle tarihî olarak bağlantılıdır.", "Seçim için ayırıcı kavram veya başka ilave bilgi gerekir."] },
    challenge: {
      title: "İkinci Gelenek Etiketi",
      question: "Bir kaynak Hint altkıtasında ortaya çıkan ve Dört Yüce Gerçek ile Sekiz Aşamalı Yolu ele alan bir geleneği tanıtıyor. Hangi gelenek daha doğrudan eşleşir?",
      answers: [
        { label: "Budizm", correct: true, feedback: "İki öğreti başlığı birlikte Budizmi ayırt eder." },
        { label: "Konfüçyanizm", feedback: "Bu geleneğin ders bağlamı Çin ve toplumsal-ahlaki ilişkilerle ilişkilidir." },
        { label: "Hinduizm", feedback: "Coğrafi ipucu ortak olabilir. Verilen iki öğretim başlığı Budizmin ayırıcı ipucudur." },
      ],
    },
    ending: "Haritacı kartlara hem kökeni hem de ayırıcı kavramı yazdı.",
  },
] satisfies AcademyEpisode[];
