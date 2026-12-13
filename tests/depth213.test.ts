import { mirrorSeatSupplement } from "../src/learning/mirrorSeat";
import { screenProbeSupplement } from "../src/learning/screenProbe";
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonTopic } from "../src/domain/studyPlan";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { sectionFigureGuideIds } from "../src/learning/sectionFigures/figureGuideIds";
import { SectionFigureView } from "../src/learning/sectionFigures/figureKit";
import { theorySupplements } from "../src/learning/theorySupplements";
import { spherePhotometrySupplement } from "../src/learning/mebiSpherePhotometry";
import { spoonPhotoSection, spoonRefractionExample, spoonRefractionSection } from "../src/learning/mebiSpoonRefraction";
import { rainbowPhotoSection, rainbowRayExample, rainbowRaySection } from "../src/learning/mebiRainbowRay";
import { roadMirageExample, roadMiragePhotoSection, roadMirageSection } from "../src/learning/mebiRoadMirage";
import { mirrorUsesExample, mirrorUsesPhotoSection, mirrorUsesSection } from "../src/learning/mebiMirrorUses";
import { pointShadowSolutionTitle } from "../src/learning/mebiPointShadow";
import { equalShadowSupplement } from "../src/learning/mebiShadowObservers";
import { verticalShadowSupplement } from "../src/learning/mebiVerticalSourceShadow";
import { threeMediaSupplement } from "../src/learning/threeMediaRefraction";
import type { WorkedExample } from "../src/learning/guides/types";
import { lampPhotometryExample, lampPhotometrySection } from "../src/learning/mebiLampPhotometry";
import { lightBeamDistanceExample, lightBeamDistanceSection } from "../src/learning/mebiLightBeamDistance";
import { crookesExample, crookesPhotoSection, crookesSection } from "../src/learning/mebiCrookesRadiometer";
import { opticalPlateExample, opticalPlateSection } from "../src/learning/mebiOpticalPlate";
import { apparentDistanceExample, apparentDistanceSection } from "../src/learning/mebiApparentDistance";
import { criticalFourExample, criticalFourSection } from "../src/learning/mebiCriticalFour";
import { sphereRefractionExample, sphereRefractionSection } from "../src/learning/mebiGlassSphere";
import { snellReverseExample, snellReverseSection } from "../src/learning/mebiSnellReverse";
import { refractionPairExample, refractionPairSection } from "../src/learning/mebiRefractionPair";
import { concaveDistanceTable, convexImageExample, convexImageSection } from "../src/learning/mebiConvexImage";
import { telescopeMirrorExample, telescopeMirrorSection, telescopePhotoSection } from "../src/learning/mebiReflectorTelescope";
import { trafficMirrorExample, trafficMirrorPhotoSection, trafficMirrorSection } from "../src/learning/mebiTrafficMirror";
import { mirrorScreenExample, mirrorScreenSection } from "../src/learning/mebiMirrorScreen";
import { specialMirrorExample, specialMirrorTitle } from "../src/learning/mebiSpecialMirrorPaths";
import { sphericalApertureExample, sphericalApertureSection } from "../src/learning/mebiSphericalAperture";
import { ambulanceLetteringExample, ambulanceLetteringSection } from "../src/learning/mebiAmbulanceLettering";
import { mirrorViewFieldExample, mirrorViewFieldSection } from "../src/learning/mebiMirrorViewField";
import { mirrorSegmentExample, mirrorSegmentSection } from "../src/learning/mebiMirrorSegment";
import { reflectedVisibilityExample, reflectedVisibilitySection } from "../src/learning/mebiReflectedVisibility";
import { reflectionWavefrontExample, reflectionWavefrontPhotoSection, reflectionWavefrontSection } from "../src/learning/mebiReflectionWavefront";
import { waterGlintExample, waterGlintPhotoSection, waterGlintSection } from "../src/learning/mebiWaterGlint";
import { litSphereExample, litSphereSection } from "../src/learning/mebiLitSphere";
import { shadowConeSection, shadowObserverExample, shadowObserverSection } from "../src/learning/mebiShadowObservers";
import { coaxialShadowExample, coaxialShadowSection } from "../src/learning/mebiCoaxialShadow";
import { opticalMaterialExample, opticalMaterialPhotoSections, opticalMaterialSection } from "../src/learning/mebiOpticalMaterials";
import {
  illuminanceRows213, intensity213, lightExamples213, lightSupplement213, mirrorExamples213, mirrorRows213, mirrorSupplement213,
  obstacle213, refractionExamples213, refractionRows213, refractionSupplement213, refractiveIndex213, shadowCases213,
  shadowExamples213, shadowRows213, shadowSupplement213, sphericalExamples213, sphericalRows213, sphericalSupplement213,
} from "../src/learning/depth213";

