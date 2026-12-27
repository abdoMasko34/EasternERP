import { useTranslation } from "react-i18next";
import MainTable from "../components/table/main-table";
import { Typography } from "../components/typography";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllTransactionsAsync,
  getTotalBalanceAsync,
} from "./reducer/actions";

import { red, green } from "@mui/material/colors";

const balanceHeaders = ({ t }) => { 
  return [
    {
      field: "amount",
      type: "number",
      headerName: "balance.amount",
      minWidth: 200,
      flex: 2,
    },
    {
      field: "type",
      type: "longText",
      headerName: "balance.balanceType",
      minWidth: 200,
      flex: 2,
      renderCell: ({ value }) => {
        return (
          <Box
            sx={{
              backgroundColor: value === "payment" ? red[50] : green[50],
              width: "80%",
              height: "80%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: value === "payment" ? red[600] : green[600],
              fontWeight: "700",
              borderRadius: "20px",
            }}
          >
            {t(`balance.${value}`)}
          </Box>
        );
      },
    },
    {
      field: "note",
      type: "longText",
      headerName: "balance.reason",
      minWidth: 200,
      flex: 2,
    },
    {
      field: "handedBy",
      type: "longText",
      headerName: "balance.receivedFrom",
      minWidth: 200,
      flex: 2,
    },
    {
      field: "handedTo",
      type: "longText",
      headerName: "balance.givenTo",
      minWidth: 200,
      flex: 2,
    },
    // {
    //   field: "actions",
    //   type: "actions",
    //   headerName: "table.actions",
    //   width: 100,
    //   cellClassName: "actions",
    //   flex: 1,
    //   //   getActions: (params) => {
    //   //     return TableActions({ params, onDelete, onEdit });
    //   //   },
    // },
  ];
};

const BalanceStatistics = (balance) => {
  console.log("balance", balance);
  return [
    {
      title: "balance.totalBalance",
      value: balance.totalBalance,
      color: balance.totalBalance < 0 ? "red" : "green",
      balanceStyle: {
        borderRight: "4px solid",
        borderRightColor: balance.totalBalance < 0 ? "red" : "green",
      },
    },
    {
      title: "balance.totalRevenues",
      value: balance.totalRevenues,
      color: "green",
      balanceStyle: {
        borderRight: "4px solid",
        borderRightColor: "green",
      },
    },
    {
      title: "balance.totalPayments",
      value: balance.totalPayments,
      color: "red",
      balanceStyle: {
        borderRight: "4px solid",
        borderRightColor: "red",
      },
    },
    {
      title: "balance.totalDebts",
      value: balance.totalDebts,
      color: "red",
      balanceStyle: {
        borderRight: "4px solid",
        borderRightColor: "red",
      },
    },
  ];
};

const BalanceStatisticsCard = ({ title, value, color, balanceStyle }) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      p: 2,
      borderRadius: 2,
      boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.1)",
      backgroundColor: "#fff",
      ...balanceStyle,
    }}
  >
    <Typography variant="body2" color="text.secondary">
      {title}
    </Typography>
    <Typography
      variant="h5"
      fontWeight={700}
      sx={{ color: value > 0 ? "green" : "red" }}
    >
      {value} $
    </Typography>
  </Box>
);

const Balance = () => {
  const { t } = useTranslation();

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getTotalBalanceAsync(false));
    dispatch(getAllTransactionsAsync(false));
  }, []);
  const balanceSelector = useSelector((state) => state.balance?.balance);
  const transactionsSelector = useSelector(
    (state) => state.balance?.transactions,
  );
  // console.log(balanceSelector);

  // const [balanceState, setBalanceState] = useState({
  //   totalBalance: balanceSelector?.totalBalance || 0,
  //   totalRevenues: balanceSelector?.totalRevenues || 0,
  //   totalPayments: balanceSelector?.totalPayments || 0,
  //   totalDebts: balanceSelector?.totalDebts || 0,
  // });

  const headers = () => balanceHeaders({ t });
  return (
    <div className="balance">
      <Box
        sx={{ display: "flex", justifyContent: "space-around", gap: 2, mb: 2 }}
      >
        {BalanceStatistics(balanceSelector).map((stat, index) => (
          <BalanceStatisticsCard
            key={index}
            title={t(stat.title)}
            value={stat.value}
            color={stat.color}
            balanceStyle={stat?.balanceStyle}
          />
        ))}
      </Box>
      <MainTable
        tableData={transactionsSelector}
        collectionName="balance"
        headers={headers}
        // headers={["Date", "Description", "Amount", "Balance"]}
      />
    </div>
  );
};

export default Balance;
