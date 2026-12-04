export const lymphReturnTitle = "Üç bölgeden kalbe dönen lenf yolları";

const finalNodes = ["Üst ana toplardamar", "Sağ kulakçık"] as const;
export const lymphReturnPaths = [
  {
    label: "Bacak ve bağırsak",
    nodes: [
      "Bacak ve bağırsak",
      "Lenf damarları",
      "Peke sarnıcı",
      "Göğüs kanalı",
      "Sol venöz köşe",
      ...finalNodes,
    ],
    summary:
      "Alt gövdeden ve bağırsaktan gelen lenf, klasik çizimde Peke sarnıcından göğüs kanalına geçer. Sol venöz köşede kana karışır.",
  },
  {
    label: "Sol üst bölge",
    nodes: [
      "Sol baş, göğüs ve kol",
      "Lenf damarları",
      "Göğüs kanalı",
      "Sol venöz köşe",
      ...finalNodes,
    ],
    summary:
      "Sol üst bölgeden gelen lenf göğüs kanalına katılabilir. Peke sarnıcı bu üst bölge yolunda yer almaz.",
  },
  {
    label: "Sağ üst bölge",
    nodes: [
      "Sağ baş, göğüs ve kol",
      "Lenf damarları",
      "Sağ lenf kanalı",
      "Sağ venöz köşe",
      ...finalNodes,
    ],
    summary:
      "Sağ üst bölgeden gelen lenf, sağ venöz köşede kana döner. Sağ bacak bu gruba dahil olmaz.",
  },
] as const;

export const lymphReturnSupplements = [
  {
    title: lymphReturnTitle,
    figureTitle: lymphReturnTitle,
    appendSection: true as const,
    paragraphs: [
      "Lenf damarları sıvıyı baş ve gövdenin iki yanında farklı kanallara toplar. Sağ üst bölgeden gelen lenf sağ lenf kanalına katılır. İki bacak, alt gövde ve çoğu sol üst bölge göğüs kanalı sistemine dökülür.",
      "Klasik şemada alt gövdeden ve bağırsaktan gelen lenf, göğüs kanalından önce Peke sarnıcında toplanır. Peke sarnıcı bir damar genişlemesidir ve anatomisi kişiye göre değişebilir. Lenf, iç boyun ve köprücük altı toplardamarlarının birleştiği yerde kana karışır. Bu birleşim brakiyosefalik veni oluşturur. Sağ ve sol brakiyosefalik venler üst ana toplardamara, o da kalbin sağ kulakçığına açılır.",
    ],
    summary:
      "Sağ üst bölge sağ venöz köşeye, geri kalan geniş alan sol venöz köşeye bağlanır. İki yoldan gelen sıvı üst ana toplardamara ve sağ kulakçığa ulaşır.",
  },
];