const added = [
  ["isik-bilgisi", lightSupplement213, lightExamples213],
  ["golge-yari-golge", shadowSupplement213, shadowExamples213],
  ["duzlem-ayna", mirrorSupplement213, mirrorExamples213],
  ["kuresel-aynalar", sphericalSupplement213, sphericalExamples213],
  ["isigin-kirilmasi", refractionSupplement213, refractionExamples213],
] as const;

const tr = (x: number, d = 2) => {
  const s = String(Number(x.toFixed(d))).replace(".", ",");
  return s.startsWith("-") ? `−${s.slice(1)}` : s;
};
const sind = (d: number) => Math.sin((d * Math.PI) / 180);
const asind = (x: number) => (Math.asin(x) * 180) / Math.PI;
const lightAdditions = [spherePhotometrySupplement, {
    title: "Açıyı yüzeyle değil normalle ölç",
    figureTitle: "Açıyı yüzeyle değil normalle ölç",
    paragraphs: [],
    summary: "Küçük yüzeyde açı normalden ölçülür. Sürgüyle 90°’ye gelince demete dik izdüşüm ve aydınlanma sıfır olur.",
  }, {
    ...lampPhotometrySection,
    appendSection: true,
    examples: [lampPhotometryExample],
    summary: "W elektrik gücünü, lm toplam ışık akısını verir. Aynı watt değerinde iki lamba farklı lümen değerlerine sahip olabilir.",
  }, {
    ...lightBeamDistanceSection,
    appendSection: true,
    examples: [lightBeamDistanceExample],
    summary: "Noktasal kaynaktan açılan ışında uzaklık arttıkça aydınlanma düşer. Soğurulmayan düzgün paralel demette aynı yüzey yer değiştirince aydınlanma aynı kalır.",
  }, {
    ...crookesSection,
    appendSection: true,
    examples: [crookesExample],
    summary: "Crookes radyometresinin seyrek gazla gözlenen dönmesinde sıcaklık farkından doğan gaz etkisi önemlidir. Işığın momentum taşıması ayrı bir ilkedir.",
  }, {
    ...crookesPhotoSection,
    appendSection: true,
    summary: "Fotoğrafta cam hazneyi, kanatları ve ince dönme milini ayırt et.",
  }];
