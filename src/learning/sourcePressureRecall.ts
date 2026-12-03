import type { RecallEntry } from "./guides/types";

export const pressureMixedGroup = "Basınç · Karışık prova";
export const pressureRepairGroup = "Basınç · İlk hatayı onar";

export const pressureFirstPrediction: RecallEntry = {
  prompt: "Bir cismi daha geniş yüzüne yatırıyorsun. Zemine aktarılan kuvvet aynıysa basınç nasıl değişir?",
  answer: "Basınç azalır. Kuvvet sabitken alan büyüdüğü için F/A küçülür. Bu tahmini katı basıncı bölümünde denetle. Sıvı ve gazı kendi örnekleriyle ayrıca çalış.",
};

export const pressureRecall: RecallEntry[] = [
  {
    group: pressureMixedGroup,
    prompt: "1. Yatay zemindeki 10 kg bloğun temas alanı 200 cm². Düşey ek kuvvet yok, g = 10 m/s². Basınç hangisi: 0,5 Pa, 500 Pa, 5000 Pa, 50 000 Pa?",
    answer: "5000 Pa. Ağırlık 100 N, temas alanı 0,02 m². 100 ÷ 0,02 = 5000 Pa. 0,5 sonucunda birim çevrilmemiş, 500 sonucunda 10 kg yanlışlıkla 10 N alınmış, 50 000 sonucunda alan 0,002 m² sanılmıştır.",
  },
  {
    group: pressureMixedGroup,
    prompt: "2. Yağın yüzeyinden 0,75 m aşağıdaki toplam basıncı bul. Özkütle 800 kg/m³, yüzey basıncı 100 kPa, g = 10 m/s².",
    answer: "106 kPa. Yağ 800 × 10 × 0,75 = 6000 Pa, yani 6 kPa ekler. Toplam için yüzeydeki 100 kPa’yı ekle.",
  },
  {
    group: pressureMixedGroup,
    prompt: "3. 90 N ağırlıklı blok 0,03 m² yüzeyiyle yatay zeminde duruyor. İp 30 N’la dikey yukarı çekiyor ve temas sürüyor. Kuvvet ve basınç kaçtır?",
    answer: "Zemin kuvveti 60 N, basınç 2000 Pa. Denge N + 30 = 90 verir. 60 ÷ 0,03 = 2000 Pa. 3000 Pa sonucu ipin taşıdığı yükü yok sayar.",
  },
  {
    group: pressureMixedGroup,
    prompt: "4. İdeal hidrolikte aynı seviyedeki pistonların alanı 4 ve 20 cm². Küçüğe 50 N uygulanıyor. Büyük piston hangi kuvveti dengeler? 2 cm yükselirse küçük kaç cm iner?",
    answer: "250 N ve 10 cm. Kuvvet için 50 × 20 ÷ 4 = 250 N. Hacim için 4x = 20 × 2, x = 10 cm. İş kontrolü 50 × 0,10 = 250 × 0,02 = 5 J.",
  },
  {
    group: pressureMixedGroup,
    prompt: "5. Su manometresinde gaz tarafındaki su açık taraftakinden 20 cm daha yüksek. Hava 100 kPa, su 1000 kg/m³, g = 10 m/s². Gazın mutlak basıncı 2, 98, 100 veya 102 kPa’dan hangisi?",
    answer: "98 kPa. Fark 1000 × 10 × 0,20 = 2000 Pa, yani 2 kPa. Gaz tarafı yüksek olduğu için gaz basıncı 100 − 2 = 98 kPa. 2 yalnız fark, 100 seviye farkını yok sayar, 102 ters işarettir.",
  },
  {
    group: pressureMixedGroup,
    prompt: "6. Rijit kapta sabit miktarda ideal gazın 300 K’de basıncı 120 kPa. 350 K olunca basınç kaç kPa olur?",
    answer: "140 kPa. Miktar ve hacim sabitken P₂ = 120 × 350 ÷ 300. Sıcaklıklar zaten kelvin. Basıncın artması yön kontrolünü sağlar.",
  },
  {
    group: pressureMixedGroup,
    prompt: "7. Yatay ve kayıpsız boruda sürekli akan suda K kesiti 3A, L kesiti A. K’de sürat v. L’de sürat nedir, statik basınç nerede daha büyüktür?",
    answer: "L’de 3v. Aynı debi 3Av = A·vL verir. Yatay ideal modelde daha yavaş K kesitinde statik basınç daha büyüktür. Veriler sayısal bir mutlak basınç bulmak için yetersizdir.",
  },
  {
    group: pressureMixedGroup,
    prompt: "8. Açık kaptaki 0,20 m yağın özkütlesi 800 kg/m³. Altında 0,50 m su (1000 kg/m³) var. Taban 0,10 m² ve g = 10 m/s². Yalnız sıvıların eklediği basınç ve taban kuvveti kaçtır?",
    answer: "6600 Pa ve 660 N. Yağ 1600 Pa, su 5000 Pa ekler. Sabit taban basıncını 0,10 m² ile çarp. Soru yalnız sıvı katkısını istediği için atmosferi ekleme.",
  },
  {
    group: pressureRepairGroup,
    prompt: "1. Bir çözümde 300 cm² = 0,3 m² yazılmış. İlk hatayı bul. Ardından 40 N’un 80 cm² üzerinde yaptığı dik basıncı hesapla.",
    answer: "Uzunluğu çevirirken kullanılan 0,01 çarpanının karesi alınmamış. 300 × (0,01)² = 0,03 m². Yeni durumda 80 cm² = 0,008 m² ve P = 40 ÷ 0,008 = 5000 Pa.",
  },
  {
    group: pressureRepairGroup,
    prompt: "2. 27 °C’den 54 °C’ye çıkınca gazın basıncı iki kat denmiş. İlk hatayı bul. Ardından rijit kaptaki 90 kPa gaz 27 °C’den 127 °C’ye çıkarsa son basıncı hesapla. Gaz miktarı sabit ve T ≈ t + 273.",
    answer: "Oranı kelvinle kur. Miktar ve hacim sabitken 27 °C → 300 K, 54 °C → 327 K basıncı yaklaşık 1,09 kat yapar. Yeni durumda 127 °C → 400 K, P₂ = 90 × 400 ÷ 300 = 120 kPa.",
  },
  {
    group: pressureRepairGroup,
    prompt: "3. Alan iki katına çıkınca basınç yarıya iner denmiş. Hangi bilgi eksik? Ardından kuvvet üç, alan iki kat olursa basınç oranını bul.",
    answer: "Kuvvetin aynı kalıp kalmadığını bilmek gerekir. Yeni durumda P₂/P₁ = (3F / 2A) ÷ (F / A) = 3/2. Alan büyürken basınç da artabilir.",
  },
  {
    group: pressureRepairGroup,
    prompt: "4. 90 N blok 0,03 m² yüzeyle temas ediyor. Dikey uygulanan 30 N kuvvet yukarıdan aşağı yöne dönüyor. Hesabın ilk hangi işlemi değişir, yeni basınç nedir?",
    answer: "İşaret değişir: 90 − 30 = 60 N yerine 90 + 30 = 120 N. Temas alanı aynı. Yeni basınç 120 ÷ 0,03 = 4000 Pa.",
  },
];
