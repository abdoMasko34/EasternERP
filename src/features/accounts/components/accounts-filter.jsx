import { useState } from "react";
import { ButtonHandler } from "../../components/button/button-handler";
import { ModalHandler } from "../../components/modal/modal-handler";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { addAccountAsync } from "../reducer/actions";
import { InputHandler } from "../../components/inputs/input-handler";
import { accountFilters, AccountModalInputs } from "../constant";
import Notification from "../../components/modal/notification";
import { Box } from "@mui/material";

const AccountsFilter = ({
  accountState,
  setAccountState,
  filterState,
  setFiltersState,
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState(false);
  const [openNotify, setOpenNotify] = useState(false);
  const accountsInputs = AccountModalInputs(accountState);
  const filters = accountFilters(filterState);
  const handleFilterChange = (value, name) => {
    setFiltersState({
      ...filterState,
      [name]: value,
    });
  };
  const addItemToDb = (data, success, fail) => {
    dispatch(addAccountAsync(data, success, fail));
  };

  const itemSizes = (items) => {
    let sizes = "";
    Object.entries(items).map((el) => {
      sizes += el[1]?.size ? `${el[1].size} ` : "1fr ";
    });
    return sizes;
  };

  return (
    <Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `1fr`,
          gridTemplateRows: "45px",
          gap: "5px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `100px ${itemSizes(filters)}`,
            gridTemplateRows: "1fr",
            gap: "5px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ButtonHandler onClick={() => setOpenModal(true)} fullWidth={true}>
            {t("actions.add")}
          </ButtonHandler>
          {filters.map(
            ({
              name,
              value,
              type,
              label,
              selectOptions,
              searchOptions,
              required,
            }) => (
              <InputHandler
                key={name}
                id={name}
                name={name}
                type={type}
                label={t(label)}
                selectOptions={selectOptions}
                fullWidth={true}
                searchOptions={searchOptions}
                required={required || false}
                value={value}
                handleChange={handleFilterChange}
                sx={{ margin: "10px 0" }}
              />
            ),
          )}
        </div>
      </Box>
      <ModalHandler
        className={"lg:h-fit md:h-fit"}
        open={openModal}
        onClose={() => setOpenModal(false)}
        inputs={accountsInputs}
        modalState={accountState}
        setModalState={setAccountState}
        modalName={"table"}
        modalHeader={t("accounts.add_new")}
        actionMethod={(data) => {
          addItemToDb(
            data,
            () => {
              setOpenModal(false);
              setOpenNotify(true);
            },
            () => console.log("fail in adding data"),
          );
        }}
      />
    </Box>
  );
};

export default AccountsFilter;
