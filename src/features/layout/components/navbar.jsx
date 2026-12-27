import { useEffect, useState } from "react";
import LoginMenu from "./login-menu";
import { useTranslation } from "react-i18next";
import i18n from "../../../app/i18n";
import { ButtonHandler } from "../../components/button/button-handler";
import MenuIcon from "@mui/icons-material/Menu";
import { Box, IconButton, useMediaQuery } from "@mui/material";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import { styled, useTheme } from "@mui/material/styles";
import { Typography } from "../../components/typography";
import { sideLinks } from "../../../app/constant";
import { useLocation } from "react-router";

const Navbar = ({ navBarHeight, drawerWidth, setOpenSidebar, open }) => {
  const theme = useTheme();
  const isMedium = useMediaQuery(theme.breakpoints.down("md"));
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== "open",
  })(({ theme }) => ({
    height: navBarHeight,
    zIndex: theme.zIndex.drawer + 1,

    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    variants: [
      {
        props: ({ open }) => open,
        style: {
          marginLeft: drawerWidth,
          width: `100%`,
          transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        },
      },
    ],
  }));

  const location = useLocation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    sessionStorage.setItem("lng", lng);
  };
  const [activePage, setActivePage] = useState("");

  useEffect(() => {
    // const storedPage = location.pathname;
    setActivePage(
      // sideLinks.find((link) => link.link === location.pathname),
      location.pathname.split("/")[1] || "dashboard",
    );
  }, [location.pathname]);

  // console.log();

  const { t } = useTranslation();
  const [langMenu, setLangMenu] = useState(false);
  return (
    <AppBar position="fixed" open={open} color="indigo">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <IconButton
            disabled={isMedium ? true : false}
            size="large"
            color={isMedium ? "error" : "primary"}
            onClick={setOpenSidebar}
          >
            <MenuIcon
              fontSize="medium"
              color={isMedium ? "error" : "primary"}
            />
          </IconButton>
          <div className="mx-2">
            <ButtonHandler
              className="px-4 rounded py-1 bg-blue-900 text-white font-semibold hover:bg-blue-700"
              onClick={() => setLangMenu((e) => !e)}
            >
              {t("lang.lang")}
            </ButtonHandler>
            {langMenu && (
              <ul
                className="flex flex-col justfify-items-center bg-white shadow-2xl rounded absolute p-1"
                onMouseLeave={() => setLangMenu(false)}
                style={{
                  width: "100px",
                  height: "60px",
                }}
              >
                <li
                  className="rounded px-2 hover:bg-blue-600 font-semibold hover:text-white"
                  onClick={() => changeLanguage("ar")}
                >
                  {t("lang.ar")}
                </li>
                <li
                  className="rounded px-2 hover:bg-blue-600 font-semibold hover:text-white"
                  onClick={() => changeLanguage("en")}
                >
                  {t("lang.en")}
                </li>
              </ul>
            )}
          </div>
        </Box>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, textAlign: "center" }}
        >
          {t(`sidebar.${activePage}`) || t("navbar.dashboard")}
        </Typography>
        <Box>
          <LoginMenu />
        </Box>
      </div>
    </AppBar>
  );
};

export default Navbar;
