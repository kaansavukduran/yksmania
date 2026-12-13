import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "./fonts/inter.css";
import "@fontsource/lexend/latin-400.css";
import "@fontsource/lexend/latin-ext-400.css";
import "@fontsource/lexend/latin-600.css";
import "@fontsource/lexend/latin-ext-600.css";
import "./style.css";
import "./motion/tokens.css";
import App from "./App";
import { Provider } from "./store";
import { Theory } from "./pages/routes";

// On a lesson reload the target is already known. Start its cached imports
// alongside profile restoration. RouteBoundary still owns retry and errors.
if (location.hash.startsWith("#/lesson?")) {
  void Theory.preload().catch(() => undefined);
  if (new URLSearchParams(location.hash.slice("#/lesson?".length)).has("workshop")) {
    void import("./learning/sectionFigures/interactive").catch(() => undefined);
  }
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider>
      <App />
    </Provider>
  </StrictMode>,
);
// The startup guard in index.html reloads only while this flag is unset.
(window as unknown as { __yksBooted?: boolean }).__yksBooted = true;
try {
  sessionStorage.removeItem("yksmania.bootRetry");
} catch {
  // Storage may be unavailable; the guard then stops after its own limit.
}
