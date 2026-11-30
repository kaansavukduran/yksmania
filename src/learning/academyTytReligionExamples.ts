import type { AcademyEpisode } from "./academyEpisodes";
import { flowFig } from "./sectionFigures/turkishFigures060Kit";

const consultation = flowFig({
  caption: "Âl-i İmrân 159'un ders bağlamında ele aldığı ilişki ve karar süreci. İleri ile davranışları sırayla aç.",
  alt: "Yumuşak davranma ve bağışlama, görüşlere danışma, karardan sonra güven. Üç kart dikey sırada.",
  nodes: [
    { head: "İlişkiyi koru", text: "yumuşak yaklaşım, bağışlama", tone: "c", note: "Kırıcı davranış insanları karardan ve ortak işten uzaklaştırabilir." },
    { head: "İş hakkında danış", text: "karardan önce görüşleri dinle", tone: "b", note: "İstişare, başkalarının görüş ve gerekçelerini değerlendirme sürecidir." },
    { head: "Karar ver ve güven", text: "kararın ardından Allah'a güven", tone: "a", note: "Karar vermek, sorumluluk almayı ve uygulamayı gerektirir." },
  ],
  steps: ["İlişki", "Danışma", "Karar"],
  foot: "Bir topluluk örneğinde bu davranışların hangisinin vurgulandığı, ayırıcı fiilden anlaşılır.",
  reveal: true,
});

