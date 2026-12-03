import type { AcademyEpisode } from "./academyEpisodes";
import { periodicMapTitle } from "./mebiPeriodicTable";
import { ionizationSeriesTitle } from "./mebiIonization";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const energies = [600, 1200, 4800, 6500];
const jumpGraph: FigureDef = {
  caption: "Her sütun, bir önceki iyonun bir elektron daha kaybetmesi için gereken enerjiyi gösteriyor.",
  alt: "Birinci, ikinci, üçüncü ve dördüncü iyonlaşma enerjileri sırasıyla 600, 1200, 4800 ve 6500 kilojul bölü mol.",
  maxHeight: 260,
  draw: () => ({
    els: [
      seg(v(-0.85, 0), v(6.5, 0), { tone: "muted" }),
      seg(v(-0.85, 0), v(-0.85, 5), { tone: "muted" }),
      txt(v(-0.85, 5), "kJ/mol", "n"),
      ...energies.flatMap((energy, i) => {
        const x = i * 1.65;
        const height = energy / 1500;
        return [
          poly([v(x - 0.47, 0), v(x + 0.47, 0), v(x + 0.47, height), v(x - 0.47, height)], { tone: "b", fill: "b" }),
          txt(v(x, height + 0.12), String(energy), "n", { bold: true }),
          txt(v(x, -0.17), `İE${i + 1}`, "s"),
        ];
      }),
    ],
  }),
};

