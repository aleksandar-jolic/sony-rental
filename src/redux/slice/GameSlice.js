import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  games: [{id: 1, name: 'Call of Duty'},{id: 2, name: 'FIFA 2026'},{id: 3, name: 'Witcher 3'},{id: 4, name: 'World of Warcraft'},{id: 5, name: 'PES 2022'}],
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
    reducers: {
    setGame: (state, action) => {
      state.games = action.payload;
    },
    removeGame: (state, action) => {
      state.games = state.games.filter(game => game.id !== action.payload);
    }
  },
});

export const { setGame, removeGame } = gameSlice.actions;
export const gameReducer = gameSlice.reducer;