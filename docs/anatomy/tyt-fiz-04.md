# TYT-FIZ-04 · Aynı haznede kılcal yükselme

[Ders](../../src/learning/wickPair.ts) `#/lesson?id=madde-ozkutle` · [Şekil](../../src/learning/WickPairFigure.tsx) · Kopya Kağıdı `#/cheatsheets?topic=detail-115`

[TTKB 2026 YKS, fiziksel ve basılı s. 156](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=156), 9.2.3.1 a ve c. Öğrenci yüzey gerilimini, adezyonu, kohezyonu ve kılcallığı nitel olarak yorumlar. Bu sahnede sayısal hesap istenmez. Dayanıklılık (9.2.2.1) ve yüzey gerilimini etkileyen etkenler (9.2.3.1 b) ayrı çalışmalardır.

Önceki [iki sabit boru](../../src/learning/mebiCapillaryLevels.ts) farklı yüzey ve sıvı durumlarını, [026 laboratuvarı](../../src/learning/Forge026PhysicsLab.tsx) tek tüpte değişen koşulları gösteriyor. Yeni deney solda değişmeyen bir karşılaştırma borusu ve sağda beş iç yarıçap kullanıyor. Altta her iki borunun kesiti var. Suyun camla buluştuğu çember ve kesit alanı birlikte izlenebiliyor. Kesikli karşılaştırma çizgisi kapatılabiliyor.

İdeal, açık, dik cam borularda su, sıcaklık, temas açısı, dış basınç ve yer çekimi aynı. Dengeyi önceki `capillary026` modeli hesaplar. Boruların enleri okunabilirlik için büyütülür. Çukur yüzeylerin ortaları ortak düşey ölçektedir. Bu çizim ıslanma hızını ya da gözeneklerdeki akışı modellemez. Özgün fitil sorusu bu ayrımı sınar. Kopya Kağıdı’nda geniş sağ boruyla çözümlü durum sabitlenir.

- `tests/wick-pair.test.ts` beş yarıçap, karşılaştırma, kesit, işaret çizgisi, çözümlü görünüm.
- `tests/e2e/wick-pair.spec.ts` 320 px, çevrimdışı ders, klavye, dönüt, erişilebilirlik, yeniden açılan Kopya Kağıdı ve değişmeyen öğrenme kaydı.
