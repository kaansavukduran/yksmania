import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";
import type { GuideSection } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig } from "./sectionFigures/historyFigures059Kit";

export const ottomanCouncilBooklet = "https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf";

export const ottomanCouncilExamReference: PastExamReference = {
  id: "2019-TYT-SOSYAL-3",
  bookletId: "2019-tyt",
  test: "Sosyal Bilimler",
  question: 3,
  page: 17,
  answerPage: 43,
  answer: "D",
  topicIds: ["detail-237"],
  title: "Divan gündemi ile taht sırasını ayır",
  connection: "Divan’ın olağan işi ile hanedan içindeki taht geçişi arasındaki ayrım.",
  solution: [
    "Divan’ın görüştüğü işler devlet yönetimi ve önemli adli başvurularla ilgilidir.",
    "Diplomasi, savaş ve halkın şikâyetleri bu alanlara bağlanabilir.",
    "Tahta kimin geçeceği hanedan ve veraset düzenine aittir. Resmî anahtarda bu ayrım D seçeneğiyle karşılanır.",
  ],
};

export const ottomanCouncilExamTeachingCase: ExamTeachingCase = {
  prompt: "Bir arşiv çalışanı üç kaydı iki kutuya ayıracak. Kutular ‘Devlet işleri’ ile ‘Tahtın geçişi’. Her kaydı bir kutuya yerleştir ve hangisinin öteki ikisinden neden farklı olduğunu açıkla.",
  hint: {
    message: "Her kayıtta yapılan fiili bul. Bir önlem görüşmek, bir başvuruyu incelemek ve bir üyeye öncelik tanımak farklı işlerdir.",
    figure: {
      kind: "table",
      title: "Kayıtlara sorulacak iki soru",
      alt: "İki soru var. Karar neyi ve kimi etkiler?",
      headers: ["Bakılacak iz", "Soru"],
      rows: [
        ["Konu", "Kararla ne değişiyor?"],
        ["Kapsam", "Karar devleti mi, hanedan sırasını mı etkiler?"],
      ],
    },
  },
  steps: [
    "Serhat kaydında bir dış ilişkiler önlemi, dilekçede incelenecek bir devlet işlemi var. İkisi de kurul gündemine bağlanabilir.",
    "Son kayıt, hükümdar öldüğünde hanedan üyelerinin tahta geçiş sırasıyla ilgili. Bu ayrım veraset düzenine aittir.",
    "İlk iki kaydı devlet işlerine, son kaydı tahtın geçişine koy. Her belgede üst otorite anılabilir. Soruyu ayıran özellik belgenin işidir.",
  ],
  answer: "Serhat kararı ve dilekçe devlet işleri kutusuna, şehzadelerin sırası tahtın geçişi kutusuna gider.",
  pitfall: "Devlet için önemli olan her işin Divan’a ait olduğunu düşünmek.",
  illustrations: {
    figures: [{
      kind: "table",
      title: "Arşivdeki üç kayıt",
      alt: "Çözüm etiketleri eklenmeden üç kayıt listeleniyor.",
      headers: ["Kayıt", "Verilen bilgi"],
      rows: [
        ["Serhat", "Sınırdaki sorunu görüşmek için karşı tarafa haberci yollanacak."],
        ["Dilekçe", "Bir esnaf grubu fazla vergi ödediğini söylüyor ve itiraz ediyor."],
        ["Şehzade sırası", "Hükümdar öldüğünde hangi hanedan üyesinin önce geleceği ele alınıyor."],
      ],
    }],
    steps: [
      {
        kind: "table",
        title: "İlk iki kaydın gündemi",
        alt: "Sınır kararı ve dilekçe iki ayrı devlet işine bağlanıyor.",
        headers: ["Kayıt", "Görev alanı"],
        rows: [["Serhat", "Dış ilişkiler"], ["Dilekçe", "Şikâyeti inceleme"]],
      },
      {
        kind: "table",
        title: "Hanedan kaydının konusu",
        alt: "Taht geçişiyle ilişkili öğe.",
        headers: ["İz", "Görev alanı"],
        rows: [["Şehzade sırası", "Tahtın geçişi"]],
      },
      {
        kind: "table",
        title: "Kayıtları iki kutuya yerleştir",
        alt: "Serhat ve dilekçe bir kutuya, şehzadeler diğerine giriyor.",
        headers: ["Kayıt", "Kutu"],
        rows: [["Serhat ve dilekçe", "Devlet işleri"], ["Şehzade sırası", "Tahtın geçişi"]],
      },
    ],
  },
};

export const ottomanCouncilAgendaTitle = "Divan hangi işleri görürdü?";

const agendaKinds = [
  { name: "Devlet işleri", tag: "", tone: "a", what: "Elçi kabulü, savaş ve barış görüşmeleri siyasi veya askerî gündeme girer." },
  { name: "Başvuru ve dava", tag: "", tone: "b", what: "Halkın şikâyetleri ve önemli davalar Divan’ın idari ve adli işlerine örnektir." },
  { name: "Tahtın geçişi", tag: "", tone: "c", what: "Hanedan içindeki sırayı veraset uygulamaları açıklar. Bu, Divan’ın olağan bir gündem maddesi değildir." },
] as const;

export const ottomanCouncilAgendaFigure: FigureDef = {
  ...boardFig(
    agendaKinds.map((record) => ({ ...record })),
    1,
    "Bir konu seç. Kurulun işi ile hanedan sırasını görevlerine göre karşılaştır.",
    "Siyasi işler, başvurular ve taht geçişi için üç seçim.",
    "Bir kurumun görev alanını, toplantıda görüşülen işin türünden belirle.",
    6.6,
    0.85,
    true,
  ),
  source: { label: "2019 TYT · Sosyal Bilimler 3", url: `${ottomanCouncilBooklet}#page=17` },
};

export const ottomanCouncilAgendaSupplement = {
  title: ottomanCouncilAgendaTitle,
  figureTitle: ottomanCouncilAgendaTitle,
  appendSection: true as const,
  paragraphs: [
    "Divan, devlet yönetimiyle ilgili işleri görüşür ve önemli başvuruları değerlendirirdi. Tahtın hanedan içinde hangi sırayla geçtiğini anlamak için veraset uygulamalarına bak. Soruda hangi fiilin bir kurul görevine, hangi fiilin başka bir düzenlemeye ait olduğuna karar ver.",
  ],
  summary: "Diplomasi, savaş, başvuru ve önemli davalar Divan’da görüşülebilirdi. Taht sırası hanedan ve verasetle açıklanır.",
  table: {
    headers: ["İş", "Örnek"],
    rows: [["Devlet yönetimi", "Elçi kabulü, savaş ve barış görüşmesi"], ["Başvuru ve dava", "Şikâyet, önemli dava"], ["Veraset", "Hanedan içinde tahtın geçişi"]],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
};
