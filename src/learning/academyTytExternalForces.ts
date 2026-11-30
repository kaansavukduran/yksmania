import type { AcademyEpisode } from "./academyEpisodes";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const cave: FigureDef = {
  caption: "X ve Y iki ayrı mineral birikimidir. Şema büyümenin başladığı yüzeyleri gösterir.",
  alt: "X mağara tavanından aşağı uzanıyor. Y, mağara zemininden yukarı uzanıyor.",
  maxHeight: 290,
  draw: () => ({ els: [
    seg(v(0, 4), v(8, 4), { tone: "ink", bold: true }),
    seg(v(0, 0), v(8, 0), { tone: "ink", bold: true }),
    poly([v(1.7, 4), v(2.8, 4), v(2.3, 2.4)], { tone: "a", fill: "a" }),
    poly([v(5.5, 0), v(6.7, 0), v(6, 1.75)], { tone: "b", fill: "b" }),
    txt(v(2.3, 2.4), "X", "s", { bold: true }),
    txt(v(6, 1.75), "Y", "n", { bold: true }),
    txt(v(0.1, 4), "Tavan", "ne"),
    txt(v(0.1, 0), "Taban", "se"),
  ] }),
};

const coast: FigureDef = {
  caption: "Üstten görünümde Tortu etiketi, suyun biriktirdiği dar şeridi gösterir.",
  alt: "Soldaki ana kara ile sağdaki küçük ada arasındaki dar tortu şeridinin iki ucu da karaya ulaşır.",
  maxHeight: 285,
  draw: () => ({ els: [
    poly([v(0, 0), v(3, 0), v(2.6, 1.4), v(2.7, 2.7), v(2.2, 4.1), v(0, 4.1)], { tone: "a", fill: "a" }),
    poly([v(6.7, 1.3), v(8, 1.1), v(8.7, 2), v(8.1, 3.2), v(6.8, 3.15), v(6.2, 2.4)], { tone: "a", fill: "a" }),
    poly([v(2.55, 1.9), v(6.4, 2), v(6.35, 2.45), v(2.62, 2.4)], { tone: "warn", fill: "warn" }),
    txt(v(1.25, 2.3), "Ana kara", "c"),
    txt(v(7.5, 2.3), "Ada", "c"),
    txt(v(4.5, 2.5), "Tortu", "n"),
  ] }),
};

