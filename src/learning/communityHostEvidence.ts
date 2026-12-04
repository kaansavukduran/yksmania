export const remoraObservationTitle = "Remoranın köpek balığındaki konumunu bul";
export const hostEffectsTitle = "Konaktaki etkiyi karşılaştır";

export const hostEffectCases = [
  {
    name: "Birlikte taşınma",
    organism: "Remora",
    host: "Köpek balığı",
    location: "Vücut yüzeyi",
    recipient: "Yarar (+)",
    effect: "Net değişim yok (0)",
    detail: "Remora tutunarak taşınabilir ve yiyecek artığı bulabilir. Bu modelde köpek balığının ölçülen büyüme ya da yaşama olasılığı etkilenmiyorsa ilişki +/0 olur.",
  },
  {
    name: "Dış parazit",
    organism: "Kene",
    host: "Memeli hayvan",
    location: "Deri",
    recipient: "Yarar (+)",
    effect: "Zarar (−)",
    detail: "Kene deri yüzeyine tutunup konaktan beslenir. Parazitin yaşadığı yer yüzeyde olduğu için dış parazit örneğidir.",
  },
  {
    name: "İç parazit",
    organism: "Tenya",
    host: "Omurgalı hayvan",
    location: "Bağırsak içi",
    recipient: "Yarar (+)",
    effect: "Zarar (−)",
    detail: "Yetişkin tenya konağın bağırsağında yaşar ve besinleri emer. Yaşadığı yer vücudun içinde olduğu için iç parazit örneğidir.",
  },
] as const;

export const communityHostSupplements = [
  {
    title: remoraObservationTitle,
    figureTitle: remoraObservationTitle,
    appendSection: true as const,
    paragraphs: ["Deniz tabanına yakın köpek balığının üzerinde duran ince balıkları bul. Remoralar başlarındaki tutunma diskiyle daha büyük hayvanlara bağlanabilir. Birlikte hareket etmek remoraya yarar sağlayabilir. Köpek balığının etkilenmediğine karar vermek için tek fotoğraftan daha fazla gözlem gerekir.", "Kabuğuna alg tutunmuş bir su kaplumbağasında da aynı soruyu sor. Alg için taşınma sağlanıyor mu? Kaplumbağanın hareketi, büyümesi ya da yaşaması ölçülebilir biçimde değişiyor mu? Sonuç +/0 ise ilişki kommensalizmdir."],
    summary: "Tutunmayı gözle. Her canlı için etkiyi ayrı değerlendir.",
  },
  {
    title: hostEffectsTitle,
    figureTitle: hostEffectsTitle,
    appendSection: true as const,
    paragraphs: ["Parazit bir kaynaktan yarar sağlarken konak zarar görür. Yaşadığı yere bakarak iç ve dış paraziti ayır. Konak derisinde yaşayan bit ve kene dış, bağırsakta yaşayan yetişkin tenya iç parazit örnekleridir. Parazitin yaşamı konağının kaynaklarına bağlıdır. Konağın her zaman öldüğü ya da hiç zarar görmediği sonucu çıkarılamaz.", "Vektör bir etkeni başka bir konağa taşıyan canlıdır. Dış parazit, iç parazit ve vektör üç farklı rolü anlatır. Örneğin bazı sivrisinekler beslenirken sıtma etkenini taşıyabilir. Vektör sivrisinek, etken ise Plasmodium adlı tek hücreli parazittir."],
    summary: "İki işaret etkiyi, iç ve dış sözcükleri parazitin yerini, vektör ise taşıyıcı rolünü belirtir.",
  },
];
