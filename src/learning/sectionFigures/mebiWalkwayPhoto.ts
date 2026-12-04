import airportWalkway from "../../assets/brussels-airport-moving-walkway.jpg";
import { walkwayPhotoTitle } from "../mebiWalkway";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";

export { walkwayPhotoTitle };

export const walkwayPhoto = {
  figure: {
    kind: "image", title: walkwayPhotoTitle, src: airportWalkway, width: 960, height: 635,
    assetSHA256: "2f6b65046b27e4ef686cdd3b56b089d251f4b4959ffe3501ce1b7ff1a81fc338c",
    alt: "Brüksel Havalimanı koridorunda iki paralel hareketli bant, cam korkuluklar ve yanlarındaki sabit yürüyüş yolu.",
  } satisfies Extract<SourceQuestionFigureSpec, { kind: "image" }>,
  url: "https://commons.wikimedia.org/wiki/File:Moving_walkway_through_the_A-gates_of_Brussels_Airport_(DSCF7310).jpg",
  credit: "Trougnouf · Wikimedia Commons · 960 px",
  licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
};
