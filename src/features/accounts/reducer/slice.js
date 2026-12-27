import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  accounts: [],
  accountView: {},
  accountToEdit: {},
  transactions: [],
  payments: [],
  revenue: [],
};
const AccountSlice = createSlice({
  name: "accounts",
  initialState, 
  reducers: {
    displayAccounts: (state, actions) => {
      state.accounts = actions.payload;
    },
    getItemToEdit: (state, actions) => {
      state.accountToEdit = actions.payload;
    },
    getAccountById: (state, { payload }) => {
      state.accountView = payload;
    },
    editAccount: (state, { payload }) => {
      let idx = state.accounts.findIndex((el) => el.id == payload?.id);

      state.accounts[idx] = payload;
    },
    addAccount: (state, { payload }) => {
      console.log(payload);

      state.accounts.unshift(payload);
    },
    deleteAccount: (state, { payload }) => {
      state.accounts = state.accounts.filter((el) => el.id !== payload);
    },
    displayTransactions: (state, actions) => {
      state.transactions = actions.payload;
    },
    displayPayments: (state, actions) => {
      state.payments = actions.payload;
    },
    addPayments: (state, actions) => {
      console.log(actions.payload);

      state.payments.unshift(actions.payload);
    },
    deletePayment: (state, { payload }) => {
      state.payments = state.payments.filter((el) => el.id !== payload);
    },
    displayRevenue: (state, { payload }) => {
      state.revenue = payload;
    },
    addRevenue: (state, { payload }) => {
      state.revenue.unshift(payload);
    },
  },
});

export const {
  displayAccounts,
  addAccount,
  getItemToEdit,
  getAccountById,
  editAccount,
  deleteAccount,
  displayTransactions,
  displayPayments,
  addPayments,
  deletePayment,
  displayRevenue,
  addRevenue,
} = AccountSlice.actions;
export default AccountSlice.reducer;
