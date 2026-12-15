enum AppRoute {
  Main = '/',
  Welcome = '/welcome',
  Level = '/level/:id',
}

const MAX_LIFES = 5;

const LIFE_RESTORE_TIMER = 60 * 30;

export {AppRoute, MAX_LIFES, LIFE_RESTORE_TIMER};
