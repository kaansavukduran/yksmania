# TYT-FIZ-07 · İş, güç ve enerji

**Öğrenci görevi** `#/lesson?id=enerji-ve-hareket` içinde **Aynı kasayı iki sürede kaldır** bölümünü aç. A geçişi 4 s sürer. B için önce 2 s seç. İkinci saniyede A’da ip 120 J, B’de 240 J iş yapmıştır. Son kareye git. B’nin süresini 4 s ve 8 s yaparak karşılaştırmayı tekrarla.

| B süresi | B’de ilk 2 s boyunca yükselme | B’de toplam ip işi | B’de ipin ortalama gücü |
| --- | --- | --- | --- |
| 2 s | 4 m | 240 J | 120 W |
| 4 s | 2 m | 240 J | 60 W |
| 8 s | 1 m | 240 J | 30 W |

**Fiziksel varsayımlar** İki kayıtta da yalnız sabit süratli 4 m’lik düşey geçiş izlenir. Son kare üst çizgiden geçişi gösterir. Frenleme süreye katılmaz. 60 N gerilme ile 60 N ağırlık zıt yönlüdür. İp +240 J, ağırlık −240 J iş yapar. Net iş sıfırdır. Her geçişte kinetik enerji sabit kalır. Güç hesabında ipin işi ve o kaydın kendi süresi kullanılır. Motorun elektrik tüketimi hesaplanmaz.

**Dersle bağı** [Yatay çekiş](../../src/learning/averageWorkPower.ts) sürtünmeyi, [026 laboratuvarı](../../src/learning/Forge026PhysicsLab.tsx#L1870) güç ve tüketimi inceler. [Düşey deney](../../src/learning/crateHoist.ts) iki kaydın ara karelerini aynı saatle gösterir. `#/cheatsheets?topic=detail-118` ilk iki saniyenin çizimini ve tamamlanmış iki geçişin güç sütunlarını karşılaştırır. Eşit alanlar eşit işi gösterir. Dersteki bağımsız perde sorusunda gerekçe kontrolle açılır ve seçim değişince kapanır. XP yazılmaz.

**Kapsam** [TTKB 2026 YKS, Fizik, s. 158, 9.4.1.1 ve 9.4.1.2](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=158) iş ve güç modellerini ve hareketle aynı doğrultudaki kuvvetlerle hesaplamayı kapsar. Kasa ve perde örnekleri özgündür. 13 Aralık 2026’da incelenen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Model testi](../../tests/crate-hoist.test.ts) 19 kareyi ve eşit alanları, [tarayıcı testi](../../tests/e2e/crate-hoist.spec.ts) 320 pikselde klavyeyi, çizimleri, çevrimdışı Kopya Kağıdı’nı ve kayıtların korunmasını sınar.
