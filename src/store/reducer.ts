import { createReducer } from '@reduxjs/toolkit';
import { setAuth, setPlayerName, setAvatar, incrementLifes, decrementLifes, restoreLifes, updateLastExitDate } from './action';
import { getPlayerData } from '../services/player-data';
import { MAX_LIFES } from '../const';

const initialState = {
  playerData: getPlayerData(),
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setAuth, (state) => {
      state.playerData.isAuth = true;
    })
    .addCase(setPlayerName, (state, action) => {
      state.playerData.name = action.payload;
    })
    .addCase(setAvatar, (state, action) => {
      state.playerData.avatar = action.payload;
    })
    .addCase(incrementLifes, (state) => {
      state.playerData.lifes++;
    })
    .addCase(decrementLifes, (state) => {
      state.playerData.lifes--;
    })
    .addCase(restoreLifes, (state) => {
      state.playerData.lifes = MAX_LIFES;
    })
    .addCase(updateLastExitDate, (state) => {
      state.playerData.lastExitAt = new Date();
    });
});

export {reducer};