const sphericalAdditions = [{
    ...sphericalApertureSection,
    appendSection: true,
    examples: [sphericalApertureExample],
    summary: "T tepe, M eğrilik merkezi, F yaklaşık odaktır. Eksene yakın ışında TF yaklaşık R/2. Işın eksenden uzaklaşınca kesişim yeri değişebilir.",
  }, {
    title: specialMirrorTitle,
    figureTitle: specialMirrorTitle,
    paragraphs: [],
    examples: [specialMirrorExample],
    summary: "Gelme ve yansıma açısı M ile temas noktasından geçen normalden ölçülür. Tepede bu doğru asal eksen olur. Tümsek aynada odak ve merkez arkadadır.",
  }, {
    ...mirrorScreenSection,
    appendSection: true,
    examples: [mirrorScreenExample],
    summary: "Yansıyan ışınlar gerçekten buluştuğunda görüntü perdeye düşer. Odakta ışınlar paralel kalır. Odak içindeki sanal görüntü yalnız geri uzantıların kesişimiyle bulunur.",
  }, {
    ...mirrorUsesSection,
    appendSection: true,
    examples: [mirrorUsesExample],
    summary: "Odak içindeki çukur aynada görüntü düz ve büyük. Tümsek aynada görüntü düz ve küçük. İki durumda da geri uzantılar aynanın arkasında buluşur.",
  }, {
    ...mirrorUsesPhotoSection,
    appendSection: true,
    summary: "Fotoğrafta ayna çerçevesinin içindeki yansımayı bul. Yukarıdaki model, boy karşılaştırmasını gösterir.",
  }, {
    ...telescopePhotoSection,
    appendSection: true,
    summary: "Fotoğrafta teleskobun yanındaki kısa göz merceğini bul.",
  }, {
    ...telescopeMirrorSection,
    appendSection: true,
    examples: [telescopeMirrorExample],
    summary: "Çukur ana ayna ışınları toplar. Eğik düz ayna ışınları tüpün yanındaki odakta buluşturur.",
  }, {
    ...trafficMirrorPhotoSection,
    appendSection: true,
    summary: "Fotoğrafta çerçevenin içinden görülen yol ile aynanın çevresini ayır.",
  }, {
    ...trafficMirrorSection,
    appendSection: true,
    examples: [trafficMirrorExample],
    summary: "Aynı genişlikteki tümsek ayna, bu yerleşimde düz aynaya göre yolun daha geniş bölümünü gösterir.",
  }, {
    ...concaveDistanceTable,
    appendSection: true,
    summary: "Çukur aynada u = f iken sonlu görüntü oluşmaz. Tablodaki negatif uzaklık aynanın arkasını gösterir.",
  }, {
    ...convexImageSection,
    appendSection: true,
    examples: [convexImageExample],
    summary: "Tümsek aynada uzaklaşan cismin sanal görüntüsü arkadaki F’ye yaklaşır ve küçülür. Çok uzak eksenel nokta F’de nokta görüntü verir.",
  }];
const mirrorAdditions = [{
    ...reflectionWavefrontSection,
    appendSection: true,
    examples: [reflectionWavefrontExample],
    summary: "Yansıma açısı normalden ölçülür. Düz su cephesinin hareket yönü cepheye diktir ve yansımada normalle aynı açı korunur.",
  }, {
    ...reflectionWavefrontPhotoSection,
    appendSection: true,
    summary: "Aynı göl fotoğrafındaki ağaç yansımaları ile kuşun arkasındaki dalga izlerini ayır.",
  }, {
    ...waterGlintPhotoSection,
    appendSection: true,
    summary: "Gerçek kıyı fotoğrafında denizin aydınlık çizgilerini ve aralarındaki koyu suyu ayırt et.",
  }, {
    ...waterGlintSection,
    appendSection: true,
    examples: [waterGlintExample],
    summary: "Dalgalı yüzeyin normalleri farklı yönlere bakar. Her temas kendi normaline göre eşit açılarla yansıtır.",
  }, {
    ...reflectedVisibilitySection,
    appendSection: true,
    examples: [reflectedVisibilityExample],
    summary: "Görmek için önce lamba–top yolunu, sonra top–göz yolunu denetle. Yansıyan ışık göze ulaşmalıdır.",
  }, {
    ...mirrorSegmentSection,
    appendSection: true,
    examples: [mirrorSegmentExample],
    summary: "A ve B uçlarının sanal görüntülerini iki kesikli ışın uzantısıyla ayrı bul. Görüntü parçasının uzunluğu cisimle aynıdır.",
  }, {
    ...mirrorViewFieldSection,
    examples: [mirrorViewFieldExample],
    summary: "Ayna uçlarından geçen iki sınırı yansıyan ışınlar, sanal göz veya normallerle ayrı kur. Üç yöntem aynı duvar aralığını verir.",
  }, {
    ...ambulanceLetteringSection,
    appendSection: true,
    examples: [ambulanceLetteringExample],
    summary: "Aynalanmış yazıda E gibi asimetrik harfler de ters görünür. Ambulansın üzerindeki yazıyla yatay yansımasını karşılaştır.",
  }];
