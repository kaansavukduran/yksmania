# Ürün kararları

| Karar | Gerekçe ve uygulama |
| --- | --- |
| Arayüz Türkçe. | Kullanıcının açık kararı. Eski tercihler ve yedekler okunurken Türkçe arayüz seçilir, diğer alanlar korunur. |
| Yeni/hedefsiz profilde kişisel hedef ve sabit teori planı bitişi 28 Şubat 2027. | Sonradan açıkça kaydedilen hedefler, 18 Haziran 2027 dahil, korunur. Bunlar kişisel tarihlerdir. |
| Kopya Kağıdı, Konu Anlatımı ile Sorular arasında ayrı bölüm. | Kullanıcının gezinme kararı. Anlatım içinde tekrar gösterilmez. Sorular'ı Sınavlar izler. Yerleşik TYT, sayısal AYT ve ders denemelerinde gerçek soru sayısı ve orantılı süre gösterilir. Tam resmî dağılım etiketi için eksiksiz banka gerekir. |
| 21 Kasım 2026 · Zamanlayıcılar isteğe bağlı. | Ayarlar'dan kapanabilirler. Resmî süre dolsa da deneme öğrenci bitirince kapanır. |
| Aion referansa sadık piksel sanatı. | Önceki yalnız çizgi film yönü yerini kare kare piksel tepkilerine bıraktı. [Sanat rehberi](../docs/ART_BIBLE.md) |
| 5 Aralık 2026 · XP yalnız en az yarısı doğru oturuma. | Eski kural: her öğrenme oturumu ders başına 25, her tekrar 10 XP veriyordu; hepsi yanlış oturum da kazanıyordu. Yeni: cevapların en az yarısı doğruysa (5/10 kazanır, 4/10 ve cevapsız oturum kazanmaz) aynı 25/10. Tekrar başına bir kez, ilk ya da onarım denemesiyle. XP saklanmaz, toplamlar yeniden hesaplanır. Yardımlı doğru da doğru sayılır; yardımsız doğruya bağlama kararı açık kalır. Karar: sahibin vekili (F4). [Kural](../src/domain/scheduler.ts) |
| 5 Aralık 2026 · Tekrar sonuca bağlı. | Eski kural: 0/10 tekrar da tamamlanmış sayılıyordu. Yeni: aşama, yardımsız doğru oranı en az %70 olunca mühürlenir. Altında kalırsa ertesi gün kaçırılan sorular ve ikizlerinden oluşan kısa onarım açılır. Sabit 3/7/21 takvimi ve özgün tarihler değişmez; durum kayıtlı oturumlardan türetilir, eski kayıtlar göçsüz okunur. Gerekçe: tekrar, hatırlamayı ölçmeli. (F4) [Tekrar](../src/domain/learningReviews.ts) |
| 5 Aralık 2026 · Plan kapasiteye bağlı. | Eski plan kalan konuyu kalan güne eşit bölüyordu. Yeni API günlük dakikayı, konu süresini ve tekrar yükünü sayar, yetişmiyorsa gereken dakikayı ya da ulaşılabilir tarihi söyler, kaçırılan günü katlamaz. Eski `studyPlan` aynen kalır. (F4) [Kapasite](../src/domain/planCapacity.ts) |

Yeni kararın tarihini, nedenini, değiştirilen seçeneği ve kaynak commit'i ekle.
