import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { JSON_URL } from "../utils/api";

const initialState = {
  isLoading: false,
  error: false,
  users: [],
};

export const fetchUsers = createAsyncThunk(
  "usersSlice/fetchUsers",
  async () => {
    try {
      const res = await fetch(`${JSON_URL}/users`);
      const data = await res.json();
      return data;
    } catch (error) {
      throw new Error("Failed to fetch users");
    }
  }
);

const usersSlice = createSlice({
  name: "usersSlice",
  initialState,
  reducers: {
    setNewUsers: (state, action) => {
      state.users.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state, action) => {
        state.isLoading = true;
        state.error = false;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = false;

        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = true;
        state.isLoading = false;
      });
  },
});

export const { setNewUsers } = usersSlice.actions;

export default usersSlice.reducer;
