import { ButtonHandler } from "../button/button-handler";
import { useTranslation } from "react-i18next";
import { Typography } from "../typography";
import { useDispatch } from "react-redux";
import Modal from "./modal";

const DeleteModal = ({
  children,
  open,
  deleteReducer,
  onClose,
  sx,
  modalHeader,
  actionMethod,
  collectionName,
  item,
  modalName,
  deleteTitle,
  deleteAction,
  ...otherProps
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const confirmDeleting = () => {
    if (!item.parentId) {
      dispatch(deleteAction(item.id, onClose, () => {}));
    } else {
      dispatch(deleteAction(item.parentId, item.id, onClose, () => {}));
    }
  };
  return (
    <Modal
      className={"md:h-44 lg:h-44"}
      open={open}
      onClose={onClose}
      modalHeader={modalHeader || "modal header"}
      sx={sx}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "30px 0",
          fontSize: "1.2rem",
          textAlign: "center",
        }}
      >
        <Typography variant={"h4"} sx={{ fontWeight: "600", margin: "0 10px" }}>
          {item?.name || deleteTitle}
        </Typography>
        {t("actions.delete_confirm")}
      </div>
      <div style={{ display: "flex", justifyContent: "end" }}>
        <ButtonHandler
          className={"bg-red-700 hover:bg-red-600"}
          variant="outlined"
          color="error"
          type="submit"
          onClick={() => confirmDeleting(item)}
        >
          {t("actions.delete")}
        </ButtonHandler>
      </div>
    </Modal>
  );
};
export default DeleteModal;