const shadowAdditions = [verticalShadowSupplement, equalShadowSupplement, {
    title: "Tek noktasal kaynakta sınırlar",
    figureTitle: "Tek noktasal kaynakta sınırlar",
    paragraphs: [],
    summary: "Perdeye önden bakınca opak diskin gölgesi dairedir. Benzerlik oranı kaynak–perde bölü kaynak–disk uzaklığıdır.",
  }, {
    title: "Perde uzaklığını doğru topla",
    figureTitle: pointShadowSolutionTitle,
    paragraphs: [],
    workedStep: { title: "Perde uzaklığını doğru topla", index: 1 },
  }, {
    ...opticalMaterialSection,
    appendSection: true,
    examples: [opticalMaterialExample],
    summary: "Saydam malzeme ayrıntıyı gösterebilir, yarı saydam malzeme ışığı dağıtır, opak malzeme ışığı arkasına geçirmez.",
  }, ...opticalMaterialPhotoSections, {
    ...coaxialShadowSection,
    appendSection: true,
    examples: [coaxialShadowExample],
    summary: "Ortak eksende tam gölgenin yarıçapı küçük dairenin yarıçapıdır. Yarı gölgede yalnız bir kaynaktan ışık gelir.",
  }, {
    ...shadowConeSection,
    appendSection: true,
    summary: "Perde koninin ucuna geldiğinde tam gölge bir noktaya iner. Koniyi geçince gölgeli bölgede en az bir bölümden ışık gelir.",
  }, {
    ...shadowObserverSection,
    appendSection: true,
    examples: [shadowObserverExample],
    summary: "K kaynağı göremez. L kaynağın bir bölümünü, M çevresini halka olarak görür.",
  }, {
    ...litSphereSection,
    appendSection: true,
    examples: [litSphereExample],
    summary: "Işık yukarıdan ve bakış yandan gelirse görünen diskin üst yarısı aydınlıktır. Görünen alan bakış yönüne bağlıdır.",
  }];
const refractionAdditions = [threeMediaSupplement, {
    ...refractionPairSection,
    appendSection: true,
    examples: [refractionPairExample],
    summary: "Işıkla su dalgası yavaş ortama eğik girerse ilerleme yönü normale yaklaşır. Dik geçişte yön aynı kalırken sürat ve dalga boyu değişebilir.",
  }, {
    ...spoonPhotoSection,
    appendSection: true,
    summary: "Fotoğrafta bardağın su çizgisi ile kaşığın biçim değişikliğini bul. Model düz su yüzeyine bakışı açıklar.",
  }, {
    ...spoonRefractionSection,
    appendSection: true,
    examples: [spoonRefractionExample],
    summary: "Yüzeye dike yakın bakışta gerçek 8 cm derinlik yaklaşık 6 cm görünür. Gerçek uç sabitken görünen uç ışının açısıyla yer değiştirir.",
  }, {
    ...rainbowPhotoSection,
    appendSection: true,
    summary: "Parlak birincil yayda kırmızı dışta, mavi ve mor tonlar içtedir. Soluk ikincil yayın renk sırası tersine döner.",
  }, {
    ...rainbowRaySection,
    appendSection: true,
    examples: [rainbowRayExample],
    summary: "Bir su damlasında iki kırılma ve bir iç yansıma birincil gökkuşağının yolunu verir. Örnek sınır açıları kırmızı 42,37°, mor 40,65°. Açı, Güneş’in karşı yönünden ölçülür.",
  }, {
    ...roadMiragePhotoSection,
    appendSection: true,
    summary: "Fotoğraftaki uzak araçların altındaki parlak görüntü, sıcak asfalt üzerindeki indis değişimiyle açıklanır.",
  }, {
    ...roadMirageSection,
    appendSection: true,
    examples: [roadMirageExample],
    summary: "Değişen hava indisi ışığı hava içinde döndürür. Gerçek ışın yola değmeden göze ulaşır. Düz geri uzantı asfalt düzeyine doğru gider.",
  }, {
    ...snellReverseSection,
    appendSection: true,
    examples: [snellReverseExample],
    summary: "Kırılma yolu tersten izlenebilir. Yön değişince i ile r ve n₁ ile n₂ yer değiştirir. Frekans sabitken ortam içindeki dalga boyu değişir.",
  }, {
    ...sphereRefractionSection,
    appendSection: true,
    examples: [sphereRefractionExample],
    summary: "Cam kürede giriş ve çıkış normalleri ayrı temas noktasından merkeze gider. Merkez doğrultusundaki ışın iki yüzeye dik gelir.",
  }, {
    ...criticalFourSection,
    appendSection: true,
    examples: [criticalFourExample],
    summary: "Camdan havaya geçişte i=0 yönü korur. Sınır açısında r=90° olur. Sınırın üstünde ışın camda tam yansır.",
  }, {
    ...apparentDistanceSection,
    appendSection: true,
    examples: [apparentDistanceExample],
    summary: "Gerçek yer sabit kalır. Geri uzantı havadan suya bakışta görünen uzaklığı küçültür, ters yönde artırır.",
  }, {
    ...opticalPlateSection,
    appendSection: true,
    examples: [opticalPlateExample],
    summary: "Paralel levhada ışın aynı açıyla çıkar. Kesikli ilk yol ile çıkan ışın arasındaki dik uzaklık, yana kaymadır.",
  }];

