# Absürd Akademi

ÖSYM Mania tek öğrenci kaydını kullanır. Hikâye bölümleri Bugün, Konu Anlatımı, Kopya Kağıtları, Sınavlar ve videolarla birlikte açılır. Hikâye, öğrenci için isteğe bağlıdır. Aion hareketi mevcut tercih ve sistemin azaltılmış hareket ayarına uyar.

## Yapı ve kayıt

İlk üç bölüm özgün uyarlama. BİYO-KAOS `fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1` bölüm 05 ve Absürd Akademi `03a3bffe6914eb650af1a8b9c175aa5b3b108f7d` TYT Biyoloji 05, Türkçe 08 ve Temel İnşa 01 yaratıcı referanslardır. Bölüm haritasında aynı depodaki `public/art/hero_cover.webp` yerel olarak paketlenir. Pilotlar bütün kaynak bölümlerini kapsamaz. Osmoz ve polinom grafikleri klasik dersle aynı modelden üretilir. [BİYO-KAOS](https://github.com/kaansavukduran/biyoloji/tree/fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1) · [Absürd Akademi](https://github.com/kaansavukduran/yksmaniaabsurd/tree/03a3bffe6914eb650af1a8b9c175aa5b3b108f7d)

- `academy:<bölüm>` kayıtları IndexedDB içindeki mevcut `explorations` alanındadır. Bölüm geçişi kalıcı yazım onayıyla görünür. Hikâyeyi yeniden oynatma eski tamamlanmayı korur. Soru denemeleri öğretim amaçlıdır. Ustalık için klasik bağımsız alıştırma kullanılır.
- Eski Absürd Akademi v1 dışa aktarımı önizlenip onaylanır. Tanınan 114 bölüm kimliğinden geçerli tarihler `academy-legacy:<bölüm>` olarak eklenebilir. Eski ve yeni bölüm ilerlemesi ayrı tutulur. Kaydedilmiş arşiv girdileri tekrar içe almada korunur. Klasik notlar, ayarlar, puanlar, sınavlar ve tekrarlar aynı kalır.
- `tests/e2e/academy.spec.ts` normal rota, etkileşimli figürler, metin kanıtı, klavye, 320 px ve büyük yazı, çevrimdışı kayıt ve yedek arşivlemeyi kapsar. Pages kabulü ayrıca 369 bölümün üretim yolunda çevrimdışı açılıp bitmesini sınar.
- Klasik katalogda 313 TYT ve 197 AYT Sayısal başlık var. Temel İnşa 25 ayrı giriş. Hikâye kapsamına yalnız baştan sona oynanıp denetlenen bölümü yaz. Klasik dersin, prototip başlık eşleşmesinin ve bir PDF'nin tam aktarım kanıtının kendi kayıtları vardır.

## Sıradaki içerik

Temel İnşa ve TYT Matematik, Geometri, Fizik, Kimya, Biyoloji, Türkçe, Tarih ve Coğrafya konu bağları kapsam tablosunda tamamlandı. FEL01–02 ile felsefi soru, argüman, örtük öncül, varlık ve bilgi beş göreve bağlandı. FEL03–04 ile bilim, din, ahlak, siyaset ve sanat felsefesi için beş görev eklendi. FEL05 ile arkhe, tümeller, Rönesans’ta metin dolaşımı ve Hobbes’un toplum modeli dört göreve bağlandı. FEL06 ile Aydınlanma, kuvvetler ayrılığı ve Sartre üç göreve bağlandı. TYT Felsefe 17/17 konu bağına ulaştı. DİN01 ile bilgi kaynakları, İslam’ın şartları, Allah’ın isimleri ve inançla ilgili görüşler dört göreve bağlandı. DİN02 niyet ve ihlas, takva, haşir ve mahşer için üç görev aldı. DİN03 ile adil erişim, gelenek değerlendirmesi, minyatür ve kıyasta ortak neden dört göreve bağlandı. DİN04 ile istişare, peygamberlik görevleri ve eğitim kurumları üç göreve bağlandı. DİN05 ile Endülüs, dinî yorumların eksenleri, Ahilik ve kültürel uygulamalar dört göreve bağlandı. DİN06, dinî metinlerin bölümleme ilişkisi ile Hint ve Çin geleneklerini ayırt eden iki görev aldı. TYT 313/313 konu bağına ulaştı. AYT Matematikte fonksiyon, denklem, karmaşık sayı, eşitsizlik ve parabol beş göreve bağlandı. Trigonometride birim çember, açı formülleri ve iki çözüm ailesi üç göreve bağlandı. Logaritma ve aritmetik dizi toplamı iki göreve bağlandı. Limit, zincir kuralı ve teğet üç göreve bağlandı. İntegral ailesi, hızın işaretli birikimi ve Riemann toplamı üç göreve bağlandı. AYT Matematik 17/17 konu bağına ulaştı. AYT Geometri eğim, sıralı dönme-öteleme, yansıma ve çemberin teğet noktasını dört görevle tamamladı. AYT Fizikte vektör, bağıl hız, nehir, bağlı kütleler ve doğrusal hareket altı göreve bağlandı. Düşüşte direnç, düşey, yatay ve eğik hareket dört göreve bağlandı. Sırada iş, momentum ve denge var. Ardından Din Kültürü ve AYT Sayısal.

Yeni bölüm için kaynak sürümünü, görsel verisini, bağımsız soruyu, öğrenci akışını ve yayın SHA’sını kaydet.

- [Bölüm dizini ve müfredat dayanakları](../docs/ACADEMY_BOLUMLERI.md)
- [Konu kapsamı ve hikâye bağları](../docs/KONU_KAPSAMI.md) `node scripts/export-theory-coverage.mjs` ile koddan üretilir.
