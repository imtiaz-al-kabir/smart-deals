import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import AllProducts from "../pages/AllProducts";
import CreateProducts from "../pages/CreateProduct";
import Home from "../pages/Home";
import MyBids from "../pages/MyBids";
import MyProducts from "../pages/MyProducts";
import CreateProduct from "../pages/CreateProduct";
import Login from "../pages/Login";
import Register from "../pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },

      {
        path: "/all-products",
        Component: AllProducts,
      },

      {
        path: "/my-products",
        Component: MyProducts,
      },

      {
        path: "/my-bids",
        Component: MyBids,
      },

      {
        path: "/create-product",
        Component: CreateProduct,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
    ],
  },
]);

export default router;
