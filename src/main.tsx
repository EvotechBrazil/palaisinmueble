import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bodoni-moda/latin-500.css";
import "@fontsource/hanken-grotesk/latin-400.css";
import "@fontsource/hanken-grotesk/latin-500.css";
import "./styles/global.css";
import { App } from "./App";
import type { SceneId } from "./three/scenes/types";

const root = document.getElementById("root");
if (!root) throw new Error("A página não encontrou o elemento raiz.");

// Modo de captura (só em desenvolvimento): /?still=apartamento:sala mostra uma vista 3D sem interface,
// para gerar a imagem de partida de um vídeo no Grok.
const still = import.meta.env.DEV ? new URLSearchParams(window.location.search).get("still") : null;

if (still) {
  const [scene, view] = still.split(":");
  void import("./three/Explorer").then(({ default: Explorer }) => {
    createRoot(root).render(<Explorer scene={scene as SceneId} still={view || "geral"} />);
  });
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
