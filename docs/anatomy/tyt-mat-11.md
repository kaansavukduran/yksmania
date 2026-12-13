# TYT-MAT-11 · Köklü ifadeler

Ders `koklu-sayilar`, Kopya Kağıdı `detail-208`. Yeni bölüm “Dört kare birleşince kenar kaç katına çıkar?” sorusuyla açılır.

## Önceki içerikle ilişki

`Forge093MathLab.RootsLab` alanı değiştirerek esas karekökü, mutlak değeri ve gerçek sayı tanımını gösterir. Kaynak 015 tam kare çarpanlarını ve kök derecesini ele alır. Sayı doğrusu etkinliği √2, √3 ve √5 için sınırları karşılaştırır. Bunlar yerinde kalır. Yeni deney, tek seramiğin ve dört seramiğin aynı uzunluk ölçeğinde ölçümünü karşılaştırır. Tam kökü `simplifySquareRoot` üretir.

## Ölçme ve gerekçelendirme

1. Alanı 10 cm² seç. Kenar √10 cm’dir. Cetveli 31 mm’ye getir. 3,1² = 9,61 ve 3,2² = 10,24 olduğundan kenar bu iki işaret arasındadır.
2. Dört kareyi birleştir. İki sıra ve iki sütun oluşur. Alan 40 cm², kenar 2√10 cm’dir. İşaret yerinde kalır. Cetvelin aynı ölçeğinde 63 ve 64 mm arasını doğrula.
3. 25 cm² için aynı işlem 100 cm² ve tam 10 cm verir. Bağımsız deneme 8 cm² ile başlar. Kopya Kağıdı ilk iki ölçümü, çizimleri ve adım adım çözümü saklar.

Seramik alanı 1 ile 25 cm² arasında tam sayıdır. Milimetrelik cetvelin işaretleri gerçek ekran boyutunu ölçmez. Model, milimetre ve santimetreyi aynı birime dönüştürür. İşaretin karesini cm² cinsinden alanın 100 katıyla tam sayı olarak karşılaştırır. Kökün yaklaşık ondalık değeri eşitliğe karar vermez.

## Kapsam ve denetim

[TTKB 2026 YKS konu ve kazanımları](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128), fiziksel ve basılı s. 128, 9.3.4.2. Kök özellikleri ve pozitif sayılarda köklü ifadelerle üslerin ilişkisi, s² = A ve √(4A) = 2√A üzerinden ele alınır. Etkinlik ve deneme özgündür. Eşlenikler ve tüm köklü denklemler bu etkinliğin kapsamına girmez.

- `tests/root-caliper.test.ts` tek ve dört kare için 25 alan ve 101 ölçü çizgisini, her iki çizimde gerçek kenar uzunluklarını, ders ve kağıt bağlarını sınar.
- `tests/e2e/root-caliper.spec.ts` 320 pikselde çevrimdışı klavye akışını, tam ve yaklaşık ölçüleri, çizimle eşzamanlı açıklamaları, denemeyi, erişilebilirliği, kağıdın yeniden açılışını ve öğrenme kayıtlarını denetler.
