export type PlayerData = {
  name: string,
  avatar: string,
  isAuth: boolean,
  coins: number,
  lifes: number,
  lastExitAt: Date | string | null,
  currentGamePart: number,
  currentLevel: number,
  hints: {
    lamps: number,
    hammers: number,
    fireworks: number,
    rockets: number,
    flashlights: number,
  },
};
