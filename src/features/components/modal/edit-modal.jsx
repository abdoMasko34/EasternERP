import { ButtonHandler } from "../button/button-handler";
import { InputHandler } from "../inputs/input-handler";
import { useTranslation } from "react-i18next";
import Modal from "./modal";
import { Grid } from "@mui/material";
import { memo, useEffect } from "react";
import { useSelector } from "react-redux";
import { getEditingItemById } from "../../../app/global_reducer/actions";

const EditModal = memo(
  ({
    children,
    open,
    onClose,
    size,
    sx,
    item,
    inputs,
    modalName,
    modalHeader,
    modalState,
    setModalState,
    searchOptions,
    actionMethod,
    ...otherProps
  }) => {
    const { t } = useTranslation();

    // useEffect(() => {}, [modalState, item, setModalState]);

    // useEffect(() => {
    //   if (!editId) return;
    //   dispatch(getEditingItemById(collectionName, params?.row.id));
    // }, [dispatch, editId, collectionName]);

    const handleChange = (value, name) => {
      setModalState({
        ...modalState,
        [name]: value,
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      actionMethod(modalState);
    };
    return (
      <Modal
        open={open}
        onClose={onClose}
        modalHeader={modalHeader}
        sx={sx}
        otherProps={otherProps}
      >
        <form onSubmit={handleSubmit} style={{ padding: "8px" }}>
          <Grid container spacing={2}>
            {inputs?.map((input) => (
              <Grid
                size={{ ...(size ? size : { xs: 12, sm: 12, md: 12, lg: 6 }) }}
                key={input.name}
                style={{
                  flexDirection: "column",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "flex-start",
                }}
              >
                <label
                  htmlFor={input.name}
                  style={{
                    fontWeight: "600",
                    width: "100%",
                    textAlign: "right",
                  }}
                >
                  {t(`${input?.label}`)}
                </label>
                <InputHandler
                  key={input?.name}
                  id={input?.name}
                  name={input?.name}
                  label={t(input?.label)}
                  selectOptions={input?.selectOptions}
                  type={input?.type}
                  fullWidth={true}
                  searchOptions={input?.searchOptions}
                  required={input.required || false}
                  value={input?.value}
                  handleChange={handleChange}
                  sx={{ margin: "10px 0" }}
                />
              </Grid>
            ))}
          </Grid>
          <div
            style={{ display: "flex", justifyContent: "end", margin: "10px 0" }}
          >
            <ButtonHandler variant="contained" type="submit">
              {t("actions.edit")}
            </ButtonHandler>
          </div>
        </form>
      </Modal>
    );
  },
);

export default EditModal;
