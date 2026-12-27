import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  balance: {},
  transactions: [],
};
const BalanceSlice = createSlice({
  name: "balance",
  initialState,
  reducers: {
    displayTotalBalance: (state, actions) => {
      state.balance = actions.payload;
    },
    displayAllTransactions: (state, actions) => {
      state.transactions = actions.payload;
    },
  },
});

export const { displayTotalBalance, displayAllTransactions } = BalanceSlice.actions;
export default BalanceSlice.reducer;
