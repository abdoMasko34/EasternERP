import { useTranslation } from "react-i18next";
import Card from "../components/card";
import { Grid, Typography } from "@mui/material";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import WalletIcon from "@mui/icons-material/Wallet";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import CardHandler from "../components/card";
import { useEffect } from "react";
import { indigo } from "@mui/material/colors";
const statistics = [
  {
    icon: <WalletIcon fontSize="large" color="primary" />,
    title: "sidebar.debts",
    subtitle: "anyway",
  },
  {
    icon: <WarehouseIcon fontSize="large" color="primary" />,
    title: "sidebar.warehouses",
    subtitle: "anyway",
  },
  {
    icon: <BusinessCenterIcon fontSize="large" color="primary" />,
    title: "sidebar.sales",
    subtitle: "sales",
  },
  {
    icon: <BusinessCenterIcon fontSize="large" color="primary" />,
    title: "sidebar.purchases",
    subtitle: "sidebar.purchases",
  },
];
function Home() {
  const { t } = useTranslation();

  return (
    <div>
      <Typography
        variant={"h5"}
        sx={{
          textAlign: "right",
          margin: "10px 0",
          padding: "0 8px",
          borderRight: `3px solid var(--primary)`,
        }}
      >
        {t("statistics.title")}
      </Typography>
      <Grid container spacing={2}>
        {statistics.map(({ icon, title, subtitle }) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <CardHandler
              Sx={{
                borderRight: `4px solid${indigo[600]}`,
              }}
              key={title}
              title={title}
              icon={icon}
              subtitle={subtitle}
            />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default Home;
