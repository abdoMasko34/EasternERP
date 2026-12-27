import { useState } from "react";
import { purchaseFilters, PurchesInputs } from "../constant";
import { ButtonHandler } from "../../components/button/button-handler";
import { useTranslation } from "react-i18next";
import { InputHandler } from "../../components/inputs/input-handler";
import { useNavigate } from "react-router";

const PurchaseFilter = ({ filterState, setFiltersState }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const filters = purchaseFilters(filterState);
  const handleFilterChange = (value, name) => {
    setFiltersState({
      ...filterState,
      [name]: value,
    });
  };

  const itemSizes = (items) => {
    let sizes = "";
    Object.entries(items).map((el) => {
      sizes += el[1]?.size ? `${el[1].size} ` : "1fr ";
    });
    return sizes;
  };

  return (
    <div className="bg-white rounded my-1 p-1">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `1fr`,
          gridTemplateRows: "45px 45px",
          gap: "5px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `100px ${itemSizes(filters[0])}`,
            gridTemplateRows: "45px",
            gap: "5px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ButtonHandler onClick={() => navigate("add")} fullWidth={true}>
            {t("actions.add")}
          </ButtonHandler>
          {filters[0].map(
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
            )
          )}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `${itemSizes(filters[1])}`,
            gridTemplateRows: "1fr",
            gap: "5px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {filters[1].map(
            ({
              name,
              value,
              type,
              label,
              selectOptions,
              searchOptions,
              required,
              handleChange,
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
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default PurchaseFilter;
