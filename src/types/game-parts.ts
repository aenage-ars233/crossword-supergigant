import type { Level } from "./levels";
import type { Reward } from "./reward";

export type GamePart = {
  id: number,
  name: string,
  levels: Level[],
  reward: Reward,
};
