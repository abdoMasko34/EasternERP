import * as React from "react";
import Navbar from "./components/navbar";
import { Outlet } from "react-router";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";

import { useTranslation } from "react-i18next";
import Sidebar from "./components/sidebar";
import { useMediaQuery } from "@mui/material";
const drawerWidth = 240;
const navBarHeight = 55;

export default function MiniDrawer() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const { i18n } = useTranslation();
  const isMedium = useMediaQuery(theme.breakpoints.down("md"));
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const toggleOpenDrawer = () => {
    setOpen((e) => !e);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: isMedium ? "column" : "row" }}>
      <Navbar
        navBarHeight={navBarHeight}
        drawerWidth={drawerWidth}
        setOpenSidebar={toggleOpenDrawer}
        open={open}
      />
      {isMedium && (
        <Sidebar
          open={open}
          navBarHeight={navBarHeight}
          drawerWidth={drawerWidth}
        />
      )}

      {!isMedium && (
        <Sidebar
          open={open}
          navBarHeight={navBarHeight}
          drawerWidth={drawerWidth}
        />
      )}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 2,
          minWidth: 0,
          marginTop: !isMedium ? `${navBarHeight}px` : "",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
