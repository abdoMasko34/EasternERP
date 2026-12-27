import React, { useState } from "react";
import { ButtonHandler } from "../../components/button/button-handler";
import { InputHandler } from "../../components/inputs/input-handler";
import { useTranslation } from "react-i18next";
import UseLocalStorage from "../../../hooks/use-local-storage";
import { PurchesInputs } from "../constant";
import { Typography } from "../../components/typography";
import { axiosInstance } from "../../../app/axios";
import { useDispatch } from "react-redux";
import { addPurchasesAsync } from "../reducer/actions";
import { useNavigate } from "react-router";
import Notification from "../../components/modal/notification";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import StepperComponent from "../../components/stepper";
import { Box } from "@mui/material";
import InfosPage from "../adding-pages/infos-page";
import PaymentsAndExpenses from "../adding-pages/payments-and-expenses";
import StoreAndOther from "../adding-pages/store-and-other";
// import HotelIcon from "@mui/icons-material/Hotel";
// import RepeatIcon from "@mui/icons-material/Repeat";

const AddPurchasePage = ({ ...otherProps }) => {
  const { t } = useTranslation();
  const nextButtonRef = React.useRef(null);

  // const dispatch = useDispatch();
  // const navigate = useNavigate();
  // const [openNotify, setOpenNotify] = useState(false);
  // const [clientStatus, setClientStatus] = useState("newClient");
  // const [client, setClient] = useState("");
  // const [clientId, setClientId] = useState("");
  // steps
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [purchasesFormData, setPurchasesFormData] = useState({
    infosData: {
      itemType: "",
      amount: "",
      price: "",
      informationNote: "",
      date: "",
    },
    paymentsAndExpensesData: {
      paymentType: "",
      paymentAmount: "",
      handedBy: "",
      handedTo: "",
      paymentDate: "",
      paymentNote: "",
      expensesAmount: "",
      expensesNote: "",
    },
    storeingData: {
      storeName: "",
      storeAmount: "",
    },
  });

  console.log(purchasesFormData);

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };
  const handleNextStep = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  // const [purchaseState, setPurchaseState] = UseLocalStorage("purchaseState", {
  //   itemType: "",
  //   amount: 0,
  //   price: 0,
  //   note: "",
  //   expenses: 0,
  //   totalPrice: 0,
  //   paymentType: "cash",
  //   date: new Date(),
  //   store: "",
  // });

  const purchesInputs = PurchesInputs(purchasesFormData);

  // const handleChange = (value, name) => {
  //   setPurchaseState({
  //     ...purchaseState,
  //     [name]: value,
  //   });
  // };

  const updateSection = (section, name, value) => {
    setPurchasesFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: value,
      },
    }));
  };
  const handleInfoSubmit = async (e) => {
    e.preventDefault();
    console.log("submit purchase");

    handleNextStep();

    // dispatch(
    //   addPurchasesAsync(
    //     {
    //       ...purchaseState,
    //       ...(client !== "" ? { client: client } : { clientId: clientId }),
    //       // clientId: "",
    //     },
    //     () => {
    //       navigate("/purchases");
    //       setOpenNotify(true);
    //       handleNextStep();
    //     },
    //     () => {},
    //   ),
    // );
  };

  const handlePaymentsSubmit = async (e) => {
    e.preventDefault();
    console.log("submit purchase");

    handleNextStep();
  };

  const handleSubmitAll = async (e) => {
    e.preventDefault();

    console.log("All data", purchasesFormData);
  };

  return (
    <div className="bg-white rounded shadow-2xl p-2">
      <Typography variant={"h2"}>{t("purchases.add_new")}</Typography>
      <StepperComponent
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        skipped={skipped}
        setSkipped={setSkipped}
        steps={[
          {
            label: "informations",
            page: (
              <InfosPage
                data={purchasesFormData.infosData}
                purchesInputs={purchesInputs}
                handleBack={handleBack}
                updateSection={updateSection}
                handleSubmit={handleInfoSubmit}
                nextButtonRef={nextButtonRef}
              />
            ),
          },
          {
            label: "Payments and expenses",

            page: (
              <PaymentsAndExpenses
                handleBack={handleBack}
                purchesInputs={purchesInputs}
                updateSection={updateSection}
                handleSubmit={handlePaymentsSubmit}
                nextButtonRef={nextButtonRef}
                data={purchasesFormData.paymentsAndExpensesData}
              />
            ),
          },
          {
            label: "wake up",
            page: (
              <StoreAndOther
                handleBack={handleBack}
                purchesInputs={purchesInputs}
                updateSection={updateSection}
                handleSubmit={handleSubmitAll}
                data={purchasesFormData.storeingData}
              />
            ),
          },
        ]}
      />
    </div>
  );
};

export default AddPurchasePage;
