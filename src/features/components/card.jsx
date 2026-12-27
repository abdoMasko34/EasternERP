import styled from "styled-components";
// import { Typography } from "./typography";
import { useTranslation } from "react-i18next";
import { ButtonHandler } from "./button/button-handler";
import {
  Card,
  Box,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
} from "@mui/material";
import { indigo } from "@mui/material/colors";

const CardHandler = ({ icon, title, subtitle, Sx }) => {
  const { t } = useTranslation();
  return (
    <Card sx={{ boxShadow: "0 0 2px 2px rgba(0 , 0, 0, 0.05)", ...Sx }}>
      <CardContent
        style={{
          margin: "8px 0",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <IconButton sx={{ backgroundColor: indigo[50] }}>{icon}</IconButton>
        <Box>
          <Typography
            variant={"h5"}
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              color: indigo[600],
            }}
          >
            {t(title)}
          </Typography>
          <Typography variant={"body1"} sx={{ textAlign: "center" }}>
            {t(subtitle)}
          </Typography>
        </Box>
      </CardContent>
      <CardActions>
        <ButtonHandler
          style={{
            width: "100%",
            // backgroundColor: indigo[50],
            color: "white",
          }}
        >
          {t("actions.show_more")}
        </ButtonHandler>
      </CardActions>
    </Card>
  );
};

export default CardHandler;
