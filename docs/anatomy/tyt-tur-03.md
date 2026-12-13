# TYT-TUR-03 · Sesteşlik ile çok anlamlılığı ayır

**Öğrencinin görevi** İki cümlede birer kanıt seçip anlamları karşılaştırmak. İkinci cümleyi değiştirince ilk kanıt sabit kalır. Öğrenci değişen ilişkinin gerekçesini yeniden sınar.

## Ders ve kaynak

- [Sözcükte Anlam](https://kaansavukduran.github.io/yksmania/#/lesson?id=sozcukte-anlam) içinde **Araçlar ve içindekiler → İçindekiler → İki cümlede anlam bağını sına**. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-266) içinde aynı başlık. Bunlar mevcut konu adresleridir. Yeni bölümün yayını ayrıca doğrulanır.
- [TTKB 2026 YKS, Türk Dili ve Edebiyatı, fiziksel s. 7, A.2.1](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=7) öyküleyici metinde anlamı bağlamdan tahmin etmeyi ve kaynaklardan kontrol etmeyi kapsar. 13 Aralık 2026 tarihinde resmî dosya yeniden okundu. 581 sayfa ve 21.896.317 bayt. SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Bu kazanım örneklerin seçimini veya 2027 sınav kapsamını belirlemez.
- Cümleler ve çizimler bu bölüm için üretildi. Anlam ayrımları dersin [ayak örneği](../../src/learning/forge017Turkish.ts#L370), [sesteşlik ve çok anlamlılık anlatımı](../../src/learning/forge017Turkish.ts#L410), [soğuk sorusu](../../src/learning/forge017Turkish.ts#L880) ve [çay sorusu](../../src/learning/forge017Turkish.ts#L934) ile karşılaştırıldı. Önceki sınıflama ağacı ve TYT-TUR-01'in “kök” etkinliği korunur. Bu çalışma yalnızca belirtilen anlam ilişkisini izler.

## Deneme sırası

| Örnek | İlk ve ikinci kanıt | Gözlem |
| --- | --- | --- |
| Çay | demledim · köprünün altından akan | İçecek ve akarsu adları sesteştir. İkisinin sıvıyla ilgili olması birinden ötekine anlam aktarıldığını göstermez. |
| Çay, ikinci cümleyi değiştir | demledim · yudumladım | İki farklı eylemde de çay içecektir. Geri alındığında ilk kanıt kalır, ikinci kanıt ve sonuç silinir. |
| Soğuk | su ellerimi uyuşturdu · bir tavırla karşıladı | Sıcaklık duyumu, içtenlikten uzak davranışa aktarılmıştır. |
| Ayak, bağımsız uygulama | sporcunun · masanın | Bir organ ile mobilya parçası aynı taşıma görevini paylaşır. Bu somut yan anlam da çok anlamlılık örneğidir. |

[Model](../../src/learning/sensePairs.ts) ve [resimli sözlük](../../src/learning/SenseBook.tsx) aynı cümleleri, kanıtları ve ilişki seçimini kullanır. Her ayraç bir seçimi gösterir. Ortadaki işaret öğrencinin tahminidir. Yalnız iki kanıt ve ilişki doğru olduğunda kesik halka kapanır ve gerekçe açılır. Kopya Kağıdı aynı bilgiyi çözümlenmiş hâliyle gösterir. Zamanlayıcı veya kendiliğinden oynatma yoktur.

## Yerel denetim

[Model testi](../../tests/sense-pairs.test.ts) dört cümle çiftinin her birinde 2 × 2 kanıt seçimini üç ilişkiyle sınar. [Tarayıcı testi](../../tests/e2e/sense-pairs.spec.ts) yanlış seçim, düzeltme, değiştirip geri alma, sözcük değiştirme, kayıt ve XP karşılaştırması ile çevrimdışı kağıdı kapsar.

Geliştirme sunucusunda Chromium ile ders ve kağıt 320, 375, 390, 430 ve 1280 piksel genişlikte açıldı. 320 pikselde %200 arayüz ve %150 yazı ile de sınandı. Yatay taşma görülmedi. İki yüzeyde axe denetimi ciddi veya kritik bulgu vermedi. Klavyeyle yanlış yanıttan dönüş ve sayfayı yenileme sonrasında öğrenme kayıtları ve XP değişmedi. Yazdırma görünümünde üç çizim de yer aldı. Bu denetimde servis çalışanı kapalıydı. Çevrimdışı açılış, gerçek ekran okuyucuyla kullanım ve iki üretim adresindeki yayın ayrıca doğrulanır.
