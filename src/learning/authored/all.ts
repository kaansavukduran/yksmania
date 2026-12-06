import type { AuthoredSet } from "./types";
import { aytKimyaAuthored } from "./aytKimya";
import { aytMatematikAuthored } from "./aytMatematik";
import { felsefeAuthored } from "./felsefe";
import { dinAuthored } from "./din";

/** Bütün yazılmış etkileşimler. Bir rehber yalnız bir ders dosyasında bulunur. */
export const authoredSources: Readonly<Record<string, AuthoredSet>> = {
  "ayt-kimya": aytKimyaAuthored,
  "ayt-matematik": aytMatematikAuthored,
  "tyt-felsefe": felsefeAuthored,
  "tyt-din": dinAuthored,
};

export const authoredLessons: AuthoredSet = Object.assign({}, ...Object.values(authoredSources));
