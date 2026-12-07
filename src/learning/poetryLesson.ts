import { txt, type Lesson, type Question, type Subject } from "../domain/model";
import type { LessonGuide, WorkedExample } from "./guides/types";
import type { CheatSheet } from "./cheatsheetContent";
import { measuredStanza, poetryFigureTitle, poetryLessonId, poetryPairs, poetryTopicId } from "./poetryRhythm";

const subjectId = "ayt-edebiyat";
const title = "Şiirde ahenk: hece, durak, redif ve kafiye";
const source = "TTKB 2026 YKS Türk Dili ve Edebiyatı, fiziksel s. 5, A.1.3. OGM Materyal, Ahenk Unsurları, fiziksel s. 1. Dizeler ve alıştırmalar bu ders için yazılmıştır.";
export const poetrySubject: Subject = {
  id: subjectId, exam: "AYT", name: txt("Türk Dili ve Edebiyatı"), icon: "Aa", color: "#ce99b1", topics: [title],
};
export const poetryTopic = { id: poetryTopicId, subjectId, title };
const stanza = measuredStanza.map((line) => line.words.join(" ")).join("\n");

const firstExample: WorkedExample = {
  title: "Yedi hece nerede iki kümeye ayrılıyor?",
  prompt: "“Bir usta var avluda” dizesini oku. Sözcüğü bölmeden 4 + 3 durağını nereye koyarsın?",
  strategy: "Önce sözcükleri seslendir. Sonra her sözcüğün kattığı heceleri soldan sağa biriktir.",
  steps: [
    { label: "Hece say", explanation: "Bir = 1, us-ta = 2, var = 1, av-lu-da = 3." },
    { label: "Dördü tamamla", explanation: "Bir usta var bölümünde 1 + 2 + 1 = 4 hece duyulur." },
    { label: "Söyleyerek sına", explanation: "“Bir usta var │ avluda” okuyuşunda kalan üç hece tek sözcüktür." },
  ],
  answer: "Durak “var”dan sonra gelir. İki kümenin toplamı yedi hecedir.",
  check: "Öteki dizelerde de dördüncü hecenin bir sözcüğün sonunda olup olmadığına bak.",
  pitfall: "Sırf iki eşit parça elde etmek için sözcüğü ortadan bölmek durak oluşturmaz.",
};
const secondExample: WorkedExample = {
  title: "Aynı dize sonunda hem redif hem uyak",
  prompt: "“Gün ışıldar taşlarda / Ter birikir kaşlarda” dizelerinde tekrar eden ekleri ve kalan ortak sesleri ayır.",
  strategy: "Önce iki sözcüğün anlamına bak. Benzer görünen seslerin hangileri aynı dil bilgisi görevini yapıyor?",
  steps: [
    { label: "Kökleri bul", explanation: "Taş ve kaş farklı varlıkları adlandırır." },
    { label: "Ekleri karşılaştır", explanation: "Taş-lar-da ve kaş-lar-da sözcüklerinde -lar çoğul, -da bulunma ekidir. İki ek de yazılışı ve göreviyle yinelenir." },
    { label: "Kalanı dinle", explanation: "Taş ve kaş köklerinde sonda a ve ş ortaktır. İki farklı sesin benzerliği tam uyaktır." },
  ],
  answer: "Redif -larda, tam uyak “aş”tır.",
  check: "Kafiye diye işaretlediğin sesler, redif diye ayırdığın bölümün dışında kalmalı.",
  pitfall: "Dize sonundaki “aşlarda”yı tek parça alıp uzunluğuna göre zengin uyak saymak eklerin görevini gözden kaçırır.",
};
const recall = [
  { prompt: "Durak ile toplam hece sayısı hangi iki ayrı soruyu yanıtlar?", answer: "Toplam, dizedeki hece sayısını verir. Durak, söyleyişte bu hecelerin hangi sözcük sınırında kümelendiğini gösterir." },
  { prompt: "Aynı yazılış redifi kanıtlar mı?", answer: "İki kullanımın görev ve anlamı da karşılaştırılır. Eş sesli farklı anlamlı sözcükler redif yerine cinaslı uyak oluşturabilir." },
  { prompt: "Bir şiirde hece sayılarının farklı olması ahengi ortadan kaldırır mı?", answer: "Serbest şiirde de ses tekrarları, vurgu ve sözcüklerin dizilişi ahenk sağlayabilir." },
];
export const poetryGuide: LessonGuide = {
  id: poetryLessonId, minutes: 24, source, recall, examples: [firstExample, secondExample],
  objectives: ["Dizedeki heceleri say ve anlamlı durağı işaretle.", "Redifi dil bilgisi göreviyle, kafiyeyi geriye kalan seslerle gerekçelendir.", "Aynı yazılışın farklı görevler üstlendiği bir örneği açıkla."],
  sections: [
    { title: "Bir dizeyi önce sesli oku", paragraphs: ["Şiirin bir satırına dize denir. Dört dizenin birlikte kurduğu birim dörtlüktür. Şiiri okurken yinelenen sesler, durduğun yer ve vurguladığın sözcükler kulağında bir düzen kurabilir. Buna ahenk deriz.", stanza, "İlk dizeyi bir kez kesintisiz, bir kez de “Gün ışıldar”dan sonra kısa bir nefesle oku. Sözcükler aynı kaldı. Değişen, ritmi hangi kümelerle duyduğun."] },
    { title: "Hece sayısı ve durak", paragraphs: ["Hece, tek bir ses çekirdeği çevresinde söylenen birimdir. Bu özgün Türkçe örneklerde her ünlü bir hece çekirdeğidir. “Işıldar”ı ı-şıl-dar diye oku. Üç ünlü ve üç hece duyarsın.", "Hece ölçüsünde dizeler belli bir hece sayısını korur. Bu dörtlükte her dize yedi hecedir. “Gün ışıldar │ taşlarda” okuyuşunda durak, dört heceden sonra sözcük sınırına gelir. Her yedi heceli dizeyi zorunlu olarak aynı yerden bölemezsin."] },
    { title: "Önce görev, sonra ses", paragraphs: ["Dize sonundaki sözcüklere tek tek bak. Redif, aynı görev ve anlamla yinelenen ek, sözcük ya da sözcük grubudur. Kafiyeyi ararken önce bu tekrarları ayır, sonra geriye kalan seslere kulak ver.", poetryPairs[1].reason, "Bir ortak sese yarım, iki ortak sese tam, üç veya daha fazla ortak sese zengin uyak denir. Bu sayımı aynı işlevli ekleri ayırdıktan sonra yap. Eş sesli farklı anlamlı sözcüklerle kurulan cinaslı uyakta anlamı da göstermek gerekir."] },
    { title: poetryFigureTitle, figureTitle: poetryFigureTitle, paragraphs: ["Bir dize seç. Durağı işaretle ve son sözcüğü hecelerine ayır. Ardından iki dize sonunu yan yana getir. Bir sınırı kaydırınca hangi seslerin kaldığını gözle ve eklerin görevine dayanarak kararını açıkla."] },
    { title: "Serbest şiirde ritim", figureTitle: "Serbest şiirde ritim", paragraphs: ["“Sandıktan çıktı işlemeli bir yazma / Bu adresi buraya yazma” dizelerini oku. İlkindeki yazma bir nesne, ikincisi bir yasaklama. Sesleri aynı olsa da anlamları ve görevleri ayrılır.", "Bu iki dizenin hece sayıları birbirinden farklıdır. Eşit hece kalıbı kullanmadan da yinelenen bir ses veya sözcükle ritim kurabilirsin. Ünsüzlerin belirgin tekrarı aliterasyon, ünlülerin belirgin tekrarı asonanstır. Aruz ise hece sayısından farklı olarak açık ve kapalı hecelerin düzeniyle ilgilidir."] },
  ],
};

