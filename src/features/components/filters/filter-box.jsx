import { useState } from "react";
import { ButtonHandler } from "../button/button-handler";
import { InputHandler } from "../inputs/input-handler";
import { useTranslation } from "react-i18next";
import { ModalHandler } from "../modal/modal-handler";
import { useDispatch } from "react-redux";

const FilterBox = ({
  inputs,
  modalState,
  setModalState,
  reduxAction,
  firebaseAction,
  timestamp,
  modalName,
  modalHeader,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "120px 1fr",
          gridTemplateRows: "auto",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ButtonHandler
          fullWidth
          color="primary"
          sx={{ margin: "15px auto" }}
          variant="containd"
          onClick={() => setOpen(true)}
        >
          {t("actions.add")}
        </ButtonHandler>
        <InputHandler type="text" fullWidth search />
      </div>
      <ModalHandler
        open={open}
        onClose={() => setOpen(false)}
        inputs={inputs}
        modalHeader={t(modalHeader)}
        modalState={modalState}
        modalName={modalName}
        setModalState={setModalState}
        actionMethod={(data) => {
          dispatch(
            reduxAction({
              ...data,
            })
          );
          firebaseAction(modalName, data, setOpen(false), () =>
            console.log("fail in adding data")
          );
        }}
      />
    </div>
  );
};

export default FilterBox;
