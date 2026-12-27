import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import MainTable from "../components/table/main-table";
import { useDispatch, useSelector } from "react-redux";
import UseLocalStorage from "../../hooks/use-local-storage";
import { editPruchaseInputs, MainTableheaders } from "./constant";
import PurchaseFilter from "./view/purchase-filter";
import { deletePurchasesAsync, getPurchasesAsync } from "./reducer/actions";
import { getPurchaseToEdit } from "./reducer/slice";

function Purchases() {
  const [purchaseState, setPurchaseState] = UseLocalStorage("purchaseState", {
    itemType: "",
    amount: 0,
    price: 0,
    note: "",
    expenses: 0,
    totalPrice: 0,
    paymentType: "cash",
    date: new Date(),
  });
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);

  const editPurchaseItem = useSelector(
    (state) => state.purchases?.purchasesToEdit,
  );

  const purchasesSelector = useSelector((state) => state.purchases?.purchases);

  // console.log(purchasesSelector);

  const [editState, setEditState] = UseLocalStorage("editPurchaseState", {
    itemType: "",
    amount: 0,
    price: 0,
    note: "",
    expenses: "",
    totalPrice: 0,
    paymentType: "",
    clientId: "",
  });

  const [purchaseFilterState, setPurchaseFiltersState] = UseLocalStorage(
    "purchaseFilterState",
    {
      // searchBy: "",
      // itemType: "",
      price: 0,
      date: "",
    },
  );

  useEffect(() => {
    dispatch(getPurchasesAsync(setLoading, purchaseFilterState));
  }, [dispatch, purchaseFilterState]);

  useEffect(() => {
    setEditState({
      itemType: editPurchaseItem?.itemType,
      amount: editPurchaseItem?.amount,
      price: editPurchaseItem?.price,
      note: editPurchaseItem?.note,
      expenses: editPurchaseItem?.expenses,
      totalPrice: editPurchaseItem?.totalPrice,
      paymentType: editPurchaseItem?.paymentType,
      clientId: editPurchaseItem?.clientId,
      ...editState,
    });
  }, [editPurchaseItem]);

  return (
    <div className="bg-white rounded shadow-lg my-1">
      <PurchaseFilter
        purchaseState={purchaseState}
        setPurchaseState={setPurchaseState}
        filterState={purchaseFilterState}
        setFiltersState={setPurchaseFiltersState}
      />
      <MainTable
        tableRows={8}
        deleteAction={deletePurchasesAsync}
        deleteTitle={`${t("this")}${t("purchases.purchase")}`}
        collectionName={"purchases"}
        getElemntById={getPurchaseToEdit}
        editInputs={editPruchaseInputs(editState)}
        setEditModalState={setEditState}
        tableHeight={"60vh"}
        headers={MainTableheaders}
        tableData={purchasesSelector}
        loading={loading}
      />
    </div>
  );
}

export default Purchases;
