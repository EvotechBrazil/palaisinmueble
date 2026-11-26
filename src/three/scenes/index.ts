import { apartment } from "./Apartment";
import { garage } from "./Garage";
import { office } from "./Office";
import { tower } from "./Tower";
import type { SceneId, SceneSpec } from "./types";

export const scenes: Record<SceneId, SceneSpec> = {
  torre: tower,
  apartamento: apartment,
  escritorio: office,
  garagem: garage,
};
