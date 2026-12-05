import type { GuideSection, WorkedExample } from "./guides/types";

export const prismPeriscopeTitle = "Periskopta ışığı iki kez çevir";
export const prismPeriscopeSolutionTitle = "Periskoptaki iki dönüşün sonucu";

export const prismPeriscopeSection: GuideSection = {
  title: prismPeriscopeTitle,
  figureTitle: prismPeriscopeTitle,
  paragraphs: [
    "Duvar göz hizanı kapatır. Periskobun üst açıklığı duvarın üstünden gelen ışığı alır. Üstteki dik ikizkenar prizma ışığı tüp boyunca aşağı çevirir. Alttaki prizma ışığı göze yöneltir.",
    "Işın her prizmanın giriş yüzüne dik gelir. Camın içindeki çapraz yüze 45° ile ulaşır. Kırılma indisi 1,50 olan bu camın havaya bakan yüzeyinde sınır açısı yaklaşık 41,8°. Bu yüzden her çapraz yüzde bir tam yansıma olur.",
    "Işını üst açıklık içinde kaydır. Temas yerleri değişse de her dönüş dik kalır. Üstte sağa giden ışık ilk prizmadan aşağı, ikinci prizmadan tekrar sağa çıkar.",
  ],
};

export const prismPeriscopeExample: WorkedExample = {
  title: "Duvarın arkasından göze ulaşan ışık",
  prompt: "İki prizmalı periskopta ilk ışın üst açıklıktan sağa doğru giriyor. Üst prizma ışını aşağıya, alt prizma da göz merceğine yöneltiyor. Çıkan ışının yönü girişe göre nasıl değişir ve kaç tam yansıma olur?",
  strategy: "İki prizmayı ayrı izle. Girişteki yönü dik dönüşlerden sonraki son yönle karşılaştır.",
  steps: [
    { label: "Üst prizma", expression: "Sağa → aşağı", explanation: "Üstteki çapraz yüz ilk tam yansımayı yapar." },
    { label: "Alt prizma", expression: "Aşağı → sağa", explanation: "İkinci tam yansımada ışın gözün bulunduğu yöne döner.", figureTitle: prismPeriscopeSolutionTitle },
  ],
  answer: "İki tam yansıma vardır. Çıkış ışını girişe paraleldir ve onunla aynı yöndedir.",
  check: "Giriş ve çıkış okları ikisi de sağa bakar. İki ok farklı yüksekliktedir.",
  pitfall: "İki yansımanın her düzenekte ışığı geri döndüreceğini varsaymak. Burada yansıtan iki çapraz yüz birbirine paraleldir.",
};
