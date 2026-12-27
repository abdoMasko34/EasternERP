// import {
//   Dashboard3,
//   UserGroupIcon,
//   PurchaseBagIcon,
//   WalletIcon,
//   WearHouseIcon,
// } from "../assests/imgs/index";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import WalletIcon from "@mui/icons-material/Wallet";
import CategoryIcon from "@mui/icons-material/Category";
// const IconClasses =
//   "sm:size-6 md:size:7 lg:size-8 size-6 sm:fill-blue-500 md:fill-blue-500 max-md:hover:fill-blue-900";
// const iconStyle = {
//   bac
// }
const sideLinks = [
  {
    name: "home",
    link: "/",
    icon: <DashboardIcon />,
    label: "sidebar.dashboard",
  },
  {
    name: "accounts",
    link: "/accounts",
    icon: <SupervisorAccountIcon />,
    label: "sidebar.accounts",
  },
  {
    name: "balance",
    link: "/balance",
    icon: <WalletIcon />,
    label: "sidebar.balance",
  },
  {
    name: "sales",
    link: "/sales",
    icon: <ShoppingCartIcon />,
    label: "sidebar.sales",
  },
  {
    name: "purchases",
    link: "/purchases",
    icon: <ShoppingCartIcon />,
    label: "sidebar.purchases",
  },
  {
    name: "warehouses",
    link: "/warehouses",
    icon: <WarehouseIcon />,
    label: "sidebar.warehouses",
  },
  {
    name: "items",
    link: "/items",
    icon: <CategoryIcon />,
    label: "sidebar.items",
  },
];

export { sideLinks };
