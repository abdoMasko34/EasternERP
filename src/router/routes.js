import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../features/layout";
// import { ErrorPage } from "../features/404";
// import Auth from "../features/auth";
// import SignIn from "../features/auth/signin";
// import Login from "../features/auth/login";
import Home from "../features/home";
import { PurchasesRouter } from "../features/purchases/router";
import { SalesRouter } from "../features/sales/router";
import { AccountsRouter } from "../features/accounts/router";
import { WarehousesRouter } from "../features/warehouses/router";
import NotFound from "../features/404";
import { BalanceRouter } from "../features/balance/router";
import { ItemsRouter } from "../features/items/router";

export function AppRouter() {
  return <CreateRoutes />;
}

function CreateRoutes() {
  const router = createBrowserRouter([
    {
      path: "/",
      errorElement: <NotFound />,
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        ...PurchasesRouter,
        ...SalesRouter,
        ...AccountsRouter,
        ...WarehousesRouter,
        ...BalanceRouter,
        ...ItemsRouter,
      ],
    },
    // {
    //   path: "/auth",
    //   element: <Auth />,
    //   children: [
    //     {
    //       path: "signin",
    //       element: <SignIn />,
    //     },
    //     {
    //       path: "login",
    //       element: <Login />,
    //     },
    //   ],
    // },
  ]);

  return <RouterProvider router={router} />;
}
