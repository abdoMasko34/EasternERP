import { useTranslation } from "react-i18next";
import { Tab, Tabs } from "@mui/material";

export function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const TabHandler = ({ types, handleTabs, activeTabNum }) => {
  const { t } = useTranslation();
  return (
    <Tabs
      sx={{ maxHeight: "40px" }}
      dir="rtl"
      value={activeTabNum}
      onChange={handleTabs}
    >
      {types.map(({ label, a11yProps }, i) => {
        return (
          <Tab
            key={i}
            label={t(label)}
            {...a11yProps}
            sx={{ height: "100%", fontSize: "1rem" }}
          />
        );
      })}
    </Tabs>
  );
};

export default TabHandler;
