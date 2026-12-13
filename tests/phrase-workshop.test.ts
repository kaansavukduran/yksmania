import { describe, expect, it } from "vitest";
import {
  adjectivePhraseSupplement, describePhrase, exercises, inspectPhrase, nounPhraseSupplement,
} from "../src/learning/phraseWorkshop";

describe("TYT-TUR-11", () => {
  for (const [key, owner, suffixes, object, omitted] of [
    ["box", "kutunun", "kutu-nun → kapağ-ı", "kutuyu", "Kutunun"],
    ["basket", "sepetin", "sepet-in → kapağ-ı", "sepeti", "Sepetin"],
  ] as const) {
    it(`keeps the same noun phrase when the adjective moves in ${owner} kapağı`, () => {
      const lid = describePhrase(key, "lid");
      const body = describePhrase(key, "container");
      expect(lid).toMatchObject({ phrase: owner + " mavi kapağı", ownerIndex: 0, adjectiveIndex: 1, qualifiedIndex: 2 });
      expect(body).toMatchObject({ phrase: "mavi " + owner + " kapağı", ownerIndex: 1, adjectiveIndex: 0, qualifiedIndex: 1 });
      expect(lid.adjectiveReason).toContain("kapağı niteler. " + omitted + " rengi");
      expect(body.adjectiveReason).toContain(object + " niteler. Kapağın rengi");
      for (const view of [lid, body]) {
        expect(view.words[view.ownerIndex]).toBe(owner);
        expect(view.words[view.adjectiveIndex]).toBe("mavi");
        expect(view.ownerLink).toBe(suffixes);
        expect(view.ownerReason).toContain("“" + owner + " kapağı”");
        expect(view.adjectiveReason).toContain("anlaşılamaz");
      }
    });
  }

  for (const [topic, expected] of [
    ["noun", "Kerem’in küçük kemanı"], ["adjective", "dolabın eski çekmecesi"],
  ] as const) {
    it(`offers one justified transfer answer for ${topic} without revealing it in the reading`, () => {
      const options = exercises[topic].options;
      const results = options.map((_, index) => inspectPhrase(topic, index));
      expect(options.filter((_, i) => results[i].correct).map(o => o.text)).toEqual([expected]);
      expect(new Set(results.map(r => r.note)).size).toBe(options.length);
      expect(inspectPhrase(topic, -1).correct).toBe(false);
      for (const lesson of [nounPhraseSupplement, adjectivePhraseSupplement]) {
        expect(JSON.stringify(lesson)).not.toContain(expected);
      }
    });
  }
});
