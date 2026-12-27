import { configureStore } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { thunk } from "redux-thunk";
import AccountReducer from "../features/accounts/reducer/slice";
import PurchaseReducer from "../features/purchases/reducer/slice";
import WarehousesReducer from "../features/warehouses/reducer/slice";
import GlobalReducer from "./global_reducer/slice";
import BalanceReducer from "../features/balance/reducer/slice";
const store = configureStore({
  reducer: {
    global: GlobalReducer,
    purchases: PurchaseReducer,
    accounts: AccountReducer,
    warehouses: WarehousesReducer,
    balance: BalanceReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(thunk),
});
export default store;
