import { useEffect, useState } from "react";
import { Lightbulb } from "lucide-react";
import { Predict } from "../../ui/interactive";
import type { RecallEntry } from "../guides/types";
import type { AuthoredPrediction } from "../authored/types";
import { typeset } from "../../domain/typeset";
import { figurePrompt } from "./adapters";

/*
 * Bölüm tahminleri öğrenme kanıtı değildir: sonuç hiçbir yere bildirilmez,
 * XP, ustalık ya da kayıt üretmez. Bu dosya depoya ve kayda dokunmaz.
 */

/**
 * Rehberdeki serbest tahmin: önce kendi tahminin, sonra açıklama. Tahmin
 * serbest metindir ve puanlanmaz; öğrenci açıklamayla kendisi karşılaştırır.
 */
export function SectionPrediction({ prediction }: { prediction: RecallEntry }) {
  return (
    <div className="player-predict">
      <Predict text prompt={typeset(prediction.prompt)} explanation={typeset(prediction.answer)} reason={false} />
    </div>
  );
}

/**
 * Yazılmış şıklı bölüm tahmini. Bölüm okunmadan önce sorulur; açılınca seçilen
 * ve doğru şıkkın gerekçesi görünür. Bölüm metni tahmini çözer.
 */
export function AuthoredSectionPrediction({ prediction }: { prediction: AuthoredPrediction }) {
  return (
    <div className="player-predict">
      <Predict
        prompt={typeset(prediction.question)}
        options={prediction.options.map(typeset)}
        answer={prediction.answer}
        optionReasons={prediction.why.map(typeset)}
        explanation="Bölüm bunun nedenini aşağıda adım adım açıklıyor."
        reason={false}
        labels={{ kicker: "Okumadan önce tahmin et" }}
      />
    </div>
  );
}

/**
 * Sürgülü ya da adımlı figürü olan sahnenin açılışında tek satırlık tahmin
 * çağrısı. Figür tanımı figürle aynı tembel parçadan okunur; tanım yoksa ya
 * da figür bunlardan biri değilse hiçbir şey çizilmez.
 */
export function FigurePrompt({ guideId, title }: { guideId: string; title: string }) {
  const [line, setLine] = useState<{ key: string; text: string | null } | null>(null);
  const key = `${guideId}\u0000${title}`;
  useEffect(() => {
    let live = true;
    import("../sectionFigures/registry").then(
      (m) => {
        if (live) setLine({ key, text: figurePrompt(m.sectionFigureDefinition(guideId, title)) });
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [guideId, title, key]);
  if (!line || line.key !== key || !line.text) return null;
  return (
    <p className="player-figure-prompt">
      <Lightbulb size={17} aria-hidden="true" />
      <span>{line.text}</span>
    </p>
  );
}
