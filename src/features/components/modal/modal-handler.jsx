import { ButtonHandler } from "../button/button-handler";
import { InputHandler } from "../inputs/input-handler";
import { useTranslation } from "react-i18next";
import Modal from "./modal";

export const ModalHandler = ({
  children,
  open,
  onClose,
  sx,
  ifAuth,
  inputs,
  modalHeader,
  modalState,
  setModalState,
  searchOptions,
  actionMethod,
  modalName,
  className,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const handleChange = (value, name) => {
    setModalState({
      ...modalState,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(modalState);

    actionMethod(modalState);
  };
  return (
    <Modal
      className={className}
      open={open}
      onClose={onClose}
      modalHeader={modalHeader}
      sx={sx}
      otherProps={otherProps}
    >
      <form onSubmit={handleSubmit} style={{ padding: "8px" }}>
        <div
          style={{
            display: "grid",
            columnGap: "10px",
            gridTemplateRows: "auto",
            gridTemplateColumns:
              Object.entries(inputs).length > 4 ? "1fr 1fr" : "1fr",
          }}
        >
          {inputs.map((input) => (
            <div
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
                {t(`${input.label}`)}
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
                sx={{ margin: "5px 0" }}
              />
            </div>
          ))}
        </div>
        <div className="my-2" style={{ display: "flex", justifyContent: "end" }}>
          <ButtonHandler variant="contained" type="submit">
            {t("actions.submit")}
          </ButtonHandler>
        </div>
      </form>
    </Modal>
  );
};
