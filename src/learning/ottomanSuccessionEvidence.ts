import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";

export const ottomanSuccessionBookletUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf";

export const ottomanSuccessionReference: PastExamReference = {
  id: "2023-AYT-TDE-SB1-29",
  bookletId: "2023-ayt",
  test: "Türk Dili ve Edebiyatı–Sosyal Bilimler-1",
  question: 29,
  page: 11,
  answerPage: 50,
  answer: "A",
  topicIds: ["detail-236"],
  title: "Fetih ve Roma mirasının dayanağı",
  connection: "İstanbul’un alınması, Doğu Roma’nın sonu ve II. Mehmet’in siyasi miras iddiası.",
  solution: [
    "Kayser unvanı Roma hükümdarlığına ilişkin bir iddiayı anlatır.",
    "İstanbul’un alınması Doğu Roma’nın yönetim merkezinin Osmanlı’ya geçmesini ve imparatorluğun sonunu gösterir.",
    "Daha sonraki deniz olayları başka bir güç göstergesidir. Roma başkentinin devralınmasını gösteren olay fetihtir.",
  ],
};

export const ottomanSuccessionTeachingCase: ExamTeachingCase = {
  prompt: "Bir sergide iki olay kartı var. Biri İstanbul’da başkent değişimini, diğeri Akdeniz’de bir deniz zaferini anlatıyor. “Roma siyasi mirası” başlığını hangi karta bağlar, diğer kart için hangi başlığı seçersin?",
  hint: {
    message: "İki kartın neyi değiştirdiğini ayrı ara.",
    figure: {
      kind: "table",
      title: "İki ayrı kanıt sorusu",
      alt: "İki kartın sonucu farklı.",
      headers: ["İz", "Kendine sor"],
      rows: [
        ["Yönetim", "Hangi siyasi merkez el değiştirdi?"],
        ["Deniz", "Hangi olay deniz gücünü gösteriyor?"],
      ],
    },
  },
  steps: [
    "1453 kartında olayın tarihinden sonra neyin değiştiğini oku. Doğu Roma’nın yönetim merkezi el değiştirdi.",
    "1538 kartında Preveze’deki deniz zaferini ayır. Bu olay Akdeniz’deki deniz gücüne ilişkin kanıttır.",
    "İlk kart Roma siyasi mirasına, ikinci kart deniz gücüne bağlanır. Bir gücün başka alanda görülmesi ilk iddianın dayanağına dönüşmez.",
  ],
  answer: "1453 İstanbul kartı Roma siyasi mirasına, 1538 Preveze kartı deniz gücüne bağlanır.",
  pitfall: "İki olay da güç göstergesi diye ikisini aynı siyasi iddianın kanıtı saymak.",
  illustrations: {
    figures: [{
      kind: "table",
      title: "Sergideki iki olay kartı",
      alt: "İki ayrı olay, iki ayrı yıl.",
      headers: ["Kart", "Verilen bilgi"],
      rows: [
        ["1453 · İstanbul", "Doğu Roma’nın başkenti el değiştirdi."],
        ["1538 · Preveze", "Osmanlı bir deniz zaferi kazandı."],
      ],
    }],
    steps: [
      {
        kind: "table",
        title: "Başkent kaydını oku",
        alt: "Olayın siyasi sonucu.",
        headers: ["Olay", "Kanıt"],
        rows: [["İstanbul", "Doğu Roma’nın merkezi el değiştirdi."]],
      },
      {
        kind: "table",
        title: "Deniz kaydını oku",
        alt: "Olayın denizdeki sonucu.",
        headers: ["Olay", "Kanıt"],
        rows: [["Preveze", "Deniz zaferi."]],
      },
      {
        kind: "table",
        title: "Kartları iki ayrı başlığa koy",
        alt: "İki olayın ayrı dayanağı.",
        headers: ["Olay", "Sergi başlığı"],
        rows: [
          ["1453 · İstanbul", "Roma siyasi mirası"],
          ["1538 · Preveze", "Deniz gücü"],
        ],
      },
    ],
  },
};