describe("depth 0.213.0 TYT Fizik optik", () => {
  it("keeps the accepted guide, table sections, and ordered examples alongside later optics material", () => {
    for (const [id, supplement, examples] of added) {
      const raw = lessonGuides.get(id)!;
      const shown = studyGuide(id)!;
      const later: readonly { title: string; appendSection?: boolean; examples?: readonly WorkedExample[] }[] =
        id === "isik-bilgisi" ? lightAdditions :
        id === "golge-yari-golge" ? [...shadowAdditions, screenProbeSupplement] :
        id === "duzlem-ayna" ? [...mirrorAdditions, mirrorSeatSupplement] :
        id === "kuresel-aynalar" ? sphericalAdditions :
        id === "isigin-kirilmasi" ? refractionAdditions : [];
      const appendedSections = later.filter(({ appendSection }) => appendSection);
      const appendedExamples = [...examples, ...later.flatMap((entry) => "examples" in entry ? entry.examples ?? [] : [])];
      expect(raw.sections.map(({ title }) => title)).not.toContain(supplement.title);
      expect(shown.sections.slice(0, raw.sections.length).map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
      expect(shown.sections).toHaveLength(raw.sections.length + 1 + appendedSections.length);
      expect(shown.sections.slice(raw.sections.length + 1).map(({ title }) => title)).toEqual(appendedSections.map(({ title }) => title));
      const section = shown.sections[raw.sections.length]!;
      expect(section.title).toBe(supplement.title);
      expect(section.figureTitle).toBe(supplement.title);
      expect(section.table).toBe(supplement.table);
      expect(section.table?.layout).toBe("table");
      expect(section.table!.rows.length).toBeLessThanOrEqual(8);
      expect(section.table!.headers.length).toBeLessThanOrEqual(5);
      for (const row of section.table!.rows) {
        expect(row).toHaveLength(section.table!.headers.length);
        for (const c of row) expect(c).not.toMatch(/NaN|Infinity|undefined|-\d/);
      }
      expect(shown.examples.slice(0, raw.examples.length)).toEqual(raw.examples.map(example =>
        id === "golge-yari-golge" && example.title === "Perde uzaklığını doğru topla"
          ? { ...example, steps: example.steps.map((step, index) => index === 1 ? { ...step, figureTitle: pointShadowSolutionTitle } : step) }
          : example,
      ));
      expect(shown.examples.slice(raw.examples.length)).toEqual(appendedExamples);
      for (const example of examples) {
        expect(example.steps.length).toBeGreaterThanOrEqual(3);
        for (const key of ["title", "prompt", "strategy", "answer", "check", "pitfall"] as const) expect(example[key].length).toBeGreaterThan(5);
        expect(`${example.title} ${example.prompt}`).not.toMatch(/ÖSYM|resmî|resmi|çıkmış/i);
        expect(JSON.stringify(example)).not.toMatch(/NaN|Infinity|undefined/);
      }
      expect(theorySupplements[id]).toEqual([supplement, ...later]);
      const sheet = studyCheatSheet(lessonTopic[id])!;
      expect(sheet.lessonId).toBe(id);
      const sheetSection = sheet.sections.find(({ title }) => title === supplement.title)!;
      expect(sheetSection.table).toBe(supplement.table);
      expect(sheetSection.figureTitle).toBe(supplement.figureTitle);
      expect(sheetSection.text).toEqual([supplement.summary]);
      expect(sheet.examples.slice(-appendedExamples.length).map(({ title }) => title)).toEqual(appendedExamples.map(({ title }) => title));
      expect(sheet.cautions.slice(-appendedExamples.length)).toEqual(appendedExamples.map(({ pitfall }) => pitfall));
      if (id === "golge-yari-golge") {
        const worked = sheet.examples.find(({ title }) => title === "Perde uzaklığını doğru topla");
        expect(worked?.stepFigures?.[1]).toBe(pointShadowSolutionTitle);
      }
    }
  });

  it("registers one drawable figure per new section", () => {
    for (const [id, supplement] of added) {
      expect(sectionFigureGuideIds.has(id)).toBe(true);
      const def = sectionFigures[id][supplement.figureTitle];
      expect(def, id).toBeDefined();
      expect(def.steps!.length).toBe(supplement.table.rows.length);
      for (const step of def.steps!.map((_, i) => i)) {
        const frame = def.draw(0, step);
        expect(JSON.stringify(frame)).not.toMatch(/\bNaN\b|Infinity|null|undefined/);
        expect(frame.readout?.length).toBeGreaterThan(0);
      }
      const html = renderToStaticMarkup(createElement(SectionFigureView, { def, title: supplement.figureTitle }));
      expect(html).toContain('role="img"');
    }
  });

  it("recomputes the illuminance rows", () => {
    const rows = illuminanceRows213();
    expect(rows.map(({ r }) => r)).toEqual([0.5, 1, 1.5, 2, 3, 4]);
    for (const row of rows) {
      expect(row.E).toBeCloseTo(intensity213 / row.r ** 2, 12);
      expect(row.Etilt).toBeCloseTo((intensity213 * Math.cos(Math.PI / 3)) / row.r ** 2, 12);
    }
    expect(lightSupplement213.table.rows).toEqual([
      ["0,5", "0,25", "144", "72", "4"],
      ["1", "1", "36", "18", "1"],
      ["1,5", "2,25", "16", "8", "4/9"],
      ["2", "4", "9", "4,5", "1/4"],
      ["3", "9", "4", "2", "1/9"],
      ["4", "16", "2,25", "1,125", "1/16"],
    ]);
  });

  it("recomputes the shadow widths by casting rays from sampled source points", () => {
    const h = obstacle213;
    for (const c of shadowCases213) {
      // A screen point y is dark for source point s when the line s→y crosses the obstacle.
      const sources = c.D === 0 ? [0] : Array.from({ length: 201 }, (_, i) => -c.D / 2 + (c.D * i) / 200);
      const blocked = (y: number, s: number) => Math.abs(s + ((y - s) * c.a) / c.b) <= h / 2 + 1e-12;
      const ys = Array.from({ length: 4001 }, (_, i) => -50 + i * 0.025);
      const full = ys.filter((y) => sources.every((s) => blocked(y, s)));
      const any = ys.filter((y) => sources.some((s) => blocked(y, s)));
      const width = (list: number[]) => (list.length ? list.at(-1)! - list[0] : 0);
      const row = shadowRows213().find((r) => r.D === c.D && r.b === c.b)!;
      expect(width(full)).toBeCloseTo(row.umbra, 1);
      expect(width(any)).toBeCloseTo(row.total, 1);
    }
    expect(shadowSupplement213.table.rows.map((r) => r.slice(2))).toEqual([
      ["30", "0", "30"], ["22", "16", "38"], ["16", "8", "24"], ["10", "20", "30"],
      ["10", "40", "50"], ["5", "20", "25"], ["0 (tek nokta)", "40", "40"], ["yok", "70", "70"],
    ]);
  });

  it("counts the two-mirror images independently by reflecting point coordinates", () => {
    // Bağımsız yöntem: noktaları koordinatla yansıt, aynanın önündeyse (yarı düzlem) devam et.
    const count = (alpha: number, theta: number) => {
      const a = (alpha * Math.PI) / 180;
      const normals = [[0, 1], [Math.sin(a), -Math.cos(a)]] as const; // iç yüzlere doğru normaller
      const reflect = ([x, y]: number[], k: 0 | 1) => {
        const [nx, ny] = normals[k];
        const d = x * nx + y * ny;
        return [x - 2 * d * nx, y - 2 * d * ny];
      };
      const inFront = ([x, y]: number[], k: 0 | 1) => x * normals[k][0] + y * normals[k][1] > 1e-7;
      const found: number[][] = [];
      for (const first of [0, 1] as const) {
        let p = [Math.cos((theta * Math.PI) / 180), Math.sin((theta * Math.PI) / 180)];
        let k: 0 | 1 = first;
        while (inFront(p, k)) {
          p = reflect(p, k);
          if (!found.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6)) found.push(p);
          k = k === 0 ? 1 : 0;
        }
      }
      return found.length;
    };
    for (const row of mirrorRows213()) {
      expect(count(row.alpha, row.alpha / 2)).toBe(row.bisector.length);
      expect(count(row.alpha, row.alpha / 3)).toBe(row.offAxis.length);
      expect(count(row.alpha, row.alpha / 2)).toBe(360 / row.alpha - 1);
    }
    expect(mirrorSupplement213.table.rows.map((r) => r.slice(2))).toEqual([
      ["2", "2", "3"], ["3", "3", "3"], ["4", "4", "5"], ["5", "5", "5"], ["7", "7", "7"], ["8", "8", "9"], ["9", "9", "9"], ["11", "11", "11"],
    ]);
  });

  it("recomputes every spherical mirror row from 1/f = 1/u + 1/v", () => {
    const f = 10;
    for (const row of sphericalRows213()) {
      if (row.u === f) {
        expect(row.img).toBeUndefined();
        continue;
      }
      const v = 1 / (1 / f - 1 / row.u);
      expect(row.v).toBeCloseTo(v, 12);
      expect(row.m).toBeCloseTo(-v / row.u, 12);
    }
    expect(sphericalSupplement213.table.rows.map((r) => r.slice(0, 4))).toEqual([
      ["60", "12", "−0,2", "gerçek, ters, küçük"],
      ["30", "15", "−0,5", "gerçek, ters, küçük"],
      ["20", "20", "−1", "gerçek, ters, eş boylu"],
      ["15", "30", "−2", "gerçek, ters, büyük"],
      ["12", "60", "−5", "gerçek, ters, büyük"],
      ["10", "tanımsız (payda 0)", "—", "sonlu görüntü yok"],
      ["6", "−15", "2,5", "sanal, düz, büyük"],
      ["2", "−2,5", "1,25", "sanal, düz, büyük"],
    ]);
  });

  it("recomputes the refraction rows and critical angles with Snell’s law", () => {
    expect(refractiveIndex213).toEqual({ hava: 1, su: 1.33, cam: 1.5 });
    for (const row of refractionRows213()) {
      expect(row.rSu).toBeCloseTo(asind(sind(row.i) / 1.33), 10);
      expect(row.rCam).toBeCloseTo(asind(sind(row.i) / 1.5), 10);
    }
    const rows = refractionSupplement213.table.rows;
    expect(rows.map((r) => [r[2], r[3]])).toEqual([
      ["0°", "0°"], ["11,2°", "9,9°"], ["22,1°", "19,5°"], ["32,1°", "28,1°"], ["40,6°", "35,3°"], ["46,6°", "40,1°"], ["48,8°", "41,8°"],
    ]);
    expect(tr(asind(1 / 1.33), 1)).toBe("48,8");
    expect(tr(asind(1 / 1.5), 1)).toBe("41,8");
    expect(refractionSupplement213.summary).toContain(`cam→su ${tr(asind(1.33 / 1.5), 1)}°`);
  });

  it("checks every new example answer", () => {
    // Işık: eşit aydınlanma ve masa lambası.
    expect(36 / 2 ** 2).toBe(9 / 1 ** 2);
    expect(lightExamples213[0].answer).toContain("K’den 2 m");
    expect(lightExamples213[0].answer).toContain("9 lx");
    const h = Math.sqrt(36 / 16);
    const r = Math.hypot(h, 2);
    expect((36 * (h / r)) / r ** 2).toBeCloseTo(3.456, 12);
    expect(lightExamples213[1].answer).toContain("1,5 m");
    expect(lightExamples213[1].answer).toContain("3,456 lx");
    // Gölge: disk ve tam gölge ucu.
    expect((12 * 60 - 6 * 40) / 20).toBe(24);
    expect((12 * 60 + 6 * 40) / 20).toBe(48);
    expect(shadowExamples213[0].answer).toContain("24 cm");
    expect(shadowExamples213[0].answer).toContain("12 cm");
    expect((24 * 40) / (24 - 12) - 40).toBe(40);
    expect(shadowExamples213[1].answer).toContain("40 cm");
    // Düzlem ayna.
    expect(360 / (7 + 1)).toBe(45);
    expect(360 / 30 - 1).toBe(11);
    expect(mirrorExamples213[0].answer).toContain("45°");
    expect(mirrorExamples213[0].answer).toContain("11 görüntü");
    // 60°’lik aynalar: A yüzeyiyle 40° → B yüzeyiyle 80°, gelme açısı 10°, yön farkı 120°.
    const dirIn = [-Math.cos((40 * Math.PI) / 180), -Math.sin((40 * Math.PI) / 180)];
    const afterA = [dirIn[0], -dirIn[1]];
    const nB = [Math.sin(Math.PI / 3), -Math.cos(Math.PI / 3)];
    const dn = afterA[0] * nB[0] + afterA[1] * nB[1];
    const afterB = [afterA[0] - 2 * dn * nB[0], afterA[1] - 2 * dn * nB[1]];
    expect((Math.acos(Math.abs(dn)) * 180) / Math.PI).toBeCloseTo(10, 9);
    expect((Math.acos(dirIn[0] * afterB[0] + dirIn[1] * afterB[1]) * 180) / Math.PI).toBeCloseTo(120, 9);
    expect(mirrorExamples213[1].answer).toContain("10°");
    expect(mirrorExamples213[1].answer).toContain("120°");
    // Küresel ayna.
    expect(1 / 15 + 1 / 30).toBeCloseTo(1 / 10, 12);
    expect(1 / 5 - 1 / 10).toBeCloseTo(1 / 10, 12);
    expect(sphericalExamples213[0].answer).toContain("u = 15 cm");
    expect(sphericalExamples213[0].answer).toContain("u = 5 cm");
    expect(sphericalExamples213[1].answer).toContain("15 cm uzaklaşır");
    expect(sphericalExamples213[1].answer).toContain("2 cm’den 8 cm’ye");
    // Kırılma: ışık çemberi ve camdan suya.
    expect(tr(2 * Math.tan(Math.asin(1 / 1.33)))).toBe("2,28");
    expect(refractionExamples213[0].answer).toContain("2,28 m");
    expect(tr(asind((1.5 * sind(45)) / 1.33), 1)).toBe("52,9");
    expect((1.5 * sind(70)) / 1.33).toBeGreaterThan(1);
    expect(refractionExamples213[1].answer).toContain("52,9°");
    expect(refractionExamples213[1].answer).toContain("tam iç yansıma");
  });
});
