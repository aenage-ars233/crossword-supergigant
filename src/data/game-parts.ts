import type { TGamePart } from "../types/game-parts";
import { levels } from "./levels";

export const gameParts: TGamePart[] = [
  {
    id: 1,
    name: 'Краснодар',
    levels: levels.slice(0, 5),
    reward: {
      coins: 150,
      lamps: 1,
    },
  },
  {
    id: 2,
    name: 'Севастополь',
    levels: levels.slice(5, 10),
    reward: {
      coins: 250,
      lamps: 2,
      hammers: 1,
    },
  },
];
