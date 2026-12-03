import type { AcademyEpisode } from "./academyEpisodes";
import { codonDirectionsTitle } from "./sectionFigures/codonDirections";

export const academyAytGeneExpression = [
  {
    id: "uc-harfin-kayip-sirasi",
    lessonId: "ayt-kodon-antikodon",
    title: "Üç Harfin Kayıp Sırası",
    place: "BİYO-KAOS Ribozom Montajı · kodon ve antikodon",
    hook: "mRNA’nın üçlü kodonlarının başlama konumuna göre nasıl gruplandığını oku.",
    scene: [
      {
        speaker: "Mikrobot",
        text: "Bir harf silindiğinde yalnız bir kutu eksilir diye bütün satıra tamam damgası vurdum."
      },
      {
        speaker: "Aion",
        text: "Üçlüleri baştan ayır. Bir harf kaybı sonraki kutuların sınırlarını değiştirebilir."
      }
    ],
    method: "Ribozom mRNA’yı bir okuma çerçevesinde üçlü kodonlar halinde okur. tRNA’nın antikodonu uygun kodonla eşleşebilir. Okuma bölgesinde tek bir bazın silinmesi, değişimin sonrasındaki gruplamayı kaydırabilir.",
    activity: {
      figureTitle: "Okuma çerçevesi üçlüleri belirler",
      instructions: "Özgün satırla bir ve üç bazlık değişim sonrası kutuları karşılaştır. Değişim sonrasındaki kodonların sınırlarını izle."
    },
    relatedActivity: {
      figureTitle: codonDirectionsTitle,
      instructions: "Mikrobot antikodon fişini ters uçtan okumaya başladı. Önce karşılıklı bazları birleştir, ardından antikodonun 5′ ucundan başla.",
    },
    example: {
      question: "Araya tek baz girince üçlü sınırları nasıl etkilenebilir?",
      steps: [
        "Başlama konumu sabit, harf sayısı bir değişti.",
        "Eklemeden sonraki üçlülerin sınırları kayabilir."
      ]
    },
    challenge: {
      title: "Yeni montaj kaydı · kodon ve antikodon",
      question: "Başlangıçtan sonra yalnız bir baz silinirse aşağıdaki sonuçlardan hangisi beklenebilir?",
      answers: [
        {
          label: "Silinmeden sonraki okuma çerçevesi kayabilir.",
          correct: true,
          feedback: "Tek baz değişimi üçe bölünmez. Sonraki kodonların gruplaması değişebilir."
        },
        {
          label: "Silinme her zaman yalnız bir tam kodonu kaldırır.",
          feedback: "Bir kodon üç bazdır. Verilen silinme bir baz."
        },
        {
          label: "Kodonlar iki bazlı okunmaya başlar.",
          feedback: "Ribozomun üçlü okuması sürer. Değişen, hangi bazların üçlüye girdiğidir."
        }
      ]
    },
    ending: "Mikrobot kutuları yeniden çizdi. Harf sayısı ve kutu sayısı ayrı defterlerde."
  },
  {
    id: "ribozomun-kopya-masasi",
    lessonId: "ayt-protein-sentezi",
    title: "Ribozomun Kopya Masası",
    place: "BİYO-KAOS Ribozom Montajı · DNA ve RNA yolu",
    hook: "Transkripsiyonun RNA oluşturmasıyla ribozomun amino asitleri birleştirmesini ayır.",
    scene: [
      {
        speaker: "Mikrobot",
        text: "Kopyalama masasına çıktının adı olarak protein yazdım. Ribozom işsiz kalacak."
      },
      {
        speaker: "Aion",
        text: "DNA’dan RNA üretme adımıyla RNA bilgisinden protein üretme adımını ayrı takip et."
      }
    ],
    method: "Transkripsiyonda DNA bilgisi RNA’ya aktarılır. Protein kodlayan bir mRNA ribozoma ulaştığında translasyonda amino asitlerin sırasına kılavuzluk eder. İki süreç ürünleri ve görevleri bakımından farklıdır.",
    activity: {
      figureTitle: "RNA polimerazın yönlü çalışması",
      instructions: "DNA kalıbı ve yeni RNA zincirini çizimde göster. Protein üzerinde çalışmaya bu adımda başlanmadığını kontrol et."
    },
    example: {
      question: "Bir hücre DNA kalıbına göre mRNA yapıyor. Olayın adı?",
      steps: [
        "Kalıp DNA ve ürün RNA.",
        "Bu süreç transkripsiyondur."
      ]
    },
    challenge: {
      title: "Yeni montaj kaydı · DNA ve RNA yolu",
      question: "RNA kopyası hazırlanmış. Ribozom mRNA üzerindeki bilgiyi kullanarak amino asitleri zincire bağlıyor. Hangi süreç gerçekleşiyor?",
      answers: [
        {
          label: "Translasyon",
          correct: true,
          feedback: "mRNA bilgisi amino asit sırasına çevriliyor."
        },
        {
          label: "Transkripsiyon",
          feedback: "Transkripsiyon ürün olarak RNA verir. Soruda amino asit zinciri yapılıyor."
        },
        {
          label: "DNA eşlenmesi",
          feedback: "DNA eşlenmesi DNA miktarını kopyalar. Ribozomun görevi bu değil."
        }
      ]
    },
    ending: "Mikrobot kopya masası ve montaj bandı için farklı çalışma fişleri bastı."
  },
  {
    id: "profillerin-eksik-izin-karti",
    lessonId: "ayt-biyoteknoloji",
    title: "Profillerin Eksik İzin Kartı",
    place: "BİYO-KAOS Ribozom Montajı · DNA profili okuma",
    hook: "Bir DNA profili karşılaştırmasından hangi çıkarımın yapılabileceğini ve hangi verinin eksik kaldığını ayır.",
    scene: [
      {
        speaker: "Mikrobot",
        text: "İki bant aynı göründü. Bütün dosyanın ve kişinin kesin aynı olduğunu imzalayacağım."
      },
      {
        speaker: "Aion",
        text: "Karşılaştırılan işaretler bir örnek parçası. Kayıt kalitesi ve ek kanıtı da oku."
      }
    ],
    method: "DNA profili, ölçülen belirli işaretler bakımından örnekleri karşılaştırmaya yardımcı olabilir. Bir eşleşme tek başına bütün genom ve bağlam bilgisini vermez. Kimlik verileri çalışılırken veri gizliliği, uygun yetki ve sonuç belirsizliği önem taşır.",
    activity: {
      figureTitle: "Elektroforez ve DNA profili",
      instructions: "Örnek sütunlarındaki bant konumlarını karşılaştır. Yalnız gösterilen işaretler hakkında çıkarım yap."
    },
    example: {
      question: "İki çizim bir işarette aynı görünüyor. Bütün DNA’larının aynı olduğu sonucu çıkar mı?",
      steps: [
        "Bir işaret sınırlı veridir.",
        "Yalnız gözlenen işaret için benzerlik söylenebilir."
      ]
    },
    challenge: {
      title: "Yeni montaj kaydı · DNA profili okuma",
      question: "İki örnek üç ölçülen işarette eşleşiyor. Ek veri yok. Hangi sonuç doğrudan desteklenir?",
      answers: [
        {
          label: "Örneklerin ölçülen üç işareti eşleşiyor.",
          correct: true,
          feedback: "Veri yalnız gösterilen işaretler hakkında kesin karşılaştırma sağlar."
        },
        {
          label: "Bütün ölçülmeyen işaretler kesin aynıdır.",
          feedback: "Ölçülmeyen işaretlere ilişkin veri bulunmuyor."
        },
        {
          label: "Örneklerin bütün canlı özellikleri aynıdır.",
          feedback: "Profilden tüm özellikler ve çevre etkileri çıkarılamaz."
        }
      ]
    },
    ending: "Mikrobot sonuca ölçülen alanın adını yazdı. Boş kutulara tahmin eklemedi."
  }
] satisfies AcademyEpisode[];
