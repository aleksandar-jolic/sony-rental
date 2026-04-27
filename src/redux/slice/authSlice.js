import { createSlice } from '@reduxjs/toolkit';

const savedUser = localStorage.getItem('currentUser');
const parsedUser = savedUser ? JSON.parse(savedUser) : null;

const initialState = {
  currentUser: parsedUser,
  isAuthenticated: !!parsedUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.currentUser = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('currentUser', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      localStorage.removeItem('currentUser');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;