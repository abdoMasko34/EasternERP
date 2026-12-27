import TableActions from "../components/table/table-actions";

import { t } from "i18next";
const MainTableheaders = ({ onDelete, onEdit }) => {
  return [
    {
      field: "name",
      type: "longText",
      headerName: "accounts.name",
      minWidth: 200,
      flex: 2,
    },
    {
      field: "phoneNumber",
      type: "longText",
      headerName: "accounts.phoneNumber",
      minWidth: 200,
      flex: 2,
    },
    {
      field: "actions",
      type: "actions",
      headerName: "table.actions",
      width: 100,
      cellClassName: "actions",
      flex: 1,
      getActions: (params) => {
        return TableActions({ params, onDelete, onEdit });
      },
    },
  ];
};

const PaymentsHeaders = (state) => [
  {
    id: "date",
    field: "date",
    type: "longText",
    headerName: "accounts.date",
    flex: 2,
    minWidth: 200,
    renderHeader: (params) => <strong>{t("accounts.date")}</strong>,
  },

  {
    id: "handedBy",
    field: "handedBy",
    type: "longText",
    headerName: "accounts.handedBy",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "handedTo",
    field: "handedTo",
    type: "longText",
    headerName: "accounts.handedTo",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "amount",
    field: "amount",
    type: "longText",
    headerName: "accounts.amount",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "note",
    field: "note",
    type: "longText",
    headerName: "table.note",
    flex: 2,
    minWidth: 200,
  },
];

const TransactionsHeaders = () => [
  // { id: "handedBy", label: "accounts.handedBy", minWidth: 100 },
  {
    id: "date",
    field: "date",
    type: "longText",
    headerName: "accounts.date",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "handedBy",
    field: "handedBy",
    type: "longText",
    headerName: "accounts.handedBy",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "handedTo",
    field: "handedTo",
    type: "longText",
    headerName: "accounts.handedTo",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "amount",
    field: "amount",
    type: "longText",
    headerName: "table.amount",
    flex: 2,
    minWidth: 200,
    // cellClassName: (params) => {
    //   if (params.value > 1000) return "high-amount";
    //   if (params.value < 0) return "negative-amount";
    //   return "normal-amount";
    // },
  },
  {
    id: "note",
    field: "note",
    type: "longText",
    headerName: "table.note",
    flex: 2,
    minWidth: 200,
  },
];

const revenueHeaders = () => [
  {
    id: "date",
    field: "date",
    type: "longText",
    headerName: "accounts.date",
    flex: 2,
  },
  {
    id: "handedBy",
    field: "handedBy",
    type: "longText",
    headerName: "accounts.handedBy",
    flex: 2,
  },
  {
    id: "handedTo",
    field: "handedTo",
    type: "longText",
    headerName: "accounts.handedTo",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "amount",
    field: "amount",
    type: "longText",
    headerName: "accounts.amount",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "note",
    field: "note",
    type: "longText",
    headerName: "table.note",
    flex: 2,
    minWidth: 200,
  },
];

const AccountModalInputs = (state) => {
  return [
    {
      name: "name",
      type: "text",
      value: state?.name || "",
      label: "accounts.name",
    },
    {
      name: "phoneNumber",
      type: "text",
      value: state?.phoneNumber || "",
      label: "accounts.phoneNumber",
    },
  ];
};

const EditAccountModalInputs = (state) => {
  return [
    {
      name: "name",
      type: "text",
      value: state?.name || "",
      label: "accounts.name",
    },
    {
      name: "phoneNumber",
      type: "text",
      value: state?.phoneNumber || "",
      label: "accounts.phoneNumber",
    },
  ];
};

const accountFilters = (state) => {
  return [
    {
      name: "name",
      type: "text",
      value: state?.name || "",
      label: "accounts.name",
      placeholder: "accounts.name",
    },
    {
      name: "phoneNumber",
      type: "Number",
      value: state?.phoneNumber || "",
      label: "accounts.phoneNumber",
      placeholder: "accounts.phoneNumber",
    },
  ];
};
const PaymentsModalInputs = (state) => [
  {
    name: "amount",
    type: "text",
    value: state?.amount || "",
    label: "accounts.amount",
  },
  {
    name: "handedBy",
    type: "text",
    value: state.handedBy || "",
    label: "accounts.handedBy",
  },
  {
    name: "handedTo",
    type: "text",
    value: state.handedTo || "",
    label: "accounts.handedTo",
  },
  {
    name: "date",
    type: "date",
    value: state?.date || "",
    label: "accounts.date",
  },
  {
    name: "note",
    type: "text",
    value: state?.note || "",
    label: "table.note",
  },
];

const revenueModalInputs = (state) => [
  {
    name: "amount",
    type: "text",
    value: state?.amount || "",
    label: "accounts.amount",
  },
  {
    name: "handedBy",
    type: "text",
    value: state.handedBy || "",
    label: "accounts.handedBy",
  },
  {
    name: "handedTo",
    type: "text",
    value: state.handedTo || "",
    label: "accounts.handedTo",
  },
  {
    name: "date",
    type: "date",
    value: state?.date || "",
    label: "accounts.date",
  },
  {
    name: "note",
    type: "text",
    value: state?.note || "",
    label: "table.note",
  },
];

export {
  MainTableheaders,
  revenueHeaders,
  PaymentsHeaders,
  TransactionsHeaders,
  PaymentsModalInputs,
  AccountModalInputs,
  EditAccountModalInputs,
  accountFilters,
  revenueModalInputs,
};
