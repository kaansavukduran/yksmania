# TYT-GEO-12 · Mafsallı dörtgen

| Ders | Kopya Kağıdı | Öğrenci deneyi |
|---|---|---|
| [Dörtgenlerin özellikleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-dortgen-hiyerarsi-032) | [Aile ilişkileri](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-dortgen-hiyerarsi-032) | Bir dik açı sabitken iki ayrı paralellik koşulunu sırayla uygula. |
| [Yamuk ve deltoid](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-yamuk-deltoid-032) | [Dik köşegenler](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-yamuk-deltoid-032) | Eş komşu kenarları ve dik köşegenleri incele. Sonra bir çift karşı kenarı paralel yap. |
| [Paralelkenar ailesi](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-paralelkenar-ozel-dortgenler-032) | [Eşkenar dörtgen ve kare](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-paralelkenar-ozel-dortgenler-032) | Yan kolu tabanla eşitle. Açıyı değiştirirken çevreyle alanı karşılaştır. |

[TTKB 2026 YKS, fiziksel ve basılı s. 137](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=137) görüntü ve metninde 10.5.2.1 dışbükeylik ve çevre, 10.5.3.1 (a, b, d) hiyerarşi, açı, kenar, köşegen ve alan için karşılaştırıldı. Bu çalışma içbükey şekil, origami, tangram veya mimari motif kabulü vermez.

## Çizim ve ölçüm

[032 çerçeveleri](../../src/learning/GeometryExpansion032Lab.tsx) hazır aile ve tek şekil ölçümlerini korur. [Yeni etkinlikte](../../src/learning/JointedFrameFigure.tsx) dört ayrı düğmenin basılı durumu uygulanan koşulu gösterir. [Model](../../src/learning/jointedFrame.ts) A ve B’yi sabit tutar. D, A çevresinde döner. AD uzunluğu 4 veya 6 cm’dir. Üst ve sağ kollar uzayıp kısalır. C noktası AB ve AD doğrultularında birer tam veya dörtte üç payla belirlenir. Karşı kenarların paralelliği, eş uzunluklar, dik köşegenler ve alan aynı köşelerden hesaplanır.

- A tek başına dikken dikdörtgen sonucu çıkmaz. İki çift karşı kenar da paralelse diğer üç açı da diktir.
- İki çift eş komşu kenarı olan deltoidin köşegenleri dik olabilirken hiçbir karşı kenar çifti paralel olmayabilir. İkinci çizimde tek çift paralelken 6 ve 4,5 cm tabanlar ve 6 cm yükseklik 31,5 cm² verir.
- [Dersin kapsayıcı tanımında](../../src/learning/geometryQuadrilaterals032.ts) kare hem eşkenar dörtgen hem dikdörtgendir. Yamuk ve deltoid ailelerine de girer. Dört kenarı 6 cm olan şekil 60° ile 90° arasında 24 cm çevreyi korur. Alan 18√3 cm²’den 36 cm²’ye çıkar.

[Birim testi](../../tests/jointed-frame.test.ts) dört kilidin 16 birleşimiyle sürgünün 13 konumunu, dışbükeyliği ve ölçümleri karşılaştırır. [Tarayıcı testi](../../tests/e2e/jointed-frame.spec.ts) 320 px genişlikte üç ders ve üç kağıdı açar. Düğmelerin basılı durumunu, çizimdeki mafsallardan elde edilen alanı, ok sayısını, çevrimdışı açılışı, öğrenme kaydını ve XP’yi denetler. Zamanlayıcı veya kendiliğinden hareket yoktur. Yayın sonucu ayrıca izlenir.
