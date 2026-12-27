import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  warehouses: [],
};
const WareHousesSlice = createSlice({
  name: "warehouses",
  initialState,
  reducers: {
    displayWareHouses: (state, actions) => {
      state.warehouses = actions.payload;
    },
    addWareHouse: (state, { payload }) => {
      state.warehouses.unshift(payload);
    },
  },
});

export const { displayWareHouses, addWareHouse } = WareHousesSlice.actions;
export default WareHousesSlice.reducer;
