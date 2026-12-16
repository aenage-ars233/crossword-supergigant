import type { PlayerData } from "../types/player-data";
import { MAX_LIFES } from "../const";

const PLAYER_DATA_KEY = 'playerData';

const INIT_DATA: PlayerData = {
  name: '',
  avatar: '/img/avatar-default.png',
  isAuth: false,
  currentGamePart: 1,
  currentLevel: 1,
  coins: 250,
  lifes: MAX_LIFES,
  lastExitAt: null,
  hints: {
    lamps: 3,
    hammers: 3,
    fireworks: 3,
    rockets: 3,
    flashlights: 3,
  },
};

export function getPlayerData(): PlayerData {
  const rawData = localStorage.getItem(PLAYER_DATA_KEY);

  if (!rawData) {
    return INIT_DATA;
  }

  return JSON.parse(rawData);
}

export function savePlayerData(playerData: PlayerData): void {
  localStorage.setItem(PLAYER_DATA_KEY, JSON.stringify(playerData));
}

export function clearPlayerData(): void {
  localStorage.clear();
}
