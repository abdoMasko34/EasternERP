import React from "react";
import { ButtonHandler } from "../../components/button/button-handler";
import { useTranslation } from "react-i18next";
import { InputHandler } from "../../components/inputs/input-handler";
import { Box } from "@mui/material";

const StoreAndOther = ({
  purchesInputs,
  handleSubmit,
  updateSection,
  handleBack,
}) => {
  const { t } = useTranslation();
  return (
    <form onSubmit={handleSubmit}>
      <div
        style={{
          display: "grid",
          columnGap: "10px",
          gridTemplateRows: "auto",
          gridTemplateColumns:
            Object.entries(purchesInputs[2]).length > 4 ? "1fr 1fr" : "1fr",
        }}
      >
        {purchesInputs[2].map((input) => (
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
              handleChange={(value, name) =>
                updateSection("storeingData", name, value)
              }
              sx={{ margin: "5px 0" }}
            />
          </div>
        ))}
      </div>
      <Box
        className="my-5"
        sx={{ display: "flex", justifyContent: "end", width: "100%" }}
      >
        <ButtonHandler className="my-5" variant="contained" type="submit">
          {t("actions.submit")}
        </ButtonHandler>
        <ButtonHandler className="mx-5" onClick={() => handleBack()}>
          back
        </ButtonHandler>
      </Box>
    </form>
  );
};

export default StoreAndOther;
