import { apartment } from "./Apartment";
import { garage } from "./Garage";
import { office } from "./Office";
import { entrance, leisure } from "./Sociais";
import { tower } from "./Tower";
import type { SceneId, SceneSpec } from "./types";

export const scenes: Record<SceneId, SceneSpec> = {
  entrada: entrance,
  lazer: leisure,
  torre: tower,
  apartamento: apartment,
  escritorio: office,
  garagem: garage,
};