export const academyTytPeriodic = [
  {
    id: "tablonun-adres-karti",
    lessonId: "periyodik-sistem",
    title: "Periyodik Tablonun Adres Kartı",
    place: "Kimya Atölyesi element apartmanı",
    hook: "Bir elementin yerini proton sayısı ve tablo yönleriyle bul.",
    scene: [
      { speaker: "Kapıcı", text: "Ağır geleni bir sonraki odaya koydum. Tablo kütleye göre diziliyor sanıyordum." },
      { speaker: "Aion", text: "Modern tabloda önce atom numarası gelir. Satır ve sütunu ayrı yaz." },
    ],
    method: "Modern periyodik tablo artan atom numarasına göre düzenlenir. Yatay satır periyot, düşey sütun gruptur. Ana gruplardaki nötr atomlarda elektron bulunan en dış katmanın numarası periyodu gösterir.",
    activity: { figureTitle: "İlk 20 atomda periyot ve ana grup nasıl bulunur?", instructions: "Bir atom seç. Elektron bulunan katman sayısını ve sütununu ayrı ayrı oku." },
    relatedActivity: { figureTitle: periodicMapTitle, instructions: "Periyotları satır, grupları sütun olarak bul. Alkali metalleri seçip H’nin kutusuna bak." },
    example: { question: "Nötr Na’nın katmanları 2, 8, 1. Periyodu nedir?", steps: ["Elektron bulunan en dış katman üçüncü.", "Na, 3. periyottadır. Son katmandaki 1 grup için ayrıca kullanılır."] },
    challenge: {
      title: "İkinci Adres",
      question: "İlk 20 elementten nötr bir atomun katman dağılımı 2, 8, 8, 2. Periyodu nedir?",
      answers: [
        { label: "2", feedback: "2 dış katmandaki elektron sayısı. Periyot elektron bulunan katmanların sayısını kullanır." },
        { label: "4", correct: true, feedback: "Dört katmanda elektron var. Atom 4. periyottadır." },
        { label: "20", feedback: "20 toplam elektron ve nötr atomun proton sayısı. Periyot 4." },
      ],
    },
    ending: "Kapıcı atom numarasını kapıya, periyot ve grubu adres satırına yazdı.",
  },
  {
    id: "elektron-katlarinin-asansoru",
    lessonId: "katman-elektron-dizilimi",
    title: "Elektron Katlarının Asansörü",
    place: "Kimya Atölyesi katman asansörü",
    hook: "Önce elektron sayısını bul, sonra uygun temel hâl dağılımını denetle.",
    scene: [
      { speaker: "Asansör", text: "Al³⁺ iyonunu gördüm. Atom numarasına üç ekledim." },
      { speaker: "Aion", text: "Pozitif iyon elektron kaybetmiş. Önce toplam elektron sayısından üçü çıkar." },
    ],
    method: "Nötr atomda elektron sayısı proton sayısına eşittir. Yük q olan tanecikte elektron sayısı Z − q. İlk 20 element bağlamında katman dağılımının toplamı bu sayıya eşit olmalı.",
    activity: { figureTitle: "Önce taneciğin elektron sayısını bul", instructions: "Yükü değiştirirken çekirdeği sabit tut. Son elektron toplamını katmanlarla karşılaştır." },
    example: { question: "Z = 13 olan Al³⁺ iyonunda kaç elektron var?", steps: ["Al nötrken 13 elektron taşır.", "Pozitif 3 yük, 13 − 3 = 10 elektron demek. Dağılım 2, 8."] },
    challenge: {
      title: "Oksijen Asansörü",
      question: "O²⁻ taneciğinde Z = 8. En iç iki katmanın elektron dağılımı nedir?",
      answers: [
        { label: "2, 4", feedback: "Bu 6 elektron. Eksi iki yük, iki elektron kazanılmasıdır." },
        { label: "2, 6", feedback: "Bu nötr oksijenin 8 elektronu. Eksi iki yüklü hâl 10 elektron taşır." },
        { label: "2, 8", correct: true, feedback: "8 − (−2) = 10. En iç iki katmanda 2 ve 8 elektron." },
      ],
    },
    ending: "Asansör kişi sayısıyla kat numarasını ayrı gösterdi.",
  },
  {
    id: "soy-gazin-iki-koltugu",
    lessonId: "elementlerin-siniflandirilmasi",
    title: "Soy Gaz Locasının İki Koltuğu",
    place: "Kimya Atölyesi sınıf locası",
    hook: "Helyumun grubunu dış katman sayısının sınırıyla açıkla.",
    scene: [
      { speaker: "Locacı", text: "Helyumda yalnız iki elektron var. Sekizli locasına alamam." },
      { speaker: "Aion", text: "Helyumun ilk katmanı iki elektronla dolu. Soy gazların adını hep sekiz elektrona bağlama." },
    ],
    method: "Soy gazlar periyodik tablonun 18. grubundadır. Helyumun tek katmanı 2 elektronla doludur. Neon gibi daha sonraki soy gazların dış katmanında genellikle 8 elektron bulunur.",
    activity: { figureTitle: "Soy gazlarda grup ile elektron sayısını ayır", instructions: "Helyum ve neonu seç. Grupları aynıyken dış katman elektronlarını karşılaştır." },
    example: { question: "He’nin nötr elektron sayısı 2. Neden 18. grupta?", steps: ["İlk dolu katman yalnız iki elektron alır.", "Helyumun dış katmanı dolu ve tablo düzeninde soy gazlarla aynı grupta."] },
    challenge: {
      title: "İki Loca Kartı",
      question: "Helyum ve neon için hangi ifade doğru?",
      answers: [
        { label: "İkisi de 18. grupta, dış elektron sayıları farklı.", correct: true, feedback: "He’nin dış katmanı 2, Ne’nin 8 elektron. İkisi de soy gaz." },
        { label: "İkisi de dışta 8 elektron taşır.", feedback: "Helyumun yalnız 1. katmanı var ve iki elektronla dolu." },
        { label: "İkisi de aynı periyotta.", feedback: "Helyumun bir, neonun iki dolu katmanı var. Periyotları farklı." },
      ],
    },
    ending: "Locacı helyum için iki koltuk bıraktı. İki kartı aynı gruba kaydetti.",
  },
  {
    id: "atom-balonunun-katmani",
    lessonId: "atom-capi-karsilastirma",
    title: "Atom Balonunun Yeni Katmanı",
    place: "Kimya Atölyesi boyut tezgâhı",
    hook: "Bir grupta aşağı inerken dış katmanın çekirdeğe uzaklığını düşün.",
    scene: [
      { speaker: "Baloncu", text: "Daha çok proton, atomu her koşulda daha küçük yapar." },
      { speaker: "Aion", text: "Aynı grupta yeni katman da ekleniyor. Dış elektronlar çekirdekten daha uzakta." },
    ],
    method: "Aynı grupta aşağı gidildikçe dolu katman sayısı artar ve atom yarıçapı genel olarak büyür. Aynı periyotta dolu katman sayısı değişmez, artan etkin çekirdek çekimi yarıçapı genel olarak küçültür. Önce hangi karşılaştırmayı yaptığını belirle.",
    activity: { figureTitle: "Aynı grupta yeni katman eklenir", instructions: "Aynı gruptaki iki atomu seç. Dış katmanların çekirdeğe uzaklığını karşılaştır." },
    example: { question: "Aynı grupta Li ile Na. Hangisinin yarıçapı daha büyük?", steps: ["Na, Li’nin altındadır ve bir dolu katmanı daha vardır.", "Na’nın yarıçapı daha büyüktür."] },
    challenge: {
      title: "İki Halojen",
      question: "F ve Cl aynı grupta. Cl daha altta. Nötr atomlar için hangi yarıçap karşılaştırması doğru?",
      answers: [
        { label: "F > Cl", feedback: "Daha çok proton fikri tek başına yeterli değil. Cl’de bir dolu katman daha var." },
        { label: "F = Cl", feedback: "Aynı grup benzer dış elektron sayısına işaret eder. Dolu katman sayısı eşit olmak zorunda değil." },
        { label: "Cl > F", correct: true, feedback: "Cl bir alt periyotta ve ek dolu katmanı var. Yarıçap daha büyük." },
      ],
    },
    ending: "Baloncu cetvele dış katmanın yerini de ekledi.",
  },
  {
    id: "iyonlasmanin-buyuk-basamagi",
    lessonId: "iyonlasma-enerjisi",
    title: "İyonlaşma Merdiveninin Büyük Basamağı",
    place: "Kimya Atölyesi enerji merdiveni",
    hook: "Dış elektronlar bittiğinde enerji tablosundaki sıçramayı bul.",
    scene: [
      { speaker: "Merdiven", text: "Üçüncü basamakta çok büyük artış var. Dış elektron sayısı kesin üç." },
      { speaker: "Aion", text: "Üçüncü elektron artık içeriden kopuyor olabilir. Sıçramadan önce tamamlanan adımları say." },
    ],
    method: "Ardışık iyonlaşma enerjileri gaz hâlindeki tanecikten elektronları sırayla koparmanın maliyetidir. Ana grup atomunda dış katman elektronları bitince iç katmandan koparmak belirgin biçimde daha çok enerji ister. Sıçramadan önceki elektron sayısı dış elektron sayısını gösterir.",
    activity: { figureTitle: "Büyük sıçramanın öncesini say", instructions: "En belirgin enerji artışını bul. Artışın başladığı adımı sayıya doğrudan eşitleme." },
    relatedActivity: { figureTitle: ionizationSeriesTitle, instructions: "Üç karttaki en büyük oranı bul. İç katmana geçmeden önce kaç elektron çıktığını söyle." },
    example: { question: "Bir ana grup atomunda İE₁ küçük, İE₂ çok daha büyük. Dış elektron sayısı?", steps: ["İkinci koparma iç katmana geçtiğini düşündürür.", "Sıçramadan önce bir elektron çıkarıldı. Dış elektron sayısı 1."] },
    challenge: {
      title: "Dört Enerji Ölçümü",
      question: "Grafikteki ana grup atomunun dış katmanında kaç elektron var?",
      figure: jumpGraph,
      answers: [
        { label: "3", feedback: "Sıçrama üçüncü koparmada. Üçüncü elektron zaten iç katmandandır." },
        { label: "2", correct: true, feedback: "En belirgin sıçrama 1200’den 4800’e. Bundan önce iki dış elektron koparılmış." },
        { label: "4", feedback: "Ölçülen her elektron dış katmandan gelmez. Büyük artışın hangi adımda başladığını incele." },
      ],
    },
    ending: "Merdiven iç katmana geçilen basamağı ayrı işaretledi.",
  },
  {
    id: "bag-elektronunun-halat-oyunu",
    lessonId: "elektron-ilgisi-elektronegatiflik",
    title: "Bağ Elektronunun Halat Oyunu",
    place: "Kimya Atölyesi bağ tezgâhı",
    hook: "Bağdaki ortak elektronu çekmekle tek başına elektron kazanmayı ayır.",
    scene: [
      { speaker: "Hakem", text: "Elektronegatiflik puanı verdim. Serbest atomun ne kadar enerji aldığını ölçtüm sanıyorum." },
      { speaker: "Aion", text: "Elektronegatiflik bağın içindeki ortak elektronlara uygulanır. Serbest atom başka bir süreç." },
    ],
    method: "Elektronegatiflik, bağlı atomun ortak elektron yoğunluğunu kendine çekme eğilimidir. Elektron ilgisi gaz hâlindeki atomun elektron kazanmasındaki enerji değişimiyle ilgilidir. İyonlaşma enerjisi elektron koparmayı anlatır.",
    activity: { figureTitle: "Elektronegatiflik bağ içindeki çekimdir", instructions: "Bağdaki iki atomu değiştir. Ortak elektron bölgesinin hangi tarafa kaydığını izle." },
    example: { question: "H–Cl bağındaki ortak elektronlar hangisine daha yakın ortalama yoğunluk gösterir?", steps: ["Cl’nin elektronegatifliği daha yüksek.", "Bağ elektron yoğunluğu Cl tarafına kayar."] },
    challenge: {
      title: "İki Enerji Kartı",
      question: "Bir bağda ortak elektronların O’ya doğru kaymasını hangi kavram açıklar?",
      answers: [
        { label: "Elektronegatiflik", correct: true, feedback: "Bağ içinde ortak elektronları çekme eğilimi elektronegatifliktir." },
        { label: "İyonlaşma enerjisi", feedback: "İyonlaşmada gaz taneciğinden elektron kopar. Soruda ortak bağ elektronları var." },
        { label: "Elektron ilgisi", feedback: "Elektron ilgisi serbest gaz atomunun elektron ekleme enerjisiyle ilgilidir." },
      ],
    },
    ending: "Hakem elektronun bağlı mı serbest mi olduğunu kartın üstüne yazdı.",
  },
] satisfies AcademyEpisode[];
