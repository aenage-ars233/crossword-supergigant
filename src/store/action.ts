import { createAction } from '@reduxjs/toolkit';

export const setAuth = createAction('playerProfile/setAuth');

export const setPlayerName = createAction<string>('playerProfile/setName');

export const setAvatar = createAction<string>('playerProfile/setAvatar');

export const incrementCurrentLevel = createAction('currentLevel/incrementCurrentLevel');

export const incrementCurrentGamePart = createAction('currentGamePart/incrementCurrentGamePart');

export const incrementLifes = createAction('lifes/incrementLifes');

export const decrementLifes = createAction('lifes/decrementLifes');

export const restoreLifes = createAction('lifes/restoreLifes');

export const setLifes = createAction<number>('lifes/setLifes');

export const subtractCoins = createAction<number>('coins/subtractCoins');

export const addCoins = createAction<number>('coins/addCoins');
