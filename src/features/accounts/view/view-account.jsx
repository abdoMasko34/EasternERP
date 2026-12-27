import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import ViewHeader from "./view-header";
import Tabs, { a11yProps } from "../../components/tabs/tab-handler";
import MainTable from "../../components/table/main-table";
import {
  PaymentsModalInputs,
  // RecivedPaymentsInputs,
  TransactionsHeaders,
  revenueHeaders,
  PaymentsHeaders,
} from "../constant";
import {
  deletePaymentByIdAsync,
  getAccountByIdAsync,
  getPaymentsAsync,
  getRevenueAsync,
  getTransactionsAsync,
} from "../reducer/actions";
import UseLocalStorage from "../../../hooks/use-local-storage";
import { useNavigate } from "react-router";
import TabHandler from "../../components/tabs/tab-handler";
import { Box, Card, CardContent, IconButton, Stack } from "@mui/material";
import { Typography } from "../../components/typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { green, red } from "@mui/material/colors";
function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      key={index}
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 1, minWidth: 0 }}>{children}</Box>}
    </div>
  );
}

const StatCard = ({ title, value, color }) => (
  <Card variant="outlined" sx={{ borderRadius: 3 }}>
    <CardContent>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
      <Typography variant="h5" fontWeight={700} color={color}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);

const ViewAccount = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState();
  const dispatch = useDispatch();
  const [tabValue, setTabValue] = useState(0);
  const [tabData, setTabData] = useState([]);
  const handleTabChange = (e, newValue) => {
    setTabValue(newValue);
  };

  const item = useSelector((state) => state.accounts?.accountView);
  const [paymentState, setPaymentsState] = UseLocalStorage("paymentState", {
    amount: 0,
    date: "",
    handedBy: "",
    handedTo: "",
    note: "",
  });

  // const paymentsSelector = useSelector((state) => state.accounts?.payments);
  // const revenueSelector = useSelector((state) => state.accounts?.revenue);

  // console.log(paymentsSelector);

  const paymentsSelector = useSelector((state) => state?.accounts.payments);
  const paymentsInputs = PaymentsModalInputs(paymentState);
  const types = [
    {
      label: "accounts.all",
      a11yProps: a11yProps(0),
    },
    {
      label: "accounts.payments",
      a11yProps: a11yProps(1),
    },
    { label: "accounts.recived", a11yProps: a11yProps(2) },
  ];

  const pages = [
    {
      label: "all payments",
      tableData: useSelector((state) => state.accounts?.transactions),
      pageRoute: getTransactionsAsync(id, setLoading),

      headers: TransactionsHeaders,
    },
    {
      label: "revenue",
      pageRoute: getRevenueAsync(id, setLoading),
      editInputs: paymentsInputs,
      headers: revenueHeaders,
      tableData: useSelector((state) => state.accounts?.revenue),
      deleteAction: deletePaymentByIdAsync,
    },
    {
      label: "payments",
      pageRoute: getPaymentsAsync(id, setLoading),
      editInputs: paymentsInputs,
      headers: PaymentsHeaders,
      tableData: useSelector((state) => state.accounts?.payments),
      deleteAction: deletePaymentByIdAsync,
    },
  ];

  useEffect(() => {
    dispatch(getAccountByIdAsync(id));
  }, [dispatch, id]);

  // call the page route for each tab

  useEffect(() => {
    pages[tabValue]?.pageRoute && dispatch(pages[tabValue]?.pageRoute);
  }, [tabValue]);

  return (
    <Stack spacing={1} width={"100%"}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          padding: "4px 10px",
          borderRadius: "4px",
          backgroundColor: "#fff",
          position: "relative",
          width: "100%",
          boxShadow: "0px 0px 8px 6px rgba(39, 43, 44, 0.04)",
        }}
      >
        <Box flexGrow={1}>
          <ViewHeader
            headOne={item?.name || "no data"}
            headTwo={item?.phoneNumber || "no data"}
          />
        </Box>
        <IconButton color="primary" onClick={() => navigate("/accounts")}>
          <ArrowBackIcon />
        </IconButton>
      </Stack>

      <TabHandler
        key={tabValue}
        types={types}
        handleTabs={handleTabChange}
        activeTabNum={tabValue}
      />

      {pages.map(
        ({ label, tableData, headers, deleteAction, editInputs }, i) => {
          return (
            <CustomTabPanel value={tabValue} index={i} key={i}>
              <MainTable
                  getRowClassName={(params) => {
                  console.log(params.row.type);
                  if (params?.row.type === "payment") return "received-row";
                  if (params?.row.type === "revenue") return "given-row";
                  return "";
                }}
                tableRows={5}
                tableHeight={"50vh"}
                loading={loading}
                editInputs={editInputs}
                headers={headers}
                tableData={tableData}
                deleteAction={deleteAction}
              />
            </CustomTabPanel>
          );
        },
      )}
    </Stack>
  );
};

export default ViewAccount;
