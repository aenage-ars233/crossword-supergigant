import { createReducer } from '@reduxjs/toolkit';
import {
  setAuth,
  setPlayerName,
  setAvatar,
  incrementLifes,
  decrementLifes,
  restoreLifes,
  setLifes,
  subtractCoins,
  addCoins,
  incrementCurrentLevel,
  incrementCurrentGamePart
} from './action';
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
    .addCase(incrementCurrentLevel, (state) => {
      state.playerData.currentLevel++;
    })
    .addCase(incrementCurrentGamePart, (state) => {
      state.playerData.currentGamePart++;
    })
    .addCase(incrementLifes, (state) => {
      if (state.playerData.lifes < MAX_LIFES) {
        state.playerData.lifes++;
      }
    })
    .addCase(decrementLifes, (state) => {
      if (state.playerData.lifes > 0) {
        state.playerData.lifes--;
      }
    })
    .addCase(restoreLifes, (state) => {
      state.playerData.lifes = MAX_LIFES;
    })
    .addCase(setLifes, (state, action) => {
      const isNeedUpdate = (action.payload >= 0) && (action.payload <= MAX_LIFES);
      if (isNeedUpdate) {
        state.playerData.lifes = action.payload;
      }
    })
    .addCase(subtractCoins, (state, action) => {
      state.playerData.coins -= action.payload;
    })
    .addCase(addCoins, (state, action) => {
      state.playerData.coins += action.payload;
    });
});

export {reducer};
