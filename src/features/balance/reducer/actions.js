import { axiosInstance } from "../../../app/axios";
import { displayAllTransactions, displayTotalBalance } from "./slice";

export const getTotalBalanceAsync = () => async (dispatch) => {
  try {
    const response = await axiosInstance.get("balance/totalBalance");
    dispatch(displayTotalBalance(response?.data));
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllTransactionsAsync = () => async (dispatch) => {
  try {
    const response = await axiosInstance.get("balance/transactions");
    dispatch(displayAllTransactions(response?.data));
    return response.data;
  } catch (error) {
    throw error;
  }
};
