import { expect, it } from "vitest";
import { checkReply, dialogues, roles } from "../src/learning/questionRole";

it("keeps the same question word while the required evidence and role change", () => {
  expect(dialogues.flat().map(q => [q.verb, q.answer, q.role])).toEqual([
    ["koydun?", "Bir pusula", "Soru zamiri"],
    ["titriyorsun?", "Üşüdüğüm için", "Soru zarfı"],
    ["gülüyorsun?", "Palyaço takla attığı için", "Soru zarfı"],
    ["kırıldı?", "Bir fincan", "Soru zamiri"],
  ]);
  expect(dialogues[0][0].reason).toContain("nesnesi");
  expect(dialogues[1][1].reason).toContain("öznesi");
});

it.each(dialogues.flat())("accepts exactly one reply and role for Ne $verb", question => {
  for (const answer of dialogues.flat()) {
    for (const role of roles) {
      const result = checkReply(question, { ...answer }, role);
      const sameReply = answer.answer === question.answer;
      const fits = sameReply && role === question.role;
      expect(result.matches).toBe(fits);
      if (fits) expect(result.feedback).toContain(question.reason);
      else {
        expect(result.feedback).not.toContain(question.reason);
        expect(result.feedback).not.toContain(question.role);
        expect(result.feedback).toContain(sameReply ? "Yanıt uyuyor." : question.mismatch);
      }
    }
  }
});
