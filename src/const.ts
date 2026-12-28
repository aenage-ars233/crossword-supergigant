enum AppRoute {
  Main = '/',
  Welcome = '/welcome',
  Level = '/level/:id',
}

enum Price {
  RESTORE_LIFES = 90,
  ADD_MISTAKES = 100,
}

const winCoins = {
  crossword: 30,
  scanword: 25,
}

const rusLevelType = {
  crossword: 'Кроссворд',
  scanword: 'Сканворд',
};

const MAX_LIFES = 5;

const LIFE_RESTORE_TIMER = 30 * 60;

export {AppRoute, Price, winCoins, rusLevelType, MAX_LIFES, LIFE_RESTORE_TIMER};
