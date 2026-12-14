import { createReducer } from '@reduxjs/toolkit';
import { setAuth } from './action';
import { getPlayerData } from '../services/player-data';

const initialState = {
  playerData: getPlayerData(),
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setAuth, (state) => {
      state.playerData.isAuth = true;
    });
});

export {reducer};
