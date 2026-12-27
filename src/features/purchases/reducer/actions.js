import { axiosInstance } from "../../../app/axios";
import {
  addPurchase,
  deletePurchase,
  displayPurchases,
  getPurchaseById,
} from "./slice";
export const getPurchasesAsync = (setLoading, filters) => async (dispatch) => {
  try {
    const response = await axiosInstance.get("/purchases", {
      params: {
        ...filters,
      },
    });
    dispatch(displayPurchases(response?.data));
    setLoading(false);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addPurchasesAsync = (data, success, fail) => async (dispatch) => {
  try {
    const response = await axiosInstance.post(`/purchases`, data);
    success();
    dispatch(addPurchase(response.data));
    return response.data;
  } catch (error) {
    fail();
    throw error;
  }
};
export const deletePurchasesAsync = (id, success, fail) => async (dispatch) => {
  try {
    const response = await axiosInstance.delete(`/purchases/${id}`);
    dispatch(deletePurchase(id));
    success();
    return response.data;
  } catch (error) {
    fail();
    throw error;
  }
};

export const getPurchasesByIdAsync = (id) => async (dispatch) => {
  console.log(id);

  try {
    const response = await axiosInstance.get(`/purchases/${id}`);
    dispatch(getPurchaseById(response?.data));
    return response.data;
  } catch (error) {
    throw error;
  }
};
