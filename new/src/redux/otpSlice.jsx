// src/redux/otpSlice.jsx
import { createSlice } from "@reduxjs/toolkit";

const otpSlice = createSlice({
  name: "otp",
  initialState: {
    generatedOtp: null,
    isVerified: false,
    error: null,
  },
  reducers: {
    generateOtp: (state) => {
      // Generate 6-digit OTP
      state.generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      state.isVerified = false;
      state.error = null;
    },
    verifyOtp: (state, action) => {
      if (state.generatedOtp === action.payload) {
        state.isVerified = true;
        state.error = null;
      } else {
        state.isVerified = false;
        state.error = "Invalid OTP";
      }
    },
    resetOtp: (state) => {
      state.generatedOtp = null;
      state.isVerified = false;
      state.error = null;
    }
  },
});

// ✅ export actions
export const { generateOtp, verifyOtp, resetOtp } = otpSlice.actions;

// ✅ export reducer
export default otpSlice.reducer;
