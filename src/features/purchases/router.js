import Purchases from "./index";
import AddPurchasePage from "./view/add-purchase-page";
import ViewPurchase from "./view/view-purchase";
export const PurchasesRouter = [
  { path: "/purchases", element: <Purchases /> },
  {
    path: "/purchases/view/:id",
    element: <ViewPurchase />,
  },
  {
    path: "/purchases/add",
    element: <AddPurchasePage />,
  },
];