function exercise(id: string, prompt: string, options: string[], answer: number, hint: string, steps: string[], reasons: string[]): Question {
  return {
    id: "ayt-siir-" + id, prompt: txt(prompt), options: options.map(txt), answer, hint: txt(hint),
    explanation: txt(steps.join(" ")), skill: poetryLessonId,
    guidance: { knowledge: ["Dize, hece, durak, görev ve anlam."], strategy: hint, steps, optionReasons: reasons, commonError: reasons[(answer + 1) % reasons.length], check: steps[steps.length - 1] },
  };
}
export const poetryLesson: Lesson = {
  id: poetryLessonId, subjectId, title: txt(title), minutes: poetryGuide.minutes, source: txt(source),
  objectives: poetryGuide.objectives.map(txt), tags: ["şiir", "Özgün öğretim soruları"],
  body: poetryGuide.sections.map((s) => ({ title: txt(s.title), text: txt(s.paragraphs.join("\n\n")) })),
  questions: [
    exercise("durak", "“Türkü söyler kapıda” dizesinin 4 + 3 durağı hangi sözcükten sonra gelir?", ["Türkü", "söyler", "kapıda"], 1,
      "Sözcüklerin hece sayılarını soldan sağa biriktir.",
      ["Tür-kü iki, söy-ler iki, ka-pı-da üç hecedir.", "İlk iki sözcük dördü tamamlar. “Kapıda” üç hecelik ikinci kümedir."],
      ["Türkü iki hecedir. Bu seçim 2 + 5 verir.", "Doğru: İki ve iki hece birleşince ilk küme dört olur.", "Kapıda dizenin sonudur. Ardında üç hece kalmaz."]),
    exercise("ek", "“Avluda / kapıda” dize sonlarında hangi çözüm doğrudur?", ["da tam uyaktır", "u ve ı yarım uyaktır", "-da rediftir, öncesinde uyak yoktur"], 2,
      "Her sözcüğün bildirdiği yeri ve ekten önceki son sesi incele.",
      ["Avlu ve kapı sözcüklerine aynı bulunma eki getirilmiştir.", "-da ayrılınca köklerin son sesleri farklı kalır."],
      ["Aynı görevli bulunma ekinin iki harfini kafiye olarak sayamazsın.", "u ile ı ayrı seslerdir.", "Doğru: -da aynı görevde, kök sonlarında ortak ses yok."]),
    exercise("anlam", "“Sandıktan çıktı işlemeli bir yazma / Bu adresi buraya yazma.” Dize sonlarının ilişkisi nedir?", ["Cinaslı uyak", "Aynı anlamda kelime redifi", "Çoğul eki redifi"], 0,
      "İlk yazma elle tutulabilen neyi adlandırıyor? İkinci yazma okura ne yaptırıyor?",
      ["İlk yazma bir başörtüsüdür. İkinci yazma olumsuz emirdir.", "Söyleniş aynı, anlamlar farklı. Bu örnekte cinaslı uyak vardır."],
      ["Doğru: Aynı söyleniş farklı anlamlarla kullanılmış.", "İki yazma aynı anlamda kullanılmıyor.", "İki sözcükte de çoğul eki bulunmaz."]),
    exercise("ortak-ses", "“Yük ağır kaldı kollarda / İnce iz kaldı yollarda.” Dize sonlarında -larda redifini ayırdığında hangi ortak sesler kalır?", ["larda", "ol", "ar"], 1,
      "Kollarda sözcüğünü tek bir kol, yollarda sözcüğünü tek bir yol bildirecek biçime döndür.",
      ["Kökler kol ve yoldur. Çoğul ve bulunma ekleri aynı görevle kullanılmıştır.", "İki kökün sonundaki o ve l ortaktır. Bunlar iki sestir ve tam uyak oluşturur."],
      ["-larda iki köke eklenen rediftir.", "Doğru: Kol ve yol sözcüklerinin sonundaki o ve l sesleri ortaktır.", "ar sesleri köklerin sonunda yer almaz."]),
    exercise("serbest", "“Ses sürüklenir / Sessizce sokağa siner.” Bu iki dizede, hece sayılarının farklı olmasına karşın, hangi işitilebilir özellik ahenk sağlar?", ["Her iki dizede eşit hece sayısı", "İki dizenin aynı sözcükle bitmesi", "S ünsüzünün birçok sözcükte yinelenmesi"], 2,
      "Dizeleri yüksek sesle oku. Hece toplamını ve farklı sözcüklerin başındaki sesleri ayrı ayrı karşılaştır.",
      ["İlk dizede beş, ikincide sekiz hece vardır. Eşit hece ölçüsü kurulmamıştır.", "Ses, sürüklenir, sessizce, sokağa ve siner kelimelerinde s tekrarını duyarsın. Bu ünsüz tekrarı aliterasyondur."],
      ["İki dizede eşit hece sayısı yoktur.", "Dizeler sürüklenir ve siner kelimeleriyle biter. Bunlar farklı sözcüklerdir.", "Doğru: S ünsüzünün sözcükler boyunca tekrarı ahenge katkıda bulunur."]),
  ],
};
export const poetrySheet: CheatSheet = {
  topicId: poetryTopicId, lessonId: poetryLessonId, title, subjectId, source, recall,
  sections: [
    { title: "Heceyi ve durağı bul", text: ["Dizeyi oku, ünlüleri say, sonra sözcük sınırındaki ritmik bölünmeyi dene. Bir usta var │ avluda: 1 + 2 + 1 │ 3."] },
    { title: poetryFigureTitle, figureTitle: poetryFigureTitle, text: ["İlk dizedeki durakla ilk iki dize sonunun çözümünü birlikte oku."] },
    { title: "Ekleri görevine göre ayır", text: ["Aynı görevli ekleri ayırdıktan sonra kalan ortak sesleri say. Avlu-da / kapı-da yalnız redif içerir. Başörtüsü anlamındaki yazma ile yasak bildiren yazma aynı görevde değildir."] },
  ],
  cautions: [firstExample.pitfall, secondExample.pitfall],
  examples: [firstExample, secondExample].map((e) => ({ title: e.title, prompt: e.prompt, answer: e.answer, steps: e.steps.map((step) => step.explanation) })),
};
