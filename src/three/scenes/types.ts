import type { ComponentType } from "react";
import type { V3 } from "../kit";

export type SceneId = "torre" | "apartamento" | "escritorio" | "garagem" | "entrada" | "lazer";

export type View = {
  id: string;
  name: string;
  pos: V3;
  look: V3;
};

/** Ponto do tour no scroll: em "t" (0 a 1) a câmera está em "pos", olhando para "look". */
export type TourKey = {
  t: number;
  pos: V3;
  look: V3;
};

export type SceneSpec = {
  id: SceneId;
  title: string;
  note: string;
  Component: ComponentType;
  overview: { pos: V3; look: V3 };
  views: View[];
  /** Percurso da câmera comandado pelo scroll. Só interiores. */
  tour?: TourKey[];
  /** Planta vista de cima: centro e tamanho (x, z) em metros. */
  plan?: { center: [number, number]; size: [number, number] };
  /** Exterior: sem forro e sem oclusão de ambiente. */
  exterior?: boolean;
};
