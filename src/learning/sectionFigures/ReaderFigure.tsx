import { lazy } from "react";
import { workshopTitles } from "../player/workshops";
import type { ReaderFigureProps } from "./interactive";

const Workshop = lazy(() => import("./interactive"));
const FullFigure = lazy(() => import("./registry").then(m => ({ default: m.SectionFigure })));

// Direct workshop links should not have to parse the full atlas of static
// diagrams and photos before the student can interact with the lesson.
export function ReaderFigure(props: ReaderFigureProps) {
  const Figure = workshopTitles[props.guideId]?.includes(props.title) ? Workshop : FullFigure;
  return <Figure {...props} />;
}
