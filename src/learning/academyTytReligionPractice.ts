import type { AcademyEpisode } from "./academyEpisodes";
import { intentEvidenceTitle } from "./intentEvidence";

export const academyTytReligionPractice = [
  {
    id: "niyet-kutusu-ve-alkis-sayaci",
    lessonId: "islam-ve-ibadet",
    title: "Niyet Kutusu ve Alkış Sayacı",
    place: "Kavram Arşivi niyet masası",
    hook: "Bir davranışın görünen biçimiyle hangi amaçla yapıldığını ayır.",
    scene: [
      { speaker: "Sayıcı", text: "Bütün dış hareketler aynıysa amaç da aynıdır. Bir tek sayaç yeter." },
      { speaker: "Aion", text: "Davranışı gördün. Amacı anlamak için soruda niyet hakkında ne verildiğine bak." },
    ],
    method: "DKAB dersinde niyet, bir eylemin ne amaçla yapıldığıyla ilgilidir. İhlas, ibadette samimiyeti ve Allah'ın rızasını gözetmeyi anlatır. Riya, insanlara gösteriş yapmayı öne çıkarır. Birinin niyetine dışarıdan kesin hüküm vermek yerine soruda açıkça verilen amacı yorumla.",
    activity: { figureTitle: "Niyet, ihlas ve riya", instructions: "Niyet, ihlas ve riya hakkındaki açıklamaları aç. Eylemin dış görünüşü aynıyken amacı hangi bilgi değiştirir?" },
    relatedActivity: {
      figureTitle: intentEvidenceTitle,
      instructions: "Sayıcı sahili temizleyen kişiyi iki kez kaydetti. İkinci kayda hangi bilgi eklendiğini şekil üzerinde izle.",
    },
    example: { question: "Bir kişi bağışı yalnız kendi adının övülmesi için yaptığını söylüyor. Verilen amaç hangi kavramla ilişkilidir?", steps: ["Eylem bağış yapmaktır. Övgü isteği verilen amaçtır.", "İnsanlara gösteriş amacı, derste riya ile ilişkilendirilir."] },
    challenge: {
      title: "İkinci Niyet Fişi",
      question: "Bir kişi ibadetini insanların övgüsünü hedeflemeden, samimiyetle Allah'ın rızası için yerine getirdiğini söylüyor. Vurgulanan kavram hangisidir?",
      answers: [
        { label: "Riya", feedback: "Soruda insanların övgüsünün amaçlanmadığı açıkça veriliyor." },
        { label: "Mabet", feedback: "Mabet bir ibadet mekânıdır. Soruda amaç ve samimiyet soruluyor." },
        { label: "İhlas", correct: true, feedback: "Samimiyet ve Allah'ın rızasını amaçlamak ihlasla ilişkilidir." },
      ],
    },
    ending: "Sayıcı, alkış sayısının niyet hanesini doldurmadığını not etti.",
  },
  {
    id: "takva-etiketinin-kayip-eylemi",
    lessonId: "kur-anda-gecen-bazi-kavramlar",
    title: "Takva Etiketinin Kayıp Eylemi",
    place: "Kavram Arşivi davranış okuma masası",
    hook: "Takvanın sorumluluk bilinci ile davranıştaki sakınma bağını kur.",
    scene: [
      { speaker: "Etiketçi", text: "Sakınmak yazınca bütün insanlardan kaçmak gibi anladım. Etiketi kapının dışına astım." },
      { speaker: "Aion", text: "Cümlede kimin niçin hangi davranıştan sakındığını bul." },
    ],
    method: "DKAB dersinde takva, Allah'a karşı sorumluluk bilinciyle davranmayı ve yanlış davranışlardan sakınmayı içerir. Bir olayda bunu değerlendirirken hem kaygının veya bilincin neye dayandığına hem kişinin nasıl davrandığına bakılır.",
    activity: { figureTitle: "Takva: sorumluluk ve sakınma", instructions: "Sorumluluk ve sakınma açıklamalarını oku. Sorumluluk bilincinin bir davranış seçimini nasıl yönlendirdiğini söyle." },
    example: { question: "Biri, Allah'a karşı sorumluluk bilinciyle başkasına ait bir hakkı almayı reddediyor. Hangi iki yön birlikte verilmiştir?", steps: ["Sorumluluk bilinci nedeni açıklar.", "Başkasının hakkını almaktan kaçınmak davranışı gösterir."] },
    challenge: {
      title: "İkinci Davranış Kartı",
      question: "Bir öğrenci, kimse görmeyecek olsa da Allah'a karşı sorumluluk bilinciyle kopya çekmekten kaçındığını söylüyor. Bu bağ hangi kavramla doğrudan ilişkilidir?",
      answers: [
        { label: "Takva", correct: true, feedback: "Sorumluluk bilinciyle yanlış davranıştan sakınma birlikte veriliyor." },
        { label: "Riya", feedback: "Gösteriş amacı belirtilmiyor. Öğrenci kimse görmese de davranışından sakınıyor." },
        { label: "Teçhiz", feedback: "Teçhiz cenaze hazırlığıyla ilgili bir kavramdır. Bu olay davranış seçimine odaklanıyor." },
      ],
    },
    ending: "Etiketçi sorumlulukla davranışı aynı kartın iki ayrı satırına yazdı.",
  },
  {
    id: "toplanma-salonunun-yanlis-adi",
    lessonId: "dunya-ve-ahiret",
    title: "Toplanma Salonunun Yanlış Adı",
    place: "Kavram Arşivi sözcük masası",
    hook: "Ba’s, haşir ve mahşer terimlerinde olayla yeri ayır.",
    scene: [
      { speaker: "Arşivci", text: "Toplanma ile toplanılan yeri tek kelimeyle kaydettim. Artık hangi satır hangisi bilmiyorum." },
      { speaker: "Aion", text: "Önce fiili, sonra o fiilin gerçekleştiği yerin adını oku." },
    ],
    method: "İslam öğretisinde ba’s yeniden dirilme, haşir insanların bir araya toplanması, mahşer de toplanılan yer anlamında kullanılır. Sorudaki fiil veya yer ifadesi, yakın kavramları ayırmak için ipucudur.",
    activity: { figureTitle: "Haşir ve mahşer", instructions: "Toplanma ve toplanılan yer açıklamalarını karşılaştır. Birinin eylem, diğerinin yer olduğunu belirt." },
    example: { question: "‘Toplanmanın gerçekleştiği yer’ tanımı hangi sözcüğü karşılar?", steps: ["Tanım ‘yer’ diyor.", "Toplanılan yer mahşerdir."] },
    challenge: {
      title: "İkinci Terim Kartı",
      question: "Bir açıklama yeniden dirilmeyi izleyen toplanma olayını, toplanılan yeri belirtmeden anlatıyor. Hangi terim aranır?",
      answers: [
        { label: "Ba’s", feedback: "Ba’s yeniden dirilmeyi anlatır. Soruda bunun ardından gelen toplanma isteniyor." },
        { label: "Haşir", correct: true, feedback: "Haşir insanların toplanması olayıdır." },
        { label: "Mahşer", feedback: "Mahşer, toplanmanın gerçekleştiği yer için kullanılır." },
      ],
    },
    ending: "Arşivci her terimi anlattığı fiilin ya da yerin altına koydu.",
  },
] satisfies AcademyEpisode[];
