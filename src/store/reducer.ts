import { createReducer } from '@reduxjs/toolkit';
import { setAuth, setPlayerName, setAvatar } from './action';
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
    })
    .addCase(setAvatar, (state, action) => {
      state.playerData.avatar = action.payload;
    });
});

export {reducer};
