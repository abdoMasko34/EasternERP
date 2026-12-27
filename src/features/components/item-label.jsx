import { useTranslation } from "react-i18next";
import { Typography } from "./typography";

const ItemLabel = ({ label, itemData }) => {
  const { t } = useTranslation();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant={"h6"} sx={{ fontWeight: "700", margin: "0 20px" }}>
        {t(label) + ":"}
      </Typography>
      <Typography variant={"body1"}>{itemData}</Typography>
    </div>
  );
};

export default ItemLabel;
