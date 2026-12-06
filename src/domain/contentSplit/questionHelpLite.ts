import type * as Real from "../../learning/questionHelp";

/*
 * F7b · Uygulama derlemesinde `src/learning/questionHelp.ts` yerine geçen
 * vekil. Çözüm rehberliği verisi büyük olduğu için tam içerikle birlikte
 * gelir; o ana dek bu işlevler çağrılmaz (çağıran ekranlar tam içeriği
 * bekler). Erken çağrı açık bir hatayla durur, sessizce boş yardım üretmez.
 */
let real: typeof Real | undefined;
const loaded = () => {
  if (!real) throw Error("CONTENT_NOT_READY");
  return real;
};

export function bindQuestionHelp(module: typeof Real) {
  real = module;
}

export const previousHelpPanelCount: typeof Real.previousHelpPanelCount = (...args) =>
  loaded().previousHelpPanelCount(...args);
export const resolvedGuidance: typeof Real.resolvedGuidance = (...args) => loaded().resolvedGuidance(...args);
export const helpPanels: typeof Real.helpPanels = (...args) => loaded().helpPanels(...args);
export const givenAndAsked: typeof Real.givenAndAsked = (...args) => loaded().givenAndAsked(...args);
