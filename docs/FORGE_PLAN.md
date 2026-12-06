# Forge planı · hareketli, etkileşimli ve sınava hazırlayan YKSMania

5 Aralık 2026 denetimine dayanır. Sayılar o günkü koddan ölçüldü. Uygulanan adımlar [FORGE.md](../FORGE.md) ve [sürüm kayıtlarında](../LORE/HISTORY.md) izlenir.

## Denetim özeti

| Alan | Ölçüm | Sonuç |
| --- | --- | --- |
| Ders metni | Konu başına medyan 1.114 kelime, ortalama 15,9 bölüm, varsayılan “Tümünü gör” | Uzun kaydırma, geç başlayan etkinlik |
| Bölüm figürleri | 3.448 figür: 1.277 adımlı, 939 sürgülü, 507 tıkla-aç, 485 statik | Bölümlerin %34’ünde etkileşim var |
| Atölyeler | 152 elle yazılmış bileşen, 117 bin satır | Tahmin ve karşılaştırma kalıbı her dosyada yeniden yazılmış |
| Tahmin ve hatırlama | Bölüm tahmini 1 konuda, 3.052 ara kontrol yalnız “Cevabı göster” | Cevap denetlenmiyor |
| Soru bankası | 6.684 soru, hepsi ipuçlu, adımlı çözümlü ve şık gerekçeli | AYT Geometri 45, AYT Matematik 253, metinli Türkçe 194 soru |
| Soru biçimi | Yalnız şıklı soru, şekilli soru %1,8 | Sayısal giriş, sıralama, eşleştirme yok |
| Cevap anahtarı | En uzun şık %29,9 oranında doğru | Şans düzeyi %20 |
| Tekrar | 3, 7 ve 21. gün sabit | Sonuç tekrar tarihini etkilemiyor |
| Deneme | Net, yorgunluk eğrisi, en yavaş sorular | Yardım her zaman açık, görülmüş sorular tekrar geliyor, yanlışlar Yanlışlarım’a girmiyor |
| Plan | 510 konu ÷ 86 gün | Günlük dakika ve tekrar yükü hesaba girmiyor |
| İlk yük | İlk boyamadan önce yaklaşık 9 MB sıkıştırılmış JS | Yavaş telefonda ilk boyama 8,6 sn |

AYT Geometri planında dört başlık var. Katı cisimler başlığı yok. F5c sonrası: AYT Geometri planında altı başlık var. TYT-GEO-15 temel formülleri (prizma, piramit, silindir, koni, küre) TYT konularında kalır; AYT-GEO-07 için “Katı cisimlerde kesit, iç teğet ve çevrel küre” ile “Kesik koni, dönel ve birleşik cisimler” eklendi. AYT-MAT-31/32 için “Türevin uygulamaları: artma-azalma, ekstremum ve optimizasyon” eklendi; teğet ve normal “Türevin geometrik yorumu” konusunda kalır. Her konuda 15 özgün, iki yoldan doğrulanmış soru var.

## İlkeler

- Mevcut içerik ve kayıtlar korunur. Ders, soru, seçenek sırası ve cevap dizini [kimlik sözleşmesidir](../tests/id-contract.test.ts).
- Hareket öğrenmeye hizmet eder: neyin değiştiğini, hatanın yerini ve tekrarın zamanını gösterir. Anlam renk, simge ve metinle de verilir.
- Animasyon kütüphanesi eklenmez. Web Animations, View Transitions ve [ortak tokenlar](../src/motion/tokens.css) kullanılır.
- XP ve ustalık yalnız öğrenme kanıtından doğar. Süre, elle işaret ve hikâye tamamlaması kanıt sayılmaz.
- Yeni soru, ikinci ve bağımsız bir çözümle anahtarı doğrulanmadan bankaya girmez.

## Aşamalar

| Aşama | İş | Durum |
| --- | --- | --- |
| F0 Zemin | Hareket tokenları, tek hareket kapısı, kimlik sözleşmesi testi, gezinme hataları | 0.1113.0 |
| F1 Cevap koreografisi | Doğru ve yanlış animasyonu, seri, Aion tepkisi, soru geçişi | 0.1113.0, Sorular ve Akademi. Deneme ve Akıllı oturum sırada |
| F2 Figür motoru | `figureKit` öğelerine kararlı kimlik ve kareler arası geçiş. Ortak parçalar: sürgü, adım oynatıcı, tahmin ve karşılaştır, mikro sınav, sürükle sırala, sürükle eşleştir, zaman şeridi, sayısal giriş | Sırada |
| F3 Ders oynatıcısı | Sayfa sayfa varsayılan. Tahmin, figür, mekanizma, çözümlü örnek, “sıradaki adımı sen seç”, denetlenen mikro kontrol. Mevcut rehber verisi adaptörle sahneye çevrilir | Bekliyor |
| F4 Öğrenme motoru | Sonuca bağlı tekrar, konu ustalığı, katı deneme modu, deneme otopsisi, gerçekçi günlük plan, deneme yanlışlarının onarım kuyruğuna girmesi | Bekliyor |
| F5 İçerik dalgası | AYT Geometri ve katı cisimler, AYT Matematik, Türkçe paragraf, şekilli fen soruları. Etkileşimi en düşük dersler: AYT Kimya, AYT Matematik, Din, Felsefe | F5c: 3 yeni konu, 45 soru. Video ve hikâye eşlemesi açık |
| F6 Oyun hissi | Bugün’de tek günlük paket, görünür seri ve onarımla kazanılan seri koruması, ustalık haritası, yol görünümlü Akademi, konuşan Aion | Bekliyor |
| F7 Performans | İçerik kaydının tembel yüklenmesi, keşif durumunun gecikmeli kaydı | F7b: açılış JS'si 8,97 MB'tan 0,38 MB'a (gzip), içerik ilk çizimden sonra gelir |

## Açık kararlar

- Sayısal giriş ve sürükle eşleştir yanıtları puanlı kayda girecek mi? Kayıt şemasına ek alan gerekir.
- XP yardımsız doğruya bağlanacak mı? Mevcut toplamlar yeniden hesaplanır.
- Akademi listesi gruplanırsa kart sayısını sayan tarayıcı testleri birlikte güncellenir.

## Çalışma düzeni

Orkestratör sözleşmeleri, dosya sahipliğini ve birleştirmeyi yürütür. Uygulama alt ajanlara ders ya da ekran bazında, çakışmayan dosyalarla verilir. Her paket kendi tarayıcı kanıtıyla döner. Birleştirmeden önce `npm run check`, `npm test`, `npm run build` ve ilgili tarayıcı testleri çalışır.
