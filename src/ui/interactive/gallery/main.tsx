/*
 * Yalnız geliştirme galerisi: `npx vite` açıkken
 * /src/ui/interactive/gallery/index.html adresinden açılır. Yapı girdisi
 * değildir (vite.config yalnız kökteki index.html'i paketler), uygulamaya girmez.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "../../../fonts/inter.css";
import "../../../style.css";
import "../../../motion/tokens.css";
import { Gallery } from "./Gallery";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
