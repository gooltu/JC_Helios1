import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AppState {
  phoneNumber: string;
  isRegistered: boolean;
}

const initialState: AppState = {
  phoneNumber: '',
  isRegistered: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setPhoneNumber: (state, action: PayloadAction<string>) => {
      state.phoneNumber = action.payload;
    },
    finishRegistration: (state) => {
      state.isRegistered = true;
    },
  },
});

export const { setPhoneNumber, finishRegistration } = appSlice.actions;
export default appSlice.reducer;
