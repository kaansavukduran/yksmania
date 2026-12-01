import type { AcademyEpisode } from "./academyEpisodes";
import { slitObservationTitle } from "./slitObservation";
import { dopplerObservationTitle } from "./dopplerObservation";

export const academyAytWaves = [
  {
    id: "kirinim-kapisinin-genis-omuzlari",
    lessonId: "su-dalgalarinda-kirinim",
    title: "Kırınım Kapısının Geniş Omuzları",
    place: "Fizik Atölyesi sığ su modeli",
    hook: "Kırınımın belirginliğini dalga boyu ve açıklığı birlikte karşılaştırarak yorumla.",
    scene: [
      { speaker: "Kapıcı", text: "Yarığı genişlettim. Daha çok su geçiyorsa dalga daha çok yana döner." },
      { speaker: "Aion", text: "Geçen miktarı ve dalganın yana yayılmasını ayrı gözle. Açıklık dalga boyuna göre ne kadar büyük?" },
    ],
    method: "Su dalgaları bir açıklıktan geçerken yana yayılır. Açıklık dalga boyuyla karşılaştırılabilir büyüklükte veya daha küçük olduğunda yayılma daha belirgin görülür. Dalga boyu ve yarık genişliği karşılaştırılmalı.",
    activity: { figureTitle: "Ana oran: dalga boyu bölü açıklık", instructions: "Açıklığı dalga boyuna göre genişlet ve daralt. Engelin öte yanındaki dalga cephelerini karşılaştır." },
    example: { question: "Dalga boyu sabitken geniş yarık daraltılırsa cephelerin yana yayılması nasıl değişir?", steps: ["Açıklığın dalga boyuna oranı küçülür.", "Kırınım daha belirgin olabilir."] },
    challenge: {
      title: "İkinci Su Kapısı",
      question: "Aynı dalgalar bir geniş, bir dar yarıktan geçiyor. Dar yarık dalga boyuna yakın. Kırınım hangisinde daha belirgin?",
      answers: [
        { label: "Dar yarıkta", correct: true, feedback: "Dalga boyuna yakın açıklıkta cephelerin yana yayılması daha belirgindir." },
        { label: "Geniş yarıkta", feedback: "Açıklık büyüyünce geçen bölge genişleyebilir, ama aynı dalga boyunda yana yayılma açısı artmaz." },
        { label: "Her zaman ikisinde aynı", feedback: "Açıklığın dalga boyuna oranı değiştiğinde kırınım deseni de değişebilir." },
      ],
    },
    ending: "Kapıcı cephenin kıvrıldığı yeri suyun geçtiği genişlikle karıştırmadı.",
  },
  {
    id: "iki-tepenin-ayni-randevusu",
    lessonId: "su-dalgalarinda-girisim",
    title: "İki Tepenin Aynı Randevusu",
    place: "Fizik Atölyesi dalga çizim masası",
    hook: "Aynı yerde aynı anda buluşan titreşimlerin hangi yönde birleştiğini göster.",
    scene: [
      { speaker: "Randevucu", text: "İki dalga aynı noktaya geldi. Kağıtta her zaman daha yüksek bir tepe çiziyorum." },
      { speaker: "Aion", text: "Gelen iki yer değiştirme aynı yönde mi? Biri çukursa toplamı yeniden oku." },
    ],
    method: "Üst üste binen dalgaların yer değiştirmeleri işaretleriyle toplanır. Tepe ile tepe veya çukur ile çukur birbirini güçlendirir. Eşit büyüklükte tepe ile çukur aynı anda buluşursa o anda toplam yer değiştirme sıfır olur.",
    activity: { figureTitle: "Dalga boyu yol farkını faza çevirir", instructions: "İki kaynaktan gelen cephenin buluştuğu noktayı izle. Aynı tür ve zıt tür cepheler buluştuğunda farkı karşılaştır." },
    example: { question: "Aynı anda iki tepe aynı noktadan geçiyor. Sonuç nasıl olur?", steps: ["Yer değiştirmelerin işareti aynı.", "Toplam tepe büyür."] },
    challenge: {
      title: "İkinci Buluşma Noktası",
      question: "İki eşit genlikli dalgadan biri seçilen noktaya tepeyle, diğeri aynı anda eşit büyüklükte çukurla geliyor. O andaki toplam yer değiştirme nedir?",
      answers: [
        { label: "Sıfır", correct: true, feedback: "Eşit ve zıt yer değiştirmeler o anda birbirini götürür." },
        { label: "İki kat tepe", feedback: "Bu, iki tepenin aynı anda buluşması halinde olur." },
        { label: "İki kat çukur", feedback: "Bu, iki çukurun aynı anda buluşması halinde olur. Burada işaretler zıt." },
      ],
    },
    ending: "Randevucu dalga sayısının yanına her birinin o andaki işaretini çizdi.",
  },
  {
    id: "sacak-terzisinin-dar-cifti",
    lessonId: "isik-teorileri",
    title: "Saçak Terzisinin Dar Çifti",
    place: "Fizik Atölyesi perde ölçü tahtası",
    hook: "Çift yarık girişiminde iki açıklık arasındaki uzaklığı tek yarığın genişliğiyle karıştırma.",
    scene: [
      { speaker: "Terzi", text: "Yarıkların yerini birbirine yaklaştırdım. Perdedeki çizgiler de zorunlu olarak yaklaşır." },
      { speaker: "Aion", text: "Perde mesafesi ve renk aynı. Küçük açılı modelde iki yarık arasındaki uzaklığın hangi rolde olduğunu oku." },
    ],
    method: "Aynı renk ve perde uzaklığında, küçük açılı çift yarık modelinde yarıklar birbirine yaklaşırsa komşu girişim saçakları daha geniş aralıkla görülür. İki yarık arasındaki uzaklık ve bir yarığın genişliği farklı değişkenlerdir.",
    activity: { figureTitle: "Saçak aralığını geometriyle üret", instructions: "Perde uzaklığı ve dalga boyunu sabit tutarak çift yarık arasındaki uzaklığı karşılaştır. Komşu parlak saçakların aralığını izle." },
    relatedActivity: { figureTitle: slitObservationTitle, instructions: "Çift yarıkta komşu saçakların aralığını, tek yarıkta aydınlık merkezin genişliğini karşılaştır." },
    example: { question: "Öteki koşullar sabitken çift yarık arasındaki uzaklık artırılıyor. Komşu saçaklar ne yapar?", steps: ["Yalnız yarıklar arası uzaklık değişir.", "Küçük açılı modelde saçaklar birbirine yaklaşır."] },
    challenge: {
      title: "İkinci Perde Ayarı",
      question: "Işığın rengi ve perde uzaklığı aynı. Çift yarığın merkezleri birbirine yaklaştırılırsa ideal küçük açılı modelde komşu aydınlık saçakların aralığı nasıl değişir?",
      answers: [
        { label: "Artar", correct: true, feedback: "Yarıkların birbirine yaklaşması komşu saçakların perde üzerinde daha uzağa düşmesine yol açar." },
        { label: "Azalır", feedback: "Yarıkların aralığı azalıyor, perde deseni aynı yönde değişmiyor." },
        { label: "Değişmez", feedback: "Renk ve perde uzaklığı sabit olsa bile yarıkların mesafesi saçak aralığını etkiler." },
      ],
    },
    ending: "Terzi perde cetveliyle yarık cetvelini ayrı masalara koydu.",
  },
  {
    id: "hareketli-zilin-siklasan-halkasi",
    lessonId: "doppler-etkisi",
    title: "Hareketli Zilin Sıklaşan Halkası",
    place: "Fizik Atölyesi ses cepheleri",
    hook: "Kaynak yaklaşırken gözlemcinin daha sık cephe almasını duyulan frekansla ilişkilendir.",
    scene: [
      { speaker: "Zilci", text: "Aynı zil çalıyor. Gözlemci sesin perdesi değişti deyince zilin içini söktüm." },
      { speaker: "Aion", text: "Kaynağın çıkardığı frekans sabit olabilir. Gözlemciye kaç cephe ulaştığını say." },
    ],
    method: "Doppler etkisinde kaynak ile gözlemcinin hareketi algılanan frekansı değiştirebilir. Durgun ortam ve gözlemcide yaklaşan kaynak, ön tarafta daha sık dalga cepheleri bırakır. Uzaklaşan kaynakta gözlemciye daha seyrek cephe gelir.",
    activity: { figureTitle: "Hareket eden kaynağın izini çiz", instructions: "Kaynağın önündeki ve arkasındaki dalga cephelerinin aralığını karşılaştır. Durgun gözlemcinin hangi tarafta daha sık cephe aldığını bul." },
    relatedActivity: { figureTitle: dopplerObservationTitle, instructions: "Önce kaynak, sonra gözlemci yaklaşsın. Havadaki cephe aralığı ile duyulan sesin perdesini ayrı karşılaştır." },
    example: { question: "Kaynak durgun gözlemciye doğru geliyor. Sabit kaynak frekansına göre duyulan frekans nasıl değişir?", steps: ["Gözlemciye daha sık cephe ulaşır.", "Duyulan frekans daha yüksek olur."] },
    challenge: {
      title: "İkinci Zil Geçişi",
      question: "Durgun gözlemciyi geçip uzaklaşan kaynak aynı ses frekansını üretmeye devam ediyor. Duyulan frekans kaynak frekansına göre nedir?",
      answers: [
        { label: "Daha düşük", correct: true, feedback: "Uzaklaşma sırasında gözlemciye cepheler daha seyrek gelir." },
        { label: "Daha yüksek", feedback: "Daha sık cephe yaklaşma durumunda oluşur." },
        { label: "Zorunlu olarak aynı", feedback: "Kaynağın frekansı sabit olsa da gözlemciye cephelerin geliş aralığı değişebilir." },
      ],
    },
    ending: "Zilci sesi yerine kaynak ve gözlemci oklarını kayıt ekranına ekledi.",
  },
  {
    id: "spektrum-taksi-duraginin-esit-hizi",
    lessonId: "elektromanyetik-dalgalar",
    title: "Spektrum Taksi Durağının Eşit Hızı",
    place: "Fizik Atölyesi vakum hattı",
    hook: "Boşlukta eşit yayılma hızını farklı frekans ve dalga boyuyla bağdaştır.",
    scene: [
      { speaker: "Taksici", text: "Frekans yüksekse taksi daha hızlı gitmeli. Kısa dalga kartının ücretini artırdım." },
      { speaker: "Aion", text: "Hepsi boşlukta aynı hız sınırında. Frekans değiştiğinde hangi aralık değişiyor?" },
    ],
    method: "Elektromanyetik dalgalar boşlukta aynı hızla yayılır. Frekans ile dalga boyunun çarpımı bu hıza eşittir. Bu yüzden boşlukta yüksek frekans daha kısa dalga boyuyla eşleşir.",
    activity: { figureTitle: "Spektrumu ezber sırası yerine ilişkiyle kur", instructions: "İki spektrum bölgesini karşılaştır. Boşluktaki hız ortak kalırken frekans ile dalga boyunun hangi yönde değiştiğini oku." },
    example: { question: "Boşlukta A dalgasının frekansı B’den büyük. Hangisinin dalga boyu daha kısa?", steps: ["Hız iki dalga için aynı.", "Frekansı büyük olan A’nın dalga boyu daha kısa."] },
    challenge: {
      title: "İkinci Spektrum Bileti",
      question: "Boşlukta aynı yol boyunca radyo dalgası ve morötesi ışık ilerliyor. Morötesinin frekansı daha yüksek. Hız ve dalga boyu için hangisi doğru?",
      answers: [
        { label: "Hızları eşit, morötesinin dalga boyu daha kısa.", correct: true, feedback: "Boşluktaki hız ortak. Daha büyük frekans daha kısa dalga boyu demektir." },
        { label: "Morötesi daha hızlı, dalga boyları eşit.", feedback: "Boşlukta elektromanyetik dalgaların hızı aynıdır." },
        { label: "Hızları eşit, morötesinin dalga boyu daha uzun.", feedback: "Hız ortak kaldığında frekansla dalga boyu ters yönde değişir." },
      ],
    },
    ending: "Taksici aynı uzunluktaki parkura ortak hız tabelası astı.",
  },
] satisfies AcademyEpisode[];
