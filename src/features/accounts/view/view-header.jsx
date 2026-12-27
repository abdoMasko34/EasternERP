import { useTranslation } from "react-i18next";
import { Typography } from "../../components/typography";
import { UserProfileIcon } from "../../../assests/imgs";
import { ButtonHandler } from "../../components/button/button-handler";
import { useState } from "react";
import { ModalHandler } from "../../components/modal/modal-handler";
import UseLocalStorage from "../../../hooks/use-local-storage";
import { useDispatch } from "react-redux";
import { addPaymentsAsync, addRevenueAsync } from "../reducer/actions";
import { useParams } from "react-router";
import { PaymentsModalInputs, revenueModalInputs } from "../constant";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { Avatar } from "@mui/material";
const ViewHeader = ({ headOne, headTwo }) => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openRevenueModal, setOpenRevenueModal] = useState(false);
  const dispatch = useDispatch();
  const [paymentState, setPaymentsState] = UseLocalStorage("paymentState", {
    handedBy: "",
    handedTo: "",
    date: "",
    amount: 0,
    note: "",
  });
  const [revenueState, setRevenueState] = UseLocalStorage("revenueState", {
    handedBy: "",
    handedTo: "",
    date: "",
    amount: 0,
    note: "",
  });

  const PaymentsInputs = PaymentsModalInputs(paymentState);
  const RevenueInputs = revenueModalInputs(revenueState);
  return (
    <div
      style={{
        width: "100%",
        display: "grid",
        alignItems: "center",
        gridTemplateColumns: "2fr 4fr",
        gap: "10px",
        gridTemplateRows: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
        }}
      >
        <Avatar
          sx={{
            bgcolor: "primary.main",
            height: "5rem",
            width: "5rem",
            fontSize: "2rem",
          }}
        >
          {headOne?.[0]?.toUpperCase()}
        </Avatar>
        <div>
          <Typography
            variant={"h2"}
            sx={{
              margin: "8px 0",
              backgroundColor: "#eee",
              padding: "0 10px",
              borderRadius: "10px",
            }}
          >
            {headOne}
          </Typography>
          <Typography
            variant={"body2"}
            sx={{
              backgroundColor: "#eee",
              padding: "0 10px",
              borderRadius: "10px",
            }}
          >
            {headTwo}
          </Typography>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "8px",
        }}
      >
        <ButtonHandler onClick={() => setOpenAddModal(true)}>
          {t("accounts.add_payment")}
        </ButtonHandler>
        <ButtonHandler onClick={() => setOpenRevenueModal(true)}>
          {t("accounts.add_revenue")}
        </ButtonHandler>
        <ButtonHandler variant={"outlined"}>{t("actions.print")}</ButtonHandler>
      </div>

      <ModalHandler
        className="md:h-fit lg:h-fit"
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        inputs={PaymentsInputs}
        modalName={"accounts"}
        modalHeader={t("accounts.add_payment")}
        modalState={paymentState}
        setModalState={setPaymentsState}
        actionMethod={(data) => {
          dispatch(
            addPaymentsAsync(
              id,
              data,
              () => setOpenAddModal(false),
              () => {},
            ),
          );
        }}
      />
      {/* recived payments modal */}
      <ModalHandler
        className="md:h-fit lg:h-fit"
        open={openRevenueModal}
        onClose={() => setOpenRevenueModal(false)}
        inputs={RevenueInputs}
        modalName={"accounts"}
        modalHeader={t("accounts.add_revenue")}
        modalState={revenueState}
        setModalState={setRevenueState}
        actionMethod={(data) => {
          dispatch(
            addRevenueAsync(
              id,
              data,
              () => setOpenRevenueModal(false),
              () => {},
            ),
          );
        }}
      />
    </div>
  );
};

export default ViewHeader;
