# TYT-KIM-07 · Katı, sıvı, gaz ve plazma

**Öğrenci görevi** `#/lesson?id=maddenin-halleri` içinde **Aynı sıcaklıkta ne değişti?** bölümünde önce hareketi ilerlet. Kesikli çember işaretli molekülün önceki konumunu gösterir. İki kez ısı ver. Ardından su ve buhar görünümünde ısı çek. Bir hareket adımında sıcaklık ve faz payları korunurken enerji aktarımında neyin değiştiğini karşılaştır.

| 1 atm’de saf su | İlk görünüm | Son görünüm | Termometre |
| --- | --- | --- | --- |
| Isı alır | 9 buz, 3 sıvı | 3 buz, 9 sıvı | 0 °C |
| Isı verir | 6 sıvı, 6 gaz | 9 sıvı, 3 gaz | 100 °C |

**Model** [011 laboratuvarı](../../src/learning/Forge011ChemistryLab.tsx#L909) ve [012 laboratuvarı](../../src/learning/Forge012ChemistryLab.tsx#L596) ile aynı [saf su modeli](../../src/learning/forge011Chemistry.ts#L331) kullanılır. 1 g suyun kayıpsız ısıtma eğrisindeki 12 durak eşit enerji aralıkları değildir. 12 noktanın dağılımı faz paylarını gösterir. Bir gram suyun gerçek molekül sayısı çizimdeki işaret sayısından çok daha büyüktür. Kareler temsili hareketi gösterir. Kap ölçeği, süre ve hız ölçülmez.

**Plazma** [Mevcut argon örneğindeki](../../src/learning/mebiPhysicalStates.ts) 12 çekirdek ve 4 serbest elektron korunur. Ayrı görünümde elektrik alanını ters çevir. Tek yüklü iyon ve elektronlara etkiyen elektriksel kuvvetler zıt yönlere döner. Nötr atomlarda bu ok gösterilmez. Toplam yük sıfırdır. [ABD Enerji Bakanlığı, DOE Explains… Plasma](https://www.energy.gov/science/doe-explainsplasma) serbest elektronları, pozitif iyonları ve kısmi iyonlaşmayı açıklar.

**Ders ve Kopya Kağıdı** `#/cheatsheets?topic=detail-161` aynı sıcaklıktaki iki erime karesiyle argondaki yükleri gösterir. Eklenen örnek erimeyi, bağımsız soru başka bir saf sıvının kaynamasını ele alır. Ayrı konular olan viskozite, buhar basıncı, nem ve gaz nicelikleri kendi derslerinde korunur.

**Kapsam** [TTKB 2026 YKS, Kimya, s. 187–188](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=188) 9.4.1.1(a), 9.4.4.3 ve 9.4.5.1 ile uyumlu nitel karşılaştırma. Gizli ısı hesabı ve plazmanın sıcaklığa göre sınıflandırılması sorulmaz. 13 Aralık 2026’da incelenen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Model testi](../../tests/phase-trace.test.ts) durakları, 144 hareket karesini ve elektrik alanını, [tarayıcı testi](../../tests/e2e/phase-trace.spec.ts) 320 pikselde klavye, seçim değişimi, çevrimdışı açılış ve XP korunmasını sınar.
