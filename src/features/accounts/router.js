import Accounts from "./index";
import ViewAccount from "./view/view-account";
// import ViewInvoice from "./view/view-invoice";

export const AccountsRouter = [
  { path: "/accounts", element: <Accounts /> },
  {
    path: "accounts/view/:id",
    element: <ViewAccount />,
  },
];