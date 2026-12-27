import React, { useState } from "react";
import Modal from "../../components/modal/modal";
import { useTranslation } from "react-i18next";
import { InputHandler } from "../../components/inputs/input-handler";
import { ButtonHandler } from "../../components/button/button-handler";
import { axiosInstance } from "../../../app/axios";

const PurchaseAddModal = ({
  className,
  open,
  onClose,
  modalHeader,
  sx,
  modalState,
  setModalState,
  actionMethod,
  inputs,
  ...otherProps
}) => {
  const { t } = useTranslation();
  const [clientStatus, setClientStatus] = useState("newClient");
  const [client, setClient] = useState("");
  const [clientId, setClientId] = useState("");
  const handleChange = (value, name) => {
    setModalState({
      ...modalState,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    actionMethod({
      ...modalState,
      ...(client !== "" ? { client: client } : { clientId: clientId }),
      // clientId: "",
    });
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
        <div>
          {
            <div className="my-1 border-t-2 border-gray-400">
              <div className="w-full flex justify-between items-center">
                <label htmlFor="newClient">{t("accounts.newClient")}</label>
                <input
                  type="radio"
                  name="clientStatus"
                  id="newClient"
                  defaultChecked
                  value="newClient"
                  onChange={(e) => setClientStatus(e.target.value)}
                />
                <label htmlFor="oldClient">{t("accounts.oldClient")}</label>
                <input
                  type="radio"
                  name="clientStatus"
                  id="oldClient"
                  value="oldClient"
                  onChange={(e) => setClientStatus(e.target.value)}
                />
              </div>
              {clientStatus === "newClient" ? (
                <div>
                  <label
                    htmlFor={"client"}
                    style={{
                      fontWeight: "600",
                      width: "100%",
                      textAlign: "right",
                    }}
                  >
                    {t(`accounts.newClient`)}
                  </label>
                  <InputHandler
                    className={`h-12 py-1 px-2 border border-gray-100 
                    w-full text-right drop-shadow-lg rounded-md 
                    outline-none focus:border-blue-400`}
                    type={"input"}
                    name={"client"}
                    value={client}
                    onChange={(e) => setClient(e?.target.value)}
                    placeholder={t("table.client")}
                    {...otherProps}
                  />
                </div>
              ) : (
                <div
                  key={"clientId"}
                  style={{
                    flexDirection: "column",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <label
                    htmlFor={"clientId"}
                    style={{
                      fontWeight: "600",
                      width: "100%",
                      textAlign: "right",
                    }}
                  >
                    {t(`${"accounts.from_accounts_table"}`)}
                  </label>
                  <InputHandler
                    key={"clientId"}
                    id={"clientId"}
                    name={"clientId"}
                    label={t("table.client")}
                    type={"search"}
                    fullWidth={true}
                    searchOptions={async (filterState) => {
                      try {
                        const response = await axiosInstance.get("/accounts", {
                          params: filterState,
                        });
                        return response.data;
                      } catch (error) {
                        throw error;
                      }
                    }}
                    required={true}
                    value={clientId || ""}
                    handleChange={(val) => {
                      setClientId(val);
                    }}
                    sx={{ margin: "5px 0" }}
                  />
                </div>
              )}
            </div>
          }
        </div>
        <div
          className="my-2"
          style={{ display: "flex", justifyContent: "end" }}
        >
          <ButtonHandler variant="contained" type="submit">
            {t("actions.submit")}
          </ButtonHandler>
        </div>
      </form>
    </Modal>
  );
};

export default PurchaseAddModal;
