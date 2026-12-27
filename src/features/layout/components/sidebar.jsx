import { NavLink, useLocation } from "react-router";
import { sideLinks } from "../../../app/constant";
import { useTranslation } from "react-i18next";
import MuiDrawer from "@mui/material/Drawer";
import { styled, useTheme } from "@mui/material/styles";
import { Box, List, ListItem, Typography, useMediaQuery } from "@mui/material";
import { useEffect } from "react";

const Sidebar = ({ navBarHeight, drawerWidth, open, className }) => {
  const theme = useTheme();
  const isMedium = useMediaQuery(theme.breakpoints.down("md"));
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
  });

  const closedMixin = (theme) => ({
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: `calc(${theme.spacing(7)} + 1px)`,
  });

  const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open",
  })(({ theme }) => ({
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          "& .MuiDrawer-paper": openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          "& .MuiDrawer-paper": closedMixin(theme),
        },
      },
    ],
  }));
  const { t } = useTranslation();
  if (isMedium) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          marginTop: `${navBarHeight}px`,
          width: "100%",
          height: "55px",
          overflowX: "auto",
          boxShadow: "0px 0px 4px 4px rgba(0 , 0, 0, 0.06)",
        }}
      >
        <List
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          {sideLinks.map(({ name, link, icon, label }) => {
            return (
              <NavLink
                key={name}
                to={link}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 14px",
                  borderRadius: "8px",
                }}
              >
                <ListItem
                  sx={{
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  {open && (
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: "bold",
                        display: "none",
                      }}
                    >
                      {t(label)}
                    </Typography>
                  )}
                  <div className={`${open ? "mx-2" : "mx-auto"}`}>{icon}</div>
                </ListItem>
              </NavLink>
            );
          })}
        </List>
      </Box>
    );
  }

  return (
    <Drawer
      variant="permanent"
      open={open}
      anchor="right"
      sx={{
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          boxShadow: "0px 1px 4px 4px rgba(0 , 0, 0, 0.04)",
          marginTop: `${navBarHeight}px`,
          borderLeft: "none",
          boxSizing: "border-box",
        },
      }}
    >
      <List
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {sideLinks.map(({ name, link, icon, label }) => {
          return (
            <NavLink
              key={name}
              to={link}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 14px",
                borderRadius: "8px",
              }}
            >
              <ListItem
                sx={{
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                {open && (
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: "bold",
                    }}
                  >
                    {t(label)}
                  </Typography>
                )}
                <div className={`${open ? "mx-2" : "mx-auto"}`}>{icon}</div>
              </ListItem>
            </NavLink>
          );
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;
