enum AppRoute {
  Main = '/',
  Welcome = '/welcome',
  Level = '/level/:id',
}

const MAX_LIFES = 5;

const LIFE_RESTORE_TIMER = 30 * 60;

export {AppRoute, MAX_LIFES, LIFE_RESTORE_TIMER};
