# TYT-BIO-02 · Işık süresini hangi gruplarla karşılaştıralım?

[Bilimsel yöntem](https://kaansavukduran.github.io/yksmania/#/lesson?id=bilimsel-yontem) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-2)

## Dayanak ve kapsam

[TTKB 2026 YKS](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=209) fiziksel ve basılı s. 209, 9.2.1.3 (a) metni ve görseli incelendi. Bilimsel yöntemin örnekle açıklanması hücre zarından madde geçişi bağlamında geçiyor. Burada başka bir örnek üzerinden yalnızca kontrol ve değişken ayırt etme becerisi işleniyor. Zar geçişi, laboratuvar ve deney kazanımlarının tamamlandığı ileri sürülmüyor.

[NIST/SEMATECH, 5.3.3.2](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) bölümünde sonucu etkileyebilecek başka bir etkenin her düzeyi içinde hedef etkeni karşılaştırma ilkesi denetlendi. Burada aynı su miktarındaki iki grup eşleştiriliyor. Rastgele atama ya da istatistiksel anlamlılık varsayılmıyor. Sayılar [mevcut dersin temsili verilerinden](../../src/learning/forge026BiologyA.ts#L156) alınır. Gerçek bir deney sonucu veya uygulama yönergesi sunulmaz.

## Karşılaştırma

Eski laboratuvar sekiz gruptan seçilen bir çiftin ortalamasını inceler. Yeni çizim A, B, C ve D gruplarındaki 12 gözlemi aynı anda, her santimetre için 5 çizim birimiyle gösterir. Noktalar boy artışını, kesikli çizgi grup ortalamasını verir. Öğrenci 4 saatlik kontrol ile 8 saatlik deney grubunu seçer. Ok, fark ve gerekçe aynı çiftle değişir. Yanıt bir sonraki çifte taşınmaz.

| Kontrol ve deney | Hesap | İzin verilen yorum |
| --- | --- | --- |
| A ve D | 11 − 4 = 7 cm | İki koşul değişti. En büyük fark tek etkene bağlanamaz. |
| C ve B | 6 − 7 = −1 cm | Su miktarı da değişti. Eksi değer bitkilerin kısaldığını göstermez. |
| A ve B | 6 − 4 = 2 cm | 20 mL satırında 8 saatlik grubun ortalama uzaması daha fazla. |
| C ve D | 11 − 7 = 4 cm | 40 mL satırında fark daha büyük. Bu sayılar başka türlere genellenmez. |

Kopya Kağıdı iki yatay eşlemeyi birlikte gösterir. Ek örnek C ile B karşılaştırmasındaki ters işareti açıklar. `tests/light-pairs.test.ts` dört çifti, iki kararın geri bildirimini ve gerçek çizim koordinatlarını denetler. `tests/e2e/light-pairs.spec.ts` 320 px genişlikte klavye ve tıklama, çevrimdışı ders ve kağıt, yeniden yükleme, öğrenme ve XP korumasını sınar. Zamanlayıcı ve hareketli geçiş yoktur.
