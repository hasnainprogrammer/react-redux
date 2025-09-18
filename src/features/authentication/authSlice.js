import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loggedIn: false,
  username: "",
};
const authenticationSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    login(state, action) {
      state.loggedIn = true;
      state.username = action.payload;
    },
    logout(state, action) {
      state.loggedIn = false;
    },
  },
});

export const { login, logout } = authenticationSlice.actions;
export default authenticationSlice.reducer;
