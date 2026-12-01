import type { AcademyEpisode } from "./academyEpisodes";
import { currentDirectionsTitle } from "./currentDirections";

import { transformerObservationTitle } from "./transformerObservation";

export const academyAytMagnetism = [
  {
    id: "tel-cevresinin-ters-saati",
    lessonId: "manyetik-alan-ayt",
    title: "Tel Çevresinin Ters Saati",
    place: "Fizik Atölyesi akım ekranı",
    hook: "Akımın yönü değiştiğinde düz tel çevresindeki manyetik alanın dolanım yönünü izle.",
    scene: [
      { speaker: "Pusulacı", text: "Akımı ters çevirdim, ama çember okları aynı yöne dönüyor. Ekranı kilitledim." },
      { speaker: "Aion", text: "Sağ başparmak bu kez öbür yöne bakıyor. Kıvrılan parmakları yeniden takip et." },
    ],
    method: "Düz bir telin çevresindeki manyetik alan çizgileri teli saran çemberlerdir. Sağ elin başparmağı geleneksel akım yönünü gösterince kıvrılan parmaklar alanın yönünü verir. Aynı akım büyüklüğü ters çevrilirse büyüklük korunur, alanın yönü değişir.",
    activity: { figureTitle: "Düz tel çevresindeki alan sağ elle bulunur", instructions: "Tel çevresindeki okları ve akım işaretini birlikte oku. Akım ters dönerken dolanım yönünün ne olduğunu izle." },
    example: { question: "Akım sayfadan bize doğru çıkıyor. Çevresindeki alan hangi yönde dolanır?", steps: ["Sağ başparmağı sayfadan dışarı doğru düşün.", "Parmaklar saat yönünün tersine kıvrılır."] },
    challenge: {
      title: "İkinci Akım İşareti",
      question: "Bir düz telde akım sayfanın içine doğru. Sayfaya önden bakan gözlemci alanın dolanımını nasıl görür?",
      answers: [
        { label: "Saat yönünde", correct: true, feedback: "Başparmak ekranın içine bakarken sağ elin kıvrımı saat yönünü gösterir." },
        { label: "Saat yönünün tersine", feedback: "Bu, akım sayfadan dışarı çıktığında olur." },
        { label: "Tel boyunca düz aşağı", feedback: "Alan çizgileri telin çevresinde dolanır. Telin doğrultusunda uzanmaz." },
      ],
    },
    ending: "Pusulacı kilidi kaldırdı, işaret değişince bütün okları çevirdi.",
  },
  {
    id: "kavis-alan-topun-surat-fisi",
    lessonId: "manyetik-kuvvet",
    title: "Kavis Alan Topun Sürat Fişi",
    place: "Fizik Atölyesi alan deney ekranı",
    hook: "Manyetik kuvvetin hıza dik kalabildiği durumda yönle sürat değişimini ayır.",
    scene: [
      { speaker: "Takipçi", text: "Yüklü parçacığın yolu eğildi. Hız göstergesindeki sayıyı da büyüttüm." },
      { speaker: "Aion", text: "Hız vektörünün yönü değişmiş. Kuvvet hız boyunca iş yapıyor mu?" },
    ],
    method: "Yüklü parçacık başlangıç hızı düzgün manyetik alana dik olacak biçimde girerse, manyetik kuvvet o andaki hıza dik kalır. Düzgün alanda çembersel hareket oluşabilir. Manyetik kuvvet iş yapmadığı için sürat ve kinetik enerji değişmez.",
    scopeNote: "Görev hareketi nitel olarak yorumlatır. Şekildeki yarıçap hesabı ek pratik.",
    activity: { figureTitle: "Dik girişte çemberin yarıçapını kur", instructions: "Çember boyunca hızın teğet, kuvvetin merkeze doğru kaldığını incele. Yarıçap hesabı görev için gerekmiyor." },
    example: { question: "Kuvvet hız vektörüne dik kalıyor. Parçacığın kinetik enerjisi değişir mi?", steps: ["Hareket yönünde kuvvet bileşeni yok.", "Manyetik kuvvet iş yapmaz. Kinetik enerji değişmez."] },
    challenge: {
      title: "İkinci Kavis Kaydı",
      question: "Yüklü parçacık düzgün manyetik alana dik giriyor. Yalnız manyetik kuvvet etkisinde hangisi değişebilir?",
      answers: [
        { label: "Sürat ve kinetik enerji", feedback: "Kuvvet hıza dik olduğundan iş yapmıyor." },
        { label: "Hız vektörünün yönü", correct: true, feedback: "Merkeze doğru ivme yönü değiştirir. Sürat aynı kalabilir." },
        { label: "Parçacığın kütlesi", feedback: "Manyetik kuvvet hız yönünü değiştirir. Parçacığın kütlesini değiştirmez." },
      ],
    },
    ending: "Takipçi sürat fişini korudu, rota okunu her an yeniden çizdi.",
  },
  {
    id: "bobinin-inatci-yankisi",
    lessonId: "elektromanyetik-induksiyon",
    title: "Bobinin İnatçı Yankısı",
    place: "Fizik Atölyesi halka gözlemcisi",
    hook: "İndüksiyon etkisinin var olan alandan önce akının değişimine karşı olduğunu çöz.",
    scene: [
      { speaker: "Halka", text: "Kuzey kutbu yaklaşınca karşı koydum. Uzaklaşırken de aynısını yapmalıyım." },
      { speaker: "Aion", text: "Her iki durumda alana değil değişime bak. Biri artırıyor, öteki azaltıyor." },
    ],
    method: "Halkadan geçen manyetik akı değişirse indüksiyon emk'si oluşur. Kapalı halkada akımın ürettiği alan, akıdaki değişime karşı yöndedir. Kaynak akısı azalırken onu destekleyen, artarken ona karşı yönlü etki ortaya çıkar.",
    activity: { figureTitle: "Lenz yasası alanı değil değişimi karşılar", instructions: "Yaklaşma ve uzaklaşma durumlarını karşılaştır. Hangisinde kaynak akısının arttığını, hangisinde azaldığını oku." },
    example: { question: "Kapalı halkadan geçen sayfa içi akı büyüyorsa indüklenen alan hangi yöndedir?", steps: ["Değişim sayfa içine akının artması.", "İndüklenen alan artışa karşı sayfadan dışarıdır."] },
    challenge: {
      title: "İkinci Akı Değişimi",
      question: "Kapalı halkadan geçen sayfa içine yönlü kaynak akısı azalıyor. İndüklenen alan hangi yöndedir?",
      answers: [
        { label: "Sayfanın içine", correct: true, feedback: "Kaybolan sayfa içi akıyı desteklemek için aynı yönde alan oluşur." },
        { label: "Sayfadan dışarı", feedback: "Dışarı yön, sayfa içi akının azalmasını destekler. Lenz etkisi azalmaya karşıdır." },
        { label: "Alan oluşmaz", feedback: "Akı sabit değil, azalıyor. Kapalı halkada akım ve ona ait alan oluşur." },
      ],
    },
    ending: "Halka tutanağa sabit oku değil, akının artış veya azalışını yazdı.",
  },
  {
    id: "akim-grafiginin-ortalama-tostu",
    lessonId: "alternatif-akim",
    title: "Akım Grafiğinin Ortalama Tostu",
    place: "Fizik Atölyesi ısı gözlem masası",
    hook: "Bir tam periyotta işaretli ortalaması sıfır olan akımın yine de ısı üretebildiğini gör.",
    scene: [
      { speaker: "Göstergeci", text: "Yukarı yarı ile aşağı yarı birbirini sildi. Direnç hiç ısınmamış sayılır." },
      { speaker: "Aion", text: "Akım yönü ters olsa bile direnç ısınabilir. Etkin değerin hangi etkiyi karşılaştırdığına bak." },
    ],
    method: "Simetrik sinüzoidal alternatif akımın bir tam periyottaki işaretli ortalaması sıfırdır. Bir dirençte ısıl güç akımın karesine bağlı olduğu için iki yön de enerji aktarır. Etkin değer, aynı dirençte eş ısıl etkiyi üreten doğru akım değeriyle karşılaştırılır.",
    relatedActivity: { figureTitle: currentDirectionsTitle, instructions: "Pili ve alternatif kaynağı aynı dirençte karşılaştır. İki tepede ok hangi yöne bakıyor?" },
    activity: { figureTitle: "Etkin değer aynı ısıl etkiyi karşılaştırır", instructions: "Akım ve ısıl etkiyi karşılaştır. Negatif yarı döngünün ısıl katkısının da pozitif olduğuna dikkat et." },
    example: { question: "Bir dirençten sırasıyla aynı büyüklükte ters yönlü iki akım geçiyor. Isınma etkileri birbirini siler mi?", steps: ["Isıl güçte akımın karesi kullanılır.", "Yön değişimi ısıl katkının işaretini eksi yapmaz."] },
    challenge: {
      title: "İkinci Isı Defteri",
      question: "Simetrik alternatif akım bir dirençte bir tam periyot sürüyor ve sıfır olmayan genliğe sahip. Hangisi doğrudur?",
      answers: [
        { label: "Ortalama akım sıfır, ısıl etki pozitiftir.", correct: true, feedback: "İşaretli akım ortalaması sıfır olabilir ama iki yarım döngü de dirençte enerji aktarır." },
        { label: "Ortalama akım ve ısıl etki sıfırdır.", feedback: "Isıl etki yönle değişen işareti taşımaz." },
        { label: "Akımın her anı sıfırdır.", feedback: "Ortalamanın sıfır olması her örneğin sıfır olduğu anlamına gelmez." },
      ],
    },
    ending: "Göstergeci işaretli ortalama ile ısıl etkiyi iki ayrı sütunda tuttu.",
  },
  {
    id: "trafonun-degismeyen-nobeti",
    lessonId: "transformatorler",
    title: "Trafonun Değişmeyen Nöbeti",
    place: "Fizik Atölyesi sanal sargı masası",
    hook: "Transformatörün ikincil tarafında emk oluşması için ortak akının değişmesini ara.",
    scene: [
      { speaker: "Nöbetçi", text: "Birincilde sabit doğru akım var. İkincil göstergesi beklersem tekrar kıpırdar." },
      { speaker: "Aion", text: "Anahtarlama anını sürekli durumdan ayır. Ortak akı hâlâ değişiyor mu?" },
    ],
    method: "Transformatörde birincil sargıdaki değişen akım ortak manyetik akıyı değiştirir. Akı değişimi ikincil sargıda emk oluşturur. Doğru akım yeni açılırken veya kapanırken kısa bir geçiş yaşanabilir. Sabit duruma ulaşıldığında ideal modelde ikincilde sürekli indüksiyon emk'si yoktur.",
    relatedActivity: { figureTitle: transformerObservationTitle, instructions: "Doğru akımın açıldığı an ile sabit durumu karşılaştır. Alternatif akımı seçip ideal ve kayıplı güç aktarımını incele." },
    activity: { figureTitle: "Aynı akı değişimi, sarım başına aynı emk", instructions: "Modelde birincil ile ikincili bağlayan ortak akıyı izle. Sürekli gerilim için değişimin neden gerekli olduğunu düşün." },
    example: { question: "Birincil akım değişiyorsa ve ortak akı ikincil sargıyı kesiyorsa ne olur?", steps: ["İkincil sargıdan geçen akı değişir.", "İndüksiyon emk'si oluşabilir."] },
    challenge: {
      title: "İkinci Sargı Göstergesi",
      question: "Sanal ideal transformatörün birincilinde uzun süredir sabit doğru akım var. Ortak akı artık değişmiyor. İkincil sargı için hangisi doğru?",
      answers: [
        { label: "Sürekli indüksiyon emk'si oluşmaz.", correct: true, feedback: "Akı sabit kaldığından indüksiyon yoktur. İlk değişim anı ayrı değerlendirilir." },
        { label: "Sürekli emk oluşur, çünkü akı sıfır olmayabilir.", feedback: "Akının varlığı yeterli değil. Zamanla değişmesi gerekir." },
        { label: "Kararlı durumda ikincil emk durmadan büyür.", feedback: "Verilen koşulda ortak akı değişmiyor." },
      ],
    },
    ending: "Nöbetçi geçiş anını ayrıca, kararlı durum kaydını ayrıca yazdı.",
  },
] satisfies AcademyEpisode[];
