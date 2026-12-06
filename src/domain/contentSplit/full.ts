import * as content from "../content";
import * as academy from "../../learning/academyEpisodes";
import * as questionHelp from "../../learning/questionHelp";
import { applyFullContent } from "./loader";

/*
 * F7b · Tam içerik. Uygulama derlemesinde buradaki içe aktarmalar hafif
 * modüllere yönlendirilmez. Modül değerlendirilirken hafif nesneler yerinde
 * yükseltilir; ekran modülleri bu modülü ilk içe aktarma olarak alır
 * (scripts/vite-content-split.mjs), böylece hiçbir ekran hafif ders görmez
 * ve ekran kodu tam içerikle aynı anda, paralel indirilir.
 */
export { content, academy, questionHelp };
applyFullContent({ content, academy, questionHelp });
