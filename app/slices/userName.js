import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userName: "",
};
const userNameSlice = createSlice({
  name: "userNameSlice",
  initialState,
  reducers: {
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
    clearUserName: (state, action) => {
      state.userName = "";
    },
  },
});

export const { setUserName, clearUserName } = userNameSlice.actions;

export default userNameSlice.reducer;
