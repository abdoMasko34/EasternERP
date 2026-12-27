import { axiosInstance } from "../../../app/axios";
import { addWareHouse, displayWareHouses } from "./slice";
export const getWareHousesAsync = (setLoading) => async (dispatch) => {
  try {
    const response = await axiosInstance.get("/warehouses");
    dispatch(displayWareHouses(response?.data));
    setLoading(false);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addWareHouseAsync = (data, success, fail) => async (dispatch) => {
  try {
    const response = await axiosInstance.post("/warehouses");
    dispatch(addWareHouse(response?.data));
    success(false);
    return response.data;
  } catch (error) {
    fail();
    throw error;
  }
};
