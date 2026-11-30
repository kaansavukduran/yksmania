import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytSequences = [
  {
    id: "logaritma-aynasi-yanlis-adres",
    lessonId: "ayt-logaritma",
    title: "Logaritma Aynasında Yanlış Adres",
    place: "Sembol Laboratuvarı üs arşivi",
    hook: "Üstel eşitliği ters yönde okuyup logaritmanın girdisini ve çıktısını ayır.",
    scene: [
      { speaker: "Ayna", text: "2³ = 8 kartını çevirdim. Şimdi log₂3 = 8 olmalı." },
      { speaker: "Aion", text: "Çıktı olan 8 geri dönerken girdi olur. Aranan sayı hangi üssü kullandığındır." },
    ],
    method: "a > 0 ve a ≠ 1 iken y = logₐ x, aʸ = x demektir. Logaritmanın girdisi x > 0 olmalı. Üstel ve logaritmik fonksiyonlar birbirinin tersidir. Üstel grafikteki (u, v) noktası logaritma grafiğinde (v, u) olur.",
    activity: { figureTitle: "Grafik tersliğin koordinat değişimidir", instructions: "Üstel ve logaritmik grafiklerin eşleşen noktalarını izle. y = x çizgisinin iki tarafında hangi koordinatlar yer değiştiriyor?" },
    example: { question: "3² = 9 eşitliği hangi logaritmayı verir?", steps: ["Taban 3 aynı kalır. Üstel işlemin çıktısı 9 logaritmanın girdisidir.", "log₃9 = 2." ] },
    challenge: {
      title: "İkinci Ayna Kartı",
      question: "Üstel grafikte (−2, 1/25) noktası y = 5ˣ üzerindedir. y = log₅ x grafiğinde ona karşılık gelen nokta hangisidir?",
      answers: [
        { label: "(−2, 1/25)", feedback: "Bu üstel fonksiyonun noktasıdır. Logaritmanın girdisi negatif olamaz." },
        { label: "(1/25, −2)", correct: true, feedback: "5⁻² = 1/25 olduğundan log₅(1/25) = −2. İki koordinat yer değiştirir." },
        { label: "(25, −2)", feedback: "5⁻² üstel sonucu 25 değil, 1/25 verir." },
      ],
    },
    ending: "Ayna yeni girdi olarak doğru adresi, kuvvet olarak eksi işaretini korudu.",
  },
  {
    id: "ayna-sirasinda-kayip-paket",
    lessonId: "ayt-diziler",
    title: "Ayna Sırasında Kayıp Paket",
    place: "Sembol Laboratuvarı sıralı depo",
    hook: "Aritmetik dizinin toplamında sıra başı ile sonunun neden eşleştiğini türet.",
    scene: [
      { speaker: "Depocu", text: "İlk ve son paketin toplamını buldum. Sekiz raf olunca bu toplamı sekizle çarpıyorum." },
      { speaker: "Aion", text: "Her paketi iki defa sayıp saymadığına bak. Ters sırayı da yaz." },
    ],
    method: "Aritmetik dizide ardışık terimlerin farkı sabittir. İlk ve son, ikinci ve sondan ikinci terimlerin toplamları eşittir. Düz ve ters sırayı sütun sütun toplamak n adet a₁ + aₙ oluşturur. İki dizi toplandığı için ilk n terimin toplamı n(a₁ + aₙ)/2 olur.",
    activity: { figureTitle: "Aritmetik toplamı eşleştirerek türet", instructions: "Düz ve ters sıraları eşleştiren adımı aç. Her sütunun aynı toplamı nasıl verdiğini izle." },
    example: { question: "2, 5, 8, 11, 14 dizisinin toplamı nedir?", steps: ["Beş terim var. İlk ve son terim 16 eder.", "Toplam 5·16/2 = 40."] },
    challenge: {
      title: "İkinci Depo Sırası",
      question: "İlk terimi 7, ortak farkı 3 olan aritmetik dizinin ilk 8 teriminin toplamı nedir?",
      answers: [
        { label: "152", feedback: "Bu sonuç son terim için 7 yerine 8 artış uygulanırsa çıkar. İlkten sekizinciye yedi adım var." },
        { label: "280", feedback: "Bu iki sıranın toplamıdır. Her terim iki kez sayıldığından ikiye bölünmeli." },
        { label: "140", correct: true, feedback: "a₈ = 7 + 7·3 = 28, toplam 8(7 + 28)/2 = 140." },
      ],
    },
    ending: "Depocu ters sırayı çizmek için ikinci defter açtı ama toplamı iki kez saymadı.",
  },
] satisfies AcademyEpisode[];
