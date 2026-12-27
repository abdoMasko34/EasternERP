import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  purchase: {},
  purchases: [],
  purchasesToEdit: {},
};
const PurchasesSlice = createSlice({
  name: "purchases",
  initialState,
  reducers: {
    displayPurchases: (state, actions) => {
      state.purchases = actions.payload;
    },
    addPurchase: (state, { payload }) => {
      state.purchases.unshift(payload);
    },
    getPurchaseToEdit: (state, actions) => {
      state.purchasesToEdit = actions.payload;
    },
    deletePurchase: (state, { payload }) => {
      state.purchases = state.purchases.filter((el) => el.id !== payload);
    },
    getPurchaseById: (state, { payload }) => {
      state.purchase = payload;
    },
  },
});

export const {
  displayPurchases,
  getPurchaseToEdit,
  addPurchase,
  deletePurchase,
  getPurchaseById,
} = PurchasesSlice.actions;
export default PurchasesSlice.reducer;
