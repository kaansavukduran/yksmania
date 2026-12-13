# TYT-MAT-19 · Ortak iş ve vana ayarları

| Mevcut bölüm | Ders | Kopya Kağıdı |
|---|---|---|
| İşi ortak birimlere bölerek kesri görünür yap | [İşçi problemleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=isci-problemleri) | [detail-217](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-217) |
| Sıfır ve negatif hız sonuçtur | [İşçi ve havuz problemleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=havuz-problemleri) | [detail-218](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-218) |

[TTKB 2026 YKS, fiziksel ve basılı s. 128](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) 9.3.5.2 (b) işçi problemlerini içerir. Aynı maddede havuz problemleri dışarıda tutulur. Depo, işaretli hızların etkisini anlamaya dönük ek alıştırmadır.

[012](../../src/learning/forge012Math.ts) dersindeki 12 ve 18 saatlik süreleri, [024](../../src/learning/workerProblemsSource024Revision.ts) ortak birim ilkesini ve [025](../../src/learning/poolProblemsSource025Revision.ts) su bittiğinde çıkışın sınırlanması koşulunu kullandık. Düz ve taralı boya ile üç vana, bu çalışma için çizildi. [Önceki atölyede](../../src/learning/Forge012MathLab.tsx) evre değişimi ve debi seçimi korunur. Yeni denemelerde tek koşulu değiştirip aynı anda ölçülen alanı veya suyu karşılaştırabilirsin. Her seçim başlangıçtan itibaren geçerlidir.

## İki karşılaştırma

- 9 × 4 duvarın bir karesi 1 m². A soldan saatte 3, B sağdan 2 m² boyar. Bir saat sonunda 5 m², 7 saat 12 dakika sonunda 21,6 + 14,4 = 36 m² boyanır. İleri aldığında boyacılar buluştukları yerde durur. İki kişi de dinlenirse bitiş anı yoktur.
- Başlangıçta 60 L su var. Sabit kesitli depo 120 L alır. Üç vana açıkken net hız 6 + 4 − 6 = 4 L/dk ve dolma süresi 15 dk. B kapanırsa seviye sabit kalır. B açık, A kapalı, C açıkken hız 4 − 6 = −2 L/dk. Depo 30 dakikada boşalır. 36 dakika sonunda toplam çıkış 30 × 6 + 6 × 4 = 204 L olur. Bu anda 60 + 36 × 4 − 204 = 0 L kalır.

## Kontroller

[Hesaplar](../../src/learning/valveBench.ts) mevcut workerStages ve poolFlow işlevlerini kullanır. [Çizim](../../src/learning/ValveBenchFigure.tsx) elle ilerler, otomatik hareket ve puan yazımı içermez. Her kağıtta iki sabit örnek vardır.

[Birim testi](../../tests/valve-bench.test.ts) dört ekipte 364 zaman noktasını ve sekiz vana ayarında 296 ölçümü bağımsız karşılaştırır. [Tarayıcı testi](../../tests/e2e/valve-bench.spec.ts) 320 px, azaltılmış hareket, klavye, gerçek çubuk genişliği ve su yüksekliği, çevrimdışı yeniden açılış, öğrenme verisi ve XP eşitliğini denetler. Yayın sonuçları ayrı izlenir.
