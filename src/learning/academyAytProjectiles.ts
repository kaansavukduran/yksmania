import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytProjectiles = [
  {
    id: "ruzgar-kutusunun-sabit-ibresi",
    lessonId: "serbest-dusme-limit-hiz",
    title: "Rüzgâr Kutusunun Sabit İbresi",
    place: "Fizik Atölyesi düşüş gözlem bölmesi",
    hook: "Limit süratte hızın ve ivmenin aynı anda nasıl farklı davranabildiğini açıkla.",
    scene: [
      { speaker: "Gözlemci", text: "İvme göstergesi sıfıra yaklaştı. Kağıt aşağı gidiyorsa göstergelerden biri bozuk." },
      { speaker: "Aion", text: "Biri hızın kendisini, öteki hızın değişimini ölçüyor." },
    ],
    method: "Aşağı hareket eden bir cisimde hava direnci harekete ters, yukarı yönlüdür. Bu direnç ağırlığın büyüklüğüne yaklaştıkça net kuvvet ve ivme küçülür. Denge durumda hız sıfır olmak zorunda değildir. Cisim aşağı yönde sabit limit süratle hareket edebilir.",
    activity: { figureTitle: "Net kuvvet küçülürken sürat yine artabilir", instructions: "Ağırlık ve direnç oklarının farkını izle. Net kuvvet aşağı yönlü kaldığı sürece süratin nasıl değiştiğini düşün." },
    example: { question: "Ağırlık 4 N, yukarı direnç 3 N iken aşağı giden cismin net kuvveti nedir?", steps: ["Kuvvetler ters yönlü.", "Net kuvvet aşağıya 1 N. Hız hâlâ artabilir." ] },
    challenge: {
      title: "İkinci Düşüş Göstergesi",
      question: "Aşağı düşen cisimde hava direnci ağırlığa eşit. Bu ideal durumda hangisi doğrudur?",
      answers: [
        { label: "Net kuvvet sıfır, aşağı yönlü hız sabit.", correct: true, feedback: "Kuvvetler dengelenirse ivme sıfırdır. Var olan hız korunur." },
        { label: "Net kuvvet aşağı, hız sabit.", feedback: "Eşit büyüklükteki iki kuvvet ters yönlüdür ve net kuvvet sıfırdır." },
        { label: "Net kuvvet sıfır, hız aniden sıfır.", feedback: "İvmenin sıfır olması hızın değişmediğini söyler. Cisim zaten hareket ediyor." },
      ],
    },
    ending: "Gözlemci hız ve ivme ibrelerini ayrı etiketledi.",
  },
  {
    id: "tepede-duran-saatin-hatasi",
    lessonId: "dusey-atis",
    title: "Tepede Duran Saatin Hatası",
    place: "Fizik Atölyesi düşey gözlem ekranı",
    hook: "Topun en üst noktada hızının sıfır olmasına rağmen ivmesinin sürdüğünü gör.",
    scene: [
      { speaker: "Saatçi", text: "Top en tepede durdu. Galiba yer çekimi o anda teneffüse çıktı." },
      { speaker: "Aion", text: "Bir anlık hızı oku. Sonraki anda top hangi yönde hız kazanıyor?" },
    ],
    method: "Hava direnci ihmal edildiğinde yukarı atılan cismin ivmesi tüm uçuşta aşağı yönde g büyüklüğündedir. En üst noktada düşey hız bir an sıfırdır. Sabit ivme, hızı hemen sonrasında aşağı yönlü yapar.",
    activity: { figureTitle: "Yukarı atışın tepesinde ne sıfır?", instructions: "Top tepeye yaklaşırken hız ve ivme oklarını izle. Sıfıra inen oku belirle." },
    example: { question: "v₀ = 20 m/s yukarı ve g = 10 m/s² ise top tepeye ne zaman varır?", steps: ["Yukarı pozitifken v = 20 − 10t.", "Tepe için v = 0. t = 2 s." ] },
    challenge: {
      title: "İkinci Tepe Fotoğrafı",
      question: "Hava direnci olmadan yukarı atılan topun en yüksek noktasındaki düşey hız ve ivme nedir?",
      answers: [
        { label: "Hız sıfır, ivme aşağı yönlü.", correct: true, feedback: "Top yön değiştirirken hızı sıfır olur ama yerçekimi ivmesi sürer." },
        { label: "Hız ve ivme sıfır.", feedback: "Hız o anda sıfırdır. İvme sıfır olsaydı sonraki düşüşü açıklayamazdın." },
        { label: "Hız yukarı, ivme yukarı.", feedback: "En üstte düşey hız sıfır; yerçekimi ivmesi aşağıdır." },
      ],
    },
    ending: "Saatçi topun dönüş anını kaydetti, ivme saatini çalışır bıraktı.",
  },
  {
    id: "iki-misketin-ayni-zili",
    lessonId: "yatay-atis",
    title: "İki Misketin Aynı Zili",
    place: "Fizik Atölyesi misket rafı",
    hook: "Yatay hızın ve düşey başlangıç koşullarının uçuş süresindeki rollerini ayrı hesapla.",
    scene: [
      { speaker: "Rafçı", text: "Bir misket yataya gidiyor. Diğeri dik aşağı düşüyor. İlki daha uzun yol aldığı için geç gelir." },
      { speaker: "Aion", text: "Zeminin yüksekliğine hangi koordinat karar veriyor?" },
    ],
    method: "Hava direnci ihmal edilir ve başlangıç düşey hızı sıfırsa zemine ulaşma süresi düşey yüksekliğe ve g’ye bağlıdır. Yatay hız, havada kalınan sürede yatay yer değiştirmeyi değiştirir. Başlangıç yüksekliği ve düşey hızı aynı olan iki cisim aynı anda yere iner.",
    activity: { figureTitle: "Yatay hız düşey süreyi değiştirmez mi?", instructions: "Yatay hızın artmasıyla alınan yatay yolu ve değişmeyen düşey izleri karşılaştır." },
    example: { question: "20 m yükseklikten yatay çıkan misket için g = 10 m/s² ve vₓ = 3 m/s. Süre ve yatay uzaklık nedir?", steps: ["20 = 5t² denklemi t = 2 s verir.", "Yatay yol 3·2 = 6 m." ] },
    challenge: {
      title: "İkinci Raf Zili",
      question: "A ve B aynı yükseklikten aynı anda yatay hareket ediyor. A'nın yatay hızı B'nin iki katı. Hava direnci yok. Uçuş süreleri ve yatay uzaklıkları nasıl ilişkilidir?",
      answers: [
        { label: "A'nın süresi ve yatay uzaklığı iki kat.", feedback: "Yatay hız düşey koşulları değiştirmez." },
        { label: "Süreler ve yatay uzaklıklar aynı.", feedback: "Süreler aynı, ancak yatay hızlar farklı olduğundan yatay uzaklıklar da farklıdır." },
        { label: "Süreler aynı, A'nın yatay uzaklığı iki kat.", correct: true, feedback: "Düşey hareket aynı süreyi verir. x = vₓt, bu yüzden yatay uzaklık hızla orantılıdır." },
      ],
    },
    ending: "Rafçı iki iniş için bir zil, iki iz için ayrı cetvel kullandı.",
  },
  {
    id: "birbirini-tamamlayan-top-izleri",
    lessonId: "egik-atis",
    title: "Birbirini Tamamlayan Top İzleri",
    place: "Fizik Atölyesi eğik hareket tezgâhı",
    hook: "Aynı yükseklikli ideal modelde eş yatay uzaklığın eş uçuş süresi olmadığını gör.",
    scene: [
      { speaker: "Çizimci", text: "İki oyun topu aynı uzaklığa indi. Havada geçirdikleri zaman da kesinlikle aynı." },
      { speaker: "Aion", text: "Yatay uzaklık, hızın yatay bileşeniyle sürenin çarpımı. Bu iki çarpan ayrı değişebilir." },
    ],
    method: "Aynı ilk hız büyüklüğünde, hava direnci yokken ve iniş yüksekliği kalkışla aynıyken yatay uzaklık R = v₀² sin(2θ)/g’dir. Tamamlayıcı atış açıları aynı uzaklığı verir. Uçuş süresi 2v₀ sin θ/g olduğundan büyük açıda daha uzundur.",
    activity: { figureTitle: "45° ve tamamlayıcı açılar nerede geçerli?", instructions: "Tamamlayıcı iki açının eğrilerini karşılaştır. İniş uzaklıkları eşitken tepe yüksekliklerinin nasıl değiştiğine bak." },
    example: { question: "Aynı koşullarda 30° ve 60° için ideal yatay uzaklık ve uçuş süreleri nasıl değişir?", steps: ["sin60° = sin120° olduğundan yatay uzaklıklar eşit.", "sin60° > sin30°, bu yüzden 60° daha uzun süre havada kalır."] },
    challenge: {
      title: "İkinci Top İzi",
      question: "Bir oyun topu 20°, diğeri 70° ile aynı süratle yer seviyesinden başlıyor. İkisi de aynı seviyeye iniyor, hava direnci yok. Hangisi doğrudur?",
      answers: [
        { label: "Yatay uzaklıklar eşit, 70° olanın uçuşu daha uzun.", correct: true, feedback: "sin40° = sin140°. Uçuş süresinde sin70° daha büyüktür." },
        { label: "70° olanın yatay uzaklığı ve uçuş süresi daha kısa.", feedback: "Tamamlayıcı açılar yatay uzaklığı eşit verir. 70°'de düşey bileşen daha büyüktür." },
        { label: "İkisinin de yatay uzaklığı ve uçuş süresi eşit.", feedback: "Yatay uzaklık sin(2θ), uçuş süresi sin θ ile değişir." },
      ],
    },
    ending: "Çizimci iniş yerini ortak, her topun uçuş süresini ayrı işaretledi.",
  },
] satisfies AcademyEpisode[];