export const academyTytReligionExamples = [
  {
    id: "uc-sandalyeli-danisma-odasi",
    lessonId: "hz-muhammed-ve-gencler",
    title: "Üç Sandalyeli Danışma Odası",
    place: "Kavram Arşivi toplantı odası",
    hook: "Karardan önce görüş dinlemeyi karardan sonraki güvenle karıştırma.",
    scene: [
      { speaker: "Toplantıcı", text: "Üç sandalye koydum ama ilk kararı kapıda tek başıma verdim. Böylece üç kişiye danıştım." },
      { speaker: "Aion", text: "Sandalyeler hazırlanmış. Görüşleri kim, kararın hangi anında dinledi?" },
    ],
    method: "DKAB konusundaki Âl-i İmrân 159 okumasında insanlara yumuşak davranma, bağışlama, iş hakkında danışma ve kararın ardından Allah'a güvenme ilişkilendirilir. İstişare, karar verilirken ilgili kişilerin görüşlerini değerlendirmeyi anlatır.",
    activity: { figureTitle: "Âl-i İmrân 159: istişare adımları", figure: consultation, instructions: "İleri ile üç kartı aç. Görüşlerin dinlendiği adımla kararın uygulandığı adımı ayır." },
    example: { question: "Öğrenci temsilcisi, toplantı saati belirlenmeden önce grubun gerekçelerini dinliyor. Hangi davranış öne çıkıyor?", steps: ["Eylem karardan önce görüş alma.", "Bu aşama istişare örneğidir."] },
    challenge: {
      title: "İkinci Toplantı Tutanağı",
      question: "Bir grup, iki çalışma biçimi arasında karar vermeden önce her üyenin fikrini ve gerekçesini dinliyor. Bu aşama hangi kavramla ilişkilidir?",
      answers: [
        { label: "İstişare", correct: true, feedback: "Grup karardan önce görüşlere danışıyor ve gerekçeleri değerlendiriyor." },
        { label: "Kararı duyurma", feedback: "Henüz karar verilmedi, açıklanacak karar yok." },
        { label: "Karardan sonraki uygulama", feedback: "Uygulama sonraki aşamadır. Burada görüş alma yapılıyor." },
      ],
    },
    ending: "Toplantıcı sandalyelere bu kez konuşma sırası da verdi.",
  },
  {
    id: "fiil-damgasinin-dort-gozu",
    lessonId: "kur-ana-gore-hz-muhammed",
    title: "Fiil Damgasının Dört Gözü",
    place: "Kavram Arşivi görev masası",
    hook: "Peygamberlik görevini örnekte bildirilen, açıklanan veya yaşayarak gösterilen fiille tanı.",
    scene: [
      { speaker: "Kâtip", text: "Bir ilke bildirildi, sonra nasıl uygulanacağı açıklandı. İki tutanağa aynı damgayı vurdum." },
      { speaker: "Aion", text: "İki cümlenin fiilini ayrı çiz. Duyurma ve açıklama farklı işler yapıyor." },
    ],
    method: "Ders, tebliği mesajı bildirme, tebyini açıklama, temsili ilkeyi davranışla örnekleme ve teşriyi hükümle ilgili görev olarak ele alır. Aynı olayda birden çok görev görülebilir. Soru hangi aşamayı anlatıyorsa onun belirleyici fiili aranır.",
    activity: { figureTitle: "Temsil: ilkeyi yaşayarak gösterme", instructions: "Dört görev satırını aç. Her görev için ayırıcı fiili söyle." },
    example: { question: "Bir buyruğun insanlara ilk kez iletilmesi hangi görevle ilişkilidir?", steps: ["Soru anlamın sonradan açıklanmasını sormuyor.", "Buyruğun bildirilmesi tebliğdir."] },
    challenge: {
      title: "İkinci Görev Damgası",
      question: "Bir ibadet buyruğu zaten bildirilmiştir. Hz. Muhammed şimdi bu ibadetin nasıl yerine getirileceğini açıklıyor. Hangi görev doğrudan vurgulanır?",
      answers: [
        { label: "Tebliğ", feedback: "Tebliğ buyruğun ulaştırılmasıdır. O adım daha önce gerçekleşti." },
        { label: "Tebyin", correct: true, feedback: "Nasıl uygulanacağının açıklanması tebyindir." },
        { label: "Teşri", feedback: "Burada yeni bir hüküm koyma değil, mevcut buyruğun açıklanması veriliyor." },
      ],
    },
    ending: "Kâtip görev damgasını olayda yapılan işe göre seçti.",
  },
  {
    id: "mudavim-defterinin-kurum-tabelasi",
    lessonId: "islam-ve-bilim",
    title: "Müdavim Defterinin Kurum Tabelası",
    place: "Kavram Arşivi eğitim tarihi odası",
    hook: "Tarihî bir kurumu adı ve kuruluş iddiasından önce öğretim faaliyetiyle tanı.",
    scene: [
      { speaker: "Tabelacı", text: "Bu binada defter var, o binada da defter var. Demek ki aynı eğitim kurumu." },
      { speaker: "Aion", text: "Defter ortak olabilir. Kurumun ne öğrettiğini ve hangi düzeyde çalıştığını oku." },
    ],
    method: "Ders bağlamında mektep temel okuma ve yazma gibi başlangıç öğretimiyle, medrese daha ileri ve örgütlü öğretimle ilişkilendirilir. Kurumların programları yer ve döneme göre değişebilir. Birinin görülmesi diğerinin bütünüyle ortadan kalktığını göstermez.",
    activity: { figureTitle: "Mektep ve medrese", instructions: "Mektep ve medrese satırlarını aç. Öğretimin düzeyiyle verilen kurum örneğini ayrı oku." },
    example: { question: "Temel okuma ve yazmaya başlayan çocuklara ders veriliyor. Dersin kurum sınıflamasında hangi ad daha uygun?", steps: ["İpucu öğretimin başlangıç düzeyidir.", "Ders bağlamında bu düzey mekteple eşleşir."] },
    challenge: {
      title: "İkinci Kurum Kartı",
      question: "Bir tarihî eğitim kurumunda ileri düzeyde, örgütlü öğretim yapılıyor. Kaynak Nizamiye'yi örnek veriyor. Hangi kurum türü anlatılıyor?",
      answers: [
        { label: "Başlangıç öğretimi veren mektep", feedback: "Soruda başlangıç okuma yazması yerine ileri öğretim vurgulanıyor." },
        { label: "Kervansaray", feedback: "Konaklama ve ticaret ortamı bu sorudaki öğretim işlevine uymaz." },
        { label: "Medrese", correct: true, feedback: "Örgütlü ileri öğretim ve Nizamiye örneği medreseyi gösteriyor." },
      ],
    },
    ending: "Tabelacı kurum defterinin başına ‘ne öğretiliyor?’ sorusunu ekledi.",
  },
] satisfies AcademyEpisode[];
