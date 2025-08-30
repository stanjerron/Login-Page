import { createSlice } from "@reduxjs/toolkit";

const signupSlice = createSlice({
  name: "signup",
  initialState: {
    newUser: null,
    status: "idle", // idle | success | error
  },
  reducers: {
    signupSuccess: (state, action) => {
      state.newUser = action.payload;
      state.status = "success";
    },
    signupFailure: (state) => {
      state.status = "error";
    },
  },
});

export const { signupSuccess, signupFailure } = signupSlice.actions;
export default signupSlice.reducer;
