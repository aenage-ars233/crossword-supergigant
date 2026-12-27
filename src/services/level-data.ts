import type { LevelData } from "../types/levels";

const LEVEL_DATA_KEY = 'levelData';

export function getLevelData(): LevelData | null {
  const cachedLevelData = localStorage.getItem(LEVEL_DATA_KEY);
  if (cachedLevelData) {
    return JSON.parse(cachedLevelData);
  }
  return null;
}

export function saveLevelData(levelData: LevelData): void {
  localStorage.setItem(LEVEL_DATA_KEY, JSON.stringify(levelData));
}

export function clearLevelData(): void {
  localStorage.removeItem(LEVEL_DATA_KEY);
}
