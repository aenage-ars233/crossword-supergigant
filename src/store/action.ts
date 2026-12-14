import { createAction } from '@reduxjs/toolkit';

export const setAuth = createAction('playerProfile/setAuth');

export const setPlayerName = createAction<string>('playerProfile/setName');
