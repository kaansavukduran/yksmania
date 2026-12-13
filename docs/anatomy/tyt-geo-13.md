# TYT-GEO-13 · Çemberde açı, kiriş ve teğet

[Ders](#/lesson?id=tyt-geo-cember-aci-040) · [Kopya Kağıdı](#/cheatsheets?topic=topic-tyt-geo-cember-aci-040) · **Köşeyi taşı, gördüğü yayı bul**

2026 resmî kapsamının basılı ve fiziksel 142. sayfasındaki 11.5.2.1, çevre ve teğet-kiriş açıları da içeren açı türlerini ve teknolojiyle incelemeyi kapsar. Sayfanın metni ve görüntüsü doğrulandı. Dairesel sahne, kapılar ve yeni aktarım sorusu özgün öğretim örnekleridir. [MEB TTKB 2026, s. 142](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=142)

Mevcut derste 100° ve 260° yaylı örnek ile kiriş/teğet uzunlukları var. Yeni düzenekte öğrenci dört üst yay ölçüsü seçebilir ve gözlemciyi iki yay üzerinde beşer konuma taşıyabilir. Köşenin üzerinde bulunmadığı yay daima kalın çizilir. Teğet gösterildiğinde A’da AB kirişiyle aynı açıyı oluşturan ışın seçilir. Çap durumunda her iki çevre açı da 90°dir.

Kopya Kağıdı 120°’lik üst yay üzerinde duran gözlemcinin 240°’lik alt yayı gördüğünü ve 120°’lik çevre açıyı açıklar. Ayrı soruda 72° üst yaydan bakarken 144° çevre açının bulunması istenir.

`tests/arc-window.test.ts` içindeki üç birim testi geçti. 40 köşe/yay durumunda ışınların vektörlerinden açı ölçüleri, teğetin yarıçapa dikliği ve kirişin iki tarafı karşılaştırıldı. SVG’deki yay kimliğinin görüntü dilinden bağımsız kalması için üst/alt etiketinden ayrı tutulduğu sınandı. Bağımsız Chromium çiziminde 320, 375 ve 1280 px’de teğetin açık/kapalı olduğu 80’er durumda mevcut SVG yerleşim denetimi sıfır sorun buldu.

`tests/e2e/arc-window.spec.ts` uygulamanın ders girişi, klavye, çevrimdışı kağıt ve öğrenme kaydını sınar. Gerçek uygulama ve yayın sonuçları sürüm kabulünde tutulur.