export const academyTytExternalForces = [
  {
    id: "menderes-firininin-iki-kiyisi",
    lessonId: "dis-kuvvetler-akarsular",
    title: "Menderes Fırınının İki Kıyısı",
    place: "İklim Takımadası akarsu kıvrımı",
    hook: "Aynı kıvrımda aşınmanın ve birikmenin yoğunlaştığı kıyıları ayır.",
    scene: [
      { speaker: "Nehirci", text: "Su aynı nehrin suyu. Çökeltiyi iki kıyıya eşit dağıttım." },
      { speaker: "Aion", text: "İç ve dış kıyıdaki akışa ayrı bak. Su, götürdüğünü bazı yerlerde bırakır." },
    ],
    method: "Menderesli bir akarsuda dış kıyıdaki akışın daha güçlü olduğu kesim aşınmaya, iç kıyının düşük hızlı kesimi birikmeye elverişlidir. Bir kıvrım şekli tek başına her anda aynı hız değerini vermez.",
    activity: { figureTitle: "Menderesin iki kıyısı iki işi yapar", instructions: "Bir kıyıyı seç. Hız, aşınma ve birikimin nerede gösterildiğini birlikte takip et." },
    example: { question: "Kıvrımın iç kıyısında kum seti gelişiyorsa suyun taşıdığı kumla ilişkisi nedir?", steps: ["Kum seti o noktada tortu biriktiğini gösterir.", "Birikim, akışın taşıdığı malzemenin bir bölümünü bırakmasıyla oluşur."] },
    challenge: {
      title: "İkinci Kıvrım Gözlemi",
      question: "Bir akarsu kıvrımının dış kıyısında yüksek ve aşınmış bir kenar var. İç kıyıdaki sığ kesimde yeni kum birikmiş. Hangi açıklama gözlemlerle uyuşur?",
      answers: [
        { label: "Dış kıyıda aşınma, iç kıyıda birikme baskın.", correct: true, feedback: "Dış kenarın gerilemesi aşınmayı, içteki yeni kum ise birikimi gösterir." },
        { label: "İki kıyıda da yalnız birikme var.", feedback: "Yeni kum iç kıyıda. Dış kıyıda yüzeyden malzeme kaybı var." },
        { label: "İç kıyı aşınır, dış kıyıda birikir.", feedback: "Yorum gözlemdeki iki kıyının rolünü ters çeviriyor." },
      ],
    },
    ending: "Nehirci iki kıyıya aynı etiketi yapıştırmak yerine ayrı fiş çıkardı.",
  },
  {
    id: "magara-avizesinin-taban-ikizi",
    lessonId: "karstik-sekiller",
    title: "Mağara Avizesinin Taban İkizi",
    place: "İklim Takımadası karst mağarası",
    hook: "Damlaların bıraktığı minerali büyümenin başladığı yere bakarak adlandır.",
    scene: [
      { speaker: "Mağaracı", text: "Zemindeki avize de tavandan büyüyor. Ters koymuşlar!" },
      { speaker: "Aion", text: "Damlanın yolunu çiz. Tavanda ve tabanda mineralin nerede biriktiğine ayrı bak." },
    ],
    method: "Çözünmüş karbonat taşıyan su mağarada damlarken uygun koşullarda kalsiyum karbonat bırakabilir. Tavandan aşağı büyüyen birikim sarkıt, tabandan yukarı büyüyen dikittir. Zamanla birleşip sütun oluşturabilirler.",
    activity: { figureTitle: "Sarkıt tavandan, dikit tabandan", instructions: "Damlanın başlangıcını, yere ulaştığı alanı ve büyüme yönünü karşılaştır." },
    example: { question: "Tavan ve tabanda karşılıklı iki birikim birleştiğinde hangi şekil oluşabilir?", steps: ["Sarkıt aşağıya ve dikit yukarıya doğru büyür.", "Birleşim tavanla tabanı bağlayan sütun oluşturabilir."] },
    challenge: {
      title: "İkinci Damlama Kaydı",
      question: "Kesitte X tavandan aşağı doğru, Y zeminden yukarı doğru uzanan iki karbonat birikimidir. Bu şekiller sırasıyla nasıl adlandırılır?",
      figure: cave,
      answers: [
        { label: "Dikit ve sarkıt", feedback: "Tavandan uzayan şekil sarkıttır. Zemindeki birikim dikit olur." },
        { label: "Sarkıt ve dikit", correct: true, feedback: "X’in başlangıcı tavan, Y’nin başlangıcı tabandır." },
        { label: "İki dolin", feedback: "Dolin yüzeydeki karstik çukurluktur. Burada mağara içi birikimler var." },
      ],
    },
    ending: "Mağaracı avizeyi yerine bıraktı ve tabandaki ikizi kendi adıyla çağırdı.",
  },
  {
    id: "moren-kuryesinin-kayip-tasiyicisi",
    lessonId: "ruzgar-ve-buzul",
    title: "Moren Kuryesinin Kayıp Taşıyıcısı",
    place: "İklim Takımadası buzul çıkışı",
    hook: "Tortunun bırakıldığı ortamı ve taşınırken seçilip seçilmediğini karşılaştır.",
    scene: [
      { speaker: "Kurye", text: "İki tortu paketi de buzulun yakınında. Teslimat yolu aynı olmalı." },
      { speaker: "Aion", text: "Biri buzla, biri erime suyuyla gelebilir. Katmanla ve tanecik boyuyla kanıt ara." },
    ],
    method: "Buzul malzemeyi doğrudan bırakırsa karışık boylarda ve çoğunlukla zayıf boylanmış tortu görülür. Erime suyu taşıdığı malzemeyi akış gücüne göre daha belirgin ayırabilir. Sander, buzul önünde erime sularının biriktirdiği yayılı bir ovadır.",
    activity: { figureTitle: "Moren ile sanderin taşıyıcısı farklı", instructions: "Buz ve erime suyu yollarını sırayla seç. Her birinin bıraktığı tortunun düzenini oku." },
    example: { question: "Bir buzul önünde akışın getirdiği kum ve çakıl tabakalı bir ovaya yayılıyor. Hangi süreç daha olası?", steps: ["Tabakalar ve yayılım akan suyu destekler.", "Buzul erime sularının biriktirdiği sander örneğidir."] },
    challenge: {
      title: "İkinci Tortu Paketi",
      question: "Bir tortu yığını buzulun kenarında oluşuyor. Gözlemci malzemenin buzdan doğrudan kaldığını ve taneciklerin karışık boyda olduğunu kaydediyor. Hangi etiket uygundur?",
      answers: [
        { label: "Rüzgârın biriktirdiği lös", feedback: "Lös ince taneciklerin rüzgârla birikmesiyle ilgilidir. Verilen taşıyıcı buz." },
        { label: "Sander", feedback: "Sander oluşumunda tortuyu erime suyu taşır. Burada tortu doğrudan buzdan kalmış." },
        { label: "Moren", correct: true, feedback: "Tortunun doğrudan buzuldan kalması moreni destekler." },
      ],
    },
    ending: "Kurye irsaliyeye tortunun büyüklüğünden önce taşıyıcısını yazdı.",
  },
  {
    id: "kiyi-baginin-iki-ucu",
    lessonId: "dalga-akinti-kiyi-tipleri",
    title: "Kıyı Bağının İki Ucu",
    place: "İklim Takımadası kıyı atölyesi",
    hook: "Kum birikimini kıyıya, adaya ve su alanına yaptığı bağlantıyla tanı.",
    scene: [
      { speaker: "Kıyıcı", text: "Kum şeridi gördüm. Hepsine aynı adı yazayım da biletler bitsin." },
      { speaker: "Aion", text: "Kumun iki ucunu izle. Şerit ada ile karayı mı, iki kıyı parçasını mı bağlıyor?" },
    ],
    method: "Dalga ve kıyı akıntıları tortuyu bir yerden alıp başka bir yerde biriktirebilir. Kıyıya bağlı uzun dar birikim kıyı oku olabilir. Birikim adayı karaya bağladığında oluşan şekil tombolo olarak adlandırılır.",
    activity: { figureTitle: "Biriken tortunun bağlandığı yer", instructions: "Birikim çizgilerinin uçlarını incele. Hangi şekilde bir ada karaya bağlanıyor?" },
    example: { question: "Bir kum dili üzerinde ilerleyince eskiden ayrı duran bir adaya varılıyor. Hangi ayrıntı belirleyici?", steps: ["Kum şeridi iki kara parçası arasında bağlantı kurmuş.", "Ada ile anakarayı bağlayan birikim tombolo örneğidir."] },
    challenge: {
      title: "İkinci Kum Şeridi",
      question: "Kıyı şemasında bir tortu şeridi, kıyıya yakın bir adayı anakaraya bağlıyor. Bu şeridin adı hangisidir?",
      figure: coast,
      answers: [
        { label: "Falez", feedback: "Falez dalga aşındırmasıyla ilişkili dik kıyıdır. Soruda birikim şeridi veriliyor." },
        { label: "Fiyort", feedback: "Fiyort buzulla şekillenmiş vadinin deniz altında kaldığı kıyı biçimidir." },
        { label: "Tombolo", correct: true, feedback: "Ölçüt, tortunun ada ile ana kara arasına bağ kurmasıdır." },
      ],
    },
    ending: "Kıyıcı kumun iki ucuna birer işaret koydu ve yeni adı o bağlantıdan çıkardı.",
  },
  {
    id: "peri-bacasinin-dayanikli-sapkasi",
    lessonId: "turkiye-dis-kuvvetler",
    title: "Peri Bacasının Dayanıklı Şapkası",
    place: "İklim Takımadası tüf vadisi",
    hook: "Farklı dirençteki kayaçların neden aynı hızla aşınmadığını açıkla.",
    scene: [
      { speaker: "Şapkacı", text: "Bütün yamaç aynı hızda aşındı. Bu sütun sırf şapkasını sevdiği için kaldı." },
      { speaker: "Aion", text: "Üstte ve çevrede hangi kayaç korunuyor? Aşınma hızını malzemeyle bağla." },
    ],
    method: "Kapadokya’da su ve diğer dış süreçler görece kolay aşınan tüfleri biçimlendirir. Üstte daha dirençli kaya parçası varsa altındaki bölümü kısmen koruyabilir. Çevre daha hızlı aşınırken bir sütun göreli olarak yüksekte kalabilir.",
    activity: { figureTitle: "Kapadokya’da kayaç ile şekli ayır", instructions: "Şapkalı ve şapkasız kesitleri karşılaştır. Üstteki dirençli bölümün koruduğu alanı göster." },
    example: { question: "Yandaki tüf azalırken şapkanın altındaki bölüm daha yavaş değişiyor. İki yerde aynı hız beklenir mi?", steps: ["Geometrinin bir bölümünü daha dayanıklı parça korur.", "Çevre ve şapkanın altındaki aşınma farklı hızlarda gerçekleşebilir."] },
    challenge: {
      title: "İkinci Vadinin Şapkası",
      question: "A ve B noktalarında aynı tüf var. A’nın üzeri görece dayanıklı kaya ile örtülü, B açıkta. Aynı yağış ve eğim koşullarında hangi sonuç beklenebilir?",
      answers: [
        { label: "A’daki tüf kısmen korunur, B daha hızlı aşınabilir.", correct: true, feedback: "Koruyucu dirençli örtü, A’daki tüfün doğrudan aşınmasını azaltabilir." },
        { label: "A örtü olduğu için zorunlu olarak daha hızlı aşınır.", feedback: "Soruda örtünün görece dayanıklı olduğu belirtiliyor. Verilen koşul korumayı destekler." },
        { label: "Tüf aynı olduğu için iki hız mutlaka eşittir.", feedback: "Ana malzeme eşit ama üzerindeki koruma koşulu farklıdır." },
      ],
    },
    ending: "Şapkacı tüf ve şapka için iki ayrı kaya etiketi bastı.",
  },
  {
    id: "platonun-kesik-kenarli-tabagi",
    lessonId: "turkiye-yer-sekilleri",
    title: "Platonun Kesik Kenarlı Tabağı",
    place: "İklim Takımadası yükseklik dolabı",
    hook: "Bir alanı yalnız yüksekliğine göre sınıflandırma, yüzey ve vadilerle karar ver.",
    scene: [
      { speaker: "Tabakçı", text: "Yüksek her yeri dağ, düz her yeri ova yaptım. Dolap tertemiz." },
      { speaker: "Aion", text: "Yüksek, geniş yüzeyin içinden derin vadiler geçiyorsa dolaba üçüncü bir etiket lazım." },
    ],
    method: "Plato, çevresine göre yükseltisi belirgin geniş bir yüzey olabilir ve akarsularla yarılmıştır. Ova görece düz bir alandır. Bir yerin şekli için tek bir yükselti sayısı yerine çevresine ve yüzey ilişkilerine bakılır.",
    activity: { figureTitle: "Plato yalnız yüksek düz tabla değildir", instructions: "Kesitte geniş yüzeyi ve onu yaran vadileri işaretle. Ova ve plato ile kıyasla." },
    example: { question: "Geniş bir yüksek yüzeyde akarsu derin bir vadi açmış. Yüzeyi sınıflandırırken hangi iki kanıt birleştirilir?", steps: ["Geniş yüzey çevresine göre yüksekte.", "Akarsu yüzeyi derin biçimde yarmış. Birlikte plato yorumunu destekler."] },
    challenge: {
      title: "İkinci Yükseklik Kartı",
      question: "Bir arazide çevresinden yüksek geniş bir yüzeyin içini derin akarsu vadileri yarıyor. Hangi ad bu gözleme en uygun?",
      answers: [
        { label: "Delta ovası", feedback: "Delta için akarsu ağzında tortu birikimi beklenir. Verilen yüksek yüzey ve yarılma farklıdır." },
        { label: "Plato", correct: true, feedback: "Yüksek geniş yüzey ve derin vadiler birlikte platoyu destekler." },
        { label: "Kıyı oku", feedback: "Kıyı oku kıyıdaki birikim şerididir. Soruda kıyı veya tortu birikimi verilmemiş." },
      ],
    },
    ending: "Tabakçı hem yüzeyi hem vadiyi etikete sığdırdı.",
  },
] satisfies AcademyEpisode[];
