import { axiosInstance } from "../../app/axios";
import TableActions from "../components/table/table-actions";

const MainTableheaders = () => [
  {
    id: "itemType",
    field: "itemType",
    headerName: "table.itemType",
    type: "longText",
    flex: 2,
    minWidth: 200,
  },
  {
    id: "amount",
    field: "amount",
    type: "longText",
    headerName: "table.amount",
    flex: 2,
    minWidth: 100,
  },
  {
    id: "price",
    field: "price",
    headerName: "table.price",
    type: "longText",
    flex: 2,
    minWidth: 100,
  },
  {
    id: "note",
    field: "note",
    headerName: "table.note",
    flex: 2,
    minWidth: 100,
  },
  {
    id: "date",
    field: "date",
    type: "date",
    headerName: "table.date",
    flex: 2,
    minWidth: 100,
  },
  {
    id: "totalPrice",
    field: "totalPrice",
    headerName: "table.totalPrice",
    // size: "100px",
    type: "longText",
    flex: 2,
    minWidth: 100,
  },
  {
    id: "actions",
    field: "actions",
    cellClassName: "actios",
    type: "actions",
    headerName: "table.actions",
    minWidth: 100,
    flex: 2,
    getActions: (params) => {
      return TableActions({ params });
    },
    // getActions: ({
    //   item,
    //   editInputs,
    //   editSize,
    //   editReducer,
    //   setEditModalState,
    //   editModalState,
    //   collectionName,
    //   getElementById,
    // }) => (
    //   <TableActions
    //     view={"purchases"}
    //     item={item}
    //     inputs={editInputs}
    //     editSize={editSize}
    //     editReducer={editReducer}
    //     setEditModalState={setEditModalState}
    //     editModalState={editModalState}
    //     collectionName={collectionName}
    //     getElementById={getElementById}
    //   />
    // ),
  },
];

const PurchesInputs = ({
  infosData,
  paymentsAndExpensesData,
  storeingData,
}) => {
  return [
    [
      {
        name: "itemType",
        type: "text",
        value: infosData?.itemType || "",
        label: "table.itemType",
      },
      {
        name: "amount",
        type: "number",
        value: infosData?.amount || "",
        label: "table.amount",
      },
      {
        name: "price",
        type: "number",
        value: infosData?.price || "",
        label: "table.price",
      },
      {
        name: "informationNote",
        type: "text",
        value: infosData?.informationNote || "",
        label: "table.note",
      },
      // {
      //   name: "expenses",
      //   type: "number",
      //   value: state?.expenses || "",
      //   label: "table.expenses",
      // },
      {
        name: "date",
        type: "date",
        value: infosData?.date || new Date(),
        label: "table.date",
        // required: false,
      },
    ],
    [
      {
        name: "paymentType",
        type: "select",
        select: true,
        value: paymentsAndExpensesData?.paymentType || "cash",
        selectOptions: [
          {
            name: "paymentType.cash",
            value: "cash",
          },
          {
            name: "paymentType.debt",
            value: "debt",
          },
        ],
        label: "table.paymentType",
      },
      {
        name: "paymentAmount",
        type: "text",
        value: paymentsAndExpensesData?.paymentAmount || "",
        label: "accounts.paymentAmount",
      },
      {
        name: "handedBy",
        type: "text",
        value: paymentsAndExpensesData?.handedBy || "",
        label: "accounts.handedBy",
      },
      {
        name: "handedTo",
        type: "text",
        value: paymentsAndExpensesData?.handedTo || "",
        label: "accounts.handedTo",
      },
      {
        name: "expensesAmount",
        type: "text",
        value: paymentsAndExpensesData?.expensesAmount || "",
        label: "accounts.expensesAmount",
      },
      {
        name: "expensesNote",
        type: "text",
        value: paymentsAndExpensesData?.expensesNote || "",
        label: "accounts.expensesNote",
      },
      // {
      //   name: "store",
      //   type: "search",
      //   value: state?.store || "",
      //   label: "sidebar.wearhouses",
      //   searchOptions: async (filterState) => {
      //     try {
      //       const response = await axiosInstance.get("/whearhouse", {
      //         params: filterState,
      //       });
      //       return response.data;
      //     } catch (error) {
      //       throw error;
      //     }
      //   },
      // },
    ],
    [
      {
        name: "storeName",
        type: "text",
        value: storeingData?.storeName || "",
        label: "warehouse.name",
      },
      {
        name: "storeAmount",
        type: "text",
        value: storeingData?.storeAmount || "",
        label: "warehouse.storingAmount",
      },
    ],
  ];
};
const editPruchaseInputs = (state) => {
  return [
    {
      name: "itemType",
      type: "text",
      value: state.itemType || "",
      label: "table.itemType",
    },
    {
      name: "amount",
      type: "number",
      value: state?.amount || "",
      label: "table.amount",
    },
    {
      name: "price",
      type: "number",
      value: state?.price || "",
      label: "table.price",
    },
    {
      name: "note",
      type: "text",
      value: state?.note || "",
      label: "table.note",
    },
    {
      name: "paymentType",
      type: "select",
      select: true,
      value: state?.paymentType || "cash",
      selectOptions: [
        {
          name: "paymentType.cash",
          value: "cash",
        },
        {
          name: "paymentType.debt",
          value: "debt",
        },
      ],
      label: "table.paymentType",
    },
    {
      name: "expenses",
      type: "number",
      value: state?.expenses || "",
      label: "table.expenses",
    },
    // {
    //   name: "client",
    //   type: "search",
    //   value: state?.client || "",
    //   label: "table.client",
    //   searchOptions: getAllCollectionFromDb("accounts"),
    // },
    {
      name: "date",
      type: "date",
      value: state?.date || new Date(),
      label: "table.date",
      // required: false,
    },
  ];
};

const purchaseFilters = (state) => {
  return [
    [
      {
        name: "searchBy",
        type: "select",
        select: true,
        size: "150px",
        value: "" || state?.searchBy,
        selectOptions: [
          {
            name: "table.itemType",
            value: "itemType",
          },
          {
            name: "table.price",
            value: "price",
          },
        ],
        label: "table.paymentType",
      },
      {
        name: "search",
        type: "text",
        value: state?.search || "",
        label: "actions.search",
        placeholder: "actions.search",
      },
    ],
    [
      {
        name: "date",
        type: "date",
        value: state?.date || "",
        label: "table.date",
      },
      {
        name: "price",
        type: "text",
        value: state?.price || "",
        label: "table.price",
        placeholder: "table.price",
      },
    ],
  ];
};

export { MainTableheaders, PurchesInputs, editPruchaseInputs, purchaseFilters };
