import { axiosInstance } from "../../../app/axios";
import {
  addAccount,
  getAccountById,
  deleteAccount,
  displayAccounts,
  editAccount,
  displayTransactions,
  addPayments,
  displayPayments,
  deletePayment,
  displayRevenue,
  addRevenue,
} from "./slice";
    
export const getAccountsAsync =
  (setLoading, filterState) => async (dispatch) => {
    try {
      const response = await axiosInstance.get("/accounts", {
        params: filterState,
      });
      dispatch(displayAccounts(response?.data));
      setLoading(false);
      return response.data;
    } catch (error) {
      throw error;
    }
  };
export const getAccountByIdAsync = (id) => async (dispatch) => {
  try {
    const response = await axiosInstance.get(`/accounts/${id}`);
    dispatch(getAccountById(response?.data));
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const addAccountAsync = (data, success, fail) => async (dispatch) => {
  try {
    const response = await axiosInstance.post("/accounts", data);
    dispatch(addAccount(response?.data));
    success();
    return response.data;
  } catch (error) {
    fail();
    throw error;
  }
};

export const editAccountAsync = (item, success, fail) => async (dispatch) => {
  try {
    const response = await axiosInstance.put(`/accounts/${item.id}`, item);
    dispatch(editAccount(response?.data));
    success();
    return response.data;
  } catch (error) {
    fail();
    throw error;
  }
};

export const deleteAccountAsync = (id, success, fail) => async (dispatch) => {
  try {
    const response = await axiosInstance.delete(`/accounts/${id}`);
    dispatch(deleteAccount(id));
    success();
    return response.data;
  } catch (error) {
    fail();
    throw error;
  }
};

// transactions

export const getTransactionsAsync = (id, setLoading) => async (dispatch) => {
  try {
    const response = await axiosInstance.get(`transactions/${id}/transactions`);
    dispatch(displayTransactions(response?.data));
    setLoading(false);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// payments

export const getPaymentsAsync = (id, setLoading) => async (dispatch) => {
  try {
    const response = await axiosInstance.get(`/accounts/${id}/payments`);
    dispatch(displayPayments(response?.data));
    setLoading(false);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addPaymentsAsync =
  (accId, payments, success, fail) => async (dispatch) => {
    try {
      const response = await axiosInstance.post(
        `/accounts/${accId}/payments`,
        payments,
      );
      dispatch(addPayments(payments));
      success();
      return response.data;
    } catch (error) {
      fail();
      throw error;
    }
  };

export const deletePaymentByIdAsync =
  (accId, itemId, success, fail) => async (dispatch) => {
    try {
      const response = await axiosInstance.delete(
        `/accounts/${accId}/payments/${itemId}`,
      );
      dispatch(deletePayment(itemId));
      success();
      return response.data;
    } catch (error) {
      fail();
      throw error;
    }
  };

// revenue

export const getRevenueAsync = (id, setLoading) => async (dispatch) => {
  try {
    const response = await axiosInstance.get(`/accounts/${id}/revenue`);
    dispatch(displayRevenue(response?.data));
    setLoading(false);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const addRevenueAsync =
  (accId, revenue, success, fail) => async (dispatch) => {
    try {
      const response = await axiosInstance.post(
        `/accounts/${accId}/revenue`,
        revenue,
      );
      dispatch(addRevenue(revenue));
      success();
      return response.data;
    } catch (error) {
      fail();
      throw error;
    }
  };

// debts
