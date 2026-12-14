import { createReducer } from '@reduxjs/toolkit';
import { setAuth, setPlayerName } from './action';
import { getPlayerData } from '../services/player-data';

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
    });
});

export {reducer};
