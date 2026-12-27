import { axiosInstance } from "../axios";
import { getEditingItem } from "./slice";

// export const getAccountsAsync =
//   (setLoading, filterState) => async (dispatch) => {
//     try {
//       const response = await axiosInstance.get("/accounts", {
//         params: filterState,
//       });
//       dispatch(displayAccounts(response?.data));
//       setLoading(false);
//       return response.data;
//     } catch (error) {
//       throw error;
//     }
//   };
export const getEditingItemById = (endpoint, id) => async (dispatch) => {
  try {
    const response = await axiosInstance.get(`/${endpoint}/${id}`);
    dispatch(getEditingItem(response?.data));
    return response.data;
  } catch (error) {
    throw error;
  }
};
