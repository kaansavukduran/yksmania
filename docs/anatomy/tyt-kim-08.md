# TYT-KIM-08 · Su raporunda gözlem ve yorum

[Su, Hayat ve Çevre Kimyası](https://kaansavukduran.github.io/yksmania/#/lesson?id=su-hayat-cevre) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-167)

[TTKB 2026 YKS, fiziksel ve basılı s. 188–189](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=188) 9.5.1.3 ile 9.5.2.1–2 kazanımları suyun sertliğini, kimyasal kirleticileri ve etkilerini azaltmaya yönelik önerileri içerir. Metin ve görseller incelendi.

[İSKİ yayın dizini](https://iski.istanbul/abone-hizmetleri/laboratuvar-hizmetleri/su-kalite-raporlari) üzerinden indirilen [Kasım 2026 İçme Suyu Arıtma Tesisleri Aylık Ortalama Analiz Raporu](https://cdn.iski.istanbul/uploads/KASIMSUKALITE_70da0c0254.pdf#page=2) 409.169 bayt. SHA-256 `0d329646c35d018a63be8eb79dd233446c3d84f7f98ff4290bc103c5c39a1326`. Basılı sayfa numarası görünmüyor. Fiziksel 1. sayfadaki İngilizce tablo ve 2. sayfadaki Türkçe tablo metin ve sütun görünümleriyle karşılaştırıldı. Türkçe tabloda 13 tesis sütununun 7, 8 ve 12. sütunları alındı. Sayılar aylık ortalama. Veriler tek bir numune, güncel su güvenliği kararı veya kirletici kaynağının teşhisi olarak yorumlanamaz.

| Tesis | Sertlik, mg/L CaCO₃ eşdeğeri | Nitrat, mg/L | Kurşun, µg/L |
| --- | ---: | ---: | ---: |
| Elmalı | 124 | 5,80 | <2,0 |
| Kağıthane 1 | 212 | 4,87 | <2,0 |
| Taşoluk | 155 | 1,89 | <2,0 |

[Önceki sertlik sınıflandırması](../../src/learning/mebiWaterHardness.ts) korundu. Öğrenci değişkeni seçer. Sıralama, ölçüm ve gerekçe aynı üç tesiste izlenir. Kurşun için açık uçlu kesik çizgi kullanılır. Üst sınır bir ölçüm çubuğuna çevrilmez. Örnek ve kağıt, sertlik ile nitratın en yüksek olduğu tesislerin farklı olduğunu gösterir. Diğer tesislerin karşılaştırması kapsam dışıdır.

[Veri ve açıklama](../../src/learning/waterReport.ts) · [Tablo ve çizimler](../../src/learning/WaterReportFigure.tsx) · [Birim testi](../../tests/water-report.test.ts) · [İçerik sırası](../../tests/depth224.test.ts) · [Tarayıcı testi](../../tests/e2e/water-report.spec.ts)

Birim testi dokuz değerin yazımını, sınıfları, seçimleri ve kağıdı kontrol eder. Tarayıcı testi 320 px genişlikte klavye, çevrimdışı ders ve kağıt, iki çubuğun ölçeği, açık sınır ve öğrenme kaydının değişmemesini inceler. Yayın ayrıca izlenir.
