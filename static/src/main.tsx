import * as React from "react";
import { createRoot } from "react-dom/client";

import MendozaHomeShell from "./theme/MendozaHomeShell.tsx";
import WhatsAppWidget from "./components/WhatsAppWidget.tsx";
import "./index.css";

const App = React.lazy(() => import("./App.tsx"));

function RootRouter() {
  const [path, setPath] = React.useState(() => window.location.pathname);

  React.useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <>
      {path === "/" ? (
        <MendozaHomeShell />
      ) : (
        <React.Suspense fallback={null}>
          <App />
        </React.Suspense>
      )}
      <WhatsAppWidget />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RootRouter />
  </React.StrictMode>,
);
