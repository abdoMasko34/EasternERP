import { useTranslation } from "react-i18next";
import UseLocalStorage from "../../hooks/use-local-storage";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import MainTable from "../components/table/main-table";
import { EditAccountModalInputs, MainTableheaders } from "./constant";
import {
  deleteAccountAsync,
  editAccountAsync,
  getAccountsAsync,
} from "./reducer/actions";
import AccountsFilter from "./components/accounts-filter";
import { Box, Grid, Stack } from "@mui/material";

const Accounts = () => {
  const accountsSelector = useSelector((state) => state.accounts.accounts);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const editingItem = useSelector((state) => state.global?.editingItem);

  const [accountState, setAccountState] = UseLocalStorage("accountState", {
    name: "",
    phoneNumber: "",
  });
  const [editAccountState, setEditAccountState] = UseLocalStorage(
    "editAccountState",
    {
      name: "",
      phoneNumber: "",
    },
  );

  const [filterState, setFilterState] = useState({
    name: "",
    phoneNumber: "",
  });
  const editAccountInput = EditAccountModalInputs(editAccountState);

  useEffect(() => {
    try {
      dispatch(getAccountsAsync(setLoading, filterState));
      setLoading(true);
    } catch (error) {
      setLoading(false);
    }
  }, [dispatch, filterState]);

  useEffect(() => {
    if (!editingItem) return;
    setEditAccountState(editingItem);
  }, [editingItem, setEditAccountState]);

  return (
    <Box>
      <AccountsFilter
        accountState={accountState}
        setAccountState={setAccountState}
        filterState={filterState}
        setFiltersState={setFilterState}
      />
      <MainTable
        // editSize={{ xs: 12, sm: 12, md: 12, lg: 12 }}
        // tableRows={8}
        Sx={{ marginTop: "1rem" }}
        tableData={accountsSelector}
        headers={MainTableheaders}
        deleteAction={deleteAccountAsync}
        collectionName={"accounts"}
        editReducer={editAccountAsync}
        loading={loading}
        editInputs={editAccountInput}
        editModalState={editAccountState}
        setEditModalState={setEditAccountState}
        // tableHeight={"60vh"}
      />
    </Box>
  );
};

export default Accounts;
